---
name: playwright-automation-eshop
description: Disciplined AI-first Playwright web automation workflow for EShop SUT (HW04). Use when generating ≥12 data-driven test cases per web feature (Pools A–C) in external JSON/CSV files, building Page Object Models and multi-browser Playwright scripts (Chromium, Firefox, WebKit) with ≥3 distinct assertion patterns, stamping HTML reports with "Run by: {StudentID}" and ISO timestamps, running structured human review & fix passes (selectors, waits, dialog deadlocks, API setup status codes, SQLite state isolation), maintaining ≥8 meaningful .spec.ts Git commits, or triaging genuine SUT bugs into GitHub Issues and Markdown reports.
---

# EShop AI-First Playwright Web Automation Skill (HW04)

Use this skill to design, generate, review, execute, and maintain **data-driven, multi-browser Playwright automation suites** against the EShop web applications (`frontend-web` on port `5173` and `frontend-admin` on port `5174`, backed by `backend` on port `3000`).

---

## 1. Scope & Guardrails

1. **Test Oracle First:** Always treat `README.md` (`FR-01`–`FR-19`, `FR-21`–`FR-24`) as the authoritative test oracle, even when the live EShop implementation behaves differently.
2. **Preserve Intentional SUT Defects:** Never patch `backend/`, `frontend-web/`, or `frontend-admin/` to make failing oracle assertions pass. Keep failing assertions intact and report them as genuine SUT bugs.
3. **Web Pools Only:** Automate 3 web features — one each from **Pool A** (`FR-01`–`FR-06`), **Pool B** (`FR-07`–`FR-11`), and **Pool C** (`FR-12`–`FR-19`). **Pool D (Mobile)** is excluded from web automation.
4. **Disciplined AI-First (No Monolithic Prompt):** Execute the workflow step by step (Data → Initial Script → Commit → Multi-Browser Run → Human Review & Fix → Edge-Case Extension → Full Run & Bug Triage). Never overwrite the initial AI script without committing it first so `git diff` proves real human review.
5. **Strict Data-Driven Rule:** Store all test cases in external `.json` or `.csv` files under `automation/data/` and load them via `automation/utils/dataLoader.ts`. Hardcoded inline test case arrays/objects inside `.spec.ts` files are forbidden.
6. **Anti-AI-Cheat Compliance:**
   - Every Playwright HTML report MUST visibly display **`Run by: {StudentID}`** together with an **ISO timestamp** (via `automation/reporters/stamp-html-reporter.ts` in `<title>` and top banner, plus `metadata` in `playwright.config.ts`).
   - Never fabricate HTML reports, screenshots, GitHub Issues, or demo videos. Always execute Playwright against the running local SUT.

---

## 2. Input Contract

Before starting automation for a feature, confirm:

| Parameter | Description | Example |
| :--- | :--- | :--- |
| `student_id` | Student ID stamped into HTML report | `23120146` |
| `feature_id` | Target `FR-xx` and Pool (`A`, `B`, or `C`) | `FR-02 (Pool A)` |
| `target_app` | Storefront (`http://localhost:5173`) or Admin (`http://localhost:5174`) | `http://localhost:5173` |
| `oracle_source` | Requirement section in `README.md` + existing HW02 TCs | `README.md#fr-02` |
| `min_cases` | Minimum test cases per feature (`>= 12`, recommended `15`) | `15` |

---

## 3. Reusable 5-Step Automation Pipeline

### Step 1 — Spec & DOM Discovery + Data-Driven File Creation
1. Read the feature's functional rules in `README.md` (oracle) and any existing HW02 test cases.
2. Inspect the actual React component DOM (`frontend-web/src/pages/*.jsx` or `frontend-admin/src/App.jsx`) and context providers (`AuthContext.jsx`, `CartContext.jsx`) to verify routes, labels, input types, and client-side state behavior.
3. Author `automation/data/<feature>.json` (or `.csv`) containing **≥ 12 structured test cases** (recommended `15`) covering:
   - **Positive cases:** core happy paths, persistence, UI display.
   - **Negative cases:** invalid inputs, unauthorized/unauthenticated access, empty required fields.
   - **Edge & Oracle cases:** boundary thresholds (e.g., lockout at 2 vs 3 attempts), HTML5 validation, security checks (plaintext password leak, client-tampered totals, RBAC bypass), and state transitions.

### Step 2 — Initial AI Script Generation (≥ 3 Assertion Patterns)
1. Generate `automation/tests/<feature>.spec.ts` consuming `loadJsonData()` or `loadCsvData()`.
2. Enforce **at least 3 distinct assertion patterns** per spec file:
   - **Navigation / URL:** `expect(page).toHaveURL(...)`
   - **Visibility & Text:** `expect(locator).toBeVisible()`, `expect(locator).toContainText(...)`, `expect(locator).toHaveText(...)`
   - **DOM Attributes / Counts / Values:** `expect(locator).toHaveAttribute(...)`, `expect(locator).toHaveCount(...)`, `expect(locator).toHaveValue(...)`
   - **API / Storage / Validity:** `expect(res.status())`, `expect(localStorageToken).toMatch(...)`, `el.checkValidity()`
3. Type-check with `npx tsc --noEmit`.
4. **Commit the initial AI-generated script** before any refactoring:
   ```bash
   git add automation/data/<feature>.json automation/tests/<feature>.spec.ts
   git commit -m "test(<fr>): add initial AI-generated data-driven <feature> automation script"
   ```

