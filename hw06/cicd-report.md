# Báo cáo tích hợp CI/CD — HW06 API Testing

## 1. Tổng quan & cấu hình pipeline

- **Repository (Public):** https://github.com/Taylor3691/eshop-sut
- **File cấu hình workflow:** [`.github/workflows/api-tests.yml`](../.github/workflows/api-tests.yml)
- **Trigger:**
  - `push` trên nhánh `hw06/toanhuynh` và `ci-demo`
  - `pull_request` hướng vào `hw06/toanhuynh` và `main`
  - `workflow_dispatch` (kích hoạt thủ công)
- **Môi trường runner:** `ubuntu-latest`, Node.js `20`.
- **Các bước thực thi trong job `Run EShop HW06 Newman Suite`:**
  1. `actions/checkout@v4` & `actions/setup-node@v4` (Node.js 20).
  2. Cài đặt phụ thuộc backend bằng `npm ci` trong thư mục `backend/`.
  3. Cài đặt `newman` và `newman-reporter-htmlextra`.
  4. Khởi động SUT backend (`node server.js &`) và kiểm tra sẵn sàng bằng vòng lặp `curl -sf http://localhost:3000/api/products` (timeout 30s).
  5. Chạy toàn bộ 3 Pool bằng Newman kèm header bắt buộc `--env-var "studentId=23120175"` (`00-Setup-Auth`, `Pool-A-Products`, `Pool-B-Order-Detail`, `Pool-C-Admin-Order-Status`), xuất đồng thời log CLI, báo cáo HTML (`ci-reports/newman-report.html`) và JSON (`ci-reports/newman-run.json`).
  6. Dừng tiến trình backend (`if: always()`).
  7. Tải lên báo cáo Newman HTML & JSON thành GitHub Actions Artifact tên `newman-api-test-report` (`if: always()`, lưu 30 ngày).

## 2. Minh bạch phân tách nhánh (`hw06/toanhuynh` vs `ci-demo`)

- Nhánh chính của bài nộp **`hw06/toanhuynh`** giữ nguyên **100% mã nguồn SUT gốc chưa sửa** (`backend/server.js` gốc) để bảo toàn toàn bộ bằng chứng lỗi thật trong `bug-report.md`, `HW06_TestCases.xlsx` và `reports/newman-report-all.html`.
- Hai commit mẫu minh họa yêu cầu CI/CD (1 lượt **All-Passing** và 1 lượt **Exactly 1 Failing**) được đặt trên nhánh demo riêng **`ci-demo`**, tách khỏi nhánh chính. Toàn bộ assertion trong `postman/EShop-HW06.postman_collection.json` được giữ nguyên 100%, không chỉnh sửa expected của bất kỳ test case nào.

## 3. Kết quả các lượt chạy GitHub Actions

