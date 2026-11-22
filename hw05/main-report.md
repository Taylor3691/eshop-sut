# HW05 — Performance Testing Report (EShop Backend API)

- **Student ID:** `23120146`
- **Course Exercise:** `HW05-AI` — Performance Testing
- **Bloom-AI Levels Targeted:** `G9.2 (Apply)`, `G9.3 (Analyse)`, `G9.4 (Collaborate)`, `G9.6 (Disrupt)`
- **SUT:** EShop Backend REST API (`http://localhost:3000` — Node.js `v24.11.1`, Express, SQLite3)
- **Performance Tool:** Apache JMeter `5.6.3` (OpenJDK `21.0.11`)
- **Public GitHub Repository:** `https://github.com/Taylor3691/eshop-sut` (branch `hw05/ngoc`)
- **Demo Video (Unlisted YouTube, ≥ 6 min):** `[INSERT_YOUTUBE_DEMO_LINK_HERE]`
- **Agent Skill Demo Video (YouTube):** `[INSERT_AGENT_SKILL_YOUTUBE_LINK_HERE]`

---

## 1. Scope & End-to-End Workflow Selection

To avoid duplicating any teammate's workflow (teammates tested customer browsing, cart, checkout, coupon, and order-cancellation flows), this assignment targets the **Admin Category Management CRUD** end-to-end workflow. All 3 test plans (`Load`, `Stress`, `Spike`) and the `Endurance` soak test execute the exact same 6-step workflow covering all three required endpoint groups:

| Step | Endpoint Group | HTTP Method & Path | Purpose & Data Parameterization | Assertions & Extraction |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Auth-heavy** | `POST /api/login` | Authenticates admin/probe user from CSV (`email`, `password`), triggers JWT signing + SQLite `login_attempts` update | Assert HTTP `200`, body contains `"token"`; JSON Extractor `$.token` → `${auth_token}` (default `NO_TOKEN`) |
| 2 | **Read-heavy** | `GET /api/categories` | Fetches full category catalog from SQLite | Assert HTTP `200`, body contains `"name"` |
| 3 | **Read-heavy** | `GET /api/products` | Fetches full product catalog from SQLite | Assert HTTP `200`, body contains `"price"` |
| 4 | **Transactional (Create)** | `POST /api/categories` | Guarded by `If_Authenticated`; sends `Bearer ${auth_token}` and unique CSV name `${cat_name}_${__threadNum}_${__counter(FALSE)}` | Assert HTTP `200`, body contains `"Category created"`; JSON Extractor `$.id` → `${cat_id}` (default `0`) |
| 5 | **Transactional (Update)** | `PUT /api/categories/${cat_id}` | Guarded by `If_CategoryCreated`; updates created category to `${cat_updated_name}_${__threadNum}` | Assert HTTP `200`, body contains `"Category updated"` |
| 6 | **Transactional (Delete)** | `DELETE /api/categories/${cat_id}` | Deletes the exact created category (self-cleaning so Endurance runs do not bloat SQLite) | Assert HTTP `200`, body contains `"Category deleted"` |

### Justification of Endpoint Group Coverage
- **Auth-heavy:** `POST /api/login` queries `users`, verifies credentials, updates `login_attempts`/`locked_until`, and signs a JWT; additionally, steps 4–6 all verify the JWT via `authenticateToken` middleware (`backend/server.js#L100-L110`).
- **Read-heavy:** `GET /api/categories` and `GET /api/products` execute concurrent `SELECT *` queries against SQLite (`backend/server.js#L141-L157`, `#L243-L247`).
- **Transactional:** `POST`, `PUT`, and `DELETE /api/categories` perform complete ACID `INSERT`, `UPDATE`, and `DELETE` disk writes to SQLite (`backend/server.js#L249-L278`) while cleaning up their own rows each iteration.

