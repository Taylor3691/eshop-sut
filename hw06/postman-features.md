# Tổng hợp tính năng Postman & Kết quả chạy toàn bộ (Bước 8 — HW06)

## 1. Báo cáo Newman chính cho toàn bộ 3 Pool

- **Báo cáo HTML chính để nộp:** `reports/newman-report-all.html` (4.8 MB)
- **Dữ liệu JSON tương ứng:** `reports/newman-run-all.json`
- **Lệnh thực thi trên server sạch (`backend/server.js`, đã reset `backend/database.sqlite` trước & sau):**

```bash
npx newman run postman/EShop-HW06.postman_collection.json \
  -e postman/Local.postman_environment.json \
  --env-var "studentId=23120175" \
  --folder "00-Setup-Auth" \
  --folder "Pool-A-Products" \
  --folder "Pool-B-Order-Detail" \
  --folder "Pool-C-Admin-Order-Status" \
  -r cli,htmlextra,json \
  --reporter-htmlextra-export reports/newman-report-all.html \
  --reporter-json-export reports/newman-run-all.json
```

- **Kết quả lượt chạy toàn bộ:**
  - **Host xác thực trong báo cáo:** `localhost:3000` (100% request gửi tới SUT local, không qua mock).
  - **Thống kê Newman:** 231 items, **880 HTTP requests**, **1,062 assertions** (137 fail thuộc các bug thật & quan sát exploratory).
  - **Bổ sung data-driven riêng theo từng Pool:** `reports/newman-run-pool-a-full-token-data.json` (`pool-a-search.json`, 10 iteration), `reports/newman-report-pool-c-transitions.html` (`pool-c-transitions.json`, 25 iteration).

## 2. Danh sách 11 tính năng Postman đã sử dụng

| # | Tính năng Postman | Cách áp dụng trong HW06 | Bằng chứng / File |
| --- | --- | --- | --- |
| 1 | **Workspace** | Quản lý toàn bộ Collection, Environment, Mock Server và Monitor trong `Toàn Huỳnh's Workspace`. | Ảnh Postman Desktop (`reports/postman-*.png`) |
| 2 | **Collection + Folders** | Tổ chức 1 collection thống nhất `EShop HW06 — API Testing` gồm `00-Setup-Auth`, `Pool-A-Products` (7 subfolder), `Pool-A-Data-Driven-Search`, `Pool-B-Order-Detail`, `Pool-C-Admin-Order-Status`. | `postman/EShop-HW06.postman_collection.json` |
| 3 | **Environment & Variables** | Environment `EShop Local (HW06)` chứa `baseUrl` (`http://localhost:3000`), `studentId` (`23120175`); biến collection lưu `adminToken`, `userToken`, `userId`, `hw06Helpers` và ID fixture động. | `postman/Local.postman_environment.json` |
| 4 | **Pre-request Script cấp collection** | Tự động chèn `X-Student-Id: {{studentId}}` bằng `pm.request.headers.upsert(...)` cho 100% request, log ra Console (Mục 11 Anti-AI-Cheat), và nạp bộ helper assertion dùng chung `hw06Helpers`. | `reports/postman-console-student-id.png` |
| 5 | **Test Scripts + JSON Schema (Ajv)** | Dùng `require('ajv')` validate schema `products`, `orders` (6 trường bắt buộc, `additionalProperties: false`) và `ERRSCHEMA` (`{"error": "<string>"}`, không HTML/stack trace/SQLite error). | Test scripts trong `EShop-HW06.postman_collection.json` |
| 6 | **Request Chaining** | `SETUP-01`/`SETUP-02` lưu `adminToken`/`userToken` → các ca setup tạo sản phẩm/đơn hàng (`POST /api/checkout`, `POST /api/products`) lấy `id`/`orderId` → request kiểm thử → `GET` đối chiếu hậu điều kiện → `DELETE` teardown. | `00-Setup-Auth`, `Pool-A`, `Pool-B`, `Pool-C` |
| 7 | **Data-driven (Collection Runner + data file)** | 3 bộ file dữ liệu JSON: `pool-a-search.json` (10 dòng tìm kiếm/SQLi), `pool-b-order-ids.json` (49 dòng biến thể Pool B), `pool-c-transitions.json` (25 cặp 5×5 ma trận FR-10). | `postman/data/*.json`, `reports/newman-report-pool-c-transitions.html` |
| 8 | **Saved Examples** | 13 Saved Examples tiêu biểu phủ cả 3 Pool: 4 ở Pool A (`A-AI-001`, `002`, `013`, `056`), 4 ở Pool B (`B-AI-001`, `003`, `022`, `B-HUM-007`), 5 ở Pool C (`C-AI-022`, `002`, `023`, `046`, `051`). | `response[]` trong `EShop-HW06.postman_collection.json` |
| 9 | **Mock Server** | Tạo Postman Mock Server `EShop HW06 Mock Server` từ collection `EShop HW06 — API Testing` (13 Saved Examples) tại `https://d3467df6-d321-4e63-919c-92661b32391c.mock.pstmn.io` (đã xác nhận `GET /api/products` trả HTTP 200 JSON). | [postman-mock-server.png](../reports/postman-mock-server.png) |
| 10 | **Monitor** | Cấu hình Postman Monitor chạy định kỳ trên Environment trỏ về URL của Mock Server (vì Postman Cloud Monitor không thể gọi `localhost:3000`). | [postman-monitor.png](../reports/postman-monitor.png) |
| 11 | **Newman CLI + `htmlextra`** | Chạy tự động trên terminal và CI/CD, xuất cả JSON lẫn báo cáo HTML trực quan (`newman-report-all.html` và báo cáo từng Pool). | `reports/newman-report-all.html` |

## 3. Lưu ý phạm vi Mock Server & Postman Monitor

> **Phạm vi kiểm chứng:** Postman Monitor chạy trên cloud không thể kết nối tới `http://localhost:3000`, nên được cấu hình chạy định kỳ trên **Postman Mock Server** dựng từ 13 Saved Examples của collection. Do đó, **Monitor chỉ kiểm tra contract/schema của các Saved Example, không kiểm thử SUT thật, và hoàn toàn không được tính vào số ca Pass/Fail trong `HW06_TestCases.xlsx` hay thống kê bug.**

## 4. Tổng hợp `Test Summary` (trong `HW06_TestCases.xlsx`)

| Pool | Endpoint | C-AI | C-HUM | Tổng ca | Pass | Fail | Observation `[EXP]` | Blocked | Not run | GitHub Issues |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **Pool-A** | `GET /api/products` | 61 | 7 | 68 | 56 | 11 | 1 | 0 | 0 | 5 (`#247`–`#251`) |
| **Pool-B** | `GET /api/orders/:id` | 40 | 8 | 48 | 21 | 13 | 14 | 0 | 0 | 3 (`#252`–`#254`) |
| **Pool-C** | `PUT /api/admin/orders/:id/status` | 55 | 7 | 62 | 28 | 16 | 15 | 3 | 0 | 4 (`#255`–`#258`) |
| **TỔNG** | **3 Endpoints** | **156** | **22** | **178** | **105** | **40** | **30** | **3** | **0** | **12 (`#247`–`#258`)** |
