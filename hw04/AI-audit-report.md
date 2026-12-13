# AI Audit Report — HW04 Automation Testing (Mandatory Appendix)

**Declaration:** I use AI tools for the following tasks, including planning the HW04 Playwright automation roadmap, scaffolding the multi-browser Playwright configuration and custom student-stamped HTML reporter, generating initial data-driven JSON test datasets and Playwright test scripts for `FR-02`, `FR-08`, and `FR-13`, authoring the reusable `playwright-automation-eshop` Agent Skill, creating GitHub Issues from verified Playwright failures, and compiling the final Markdown/PDF reports.

---

## Summary of Tools Used
- **AI Tool:** Antigravity Agentic AI Assistant (Google DeepMind — Gemini model)
- **Automation & Reporting Tools:** Playwright `1.52` (Chromium, Firefox, WebKit), TypeScript, Playwright HTML Reporter + custom `StampHtmlReporter`
- **Bloom-AI Level Targeted:** **G9.2 (Apply)**, **G9.3 (Analyse)**, **G9.4 (Collaborate with AI)**
- **Student:** Hoàng Ngọc (`23120146`)

---

## Interaction Log

### Interaction #1 — HW04 Requirements Overview
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 00:45`
- **Your prompt:**
  > tổng quan những thứ cần làm trong hw4
- **The AI output:**
  > Read `2026.HW04.Automation Testing_En.pdf` and summarized all grading criteria (Task 1: 75 pts across 3 HW02 web features, ≥12 data-driven TCs/feature, ≥3 assertion patterns, ≥3 browsers / ≥9 browser runs, stamped HTML report `Run by: {StudentID}` + ISO timestamp; Task 2: 15 pts demo video ≥5 min Vietnamese; Agent Skill: 10 pts + demo video; mandatory AI Audit Report, 200–300 word AI Critique, ≥8 `.spec.ts` Git commits, and Moodle `.zip` checklist).
- **Human review & refinements:** Verified all requirements directly against the official PDF and confirmed Pool D (`FR-15 Mobile`) must be excluded.

### Interaction #2 — Cross-Browser Capability Check & Step-by-Step Plan
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 01:25 – 01:49`
- **Your prompt:**
  > playwright có hỗ trợ chạy đa trình duyệt không
  > bạn thử hướng dẫn từng bước làm cho hw04 này đi
  > Cho tôi kế hoạch này vào file .md, 3 feature bạn lấy trong hw2 tôi đã làm
- **The AI output:**
  > Confirmed Playwright natively supports Chromium, Firefox, and WebKit via `projects` in `playwright.config.ts`. Inspected branch `feature/login+account-lockout` (`report/main-report.md`) to identify the exact 3 web features from HW02 (`FR-02`, `FR-08`, `FR-13`) and generated `docs/HW04-ke-hoach-thuc-hien.md` with an 8-step plan and commit strategy.
- **Human review & refinements:** Checked that HW02 only had 9 TCs for `FR-08` and 7 TCs for `FR-13`, so planned explicit test case supplementation to exceed ≥12 TCs/feature.

### Interaction #3 — Playwright Framework Scaffolding & Cleanup (Step 2)
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 01:53 – 02:01`
- **Your prompt:**
  > Làm cho tôi bước 2 Bước 2: Khởi tạo khung Playwright (Data-driven + Multi-browser + Custom HTML Report)
  > bạn loại bỏ các folder nào thừa hoặc không sử dụng trong automation/
- **The AI output:**
  > Created `automation/package.json`, `tsconfig.json`, `playwright.config.ts` (3 browser engines + `workers: 1`), `utils/config.ts`, `utils/dataLoader.ts`, and `reporters/stamp-html-reporter.ts` injecting `Run by: 23120146` and ISO timestamp into HTML report title and top banner. Installed browsers, verified with 3-browser smoke run, and removed unused folders/temp logs (`test-results`, `reports`, empty `pages`, `debug.log`).
- **Human review & refinements:** Verified `npx tsc --noEmit` passed with 0 errors and checked the stamped `index.html` header visually.

### Interaction #4 — Initial AI-Generated Data-Driven Datasets & Scripts (Step 3.1–3.4)
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 02:03`
- **Your prompt:**
  > Chuyển sang bước 3, sinh và làm 4 bước đầu trước khi human fix