### Data-Driven CSV Files
- [users_load.csv](data/users_load.csv): Valid admin credential (`admin@eshop.com,Admin123!`) for clean Load & Endurance baselines.
- [users_stress.csv](data/users_stress.csv): 9 valid rows (`admin@eshop.com,Admin123!`) + 1 invalid probe row (`test@eshop.com,WrongPass123!`) = **10% invalid login traffic** to realistically exercise EShop's account-lockout mechanism during Stress & Spike without locking out the valid admin load.
- [categories.csv](data/categories.csv): 25 Vietnamese category create/update name pairs (`cat_name,cat_updated_name`) recycled across threads with `${__threadNum}` and `${__counter(FALSE)}` suffixes.

---

## 2. Hardware & Environment Report

Hardware specifications captured via `dxdiag` on the execution machine (matching hostname `MSI` used in prior homework deployments):

| Component | Specification |
| :--- | :--- |
| **Computer Name (Hostname)** | `MSI` |
| **System Manufacturer / Model** | Micro-Star International Co., Ltd. — `Cyborg 14 A13VE` |
| **Operating System** | Windows 11 Home Single Language 64-bit (`10.0, Build 26300`) |
| **Processor (CPU)** | 13th Gen Intel(R) Core(TM) `i7-13620H` (`16 CPUs`, `~2.4 GHz`) |
| **Memory (RAM)** | `16,384 MB` (`16 GB`) |
| **Runtime & Tooling** | Node.js `v24.11.1`, OpenJDK `21.0.11`, Apache JMeter `5.6.3` |
| **Capture Timestamp** | Sunday, November 22, 2026, `7:52:19 PM` |

![Hardware Specification via dxdiag](screenshots/dxdiag.png)

---

## 3. Task 1 — AI-Assisted Test Design, Human Review & Execution

### 3.1 Test Plan Matrix & Distinct Report Views

Each test plan strictly follows the `{StudentID}_{ScenarioType}_{YYYYMMDD}.jmx` convention and uses a **distinct JMeter Listener** (no repeated report view across Load, Stress, and Spike):

| Scenario | Test Plan Filename | VUs (Threads) | Ramp-up | Duration | Think Time | Unique Report View | CSV Credentials |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **Load** | `23120146_Load_20261122.jmx` | `20` | `30s` | `120s` (2m) | Uniform `500–1500 ms` | **Summary Report** | `users_load.csv` |
| **Stress** | `23120146_Stress_20261122.jmx` | `120` | `60s` | `150s` (2.5m) | Uniform `200–500 ms` | **Aggregate Report** | `users_stress.csv` |
| **Spike** | `23120146_Spike_20261122.jmx` | `150` | **`5s`** | `60s` (1m) | Constant `100 ms` | **View Results Tree** | `users_stress.csv` |
| **Endurance** | `23120146_Endurance_20261122.jmx` | `40` | `30s` | `600s` (10m) | Uniform `500–1000 ms` | **Response Time Graph** | `users_load.csv` |

### 3.2 Human Review & Corrections Made to AI-Generated Plans

Following the AI-first + human-review discipline, every AI-generated artifact was inspected in JMeter 5.6.3 GUI and validated via live execution. Five concrete issues were identified and corrected:

