# AI Audit Report (Mandatory Appendix — HW05)

**Declaration:** I use AI tools for the following tasks: understanding HW05 requirements, selecting a non-duplicated end-to-end backend workflow, generating data-driven CSV files and Apache JMeter `.jmx` test plans (Load, Stress, Spike, Endurance), troubleshooting JMeter GUI/CLI execution and HTML report generation, performing initial AI log analysis on raw `.jtl` files (followed by human misinterpretation hunting and feasibility verification), drafting the Continuous Performance Testing proposal, and building a reusable Agent Skill.

---

## Summary of Tools Used

- **Primary AI Assistant:** Antigravity (Gemini) — interactive workspace assistant for requirement analysis, JMX/CSV generation, scripting, ground-truth verification, and report structuring.
- **Secondary AI Analyst (Task 2 Misinterpretation Hunt):** Gemini Flash-Lite subagent (`Initial AI Log Analyst`) — prompted on truncated raw `.jtl` excerpts without access to `statistics.json`, `backend/server.js`, or Task Manager screenshots to produce an unedited AI analysis for human review.
- **Performance Testing Tool:** Apache JMeter `5.6.3` (OpenJDK `21.0.11`).
- **Resource Monitor & Hardware Tool:** Windows 11 Task Manager (`Processes` view filtered on `node.js`), `dxdiag`, OBS Studio.
- **Bloom-AI Levels Demonstrated:** `G9.2 (Apply)`, `G9.3 (Analyse)`, `G9.4 (Collaborate)`, `G9.6 (Disrupt)`.

---

## Interaction Log

### Interaction #1 — HW05 Requirements Breakdown
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-11-22 01:55`
- **Your prompt:**
  > Bạn giải thích HW05 tôi cần phải làm những gì
- **The AI output:**
  > Read `2026.HW05.Performance Testing_En.pdf`, `README.md`, and `api_specification.md`. Produced a structured Vietnamese summary covering scope selection (3 endpoint groups), Task 1 (Load/Stress/Spike/Endurance, CSV data-driven, 3 distinct listeners, resource monitoring, dxdiag, ≥6-min video), Task 2 (AI analysis + misinterpretation hunt + optimization feasibility), Task 3 (Continuous Performance Testing + flowchart + trade-offs), Agent Skill (10 points), Anti-AI-Cheat constraints, and Moodle `.zip` checklist.
- **Human review & refinements:** Verified all deadlines, scoring weights (30/20/20/10/10/10), and teammate workflow conflicts before choosing scope.

---

### Interaction #2 — Non-Duplicated End-to-End Workflow Selection
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-11-22 04:11`
- **Your prompt:**
  > Đăng nhập → Tìm kiếm sản phẩm → Xem chi tiết sản phẩm → Thêm vào giỏ hàng → Thanh toán
  > Đăng nhập → Lịch sử đơn hàng → Chọn đơn hàng → Hủy đơn hàng → Kiểm tra status → Đăng xuất
  > Đăng nhập → Lấy danh sách sản phẩm → Thêm sản phẩm vào giỏ → Thanh toán → Kiểm tra đơn hàng
  > Đăng nhập → Xem chi tiết sản phẩm → Thêm vào giỏ → Áp mã giảm giá → Thanh toán
  > Đây là các luồng bạn tôi, bạn thiết kế cho tôi luồng nào mà đáp ứng yêu cầu nhưng dễ thực hiện, dễ làm không tốn nhiều thời gian
- **The AI output:**
  > Audited `backend/server.js` and `backend/database.js` and proposed 2 non-overlapping workflows: Option 1 (Admin Category CRUD: `POST /api/login` → `GET /api/categories` + `GET /api/products` → `POST/PUT/DELETE /api/categories`) and Option 2 (User Profile Update). Highlighted Option 1's self-cleaning CRUD design, absence of `UNIQUE` collisions on `categories.name`, JWT enforcement on writes, and observable backend defects (`FR-02`, `FR-12`).
- **Human review & refinements:** Selected Option 1 with Apache JMeter (`23120146`, date `20261122`, local JMeter at `D:\Tools\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat`).

---

