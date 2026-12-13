# Hồ Sơ Nộp Bài HW04 — Automation Testing (`23120146`)

- **Sinh viên thực hiện:** Hoàng Ngọc
- **MSSV:** `23120146`
- **Bài tập:** `HW04-AI` — Automation Testing (Playwright Multi-browser & Data-driven)
- **Kho lưu trữ GitHub Public:** https://github.com/Taylor3691/eshop-sut/tree/feat/hw04
- **Trang GitHub Issues (12 Bugs `#313`–`#324`):** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW04%5D
- **Video Demo Task 2 (Unlisted YouTube, ≥ 5 phút, tiếng Việt):** `[CHÈN_LINK_YOUTUBE_DEMO_TASK2_TẠI_ĐÂY]`
- **Video Demo Agent Skill (YouTube):** `[CHÈN_LINK_YOUTUBE_DEMO_SKILL_TẠI_ĐÂY]`

---

## 1. Bảng Tự Chấm Điểm (Assessment Template)

| No. | Criteria | Grade | Self-Assessed Grade |
| :---: | :--- | :---: | :---: |
| **1** | Task 1 - Feature A (`FR-02`: Login & Account Lockout — 15 data-driven TCs, POM, 3 browsers, 6 bugs `#313`–`#318`) | 25 | **24** |
| **1** | Task 1 - Feature B (`FR-08`: Checkout — 15 data-driven TCs, POM, 3 browsers, 4 bugs `#319`–`#322`) | 25 | **24** |
| **1** | Task 1 - Feature C (`FR-13`: Admin Dashboard — 15 data-driven TCs, POM, 3 browsers, 2 bugs `#323`–`#324`) | 25 | **24** |
| **2** | Task 2 — Demo video (Unlisted YouTube ≥ 5 phút, thuyết minh tiếng Việt, xác thực `whoami`/`hostname` hoặc face-cam) | 15 | **15** |
| **3** | Agent Skills (`.agents/skills/playwright-automation-eshop/SKILL.md` + video demo end-to-end) | 10 | **9** |
| | **Total** | **100** | **96** |

> **Tên file nộp Moodle đề xuất:** `23120146_HW04_AI_Automation_096.zip`

---

## 2. Báo Cáo Tóm Tắt Kiểm Thử (Test Summary Report)

- **Số lượng tính năng Web (từ HW02, Pools A–C):** **3 features** (`FR-02`, `FR-08`, `FR-13`)
- **Tổng số test cases đã tự động hóa (Data-driven `.json`):** **45 TCs** (`15 / feature`, vượt mức tối thiểu ≥ 12)
- **Số trình duyệt thực thi:** **3 browsers** (`Chromium`, `Firefox`, `WebKit`) → **9 browser runs** (`3 features × 3 browsers`)
- **Tổng số lượt test case đã thực thi:** **135 executions** (`45 TCs × 3 browsers`)
  - **Passed:** **94**
  - **Failed (100% lỗi thật của SUT so với Oracle `README.md`, 0 lỗi script/flaky):** **41** *(14 ca Fail duy nhất)*
- **Tổng số Bug thật báo cáo (Markdown + GitHub Issues `#313`–`#324`):** **12 bugs**
- **Số Git commits chỉnh sửa file `.spec.ts`:** **9 commits** (vượt mức tối thiểu ≥ 8 commits)
- **HTML Report Stamp:** `Run by: 23120146 | 2026-12-12T19:55:15.932Z`

| Feature (Pool) | Automated TCs | Executed (3 Browsers) | Passed | Failed | Browser Runs | Genuine Bugs Reported |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **FR-02** — Login & Account Lockout (Pool A) | 15 | 45 | 24 | 21 | 3 | 6 (`#313`–`#318`) |
| **FR-08** — Checkout (Pool B) | 15 | 45 | 33 | 12 | 3 | 4 (`#319`–`#322`) |
| **FR-13** — Admin Dashboard (Pool C) | 15 | 45 | 37 | 8 | 3 | 2 (`#323`–`#324`) |
| **Tổng cộng** | **45** | **135** | **94** | **41** | **9** | **12 Bugs** |

---

## 3. Danh mục Tài liệu trong Gói Nộp Bài (`hw04/`)

- **Báo cáo chính (Markdown + PDF):** `hw04/main-report.md`, `hw04/main-report.pdf`
- **Báo cáo lỗi & Ảnh chụp GitHub Issues (Markdown + PDF):** `hw04/bug-report.md`, `hw04/bug-report.pdf`, `hw04/screenshots/github-issues/` (13 PNGs), `hw04/screenshots/bugs/` (12 PNGs)
- **Phụ lục AI bắt buộc (Markdown + PDF):** `hw04/AI-audit-report.md`, `hw04/AI-audit-report.pdf`, `hw04/AI-critique.md`, `hw04/AI-critique.pdf`
- **Lịch sử Git Commit:** `hw04/git-commit-log.txt`
- **Báo cáo HTML đa trình duyệt (Playwright):** `automation/reports/html-report/index.html`
- **Mã nguồn Automation, Data & Page Objects:** `automation/data/`, `automation/pages/`, `automation/tests/`, `automation/reporters/`, `automation/playwright.config.ts`
- **Agent Skill:** `.agents/skills/playwright-automation-eshop/SKILL.md`