| # | What AI Got Wrong or Missed | Correction Applied (Human Review) | Why AI Missed It |
| :---: | :--- | :--- | :--- |
| 1 | **Disabled Listener in Endurance `.jmx`:** AI initially set `Response Time Graph` to `enabled="false"` with an empty `filename`, causing the first 10-minute GUI run (`12:04–12:14`) to discard all samples with no `.jtl` output. | Re-enabled `enabled="true"`, configured explicit `.jtl` output paths before GUI runs, and used CLI `-n -t ... -l ... -e -o ...` via `run-scenario.ps1` for the official 10-minute Endurance capture. | AI assumed the student would run strictly in non-GUI CLI mode where disabled GUI listeners save RAM, overlooking GUI-based execution habits. |
| 2 | **Account-Lockout Isolation Risk:** Putting an invalid password on `admin@eshop.com` would trigger EShop's buggy 180-second lockout (`server.js#L54-L57`) and fail 100% of subsequent writes across the whole Stress/Spike run. | Split credentials into `users_load.csv` (100% valid `admin@eshop.com`) and `users_stress.csv` (90% valid `admin@eshop.com` + 10% invalid `test@eshop.com`) + guarded steps 4–6 with `If_Authenticated` / `If_CategoryCreated` `IfController`s. | Standard prompt templates treat login errors as isolated per thread, whereas EShop stores lockout state per `users` row in SQLite and locks for 180s instead of 30s. |
| 3 | **XML Formatting & Filename Normalization:** Initial Load `.jmx` had minor XML tag whitespace (`<code >true</code>`), and GUI runs initially saved `23120146_stress_20261122.jtl` (lowercase `s`) and `strike.png` typo. | Fixed XML markup, normalized filenames to `23120146_Stress_20261122.jtl` and `spike.png`, and added `jtl-to-html.ps1` to generate clean HTML dashboards reliably on Windows (working around JMeter 5.6.3 GUI HTML-dialog hangs). | Hand-authored JMX XML lacks schema auto-formatting; Windows GUI file dialogs do not enforce strict case convention. |
| 4 | **JMeter 5.6.3 Relative Path & Nested Directory Layout:** AI initially assumed `D:\tools\apache-jmeter-5.6.3\bin\jmeter.bat`, whereas the extracted folder had a nested `apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat` structure. | Verified actual path on disk and updated both `run-scenario.ps1` and `jtl-to-html.ps1` before running full tests. | Environment-specific extraction layout cannot be inferred without checking the local filesystem. |
| 5 | **No Connection/Response Timeouts in Default Samplers:** Without explicit timeouts, high-concurrency SQLite locks can stall JMeter threads past the scheduled duration. | Verified `connect_timeout=5000` ms and `response_timeout=10000` ms in `HTTP Request Defaults` across all 4 `.jmx` plans. | Model defaults frequently omit timeout guards unless explicitly prompted for stress/spike resilience. |

### 3.3 Account Lockout Reset Procedure Between Stress and Spike

During `Stress`, `test@eshop.com` (`users_stress.csv`) triggered EShop's account lockout (`HTTP 401` → `HTTP 403 Tài khoản đã bị khóa. Vui lòng thử lại sau.`) for 180 seconds. Between **Load → Stress → Spike → Endurance**, the backend state was reset cleanly as follows:
1. Switch to the backend terminal running `node server.js` inside `d:\Projects\eshop-sut\backend`.
2. Stop the Express server with `Ctrl + C`.
3. Restart the server via `node server.js`. Because `backend/database.js` unconditionally executes `initDatabase()` (`DROP TABLE` + `CREATE TABLE` + seed) on startup, `users.login_attempts` is reset to `0`, `users.locked_until` is reset to `NULL`, and `categories` returns to the 3 seeded categories.
4. Confirm console output `Server is running on http://localhost:3000` and `Database initialized and seeded (Phase 2).` before launching the next JMeter scenario.

### 3.4 Execution Results & Resource Monitoring Evidence

All metrics below are computed directly from the raw `.jtl` logs (`analyze_jtl.py`) and cross-verified with JMeter's generated HTML Dashboard `statistics.json`:

| Scenario | Samples | Duration | Throughput (RPS) | Errors (%) | Overall Mean | Median (p50) | p90 | **p95** | p99 | Max | Node.js CPU / RAM / Disk (Task Manager) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Load (20 VUs)** | `2,062` | `118.81s` | `17.36` | `0` (`0.00%`) | `10.19 ms` | `10.0 ms` | `24.0 ms` | **`27.0 ms`** | `36.0 ms` | `67 ms` | CPU `0.5%` \| RAM `17.1 MB` \| Disk `0.3 MB/s` (Sys Disk `15%`) |
| **Stress (120 VUs)** | `16,389` | `149.79s` | `109.41` | `292` (`1.78%`)* | `530.92 ms` | `567.0 ms` | `904.0 ms` | **`1,023.6 ms`** | `1,281.0 ms` | `1,707 ms` | CPU `3.5%` \| RAM `40.9 MB` \| Disk `1.7 MB/s` (**Sys Disk `57%`**) |
| **Spike (150 VUs, 5s)** | `11,432` | `59.72s` | `191.42` | `206` (`1.80%`)* | `651.31 ms` | `671.0 ms` | `1,004.0 ms` | **`1,115.0 ms`** | `1,269.0 ms` | `1,370 ms` | Post-spike RAM `56.7 MB` (Sys CPU `27%`, RAM `76%`) |
| **Endurance (40 VUs, 10m)** | `30,197` | `598.83s` | `50.43` | `0` (`0.00%`) | `21.95 ms` | `12.0 ms` | `49.0 ms` | **`79.0 ms`** | `180.0 ms` | `440 ms` | CPU `1.9%` \| RAM **`84.9 MB`** \| Disk `0.8 MB/s` (Sys Disk `26%`) |

*\*All errors in Stress (`1×401`, `291×403`) and Spike (`1×401`, `205×403`) came exclusively from the intentional 10% invalid-credential lockout probe (`test@eshop.com`) on `01_Auth_POST_Login`. All Read and Transactional endpoints achieved `0.00%` error rate.*

#### Per-Endpoint Breakdown Across Scenarios (p95 Latency in `ms`)

| Endpoint | Load p95 | Endurance p95 | Stress p95 | Spike p95 | Slowdown (Load → Spike) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `01_Auth_POST_Login` *(Auth)* | `16.0 ms` | `68.0 ms` | `1,004.0 ms` | `1,083.7 ms` | **67.7×** |
| `02_Read_GET_Categories` *(Read)* | `12.0 ms` | `62.0 ms` | `1,032.0 ms` | `1,102.0 ms` | **91.8×** |
| `03_Read_GET_Products` *(Read)* | `12.8 ms` | `68.3 ms` | `1,013.6 ms` | `1,120.0 ms` | **87.8×** |
| `04_Tx_POST_CreateCategory` *(Write)* | `30.9 ms` | `86.0 ms` | `1,014.6 ms` | `1,075.0 ms` | **34.8×** |
| `05_Tx_PUT_UpdateCategory` *(Write)* | `29.0 ms` | `87.0 ms` | `1,022.8 ms` | `1,098.0 ms` | **37.9×** |
| `06_Tx_DELETE_DeleteCategory` *(Write)* | `32.0 ms` | `92.0 ms` | `1,045.1 ms` | `1,131.9 ms` | **35.4×** |

#### Resource Monitor & JMeter Screenshots

**1. Load Test (`Summary Report` + Task Manager at `01:26`, `20/20 VUs`):**
![Load Test Resource Monitor](screenshots/load.png)

**2. Stress Test (`Aggregate Report` + Task Manager at `01:33`, `120/120 VUs` — note Disk `57%`, Node CPU `3.5%`):**
![Stress Test Resource Monitor](screenshots/stress.png)

**3. Spike Test (`View Results Tree` + Task Manager at `01:00`, `150 VUs` burst):**
![Spike Test Resource Monitor](screenshots/spike.png)

**4. Endurance Test (`Response Time Graph` + Task Manager, `40/40 VUs` sustained 10 min):**
![Endurance Test Resource Monitor](screenshots/endurance.png)

### 3.5 Empirical Hardware Endurance Threshold (10-Minute Soak Test)

Running `23120146_Endurance_20261122.jmx` (`40 VUs`, `600s`) produced **30,197 requests** with **0 errors (`0.00%`)**. Per-minute stability from `analyze_jtl.py`:

| Minute | Samples | Approx RPS | Mean (ms) | p95 (ms) | Max (ms) | Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 *(Ramp-up)* | 2,416 | 40.27 | 13.03 | 30.25 | 262 | Ramping 0 → 40 VUs |
| 2 | 3,118 | 51.97 | 19.47 | 74.0 | 282 | Stable |
| 3 | 3,117 | 51.95 | 17.02 | 58.0 | 249 | Stable |
| 4 | 3,085 | 51.42 | 22.92 | 91.8 | 440 | Stable |
| 5 | 3,152 | 52.53 | 15.15 | 38.0 | 284 | Stable |
| 6 | 3,041 | 50.68 | 32.49 | 134.0 | 361 | Minor disk flush jitter |
| 7 | 3,088 | 51.47 | 20.40 | 74.0 | 196 | Recovered |
| 8 | 3,064 | 51.07 | 29.09 | 92.0 | 258 | Stable |
| 9 | 3,059 | 50.98 | 30.76 | 96.0 | 316 | Stable |
| 10 | 3,057 | 50.95 | 17.72 | 55.2 | 164 | No degradation |

**Empirical Hardware Threshold on `MSI` (`i7-13620H`, `16 GB RAM`, local NVMe SSD):**
- **Maximum Sustainable Stable Throughput:** **`~50.4 – 52.5 RPS`** at **`40 concurrent VUs`** (`p95 = 79.0 ms`, `p99 = 180.0 ms`, `0.00%` error, zero throughput drift across 10 minutes).
- **Backend Memory Ceiling Observed:** **`~84.9 MB`** (`Node.js` working set stabilized under `85 MB`; system RAM remained `75–80%` with no monotonic memory leak).
- **Breaking / Saturation Region:** Between `40 VUs` (`50.4 RPS`, `p95 = 79 ms`) and `120 VUs` (`109.4 RPS`, `p95 = 1,023.6 ms`), SQLite rollback-journal disk synchronization saturates Disk I/O (`57%`) and degrades `p95` past the 1-second threshold.

---

## 4. Task 2 — AI Log Analysis & Misinterpretation Hunt

### 4.1 Raw AI Analysis Output (Unedited)

To evaluate AI log analysis authentically, a lightweight AI analyst (`Gemini Flash-Lite` subagent, `Initial AI Log Analyst`) was prompted to analyze raw `.jtl` slices (`Load`, `Stress`, `Spike`) without access to `statistics.json`, `backend/server.js`, or Task Manager screenshots. Its verbatim key claims were:
- **Load:** `~2,062` requests, `~17.2 RPS`, `0%` error, Mean `5–15 ms`, `p95 < 30 ms`.
- **Stress:** `~18,141` requests, `~120.9 RPS`, `~0.5%` error rate (`401`/`403`) blamed on *"database lock contention and race conditions in session/token generation under high concurrent writes"*, Mean `500–900 ms`, `p95 ~1,100 ms`.
- **Spike:** `~12,668` requests, `~211.1 RPS`, `~0.3%` error rate blamed on *"sudden connection saturation and thread contention"*, Mean `300–600 ms`, `p95 ~620–650 ms`, blaming *"Node.js event loop and SQLite connection pool exhaustion"*.
- **Proposed Optimizations:** (1) SQLite WAL mode & connection pooling, (2) Redis/LRU caching for read-heavy endpoints, (3) DB indexes on `email` and `category_id`, (4) Async JWT signing, (5) Batched database transactions, (6) Node.js Clustering / PM2 across CPU cores.