### Step 3 — Multi-Browser Execution (≥ 3 Browsers)
1. Ensure `automation/playwright.config.ts` defines 3 browser projects: `chromium`, `firefox`, `webkit` (`workers: 1` to avoid SQLite race conditions across browsers) and attaches `StampHtmlReporter`.
2. Start a clean SUT instance (`node server.js` resets and reseeds `backend/database.sqlite`, plus Vite dev servers on `5173` and `5174`).
3. Execute the feature script across all 3 browsers:
   ```bash
   npx playwright test tests/<feature>.spec.ts
   ```
4. Inspect every failure and classify it into **AI Script Bug** vs **Genuine SUT Defect**.

### Step 4 — Structured Human Review & Fix Pass
Audit the AI-generated script against the **6-Point EShop Playwright Review Checklist**:

1. **API Setup Status Codes:** EShop backend returns HTTP `200` (not `201`) on `POST /api/register` and `POST /api/checkout`. Use `expect([200, 201]).toContain(res.status())` for test setup calls so preconditions do not fail prematurely.
2. **Synchronous `alert()` / `confirm()` Dialog Handling:** Never assert a dialog message right after `.click()` without awaiting the dialog event (race condition on Chromium), and avoid `Promise.all([waitForEvent('dialog'), click()])` deadlocks when synchronous alerts block the click promise. Attach a safe dialog promise listener *before* triggering the click and accept the dialog inside the handler.
3. **Eliminate Hardcoded Waits:** Replace all `page.waitForTimeout(...)` calls with deterministic `page.waitForResponse(...)` or web-first `expect(...).toBeVisible()`.
4. **Extract Page Object Model (POM) & Semantic Selectors:** Replace fragile positional CSS selectors (`form input >> nth=0`, `.bg-red-100`) with a dedicated Page Object in `automation/pages/<Feature>Page.ts` using semantic locators (`getByRole`, `getByPlaceholder`, `getByText`).
5. **Cross-Browser SQLite State Isolation:**
   - Generate unique timestamped emails (`user_${Date.now()}_${Math.random()}@eshop.com`) for lockout/registration tests so Chromium does not lock out Firefox/WebKit.
   - Document stateful DB side effects across browser runs (e.g., seeded DB starts with `0` delivered orders on Chromium, then subsequent orders created during Chromium remain visible to Firefox/WebKit).
6. **Commit the Human-Reviewed Fix** (touching `.spec.ts`):
   ```bash
   git add automation/pages/<Feature>Page.ts automation/tests/<feature>.spec.ts
   git commit -m "fix(<fr>): extract <Feature>Page, stabilize waits/dialogs and fix setup status checks"
   ```
7. Record every AI mistake, the human fix applied, and root cause (*prompt quality*, *model limitation*, or *feature characteristic*) for the Main Report's **Review / Gap Analysis** section and **Demo Video**.

### Step 5 — Edge-Case Extension, Full Run & Bug Triage
1. Add **+3 targeted edge/security cases** per feature (bringing each feature to ~15 TCs) in `automation/data/<feature>.json` + `automation/tests/<feature>.spec.ts`, and commit each feature separately (`test(<fr>): extend edge cases ...`).
2. Verify Git commit history has **≥ 8 meaningful commits touching `automation/tests/*.spec.ts`**:
   ```powershell
   git log --oneline -- "automation/tests/*.spec.ts"
   ```
3. Restart `backend/server.js` for a clean DB, run the full multi-browser suite (`npx playwright test`), and verify:
   - All 3 features × 3 browsers = **≥ 9 browser runs**.
   - `automation/reports/html-report/index.html` visibly displays `Run by: {StudentID}` and an ISO timestamp.
   - Zero script bugs / zero flaky failures; all remaining failures correspond 1-to-1 with genuine SUT defects.
4. For each genuine SUT defect:
   - Log a structured bug entry in the Markdown **Bug Report**.
   - Create a **GitHub Issue** on the public repository with reproduction steps, Expected (oracle) vs Actual, and an attached screenshot.
5. Commit `automation/reports/` and push to the public GitHub repository, then export `git-commit-log.txt`:
   ```powershell
   git log --stat --pretty=fuller > git-commit-log.txt
   ```

---

## 4. Verification & Delivery Checklist

- [ ] `npx tsc --noEmit` exits with code `0` (with `"pages/**/*.ts"` included in `tsconfig.json`).
- [ ] Each of the 3 web features has **≥ 12 data-driven TCs** stored in external `.json`/`.csv` files.
- [ ] Each `.spec.ts` uses **≥ 3 distinct assertion patterns** and clean Page Objects.
- [ ] Full suite executed on **3 browsers** (`chromium`, `firefox`, `webkit` → **≥ 9 browser runs**).
- [ ] HTML report visibly renders **`Run by: {StudentID}`** + **ISO timestamp**.
- [ ] Public GitHub repository has **≥ 8 commits** modifying `.spec.ts` files, plus scripts, data files, HTML reports, and GitHub Issues with screenshots.
- [ ] Submission `.zip` includes: Main Report (`.md` + `.pdf`), Bug Report + GitHub Issue screenshots, AI Audit Report + AI Critique (200–300 words, `.md` + `.pdf`), HTML reports, `git-commit-log.txt`, `README.md` (Assessment Template + Test Summary), Task 2 Demo Video link (Unlisted YouTube, ≥ 5 min, Vietnamese, face-cam or `whoami`+`hostname`), and Agent Skill + Skill Demo Video link.