- **The AI output:**
  > Inspected `README.md` and React source (`Login.jsx`, `Checkout.jsx`, `Home.jsx`, `Cart.jsx`, `frontend-admin/src/App.jsx`), generated 12 data-driven TCs per feature (`fr02-login.json`, `fr08-checkout.json`, `fr13-dashboard.json`) and initial scripts (`fr02-login.spec.ts`, `fr08-checkout.spec.ts`, `fr13-dashboard.spec.ts`), committed them separately (`26e71ce`, `5dbe149`, `5cc8056`), and executed 108 runs across 3 browsers (69 Passed / 39 Failed).
- **Human review & refinements (Critical Manual Audit):** Reviewed the 39 raw failures and identified 4 AI script defects (wrong HTTP `201` assumption on `/api/register` and `/api/checkout`, Chromium dialog race condition in `TC-FR08-05`, hardcoded `waitForTimeout(500)`, and brittle CSS positional selectors). Manually extracted 3 Page Object classes (`LoginPage.ts`, `CheckoutPage.ts`, `AdminDashboardPage.ts`), fixed synchronous dialog deadlocks across browsers (`1a582d2`, `7a0b94a`, `5619c71`, `87f5088`), and added +3 edge/security TCs per feature (`be79cd9`, `e9886c3`, `56320fc`, reaching 15 TCs/feature and 9 `.spec.ts` commits).

### Interaction #5 — Post-Fix Audit, Full 135-Run Execution & GitHub Sync
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 02:40 – 16:03`
- **Your prompt:**
  > Tôi đã chỉnh sửa và fix, bạn tổng hợp lại và kiểm tra tôi còn thiếu gì không
  > Tôi đã bổ sung edge case cho 3 feature, mỗi feature +3 tc,bạn kiểm tra xem kết quả đã ổn chưa
  > chạy lại full một lần, cập nhật toàn bộ report
  > Commit automation/reports/ (và cập nhật "pages/**/*.ts" trong tsconfig.json) rồi push lên GitHub public repo.
- **The AI output:**
  > Audited all human fixes and commit counts (confirmed 9 commits touching `.spec.ts`), executed the full 45 TC × 3 browser = 135-run suite on a freshly seeded DB (94 Passed / 41 Failed, 0 script bugs/flaky tests), updated `tsconfig.json`, and pushed `automation/reports/` to `feat/hw04`.
- **Human review & refinements:** Verified the `TC-FR13-04` Chromium vs Firefox/WebKit difference (0 seeded delivered orders on Chromium vs 1 created delivered order on Firefox/WebKit) and confirmed every remaining failure maps to a real SUT bug.

### Interaction #6 — Agent Skill, Bug Report, GitHub Issues & Final Submission Docs
- **Name of the AI tool:** Antigravity (Gemini)
- **Date and time:** `2026-12-13 16:10 – 16:25`
- **Your prompt:**
  > Bạn tạo cho tôi agent skill cho hw04 sau đó tổng hợp những gì bạn viết trong agent skill
  > lập Bug Report + GitHub Issues trước
  > chuyển sang viết Main Report + AI Audit Report + AI Critique (200–300 từ) + README.md + xuất PDF & git-commit-log.txt
- **The AI output:**
  > Created reusable `.agents/skills/playwright-automation-eshop/SKILL.md`, mapped Playwright failure screenshots to 12 unique SUT bugs, created live GitHub Issues `#313`–`#324` with embedded screenshots, captured live GitHub Issue page screenshots, and compiled `hw04/bug-report.md`, `hw04/main-report.md`, `hw04/AI-audit-report.md`, `hw04/AI-critique.md`, `hw04/README.md`, PDF exports, and `hw04/git-commit-log.txt`.
- **Human review & refinements:** Verified all 12 GitHub Issue links, checked exact AI Critique word count (200–300 words), reviewed PDFs, and recorded the demo videos personally.