*(Full verbatim prompt and output are recorded in [AI-audit-report.md](AI-audit-report.md), Interaction #5.)*

### 4.2 Misinterpretation Hunt (Human Review Against Raw `.jtl` Ground Truth)

Every claim above was audited against exact values extracted directly from the raw `.jtl` files via `analyze_jtl.py`:

| # | AI Claim / Interpretation | Exact Ground-Truth Value from Raw `.jtl` | Error Magnitude & Explanation |
| :---: | :--- | :--- | :--- |
| 1 | Stress sample count `~18,141` (`120.9 RPS`); Spike sample count `~12,668` (`211.1 RPS`) | `23120146_Stress_20261122.jtl`: exact **`16,389`** samples, **`109.41 RPS`**.<br>`23120146_Spike_20261122.jtl`: exact **`11,432`** samples, **`191.42 RPS`**. | **Overcounted by `+1,752` (+10.7%) in Stress and `+1,236` (+10.8%) in Spike.** Because the LLM only read truncated head/tail slices, it fabricated extrapolated counts instead of counting every CSV row. |
| 2 | Stress error rate `~0.5%`; Spike error rate `~0.3%` | Stress: **`292 / 16,389 = 1.78%`** overall (**`9.99%`** on `01_Auth_POST_Login`).<br>Spike: **`206 / 11,432 = 1.80%`** overall (**`9.96%`** on `01_Auth_POST_Login`). | **Underestimated error rate by `3.56×` (Stress) and `6.0×` (Spike).** The AI eyeballed only the few error rows in its visible slice instead of aggregating `success == "false"` across the full log. |
| 3 | `401/403` errors caused by *"database lock contention, token race conditions, and connection saturation"* | Stress: **`0`** HTTP 5xx/timeouts; `292` failures = `1×401` (Line `35`, `9 ms`) + `291×403` (Line `78` onward).<br>Spike: **`0`** HTTP 5xx/timeouts; `206` failures = `1×401` (Line `20`, `2 ms`) + `205×403` (Line `68` onward). | **Completely wrong root cause.** All failures match the exact `10%` invalid-password probe (`test@eshop.com`) in `users_stress.csv`, triggering EShop's `FR-02` lockout bug (`+2` attempts, 180s lock, counter never reset). `2 ms` response time proves it was NOT saturation. |
| 4 | Spike `p95` latency `~620–650 ms` (Mean `300–600 ms`) | `23120146_Spike_20261122.jtl`: **Mean = `651.31 ms`**, **Median = `671.0 ms`**, **`p95 = 1,115.0 ms`** (`DELETE` p95 = `1,131.9 ms`), **Max = `1,370 ms`**. | **Underestimated Spike `p95` by `465–495 ms` (-42% to -44%).** The AI's `p95` was even lower than the true **median (`671 ms`)** because head/tail rows sit in ramp-up and drain windows, missing the sustained peak middle of the log. |
| 5 | Bottleneck diagnosed as *"SQLite connection pool exhaustion"* & *"CPU/event-loop saturation"* | `backend/database.js` opens **1 single embedded file handle** (no pool). `screenshots/stress.png` shows `Node.js` CPU = **`3.5%`** while System Disk = **`57%`** (`Node.js` `1.7 MB/s`). | **Architectural & metric hallucination.** There is no SQLite connection pool to exhaust, and Task Manager proves the bottleneck is **disk-bound SQLite rollback-journal fsync + single-writer locking**, not CPU saturation. |

### 4.3 Feasibility Judgment of AI Optimization Recommendations

| # | AI-Proposed Optimization | Verdict | Technical Reasoning (Grounded in EShop's Node.js + Express + SQLite Stack) |
| :---: | :--- | :---: | :--- |
| 1a | **Enable SQLite WAL Mode (`PRAGMA journal_mode=WAL;`, `busy_timeout=5000`, `synchronous=NORMAL`)** | **Feasible** | Directly addresses our observed root cause (`Disk 57%`, read `GET` p95 jumping `86×` during writes). WAL allows concurrent readers during writes and eliminates full-file exclusive locks and double disk fsyncs per commit. |
| 1b | **Add SQLite Connection Pooling** | **Hallucinated** | SQLite is an in-process, file-based single-writer database — not a networked RDBMS like PostgreSQL/MySQL. Creating a pool of multiple write connections against one `database.sqlite` file *increases* `SQLITE_BUSY` contention instead of reducing it. |
| 2 | **Cache Read-Heavy Endpoints (`/api/categories`, `/api/products`)** | **Feasible** *(in-memory)* / *Overkill (Redis)* | An in-process TTL cache invalidated on `POST/PUT/DELETE` immediately serves `GET /api/categories` and `GET /api/products` in `< 2 ms` without touching SQLite. Deploying an external Redis cluster is unnecessary overhead for a single-node SQLite demo. |
| 3 | **Add Database Indexes (`users.email`, `products.category_id`)** | **Feasible** *(for `users.email`)* / *Irrelevant (`category_id`)* | `backend/database.js#L50-L61` defines `users.email TEXT` without an index, so every `POST /api/login` (`WHERE email = ?`) full-scans `users` — adding `CREATE INDEX idx_users_email ON users(email)` is valid. However, `GET /api/products` runs `SELECT * FROM products` with no `category_id` filter, so indexing `category_id` yields zero benefit here. |
| 4 | **Switch `jsonwebtoken` to Async Signing** | **Hallucinated** *(for this bottleneck)* | HS256 `jwt.sign` takes `< 0.1 ms` (Load `POST /api/login` median is `2.0 ms`). The `1,000+ ms` Stress/Spike delay comes from SQLite's `UPDATE users SET login_attempts = 0` write lock on every login, not synchronous JWT crypto. |
| 5 | **Batch Sequential Category CRUD Transactions** | **Hallucinated** | REST clients expect immediate per-request durability and `id` responses (`POST /api/categories` → `200 {id}`). Deferring and batching independent live HTTP requests across users violates REST semantics and introduces artificial queueing latency. |
| 6 | **Node.js Clustering / PM2 Across All CPU Cores** | **Hallucinated (Counterproductive)** | Task Manager (`stress.png`) proved `Node.js` used only **`3.5%` CPU** (not CPU-bound!). Spawning 16 worker processes writing concurrently to the same SQLite file worsens file-lock errors AND breaks EShop's in-memory `userCarts = {}` object (`server.js#L14`) across workers. |

---

## 5. Task 3 — Continuous Performance Testing Proposal (`G9.6 Disrupt`)

### 5.1 Proposed CI/CD Continuous Performance Gate Architecture

Instead of running slow, expensive performance suites on every trivial commit, we propose a **Risk-Aware Continuous Performance Testing (CPT) Pipeline** integrated into GitHub Actions that watches commits on `eshop-sut`, selectively executes standardized JMeter smoke-load tests on dedicated runners, and gates pull requests on statistically verified **`p95` regressions**:

```mermaid
flowchart TD
    A["Developer Pushes Commit / Opens PR"] --> B{"Change-Impact Classifier<br/>(Watch backend/, SQL, package.json)"}
    B -- "Docs / CSS / README only" --> C["Skip Perf Gate<br/>(Fast Unit & Lint Only)"]
    B -- "Touches backend/server.js,<br/>database.js, or dependencies" --> D["Provision Isolated Runner<br/>(Fixed CPU/RAM + Fresh SQLite Seed)"]
    D --> E["Run Standardized JMeter Smoke-Load<br/>(40 VUs, 3 min, Warm-up 30s discarded)"]
    E --> F["Parse Raw .jtl via analyze_jtl.py<br/>Compute Per-Endpoint p95, RPS, Error%"]
    F --> G{"Compare p95 Against<br/>Rolling 5-Run Main Baseline"}
    G -- "p95 <= Baseline * 1.15<br/>AND Error% <= 0.1%" --> H["PASS: Approve Merge<br/>Update Rolling Baseline on Main"]
    G -- "p95 > Baseline * 1.15<br/>(Potential Regression)" --> I{"Automatic Confirmation Re-run<br/>(Anti-Flake Guard: 1 Retry)"}
    I -- "Retry Passes<br/>(Transient Noise)" --> J["WARN: Mark Flaky Environment<br/>Allow Merge + Log Metric"]
    I -- "Retry Also Exceeds +15% p95<br/>(Confirmed Regression)" --> K["FAIL PR Gate & Post Diff Comment<br/>(p95 Delta + Top Offending Endpoint)"]
    K --> L["Nightly Scheduled Job:<br/>Full Stress + 15-min Endurance Soak"]
```

### 5.2 Decision Rules & Regression Detection Logic
1. **Commit Filter (When to Run):** Trigger PR performance checks only when changed paths match `backend/**`, `package*.json`, or DB schema/PRAGMA settings; skip pure UI text/CSS/docs commits. Run full Stress/Spike/Endurance suites on a **nightly schedule** against `main`.
2. **Warm-up Exclusion:** Discard the first 30 seconds of samples (ramp-up & JIT/SQLite page-cache warm-up) before calculating `p95`.
3. **Regression Threshold:** Flag a regression if any endpoint's `p95` increases by **> 15% AND > 10 ms absolute** compared to the rolling median of the last 5 successful `main` runs (preventing trivial `3 ms → 4 ms` noise from triggering alerts), OR if non-lockout error rate exceeds `0.1%`.
4. **Confirmation Retry:** Automatically re-run once on isolated hardware before blocking a PR to filter out cloud noisy-neighbor spikes.

### 5.3 Trade-offs Analysis (Cost vs. False Alarms vs. Coverage)

| Dimension | Aggressive Strategy (Run Full Suite on Every Commit) | Proposed Risk-Aware Tiered Strategy | Practical Trade-off |
| :--- | :--- | :--- | :--- |
| **Compute & Time Cost** | High: 15–20 min per PR on dedicated bare-metal/pinned runners (`$200–$500/month` at scale) + slow developer feedback loop. | **Low–Moderate:** 3-min smoke-load only on backend PRs (~70% fewer runs); 15-min soak runs once nightly. | Sacrifices immediate detection of slow memory leaks on PRs, deferring soak leaks to nightly builds (acceptable trade-off for fast PR velocity). |
| **False Alarms (Flakiness)** | High on shared CI runners (GitHub-hosted VMs suffer 20–40% CPU/Disk steal jitter, breaking tight `p95` thresholds). | **Low:** Requires both relative (`+15%`) AND absolute (`+10 ms`) breach + 1 confirmation retry + pinned runner spec. | Confirmation retry doubles runner minutes on real regressions, and `+15%` tolerance may allow gradual "death by a thousand cuts" (+5% per PR) unless the rolling baseline is anchored against the last release tag monthly. |
| **Environment Parity** | Shared VMs mask disk-bound SQLite bottlenecks or exaggerate them unpredictably. | Self-hosted pinned runner (or containerized fixed CPU/IOPS quota) yields reproducible `p95` trends. | Fixed-quota runner has upfront ops maintenance cost, but without stable I/O baselines, automated `p95` regression gates generate too many false alarms and developers learn to ignore them. |

---

## 6. Reusable Agent Skill & Summary of Deliverables

To make this entire methodology reusable on additional EShop endpoints (`User Profile`, `Products`, `Orders`, etc.), we built a dedicated Agent Skill:
- **Skill Definition:** [.agents/skills/performance-testing-eshop/SKILL.md](../.agents/skills/performance-testing-eshop/SKILL.md)
- **Bundled Ground-Truth JTL Analyzer:** [.agents/skills/performance-testing-eshop/scripts/analyze_jtl.py](../.agents/skills/performance-testing-eshop/scripts/analyze_jtl.py)

The skill enforces the 6-step workflow (API inspection → self-cleaning CSV + JMX generation → lockout reset protocol → ground-truth `.jtl` analysis → AI misinterpretation & feasibility audit → CI/CD CPT gate design), ensuring future endpoint tests never rely on unverified AI metric estimates.
