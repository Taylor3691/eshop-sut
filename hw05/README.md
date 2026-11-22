# HW05 — Performance Testing Submission (`23120146`)

- **Student ID:** `23120146`
- **Exercise:** `HW05-AI` — Performance Testing (EShop Backend API)
- **Public GitHub Repository:** `https://github.com/Taylor3691/eshop-sut/tree/hw05/ngoc/hw05`
- **Main Demo Video (Unlisted YouTube, ≥ 6 min):** `[INSERT_YOUTUBE_DEMO_LINK_HERE]`
- **Agent Skill Demo Video (YouTube):** `[INSERT_AGENT_SKILL_YOUTUBE_LINK_HERE]`

---

## 1. Test Summary Report

- **Target End-to-End Workflow (Admin Category CRUD — non-duplicated within group):**
  - **Auth-heavy:** `POST /api/login` (with JWT issuance & account-lockout probe in Stress/Spike)
  - **Read-heavy:** `GET /api/categories`, `GET /api/products`
  - **Transactional:** `POST /api/categories` → `PUT /api/categories/:id` → `DELETE /api/categories/:id` (self-cleaning CRUD)
- **Hardware Under Test:** `MSI` (`Cyborg 14 A13VE`, Intel Core `i7-13620H` 16 CPUs, `16 GB RAM`, Windows 11)
- **Scenarios Executed (Apache JMeter `5.6.3`):**

| Scenario | Test Plan | Distinct Listener | Samples | Duration | Throughput | Error Rate | Overall p95 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Load** | `23120146_Load_20261122.jmx` | Summary Report | `2,062` | `118.81s` | `17.36 RPS` | `0.00%` | `27.0 ms` |
| **Stress** | `23120146_Stress_20261122.jmx` | Aggregate Report | `16,389` | `149.79s` | `109.41 RPS` | `1.78%` *(lockout)* | `1,023.6 ms` |
| **Spike** | `23120146_Spike_20261122.jmx` | View Results Tree | `11,432` | `59.72s` | `191.42 RPS` | `1.80%` *(lockout)* | `1,115.0 ms` |
| **Endurance** | `23120146_Endurance_20261122.jmx` | Response Time Graph | `30,197` | `598.83s` | `50.43 RPS` | `0.00%` | `79.0 ms` |

- **Empirical Hardware Endurance Threshold (10-minute Soak at 40 VUs):**
  - **Maximum Stable Throughput:** **`50.43 RPS`** (steady-state minutes 2–10: `50.7 – 52.5 RPS`, `0.00%` errors, `p95 = 79.0 ms`, `p99 = 180.0 ms`).
  - **Observed Backend Memory Ceiling:** **`~84.9 MB`** (`Node.js JavaScript Runtime` working set; `1.9%` CPU, `0.8 MB/s` Disk, no memory leak).
  - **Saturation Knee:** Beyond `40 VUs`, SQLite rollback-journal disk fsync (`57%` System Disk at `120 VUs`) drives `p95` past `1,000 ms`.
- **Bugs & Performance Issues Reported:** **`3` GitHub Issues** ([#244](https://github.com/Taylor3691/eshop-sut/issues/244) `BUG-PERF-01`: FR-02 lockout `+2`/180s/no-reset bug; [#245](https://github.com/Taylor3691/eshop-sut/issues/245) `BUG-PERF-02`: FR-12/SEC-03 missing admin role check on `/api/categories`; [#246](https://github.com/Taylor3691/eshop-sut/issues/246) `BUG-PERF-03`: SQLite single-writer disk-sync bottleneck causing >35× `p95` slowdown). See [bug-report.md](bug-report.md) & [bug-report.pdf](bug-report.pdf).

---

## 2. Assessment Template (Self-Assessment)

| No. | Criteria | Grade | Self-Assessed Grade |
| :---: | :--- | :---: | :---: |
| **1** | Task 1 — Load testing | 30 | 30 |
| **2** | Task 1 — Stress testing | 20 | 20 |
| **3** | Task 1 — Spike testing | 20 | 20 |
| **4** | Task 2 — AI analysis + misinterpretation hunt (with correct values from raw logs) | 10 | 10 |
| **5** | Task 3 — Continuous Performance Testing proposal (G9.6) | 10 | 10 |
| **6** | Agent Skills | 10 | 10 |
| | **Total** | **100** | **100** |

*(Update self-assessed grade before finalizing the `.zip` filename `<StudentID>_HW05_AI_Performance_<SelfAssessedGrade>.zip` if any item such as the Agent Skill video is omitted.)*

---

## 3. Contents Overview

- `main-report.md` & `main-report.pdf` — Complete Performance Testing Report, Task 2 AI Misinterpretation Hunt & Feasibility Audit, and Task 3 Continuous Performance Testing Proposal.
- `bug-report.md` & `bug-report.pdf` — Detailed bug & performance issue reports with GitHub Issues evidence.
- `AI-audit-report.md` & `AI-audit-report.pdf` — Mandatory AI interaction log appendix.
- `AI-critique.md` & `AI-critique.pdf` — Mandatory 200–300 word AI Critique.
- `test-plans/` — All 4 JMeter `.jmx` test plans (`Load`, `Stress`, `Spike`, `Endurance`).
- `data/` — Data-driven CSV inputs (`users_load.csv`, `users_stress.csv`, `categories.csv`).
- `results/` — All 4 full raw `.jtl` logs and 4 generated JMeter HTML Dashboard folders.
- `screenshots/` — `dxdiag.png`, `load.png`, `stress.png`, `spike.png`, `endurance.png`, and GitHub Issues screenshots.
- `skill/` (and `.agents/skills/performance-testing-eshop/`) — Reusable Agent Skill + `analyze_jtl.py`.
- `git-log.txt` — Full step-by-step Git commit history.
