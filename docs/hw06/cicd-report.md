# HW06 — CI/CD Integration Report (GitHub Actions + Newman)

> **MSSV (`X-Student-Id`):** `23120146`
> **Repository GitHub Public:** `https://github.com/Taylor3691/eshop-sut`
> **Workflow File:** [.github/workflows/api-tests.yml](file:///d:/Projects/eshop-sut/.github/workflows/api-tests.yml)
> **Collections CI:**
> - Run 1 (All-Passing): [ci-smoke-all-pass.postman_collection.json](file:///d:/Projects/eshop-sut/hw06/postman/ci-smoke-all-pass.postman_collection.json) (12 requests / 12 assertions)
> - Run 2 (1 Failing Case): [ci-single-fail.postman_collection.json](file:///d:/Projects/eshop-sut/hw06/postman/ci-single-fail.postman_collection.json) (13 requests / 13 assertions — fail đúng 1 case `BUG-FR03-01`)

---

## 1. Kiến trúc Pipeline CI/CD (GitHub Actions)

Pipeline được kích hoạt tự động khi có sự kiện `push` hoặc `pull_request` lên nhánh `main`, `master`, hoặc `hw06/ngoc` (hoặc chạy thủ công qua `workflow_dispatch`), thực hiện tuần tự 7 bước trên runner `ubuntu-latest`:

1. **Checkout repository** (`actions/checkout@v4`).
2. **Setup Node.js 20** (`actions/setup-node@v4`).
3. **Install backend dependencies** (`cd backend && npm install` — chuyển từ `npm ci` sang `npm install` để tương thích binary `sqlite3` trên `ubuntu-latest`).
4. **Install Newman & HTML reporter** (`npm install -g newman newman-reporter-htmlextra`).
5. **Start EShop backend server** (`node server.js` chạy nền + vòng lặp health-check `curl -sf http://localhost:3000/api/products` tối đa 30 giây).
6. **Run Newman API Test Suite** với environment `hw06/postman/local.postman_environment.json` (tự động gắn header `X-Student-Id: 23120146` qua Collection Pre-request Script) và xuất báo cáo `hw06/reports/ci-newman-report.html`.
7. **Upload Artifact** (`actions/upload-artifact@v4` với `if: always()`) để lưu báo cáo HTML kể cả khi pipeline báo đỏ, sau đó dừng tiến trình backend sạch sẽ.

---

## 2. Kết quả 2 Lượt Chạy Mẫu (Sample Runs)

| Kịch bản | Collection chạy | Kết quả Pipeline | Assertions (Pass / Fail) | Commit SHA | Link GitHub Actions Run |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Sample Run 1 — All-Passing** | `ci-smoke-all-pass.postman_collection.json` | ✅ **Success** | `12 / 0` | [`15c0330`](https://github.com/Taylor3691/eshop-sut/commit/15c0330) | [Run #47734389903](https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903) ([Job](https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903/job/146350908090)) |
| **Sample Run 2 — 1 Failing Case** | `ci-single-fail.postman_collection.json` | ❌ **Failure** | `12 / 1` | [`be0dcf8`](https://github.com/Taylor3691/eshop-sut/commit/be0dcf8) | [Run #47734432649](https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649) ([Job](https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649/job/146351043187)) |

### 2.1. Chi tiết Sample Run 1 — All-Passing (✅)
- **Commit:** [`15c0330`](https://github.com/Taylor3691/eshop-sut/commit/15c0330) (`ci(hw06): sample commit 1 (all-passing) - use npm install on ubuntu-latest and run all-passing Newman suite`)
- **GitHub Actions Run:** https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903
- **Mục tiêu:** Chứng minh pipeline tự động khởi động EShop backend trên `localhost:3000`, thực thi toàn bộ 12 request kiểm thử hồi quy phủ cả 3 API (`FR-03`, `FR-10`, `FR-14`) với `X-Student-Id: 23120146` và xuất artifact HTML thành công (`12/12` passed, tất cả steps xanh ✅).
- **Ảnh chụp màn hình:**
  - Tổng quan Run 1: [01-run1-all-passing-summary.png](file:///d:/Projects/eshop-sut/hw06/screenshots/cicd/01-run1-all-passing-summary.png)
  - Chi tiết Job Run 1: [02-run1-all-passing-job.png](file:///d:/Projects/eshop-sut/hw06/screenshots/cicd/02-run1-all-passing-job.png)

### 2.2. Chi tiết Sample Run 2 — Single-Failing Case (❌)
- **Commit:** [`be0dcf8`](https://github.com/Taylor3691/eshop-sut/commit/be0dcf8) (`ci(hw06): sample commit 2 (1 failing test case) - verify pipeline catches BUG-FR03-01`)
- **GitHub Actions Run:** https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649
- **Mục tiêu:** Chứng minh pipeline có khả năng phát hiện lỗi thực tế (Quality Gate) và trả về exit code khác 0 làm fail build.
- **Test case cố ý bắt bug thật:** `TC-FR03-01` (`BUG-FR03-01`) — kiểm tra `resetToken` của `POST /api/forgot-password` phải khớp `/^\d{6}$/` (6 chữ số theo `FR-03` & `SEC-07`), nhưng SUT thực tế trả về 4 chữ số → **12 Passed / 1 Failed** → Step `Run Newman API Test Suite` báo đỏ ❌ và vẫn upload thành công Artifact `newman-ci-html-report`.
- **Ảnh chụp màn hình:**
  - Tổng quan Run 2: [03-run2-single-failing-summary.png](file:///d:/Projects/eshop-sut/hw06/screenshots/cicd/03-run2-single-failing-summary.png)
  - Chi tiết Job Run 2: [04-run2-single-failing-job.png](file:///d:/Projects/eshop-sut/hw06/screenshots/cicd/04-run2-single-failing-job.png)
  - Tổng quan lịch sử Actions nhánh `hw06/ngoc`: [00-actions-overview.png](file:///d:/Projects/eshop-sut/hw06/screenshots/cicd/00-actions-overview.png)

---

## 3. Hướng dẫn thực hiện 2 Sample Commits lên GitHub

### Bước A — Commit 1 (Sample Run 1: All-Passing ✅)
```powershell
git add .github/workflows/api-tests.yml hw06/postman/ci-smoke-all-pass.postman_collection.json hw06/postman/ci-single-fail.postman_collection.json docs/hw06/cicd-report.md
git commit -m "ci: add GitHub Actions Newman workflow (sample run 1 - all passing)"
git push
```
→ Vào tab **Actions** trên GitHub, chờ Run 1 xanh ✅, copy link Run 1 & chụp ảnh màn hình `ci-run-pass.png`.

### Bước B — Commit 2 (Sample Run 2: 1 Failing Case ❌)
Mở [.github/workflows/api-tests.yml](file:///d:/Projects/eshop-sut/.github/workflows/api-tests.yml), đổi duy nhất 1 dòng ở bước `Run Newman API Test Suite`:
- Từ: `newman run hw06/postman/ci-smoke-all-pass.postman_collection.json \`
- Thành: `newman run hw06/postman/ci-single-fail.postman_collection.json \`

Sau đó commit & push:
```powershell
git add .github/workflows/api-tests.yml
git commit -m "ci: enable BUG-FR03-01 quality gate (sample run 2 - 1 failing test case)"
git push
```
→ Vào tab **Actions** trên GitHub, chờ Run 2 báo đỏ ❌ (12 pass / 1 fail), copy link Run 2 & chụp ảnh màn hình `ci-run-fail.png`, rồi điền vào Mục 2 ở trên.