| Lượt chạy | Nhánh | Commit | Kết quả | Thống kê Newman | Liên kết GitHub Actions |
| --- | --- | --- | --- | --- | --- |
| **Baseline (SUT gốc chưa sửa)** | `hw06/toanhuynh` | [`01928ac`](https://github.com/Taylor3691/eshop-sut/commit/01928acf1da273568e5e700f14ebb178691a60e6) | `failure` (đúng với bug thật của SUT) | 880 requests · 1,062 assertions · **137 failed** (18.8s) | [Run #47480052061](https://github.com/Taylor3691/eshop-sut/actions/runs/47480052061) |
| **Sample Commit 1 — All-Passing** | `ci-demo` | [`77e9610`](https://github.com/Taylor3691/eshop-sut/commit/77e9610136cdc94ec34e12f1411820dded81f3e7) | **`success` (100% PASS)** | 882 requests · 1,066 assertions · **0 failed** (12.9s) | [Run #47480261045](https://github.com/Taylor3691/eshop-sut/actions/runs/47480261045) |
| **Sample Commit 2 — 1 Failing Test Case** | `ci-demo` | [`674d809`](https://github.com/Taylor3691/eshop-sut/commit/674d809fe248e148aef41cbf1db422c0bbcd7914) | **`failure` (đúng 1 ca fail)** | 882 requests · 1,066 assertions · **1 failed** (11.2s) | [Run #47480363045](https://github.com/Taylor3691/eshop-sut/actions/runs/47480363045) |

### 3.1. Sample Commit 1 — All-Passing (`77e9610`)

- **Mô tả thay đổi:** Vá các bug thật đã báo cáo trên SUT trong phạm vi 3 API (`backend/server.js`):
  - Pool A: Truy vấn tham số hóa `GET /api/products?search=`, xử lý NUL byte & tham số lặp, áp dụng `authenticateToken` + `requireAdmin` cho `POST/PUT/DELETE /api/products`, chuẩn hóa `description`/`imageUrl` mặc định chuỗi rỗng thay vì `null`.
  - Pool B: Bắt buộc xác thực JWT (`401`) và kiểm tra quyền sở hữu (`403`) trên `GET /api/orders/:id`, kiểm tra định dạng ID số nguyên dương (`/^\d+$/`), chuẩn hóa `shipping_address` không trả `null`.
  - Pool C: Chuẩn hóa `authenticateToken` trả `401` (thay vì `403`) cho token sai/hết hạn/sai scheme/`alg:none`, bổ sung `requireAdmin` (`403`) trên `PUT /api/admin/orders/:id/status`, loại bỏ nhánh chuyển trạng thái sai `canceled → delivered`, kiểm tra `Content-Type: application/json` (`415`) & ID hợp lệ (`400`), không phản chiếu input vào thông báo lỗi, và bổ sung JSON 404 / error-handling middleware cho Express.
- **Kết quả trên CI:** `success` — **1,066 / 1,066 assertions PASS (0 failed)**; artifact `newman-api-test-report` đã được tải lên đầy đủ.
- **Link run:** https://github.com/Taylor3691/eshop-sut/actions/runs/47480261045
- **Ảnh chụp màn hình:**

![GitHub Actions Run #47480261045 — All-Passing (1,066/1,066 assertions PASS)](../reports/ci-run-pass.png)

### 3.2. Sample Commit 2 — Exactly 1 Failing (`674d809`)

- **ID test case dự kiến fail (duy nhất):** **`B-HUM-007`** (*Schema địa chỉ khi checkout bỏ trường địa chỉ*).
- **Mô tả regression:** Khôi phục lỗi bỏ qua chuẩn hóa `shipping_address` trong `POST /api/checkout` (tương ứng GitHub Issue [#253](https://github.com/Taylor3691/eshop-sut/issues/253)), khiến đơn hàng tạo thiếu địa chỉ trả `shipping_address: null` thay vì kiểu `string`.
- **Kết quả trên CI:** `failure` — **1,065 / 1,066 assertions PASS, đúng 1 assertion FAIL**:
  - `1. AssertionError — B-HUM-007 — checkout thiếu địa chỉ — ORDERS JSON Schema (Ajv)` trong `Pool-B-Order-Detail / B-HUM-007 — Schema địa chỉ khi checkout bỏ trường địa chỉ`.
- **Artifact báo cáo:** `newman-api-test-report` (Artifact ID `15915249809`) được tải lên thành công dù job fail nhờ `if: always()`.
- **Link run:** https://github.com/Taylor3691/eshop-sut/actions/runs/47480363045
- **Ảnh chụp màn hình:**

![GitHub Actions Run #47480363045 — 1 Failing Test Case (B-HUM-007)](../reports/ci-run-fail.png)

### 3.3. Lượt chạy Baseline trên SUT gốc (`01928ac`)

- **Link run:** https://github.com/Taylor3691/eshop-sut/actions/runs/47480052061
- **Ảnh chụp màn hình:**

![GitHub Actions Run #47480052061 — Baseline trên SUT gốc (137 failed assertions)](../reports/ci-run-baseline.png)
