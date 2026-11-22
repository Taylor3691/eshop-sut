# HW05 Bug & Performance Issue Report — EShop Backend API

- **Student ID:** `23120146`
- **SUT:** EShop Backend REST API (`http://localhost:3000`, Node.js + Express + SQLite)
- **Test Oracle:** [README.md](../README.md) (`FR-02`, `FR-12`, `SEC-03`) & [api_specification.md](../api_specification.md)
- **Workflow Tested:** Admin Category CRUD (`POST /api/login` → `GET /api/categories` → `GET /api/products` → `POST /api/categories` → `PUT /api/categories/:id` → `DELETE /api/categories/:id`)
- **GitHub Issues Page:** https://github.com/Taylor3691/eshop-sut/issues

---

## 1. GitHub Issues Overview

All three verified defects and performance bottlenecks were logged on the repository's GitHub Issues page:

| Issue ID | GitHub Issue | Title | Type | Severity | Requirement Violated |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **BUG-PERF-01** | [#244](https://github.com/Taylor3691/eshop-sut/issues/244) | `POST /api/login` increments `login_attempts` by `+2`, locks for `180s` (not `30s`), and fails to reset counter after expiry | Functional / Security | **High** | `FR-02` |
| **BUG-PERF-02** | [#245](https://github.com/Taylor3691/eshop-sut/issues/245) | `POST/PUT/DELETE /api/categories` lack `role === 'admin'` authorization check | Security (Broken Access Control) | **Critical** | `FR-12`, `SEC-03` |
| **BUG-PERF-03** | [#246](https://github.com/Taylor3691/eshop-sut/issues/246) | Severe p95 latency degradation (`> 1,000 ms`, ~35×–92× slowdown) across read & write endpoints under 120–150 VUs due to SQLite rollback-journal disk fsync contention | Performance | **High** | NFR / Scalability |

### GitHub Issues List Page Evidence (`#244`, `#245`, `#246`)
![GitHub Issues List Page](screenshots/github-issues/issues-list.png)

---

## 2. Detailed Bug Reports & GitHub Screenshots

### BUG-PERF-01 (GitHub Issue #244): Account Lockout triggers early (`+2` per fail), locks for `180s` instead of `30s`, and re-locks on 1st fail after expiry

- **GitHub Issue URL:** https://github.com/Taylor3691/eshop-sut/issues/244
- **Severity:** High | **Category:** Functional / Authentication (`FR-02`)
- **Affected Endpoint:** `POST /api/login` (`backend/server.js`, lines 40–64)
- **Expected Behavior (per `README.md` FR-02):**
  1. Each failed login increments `login_attempts` by **exactly 1**.
  2. Account is locked only after **3 or more** consecutive failed attempts.
  3. Lockout duration in demo environment is **30 seconds**.
  4. Once the 30-second lock expires, the user gets a fresh 3-attempt budget before being re-locked.
- **Actual Behavior Observed:**
  1. `backend/server.js` line 54 computes `const newAttempts = user.login_attempts + 2;` — locking the account after **2 failed attempts** instead of 3.
  2. Line 57 sets `lockedUntil = new Date(Date.now() + 180000).toISOString();` — locking for **180 seconds (3 minutes)** instead of 30 seconds.
  3. When `locked_until` expires (`new Date() >= new Date(user.locked_until)`), `login_attempts` is **never reset to `0`** unless a successful login happens first. Therefore, on the very first failed login after expiry, `newAttempts = 4 + 2 = 6 >= 3` immediately re-locks the account for another 180 seconds.
- **Reproduction Steps:**
  1. Start backend (`cd backend && node server.js`).
  2. Run `23120146_Stress_20261122.jmx` (which includes 10% invalid credentials for `test@eshop.com`).
  3. Observe `23120146_Stress_20261122.jtl` (292 failed logins: `401` immediately transitions to `403 Tài khoản đã bị khóa` and remains locked for the entire 150-second run — proving lockout exceeds 30s).
  4. Even after waiting >180s without restarting backend, a single failed login (`Line 20` of `23120146_Spike_20261122.jtl`, HTTP `401`) immediately re-locks the account so the next request (`Line 68`, 307 ms later) returns HTTP `403 Forbidden`.
- **Raw Log Evidence:**
  - `23120146_Stress_20261122.jtl`: Line 35 (`HTTP 401`) → Line 78 (`HTTP 403`) → total `291 × 403` over 149.79s.
  - `23120146_Spike_20261122.jtl`: Line 20 (`HTTP 401`) → Line 68 (`HTTP 403`) → total `205 × 403` over 59.72s.
- **Workaround During Testing:** Restart `node server.js` between Stress and Spike runs so `database.js` reinitializes `users.login_attempts = 0` and `locked_until = NULL`.

![GitHub Issue #244 Screenshot](screenshots/github-issues/issue-244.png)

---

### BUG-PERF-02 (GitHub Issue #245): Missing `role = 'admin'` Authorization Check on Category CRUD Endpoints

- **GitHub Issue URL:** https://github.com/Taylor3691/eshop-sut/issues/245
- **Severity:** Critical | **Category:** Security / Broken Access Control (`FR-12`, `SEC-03`)
- **Affected Endpoints:**
  - `POST /api/categories` (`backend/server.js`, line 249)
  - `PUT /api/categories/:id` (`backend/server.js`, line 257)
  - `DELETE /api/categories/:id` (`backend/server.js`, line 269)
- **Expected Behavior (per `README.md` FR-12 & SEC-03):**
  - All data-mutating admin APIs (`POST/PUT/DELETE /api/categories`) must require both (1) a valid JWT token AND (2) `req.user.role === 'admin'`. A regular user (`role = 'user'`) must receive `403 Forbidden`.
- **Actual Behavior Observed:**
  - All three routes attach only `authenticateToken` (lines 100–110), which verifies JWT signature validity without checking `req.user.role`. Any regular customer account (`test@eshop.com`, `role = 'user'`) can create, rename, or delete store categories.
- **Reproduction Steps:**
  1. Authenticate as `test@eshop.com` / `Test1234!` (`role = 'user'`) via `POST /api/login` to obtain a JWT token.
  2. Call `POST http://localhost:3000/api/categories` with header `Authorization: Bearer <user_token>` and body `{"name":"Unauthorized Category"}`.
  3. Server responds `200 OK` with `{"message":"Category created","id":4}` instead of `403 Forbidden`.

![GitHub Issue #245 Screenshot](screenshots/github-issues/issue-245.png)

---

### BUG-PERF-03 (GitHub Issue #246): Disk I/O & SQLite Write-Lock Saturation Causes >35× p95 Latency Degradation Under Stress/Spike

- **GitHub Issue URL:** https://github.com/Taylor3691/eshop-sut/issues/246
- **Severity:** High | **Category:** Performance Bottleneck (Scalability)
- **Affected Endpoints:** All 6 workflow endpoints (`POST /api/login`, `GET /api/categories`, `GET /api/products`, `POST/PUT/DELETE /api/categories`)
- **Observed Metrics (from raw `.jtl` logs on MSI i7-13620H / 16 GB RAM):**
  - **Load (20 VUs, 17.36 RPS):** Overall Mean `10.19 ms`, p95 `27.0 ms` (`GET` p95 `12–13 ms`, `POST/PUT/DELETE` p95 `29–32 ms`), Node CPU `0.5%`, Disk `15%`.
  - **Endurance (40 VUs, 50.43 RPS, 10 min):** Overall Mean `21.95 ms`, p95 `79.0 ms`, `0%` errors — stable hardware threshold.
  - **Stress (120 VUs, 109.41 RPS):** Overall Mean `530.92 ms`, **p95 `1,023.6 ms`** (read-only `GET /api/categories` p95 jumps **86×** from `12 ms` to `1,032 ms`), while `Node.js` CPU is only **`3.5%`** and System Disk spikes to **`57%`** (`Node.js` disk write `1.7 MB/s`).
  - **Spike (150 VUs, 5s ramp-up, 191.42 RPS):** Overall Mean `651.31 ms`, **p95 `1,115.0 ms`**, Max `1,370 ms`.
- **Root Cause Analysis:**
  1. SQLite runs in default rollback journal mode (`DELETE`) with `synchronous=FULL`, forcing synchronous disk fsync on every `INSERT`/`UPDATE`/`DELETE` (including `UPDATE users SET login_attempts = 0` on every successful `POST /api/login`!).
  2. Exclusive file locks during SQLite writes block concurrent `SELECT` queries (`GET /api/categories`, `GET /api/products`), queuing requests in the single-threaded Node.js event loop and driving latency past 1 second even though CPU utilization remains low (`3.5%`).
- **Recommended Fix (Feasible on SQLite):** Enable `PRAGMA journal_mode = WAL;`, `PRAGMA synchronous = NORMAL;`, `PRAGMA busy_timeout = 5000;`, add an index on `users(email)`, and avoid writing `UPDATE users SET login_attempts = 0` when `login_attempts` is already `0`.

![GitHub Issue #246 Screenshot](screenshots/github-issues/issue-246.png)
