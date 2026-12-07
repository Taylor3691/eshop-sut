# HW06 — CI/CD Integration Report (GitHub Actions + Newman)

- **Sinh viên thực hiện:** Hoàng Ngọc (`23120146`)
- **Repository GitHub Public:** https://github.com/Taylor3691/eshop-sut/tree/hw06/ngoc
- **Workflow File:** `.github/workflows/api-tests.yml`
- **Collections CI:**
  - Run 1 (All-Passing): `hw06/postman/ci-smoke-all-pass.postman_collection.json` (12 requests / 12 assertions)
  - Run 2 (1 Failing Case): `hw06/postman/ci-single-fail.postman_collection.json` (13 requests / 13 assertions — fail đúng 1 case `BUG-FR03-01`)

---

## 1. Kiến trúc Pipeline CI/CD (GitHub Actions)

Pipeline được kích hoạt tự động khi có sự kiện `push` hoặc `pull_request` lên nhánh `main`, `master`, hoặc `hw06/ngoc` (hoặc chạy thủ công qua `workflow_dispatch`), thực hiện tuần tự 7 bước trên runner `ubuntu-latest`:

1. **Checkout repository** (`actions/checkout@v4`).
2. **Setup Node.js 20** (`actions/setup-node@v4`).
3. **Install backend dependencies** (`cd backend && npm install` — tương thích binary `sqlite3` trên `ubuntu-latest`).
4. **Install Newman & HTML reporter** (`npm install -g newman newman-reporter-htmlextra`).
5. **Start EShop backend server** (`node server.js` chạy nền + health-check `curl -sf http://localhost:3000/api/products` tối đa 30 giây).
6. **Run Newman API Test Suite** với environment `hw06/postman/local.postman_environment.json` (tự động gắn header `X-Student-Id: 23120146` qua Collection Pre-request Script) và xuất báo cáo `hw06/reports/ci-newman-report.html`.
7. **Upload Artifact** (`actions/upload-artifact@v4` với `if: always()`) để lưu báo cáo HTML kể cả khi pipeline báo đỏ, sau đó dừng tiến trình backend sạch sẽ.

---

## 2. Kết quả 2 Lượt Chạy Mẫu (Sample Runs)

| Kịch bản | Collection chạy | Kết quả Pipeline | Assertions (Pass / Fail) | Commit SHA | Link GitHub Actions Run |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Sample Run 1 — All-Passing** | `ci-smoke-all-pass.postman_collection.json` | ✅ **Success** | `12 / 0` | [`15c0330`](https://github.com/Taylor3691/eshop-sut/commit/15c0330) | [Run #47734389903](https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903) |
| **Sample Run 2 — 1 Failing Case** | `ci-single-fail.postman_collection.json` | ❌ **Failure** | `12 / 1` | [`be0dcf8`](https://github.com/Taylor3691/eshop-sut/commit/be0dcf8) | [Run #47734432649](https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649) |

### 2.1. Tổng quan lịch sử GitHub Actions nhánh `hw06/ngoc`
![Actions Overview](screenshots/cicd/00-actions-overview.png)

### 2.2. Sample Run 1 — All-Passing (✅ `15c0330`)
- **Mục tiêu:** Chứng minh pipeline khởi động EShop backend trên `localhost:3000`, thực thi toàn bộ 12 request hồi quy phủ cả 3 API (`FR-03`, `FR-10`, `FR-14`) kèm `X-Student-Id: 23120146` và upload artifact `newman-ci-html-report` (15.6 KB) thành công.

![Sample Run 1 Summary](screenshots/cicd/01-run1-all-passing-summary.png)

### 2.3. Sample Run 2 — Single-Failing Case (❌ `be0dcf8`)
- **Mục tiêu:** Chứng minh Quality Gate phát hiện bug thật `BUG-FR03-01` (`resetToken` chỉ trả về 4 chữ số thay vì 6 chữ số theo `FR-03` & `SEC-07`), trả về exit code `1` làm fail bước `Run Newman API Test Suite` trong khi vẫn upload thành công Artifact `newman-ci-html-report`.

![Sample Run 2 Summary](screenshots/cicd/03-run2-single-failing-summary.png)
