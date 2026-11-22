---
name: performance-testing-eshop
description: Design, execute, verify, and analyze JMeter performance tests (Load, Stress, Spike, and Endurance) against EShop backend REST APIs across Auth-heavy, Read-heavy, and Transactional endpoint groups. Use when generating data-driven JMX plans, running non-GUI JMeter tests with HTML reports, auditing raw .jtl logs to catch AI misinterpretations, evaluating optimization feasibility on Node.js + Express + SQLite, or proposing continuous performance testing gates.
---

# EShop Performance Testing & JTL Audit Skill (HW05)

Use this skill to execute a disciplined, AI-first + human-verified performance-testing workflow on any EShop backend endpoint group (`http://localhost:3000`).

## Scope & Guardrails

1. **Oracle & Non-Destructive Scope:** Follow `README.md` (FR/SEC) and `api_specification.md` as the test oracle. Do **not** patch intentional EShop backend bugs unless explicitly asked.
2. **Three Endpoint Groups in One E2E Workflow:** Every test plan suite must exercise a single end-to-end flow covering:
   - **Auth-heavy** (e.g., `POST /api/login`, accounting for `login_attempts` / lockout behavior),
   - **Read-heavy** (e.g., `GET /api/categories`, `GET /api/products`, `GET /api/users/me`),
   - **Transactional** (e.g., `POST/PUT/DELETE /api/categories`, `POST /api/checkout`, `PUT /api/users/me`).
3. **Self-Cleaning / Safe State:** Prefer idempotent writes or Create → Update → Delete cleanup within each iteration so 10–15 minute Endurance tests do not bloat SQLite tables.
4. **Distinct Report Views (No Repeats):** Assign 3 strictly different JMeter Listeners across Load, Stress, and Spike (`Summary Report`, `Aggregate Report`, `View Results Tree`).
5. **Naming Convention:** Name plans `{StudentID}_{ScenarioType}_{YYYYMMDD}.jmx`.
6. **Zero Fabricated Metrics:** Always compute ground-truth statistics directly from raw `.jtl` files using `scripts/analyze_jtl.py` before writing reports or auditing AI commentary.

---

## Step-by-Step Workflow

### Step 1 — Workflow Mapping & CSV Parameterization
1. Inspect `backend/server.js` and `backend/database.js` for the target endpoint group to verify:
   - Exact HTTP methods, JSON payloads, response keys (`$.token`, `$.id`), and status codes.
   - Constraints (`UNIQUE` columns, `authenticateToken` middleware, lockout thresholds).
2. Create CSV data files under `hw05/data/`:
   - Valid credentials CSV for Load & Endurance baseline.
   - Mixed credentials CSV (e.g., 90% valid + 10% invalid on a secondary account such as `test@eshop.com`) for Stress & Spike so account-lockout behavior is exercised without blocking valid load.
   - Domain payload CSV (≥ 20 rows, UTF-8) for transactional requests.

### Step 2 — Generate 4 JMeter 5.6.3 Test Plans
Generate `.jmx` files with:
- `HTTP Request Defaults` (`localhost:3000`, UTF-8, connect timeout `5000ms`, response timeout `10000ms`).
- `CSVDataSet` (`ignoreFirstLine=true`, `recycle=true`, `shareMode=shareMode.all`).
- `ResponseAssertion` on **both** HTTP status code (`200`) and response payload keyword on every sampler.
- `JSONPostProcessor` extracting dynamic IDs/tokens with safe defaults (`NO_TOKEN`, `0`) + `IfController` guards so failed logins or creates do not cascade invalid `PUT`/`DELETE` calls.
- Scenario profiles:
  - **Load:** 20 VUs, 30s ramp-up, 120s duration, Uniform Random Timer `500–1500ms`, Listener: `Summary Report`.
  - **Stress:** 120 VUs, 60s ramp-up, 150s duration, Uniform Random Timer `200–500ms`, Listener: `Aggregate Report`.
  - **Spike:** 150 VUs, 5s ramp-up, 60s duration, Constant Timer `100ms`, Listener: `View Results Tree`.
  - **Endurance:** 40 VUs, 30s ramp-up, 600s duration (10 min), Uniform Random Timer `500–1000ms`, Listener: `Response Time Graph`.

### Step 3 — Smoke Test, Execute & Reset Lockout Between Runs
1. Start backend (`cd backend && node server.js`). Note that restarting `node server.js` automatically drops and reseeds `database.sqlite`, cleanly resetting `login_attempts` and `locked_until` between Stress and Spike.
2. Execute each scenario while capturing Resource Monitor (`Task Manager` / `htop` showing `node.exe` CPU, Memory, Disk) in the same frame as JMeter:
   ```powershell
   jmeter.bat -n -t <plan.jmx> -l <raw.jtl> -e -o <html_dir>
   ```
   Or convert GUI-recorded `.jtl` files to HTML dashboards via:
   ```powershell
   jmeter.bat -g <raw.jtl> -o <html_dir>
   ```

### Step 4 — Ground-Truth JTL Verification & AI Misinterpretation Hunt
Run the bundled analyzer script on all raw `.jtl` files:
```powershell
python .agents/skills/performance-testing-eshop/scripts/analyze_jtl.py hw05/results/*.jtl
```
Compare any AI-generated log interpretation against the script's exact raw `.jtl` numbers to flag:
- Misread percentiles (`p95`/`p99` vs `mean`/`median`) or miscalculated error rates.
- Confusing intentional `401/403` lockout probe responses with `5xx` server crashes.
- Misattributing latency spikes to CPU saturation when Task Manager proves low Node.js CPU (`< 5%`) and high Disk I/O (`> 50%`) from SQLite synchronous disk commits.

### Step 5 — Feasibility Audit of AI Optimization Proposals
Classify every AI-proposed optimization against EShop's actual architecture (`Node.js` + `Express` + embedded `sqlite3` file DB):
- **Feasible:** Enable SQLite WAL mode (`PRAGMA journal_mode=WAL;`), configure `PRAGMA busy_timeout=5000;` and `PRAGMA synchronous=NORMAL;`, add index on `users(email)` (currently unindexed in `database.js`), add Express response caching for read-heavy `GET /api/categories` and `GET /api/products`.
- **Hallucinated / Unsuitable:** Database connection pooling (e.g., PgBouncer / HikariCP / pool size 50 — SQLite is an in-process single-writer file DB where multiple write connections increase `SQLITE_BUSY` contention), horizontal multi-node autoscaling sharing a local `database.sqlite` file without migrating to a client-server RDBMS, or adding composite indexes on columns not queried in the tested workflow.

### Step 6 — Continuous Performance Testing Proposal & Reporting
- Draft a CI/CD performance gate workflow (commit watcher → path/risk filter → ephemeral SUT + smoke load test → `p95` regression check against rolling baseline → PR gate/alert) with a Mermaid flowchart and trade-off analysis (runner cost vs. flaky false alarms).
- Compile `main-report.md/.pdf`, `bug-report.md/.pdf`, `AI-audit-report.md/.pdf`, `AI-critique.md/.pdf` (strictly 200–300 words), `README.md`, and `git-log.txt`.