### Interaction #3 — Step-by-Step Generation of CSV Data & 4 JMeter Test Plans
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-11-22 04:17`
- **Your prompt:**
  > tôi chọn phương án 1, sử dụng jmeter
  > 1. mssv 23120146 và chọn ngày thật
  > 2. tui đã tải jmeter và để trong D/tools/apache-mêtr
  > 3. ổn
- **The AI output:**
  > Generated `hw05/data/users_load.csv`, `hw05/data/users_stress.csv` (90% valid admin + 10% invalid `test@eshop.com` lockout probe), `hw05/data/categories.csv` (25 Vietnamese entries), 4 JMeter 5.6.3 plans (`23120146_Load_20261122.jmx`, `23120146_Stress_20261122.jmx`, `23120146_Spike_20261122.jmx`, `23120146_Endurance_20261122.jmx`) with distinct Listeners (`Summary Report`, `Aggregate Report`, `View Results Tree`, `Response Time Graph`), and `hw05/run-scenario.ps1`. Verified via 8-second JMeter CLI smoke test (`16/16 passed`, `0% error`).
- **Human review & refinements:** Discovered during GUI execution (`12:04–12:14`) that the AI had disabled Endurance's `Response Time Graph` listener (`enabled="false"`) and left Listener `Filename` empty, causing the first 10-minute GUI run to discard output. Corrected `enabled="true"`, supplied explicit `.jtl` output paths before GUI runs, fixed minor XML spacing (`<code >`), and verified all 4 scenarios on real local hardware (`MSI`).

---

### Interaction #4 — JMeter GUI Execution, HTML Report Troubleshooting & Verification
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-11-22 12:02 – 20:49`
- **Your prompt:**
  > [Multiple iterative troubleshooting prompts covering JMeter GUI log review, enabling live GUI results, `Tools → Generate HTML report` dialog error on Windows, Task Manager + JMeter side-by-side recording layout, screenshot timing per scenario, and validating each generated `.jtl` file for Load, Stress, Spike, and Endurance.]
- **The AI output:**
  > Diagnosed why GUI runs lacked saved output, created `hw05/jtl-to-html.ps1` to bypass JMeter 5.6.3 GUI's HTML-generator hang on Windows, verified exact raw `.jtl` metrics after each run (`Load`: 2,062 req / 0% err; `Stress`: 16,389 req / 1.78% lockout err; `Spike`: 11,432 req / 1.80% lockout err; `Endurance`: 30,197 req / 0% err / 50.43 RPS), normalized filenames (`23120146_Stress_20261122.jtl`, `dxdiag.png`, `spike.png`), and generated all 4 HTML report folders.
- **Human review & refinements:** Executed all 4 scenarios live on `MSI`, restarted `node server.js` between runs to reset account lockout, captured side-by-side Task Manager + JMeter screenshots and `dxdiag`, and recorded OBS screen footage for the Vietnamese-narrated demo video.

---

### Interaction #5 — Task 2 Raw AI Log Analysis (Unedited Baseline for Misinterpretation Hunt)
- **Name of the AI tool:** Gemini Flash-Lite (`Initial AI Log Analyst` subagent)
- **Date and time:** `2026-11-22 21:05`
- **Your prompt:**
  > You are acting as an AI performance-testing assistant helping a student analyze JMeter .jtl log files for an e-commerce REST API backend. Read ONLY the first 100 lines and last 50 lines of each of these three raw .jtl files (Load, Stress, Spike) and provide: (1) sample counts, throughput, error rate and root cause, mean and p95 latency, bottleneck diagnosis; (2) suggested SLA thresholds; (3) top 6 backend optimization recommendations.
- **The AI output:**
  > Estimated Stress at `~18,141` requests (`120.9 RPS`, `~0.5%` errors) and Spike at `~12,668` requests (`211.1 RPS`, `~0.3%` errors, `p95 ~620–650 ms`). Attributed `401/403` errors to *"database lock contention, token race conditions, and SQLite connection pool exhaustion"*. Proposed 6 optimizations: SQLite WAL + connection pooling, Redis/LRU caching, DB indexes (`email`, `category_id`), async JWT signing, batched transactions, and Node.js clustering / PM2.
- **Human review & refinements:** Audited every claim against `analyze_jtl.py`, `statistics.json`, `backend/server.js`, `backend/database.js`, and `screenshots/stress.png`. Exposed **5 major metric/root-cause misinterpretations** (overcounting samples by ~10.8%, underestimating error rates by 3.5×–6×, missing `465–495 ms` of Spike `p95`, misdiagnosing intentional `401/403` lockout probes as concurrency crashes, and inventing a non-existent SQLite connection pool) and classified each of the 6 optimization proposals into **Feasible** vs. **Hallucinated**.

---

### Interaction #6 — Agent Skill, Bug Reports, Continuous Performance Testing Proposal & Report Assembly
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-11-22 21:05 – 21:15`
- **Your prompt:**
  > Tôi đã update screenshot [proceeding with Task 2 audit, Task 3 proposal, Agent Skill creation, bug reports, and full HW05 documentation package].
- **The AI output:**
  > Extracted exact CPU/RAM/Disk readings from all 5 screenshots (`dxdiag.png`, `load.png`, `stress.png`, `spike.png`, `endurance.png`), created the reusable Agent Skill (`.agents/skills/performance-testing-eshop/SKILL.md` + `scripts/analyze_jtl.py`), drafted `hw05/bug-report.md` (3 verified bugs), `hw05/main-report.md` (including Mermaid flowchart and trade-offs for Task 3), `hw05/AI-audit-report.md`, `hw05/AI-critique.md`, and `hw05/README.md`.
- **Human review & refinements:** Reviewed all tables against JMeter HTML `statistics.json` and raw `.jtl` line numbers, verified AI Critique word count (`200–300` words), created GitHub Issues with screenshots, linked YouTube demo videos, and verified final Moodle `.zip` completeness.
