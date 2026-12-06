# Báo cáo HW06 — API Testing (EShop SUT)

## 1. Thông tin chung

| Hạng mục | Nội dung |
| --- | --- |
| **Bài tập** | HW06-AI — API Testing |
| **MSSV** | `23120175` |
| **Header định danh bắt buộc** | `X-Student-Id: 23120175` |
| **System Under Test (SUT)** | EShop (Node.js / Express + SQLite, chạy local tại `http://localhost:3000`) |
| **GitHub Repository (Public)** | https://github.com/Taylor3691/eshop-sut |
| **Nhánh chính (SUT gốc)** | [`hw06/toanhuynh`](https://github.com/Taylor3691/eshop-sut/tree/hw06/toanhuynh) |
| **Nhánh demo CI/CD** | [`ci-demo`](https://github.com/Taylor3691/eshop-sut/tree/ci-demo) |
| **Mức Bloom-AI mục tiêu** | G9.2 (Apply), G9.3 (Analyse), G9.4 (Collaborate), G9.5 (Create) |
| **Công cụ sử dụng** | Antigravity (Gemini 4 Neon), Codex / Claude (ghi đủ trong `hw06/AILOG.md`), Postman Desktop, Newman CLI + `htmlextra`, GitHub Actions, Excalidraw |

### 1.1. Ba API được chọn

| Pool | Feature (FR) | Endpoint | Vai trò & Đặc trưng kiểm thử |
| --- | --- | --- | --- |
| **Pool A** | FR-05 — Product listing & search | `GET /api/products` (`?search=`) | Public read, tìm kiếm chuỗi con, schema sản phẩm, SQL injection (SEC-05), kiểm soát ghi trái phép trên `/api/products` (SEC-02/03) |
| **Pool B** | FR-11 — Order detail view (user) | `GET /api/orders/:id` | Yêu cầu xác thực JWT (SEC-02), kiểm soát quyền sở hữu / BOLA / IDOR (FR-11), định dạng `:id`, schema đơn hàng `ORDERS` |
| **Pool C** | FR-10, FR-12, FR-18 — Admin order status | `PUT /api/admin/orders/:id/status` | Máy trạng thái 5×5 (FR-10), phân quyền Admin / leo thang đặc quyền (FR-12, SEC-03), xác thực JWT (SEC-02), validate JSON body & Content-Type |

---

## 2. Quy trình thực hiện & Test Oracle Policy

### 2.1. Quy trình 7 bước AI-First có Human-in-the-loop

Thay vì dùng một prompt chung chung, mỗi API đều được dẫn dắt qua đúng 7 bước (mỗi bước có commit Git riêng và được ghi nhật ký đầy đủ trong [`hw06/AILOG.md`](AILOG.md)):

1. **Trích xuất yêu cầu (black-box từ spec):** Chỉ cung cấp `api_specification.md`, `README.md` (FR/SEC) và `hw06/test-oracle-policy.md`; không cho AI đọc `backend/`. Mọi điểm đặc tả thiếu rõ ràng đều gắn nhãn `chưa quy định` / `exploratory` và sinh câu hỏi chốt `D1..Dn`.
2. **Lập ma trận bao phủ:** Phủ đủ 4 chiều bắt buộc (Domain Partition / BVA, State Transition, Security SEC-01..07, Schema Validation) và được người duyệt trước khi sinh ca.
3. **Sinh test case bằng AI (≥ 35 ca/API):** Lưu nguyên bản ra `03-testcases-ai.md` để làm bằng chứng đối chiếu.
4. **AI tự rà soát (`04-review-ai.md`) & Human Audit (`04b-audit.md`):** Người kiểm thử gán nhãn từng ca AI (`VALID` / `INCOMPLETE` / `INVALID`) kèm lý do, chỉnh sửa ca thiếu oracle/postcondition và loại ca sai.
5. **Mở rộng ca tự viết (`≥ 5` ca `HUM`/API):** Bổ sung các ca bảo mật, máy trạng thái, schema và tổ hợp mà AI bỏ sót; giải thích rõ nguyên nhân AI bỏ sót (rào cản tự kiểm duyệt payload, black-box không có source, hoặc tách rời phân hoạch). Lưu bộ cuối ra `05-testcases-final.md`.
6. **Tự động hóa & thực thi (Postman + Newman):** Đưa vào collection thống nhất `postman/EShop-HW06.postman_collection.json`, chạy trên server sạch (`http://localhost:3000`, reset `backend/database.sqlite` trước & sau mỗi lượt), đồng bộ kết quả sang `HW06_TestCases.xlsx`.
7. **Báo cáo lỗi thật:** Đối chiếu mọi assertion fail với Oracle Policy, xác minh lỗi thật của SUT, lập [`bug-report.md`](../bug-report.md) và tạo 12 GitHub Issues (`#247`–`#258`) kèm ảnh bằng chứng.

### 2.2. Test Oracle Policy (căn cứ đánh giá chung)

Do `api_specification.md` không quy định chi tiết response body và phần lớn mã lỗi, các quy ước sau được chốt thống nhất trong [`hw06/test-oracle-policy.md`](test-oracle-policy.md) trước khi sinh ca:

- **Schema thành công (`products`):** JSON array; mỗi phần tử có đủ 6 trường `id` (integer), `name` (string), `price` (integer), `description` (string), `imageUrl` (string), `category_id` (integer).
- **Schema thành công (`orders`):** JSON object có đúng 6 trường (`additionalProperties: false`): `id` (integer), `user_id` (integer), `total_amount` (integer), `status` ∈ `{pending, confirmed, shipping, delivered, canceled}`, `shipping_address` (string), `created_at` (string).
- **Schema phản hồi lỗi (`ERRSCHEMA`):** `Content-Type: application/json`, JSON object có trường `error` (string không rỗng), không trả HTML (`text/html`), không lộ chi tiết lỗi SQLite hoặc stack trace.
- **Quy ước status code:**
  - `200` + JSON array (có thể rỗng `[]`) cho `GET` danh sách/tìm kiếm không có kết quả.
  - `401` cho thiếu token, sai scheme hoặc JWT không hợp lệ / hết hạn (RFC 9110 §15.5.2, SEC-02).
  - `403` cho token hợp lệ nhưng sai vai trò (FR-12, SEC-03); `403` hoặc `404` cho truy cập tài nguyên khác chủ (FR-11, OWASP API1:2023).
  - `404` + `ERRSCHEMA` cho tài nguyên không tồn tại; `400` + `ERRSCHEMA` cho input/chuyển trạng thái không hợp lệ (FR-10).
- **Điểm đặc tả không quy định (`[EXP]` / `Observation`):** Chỉ assert điều chắc chắn (không 5xx, là JSON, không lộ dữ liệu, DB không đổi sai) và không gộp vào thống kê bug nếu thiếu căn cứ FR/SEC.

---

## 3. Tổng hợp kết quả kiểm thử (Test Summary)

Số liệu dưới đây khớp 100% với sheet `Test Summary` trong [`HW06_TestCases.xlsx`](../HW06_TestCases.xlsx) và lượt chạy toàn bộ [`reports/newman-report-all.html`](../reports/newman-report-all.html) (231 items, **880 HTTP requests**, **1,062 assertions**, 137 assertion fail thuộc bug thật & quan sát exploratory, 100% host `localhost:3000`):

| Pool | Endpoint | C-AI | C-HUM | Tổng ca | Audit VALID | Audit INCOMPLETE | Audit INVALID | Pass | Fail | Observation `[EXP]` | Blocked | Not run | Pass Rate | GitHub Issues |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **Pool-A** | `GET /api/products` | 61 *(65 sinh, 4 gộp)* | 7 | 68 | 34 | 18 | 13 | 56 | 11 | 1 | 0 | 0 | 82.4% | 5 (`#247`–`#251`) |
| **Pool-B** | `GET /api/orders/:id` | 40 | 8 | 48 | 14 | 21 | 5 | 21 | 13 | 14 | 0 | 0 | 43.8% | 3 (`#252`–`#254`) |
| **Pool-C** | `PUT /api/admin/orders/:id/status` | 55 | 7 | 62 | 41 | 12 | 2 | 28 | 16 | 15 | 3 | 0 | 47.5% | 4 (`#255`–`#258`) |
| **TỔNG** | **3 Endpoints** | **156** *(160 sinh)* | **22** | **178** | **89** | **51** | **20** | **105** | **40** | **30** | **3** | **0** | **60.0%** | **12 (`#247`–`#258`)** |

> **Lưu ý về 3 ca `Blocked` ở Pool C (`C-AI-004`, `C-AI-005`, `C-AI-007`):** Do phụ thuộc biên `orderId = 1` vốn đã được dùng trong lượt `C-AI-001` của cùng phiên chạy liên tục trên DB sạch.

---

## 4. Kết quả chi tiết theo từng API

### 4.1. Pool A — `GET /api/products` (FR-05)

- **Tài liệu chi tiết:** [`pool-a/01-requirements.md`](pool-a/01-requirements.md) → [`02-matrix.md`](pool-a/02-matrix.md) → [`03-testcases-ai.md`](pool-a/03-testcases-ai.md) → [`04b-audit.md`](pool-a/04b-audit.md) → [`05-testcases-final.md`](pool-a/05-testcases-final.md).
- **Generate & Audit:** AI sinh 65 ca (`A-AI-001..065`). Qua Human Audit: **34 VALID, 18 INCOMPLETE, 13 INVALID** (9 ca sửa lại; 4 ca schema trùng `A-AI-060`, `061`, `062`, `065` gộp vào `A-AI-059`) → giữ lại **61** ca AI để thực thi. Các lỗi chính của AI: thiếu kiểm tra hậu điều kiện (idSet sau ghi trái phép), bỏ qua hoặc làm mềm payload SQLi, và thiếu kiểm tra schema `description`/`imageUrl` khi bỏ trống.
- **Extend (7 ca `A-HUM-001..007`):**
  - `A-HUM-001`: Cặp đối chứng dương–âm cùng một từ khóa cho tìm kiếm tên vs mô tả.
  - `A-HUM-002`: SQLi kết hợp payload HTML/XSS (`'<img src=x onerror=alert(1)>`) phát hiện phản hồi lỗi `HTTP 500 text/html` phản chiếu input (**Issue #251**).
  - `A-HUM-003`: `UNION SELECT` chéo bảng sang `orders` và `coupons` (lộ mã `SAVE10`, **Issue #250**).
  - `A-HUM-004`: Tham số lặp `?search=...&search=...` (Express ép mảng thành chuỗi).
  - `A-HUM-005`: Boolean-based Blind SQLi (`AND` true vs `AND` false).
  - `A-HUM-006`: Tiếng Việt có dấu hoa/thường và ký tự `&`, `#` trong tên sản phẩm.
  - `A-HUM-007`: Ký tự wildcard SQL `LIKE` (`%`, `_`) xen giữa từ khóa thực tế.
- **Thực thi & Lỗi phát hiện:** 56 Pass, 11 Fail, 1 Observation (`A-AI-025 (1)` NUL byte `%00` trả HTTP 500 HTML). Báo cáo **5 GitHub Issues**:
  - `#247`: `A-AI-064` — `description` và `imageUrl` trả `null` thay vì `string`.
  - `#248`: `A-AI-045` — `POST /api/products` không token vẫn trả HTTP 200 và ghi vào DB (SEC-02).
  - `#249`: `A-AI-046` — `POST /api/products` dùng token `user` vẫn trả HTTP 200 và ghi vào DB (SEC-03).
  - `#250`: `A-AI-052..055`, `A-HUM-003` — SQL Injection nghiêm trọng trên `search=`, trích xuất được dữ liệu từ `users`, `orders`, `coupons` (SEC-05).
  - `#251`: `A-AI-023`, `A-AI-056`, `A-HUM-002` — Lỗi cú pháp SQL trả HTTP 500 `text/html`, lộ lỗi SQLite và phản chiếu input.

### 4.2. Pool B — `GET /api/orders/:id` (FR-11)

- **Tài liệu chi tiết:** [`pool-b/01-requirements.md`](pool-b/01-requirements.md) → [`02-matrix.md`](pool-b/02-matrix.md) → [`03-testcases-ai.md`](pool-b/03-testcases-ai.md) → [`04b-audit.md`](pool-b/04b-audit.md) → [`05-testcases-final.md`](pool-b/05-testcases-final.md).
- **Generate & Audit:** AI sinh 40 ca (`B-AI`). Qua Human Audit: **14 VALID, 21 INCOMPLETE, 5 INVALID**. Nhiều ca AI ban đầu thiếu kiểm tra đồng thời `ERRSCHEMA` Ajv, thiếu fixture hai người dùng (User A / User B) và thiếu tự dựng JWT hỏng/hết hạn (chỉ mô tả chung).
- **Extend (8 ca `B-HUM-001..008`):**
  - `B-HUM-001`, `B-HUM-002`: SQLi và `UNION SELECT` trên `:id` kèm đọc đối chứng toàn vẹn 2 đơn (Pass nhờ truy vấn tham số hóa).
  - `B-HUM-003`: Quét đơn đa người dùng không cần token (`orderA`, `orderB` đều trả 200).
  - `B-HUM-004`: Giả mạo `user_id` trong query/body để đọc đơn User B.
  - `B-HUM-005`: Giả mạo JWT `alg:none` và sửa payload giữ nguyên chữ ký.
  - `B-HUM-006`: Kiểm tra IDOR hai chiều ở đủ các trạng thái `shipping`, `delivered`, `canceled`.
  - `B-HUM-007`: Checkout bỏ trường `shipping_address` → `GET /api/orders/:id` trả `shipping_address: null` vi phạm schema `ORDERS` (**Issue #253**).
  - `B-HUM-008`: Các HTTP method ngoài GET (`POST/PUT/DELETE/PATCH/HEAD/OPTIONS`) và toàn vẹn đơn.
- **Thực thi & Lỗi phát hiện:** 21 Pass, 13 Fail, 14 Observation. Báo cáo **3 GitHub Issues**:
  - `#252`: `B-AI-006` — `:id` dạng thập phân `1.0` vẫn trả HTTP 200 thay vì `400`/`404` + `ERRSCHEMA`.
  - `#253`: `B-HUM-007` — `shipping_address` trả `null` khi checkout thiếu địa chỉ, sai schema `ORDERS`.
  - `#254`: `B-AI-025..031`, `B-HUM-003..006` — `GET /api/orders/:id` hoàn toàn thiếu middleware xác thực JWT và kiểm tra quyền sở hữu (SEC-02, FR-11 / BOLA).

### 4.3. Pool C — `PUT /api/admin/orders/:id/status` (FR-10, FR-12, FR-18)

- **Tài liệu chi tiết:** [`pool-c/01-requirements.md`](pool-c/01-requirements.md) → [`02-matrix.md`](pool-c/02-matrix.md) → [`03-testcases-ai.md`](pool-c/03-testcases-ai.md) → [`04b-audit.md`](pool-c/04b-audit.md) → [`05-testcases-final.md`](pool-c/05-testcases-final.md).
- **Generate & Audit:** AI sinh 55 ca (`C-AI`, gồm ma trận chuyển trạng thái 5×5 đầy đủ). Qua Human Audit: **41 VALID, 12 INCOMPLETE, 2 INVALID**. AI có xu hướng tự kiểm duyệt các payload SQLi/XSS (thay bằng ký tự `@` hoặc chuỗi vô hại), chỉ thử leo thang quyền ở một chuyển đổi đơn lẻ, và đánh dấu `Exploratory` cho nhánh thiếu body/Content-Type gây crash 500.
- **Extend (7 ca `C-HUM-001..007`):**
  - `C-HUM-001`: 4 payload SQLi thực tế trên `:id` kèm đối chứng 2 đơn.
  - `C-HUM-002`: SQLi và XSS (`<script>alert(1)</script>`) trên trường `status` — phát hiện thông báo lỗi phản chiếu nguyên chuỗi XSS.
  - `C-HUM-003`: JWT giả mạo `role: admin` (`alg:none`, tự ký secret sai, sửa payload).
  - `C-HUM-004`: Leo thang đặc quyền đa trạng thái (User thường đẩy đơn qua `confirmed` → `shipping` → `delivered`, **Issue #255**).
  - `C-HUM-005`: Đơn do chính User tự hủy qua `PUT /api/orders/:id/cancel` vẫn bị Admin đẩy sang `delivered` (**Issue #256**).
  - `C-HUM-006`: Body `text/plain` hoặc thiếu body gây crash **HTTP 500 `text/html`** (`Cannot destructure property 'status' of 'req.body'`, **Issue #257**).
  - `C-HUM-007`: Chuỗi nhiều request lỗi liên tiếp trước khi cập nhật hợp lệ, kiểm song song `GET /api/orders/:id` và `GET /api/admin/orders`.
- **Thực thi & Lỗi phát hiện:** 28 Pass, 16 Fail, 15 Observation, 3 Blocked (kèm lượt data-driven riêng 25 cặp ma trận FR-10 trong `reports/newman-report-pool-c-transitions.html`). Báo cáo **4 GitHub Issues**:
  - `#255`: `C-AI-051`, `C-AI-055`, `C-HUM-004` — Thiếu kiểm tra `role === "admin"`, user thường đổi được trạng thái đơn (FR-12, SEC-03).
  - `#256`: `C-AI-044`, `C-HUM-005` — Cho phép chuyển trạng thái bất hợp lệ `canceled → delivered` với HTTP 200 (FR-10).
  - `#257`: `C-HUM-006`, `C-AI-015`, `C-AI-016`, `C-HUM-007` — Thiếu body / `text/plain` gây HTTP 500 HTML; JSON lỗi cú pháp trả HTTP 400 HTML kèm stack trace.
  - `#258`: `C-AI-046..049`, `C-HUM-003`, `C-AI-055` — Token sai/hết hạn/sai scheme trả `403 Forbidden` thay vì `401 Unauthorized` (SEC-02).

---

## 5. Bằng chứng Anti-AI-Cheat & Tính năng Postman đã sử dụng

### 5.1. Ràng buộc Anti-AI-Cheat (§11)

1. **Header `X-Student-Id: 23120175`:** Được chèn tự động cho 100% request thông qua Pre-request Script cấp collection (`pm.request.headers.upsert({ key: "X-Student-Id", value: studentId })`) và ghi log ra Postman Console:

![Postman Console chứng minh header X-Student-Id: 23120175](../reports/postman-console-student-id.png)

2. **Hostname triển khai thật:** Toàn bộ 880 requests trong báo cáo Newman chính (`reports/newman-report-all.html`) và các báo cáo từng Pool đều gửi tới `http://localhost:3000`.
3. **Sơ đồ AI Test Generator tự vẽ:** Được thiết kế và vẽ tay trên Excalidraw (lưu kèm file nguồn [`test-generator-design.excalidraw`](test-generator/test-generator-design.excalidraw) và ảnh xuất [`test-generator-design.png`](test-generator/test-generator-design.png)).

### 5.2. 11 tính năng Postman đã khai thác

Chi tiết xem tại [`hw06/postman-features.md`](postman-features.md). Tóm tắt 11 tính năng:

1. **Workspace** (`Toàn Huỳnh's Workspace`)
2. **Collection + Folders** (`00-Setup-Auth`, `Pool-A-Products`, `Pool-A-Data-Driven-Search`, `Pool-B-Order-Detail`, `Pool-C-Admin-Order-Status`)
3. **Environment & Variables** (`postman/Local.postman_environment.json` + collection variables)
4. **Pre-request Script cấp collection** (chèn `X-Student-Id`, nạp `hw06Helpers`)
5. **Test Scripts + JSON Schema (Ajv)** (validate `products`, `orders`, `ERRSCHEMA`)
6. **Request Chaining** (login → setup fixture → test → GET postcondition → teardown)
7. **Data-driven Runner** (`pool-a-search.json`, `pool-b-order-ids.json`, `pool-c-transitions.json`)
8. **Saved Examples** (13 ví dụ tiêu biểu phủ cả 3 Pool)
9. **Mock Server** (`EShop HW06 Mock Server` — [`reports/postman-mock-server.png`](../reports/postman-mock-server.png))
10. **Monitor** (chạy định kỳ trên Mock Server — [`reports/postman-monitor.png`](../reports/postman-monitor.png))
11. **Newman CLI + `htmlextra`** (xuất báo cáo HTML & JSON tự động trên local và CI/CD)

> **Phạm vi Mock Server & Monitor:** Do Postman Cloud Monitor không thể gọi `http://localhost:3000`, Monitor được cấu hình chạy trên Mock Server dựng từ 13 Saved Examples. Monitor **chỉ kiểm tra contract/schema của Saved Examples, không kiểm thử SUT thật và không tính vào số liệu Pass/Fail hay thống kê bug.**

---

## 6. Tích hợp CI/CD (GitHub Actions)

Chi tiết đầy đủ và ảnh chụp xem tại [`hw06/cicd-report.md`](cicd-report.md).

- **Workflow:** [`.github/workflows/api-tests.yml`](../.github/workflows/api-tests.yml) — cài đặt `backend` (`npm ci`), khởi động `node server.js`, đợi `http://localhost:3000/api/products`, chạy Newman cho toàn bộ 3 Pool với `--env-var "studentId=23120175"`, và upload báo cáo HTML/JSON thành artifact `newman-api-test-report` với `if: always()`.
- **Phân tách nhánh minh bạch:** Nhánh `hw06/toanhuynh` giữ nguyên 100% SUT gốc chưa sửa; hai commit mẫu CI/CD được đặt trên nhánh riêng `ci-demo` và **không thay đổi bất kỳ assertion nào** trong collection.

| Lượt chạy | Nhánh | Commit | Kết quả | Thống kê Newman | Liên kết |
| --- | --- | --- | --- | --- | --- |
| **Baseline (SUT gốc)** | `hw06/toanhuynh` | `01928ac` | `failure` | 880 req · 1,062 assertions · **137 failed** | [Run #47480052061](https://github.com/Taylor3691/eshop-sut/actions/runs/47480052061) |
| **Sample 1 — All-Passing** | `ci-demo` | `77e9610` | **`success`** | 882 req · **1,066 / 1,066 PASS (0 failed)** | [Run #47480261045](https://github.com/Taylor3691/eshop-sut/actions/runs/47480261045) |
| **Sample 2 — 1 Failing (`B-HUM-007`)** | `ci-demo` | `674d809` | **`failure`** | 882 req · **1,065 PASS / 1 failed (`B-HUM-007`)** | [Run #47480363045](https://github.com/Taylor3691/eshop-sut/actions/runs/47480363045) |

---

## 7. Tổng hợp Bug Report (12 GitHub Issues)

Chi tiết bước tái hiện, kết quả Newman và ảnh chụp trang GitHub Issues xem tại [`bug-report.md`](../bug-report.md).

| Issue | Pool | Test Case liên quan | Tóm tắt lỗi |
| --- | --- | --- | --- |
| [#247](https://github.com/Taylor3691/eshop-sut/issues/247) | Pool A | `A-AI-064` | `description` và `imageUrl` trả `null` thay vì `string` |
| [#248](https://github.com/Taylor3691/eshop-sut/issues/248) | Pool A | `A-AI-045` | `POST /api/products` cho phép ghi không cần xác thực (SEC-02) |
| [#249](https://github.com/Taylor3691/eshop-sut/issues/249) | Pool A | `A-AI-046` | `POST /api/products` cho phép tài khoản `user` ghi dữ liệu (SEC-03) |
| [#250](https://github.com/Taylor3691/eshop-sut/issues/250) | Pool A | `A-AI-052..055`, `A-HUM-003` | SQL Injection trên `GET /api/products?search=`, lộ dữ liệu `users`/`orders`/`coupons` (SEC-05) |
| [#251](https://github.com/Taylor3691/eshop-sut/issues/251) | Pool A | `A-AI-023`, `A-AI-056`, `A-HUM-002` | Lỗi cú pháp SQL trả HTTP 500 `text/html`, lộ lỗi SQLite & phản chiếu input |
| [#252](https://github.com/Taylor3691/eshop-sut/issues/252) | Pool B | `B-AI-006` | `GET /api/orders/1.0` trả HTTP 200 thay vì `400`/`404` |
| [#253](https://github.com/Taylor3691/eshop-sut/issues/253) | Pool B | `B-HUM-007` | Checkout thiếu địa chỉ khiến `shipping_address` trả `null`, sai schema `ORDERS` |
| [#254](https://github.com/Taylor3691/eshop-sut/issues/254) | Pool B | `B-AI-025..031`, `B-HUM-003..006` | `GET /api/orders/:id` thiếu xác thực JWT và kiểm tra quyền sở hữu (SEC-02, FR-11 / BOLA) |
| [#255](https://github.com/Taylor3691/eshop-sut/issues/255) | Pool C | `C-AI-051`, `C-AI-055`, `C-HUM-004` | `PUT /api/admin/orders/:id/status` thiếu kiểm tra quyền `admin` (FR-12, SEC-03) |
| [#256](https://github.com/Taylor3691/eshop-sut/issues/256) | Pool C | `C-AI-044`, `C-HUM-005` | Cho phép chuyển trạng thái bất hợp lệ `canceled → delivered` (FR-10) |
| [#257](https://github.com/Taylor3691/eshop-sut/issues/257) | Pool C | `C-HUM-006`, `C-AI-015..016`, `C-HUM-007` | Thiếu body / `text/plain` gây HTTP 500 HTML; JSON sai cú pháp trả HTTP 400 HTML kèm stack trace |
| [#258](https://github.com/Taylor3691/eshop-sut/issues/258) | Pool C | `C-AI-046..049`, `C-HUM-003`, `C-AI-055` | JWT không hợp lệ / hết hạn / sai scheme trả `403` thay vì `401` (SEC-02) |

---

## 8. Thiết kế AI-driven API Test Generator (Bloom-AI G9.5)

Generator tự động hóa chính quy trình 7 bước đã áp dụng cho 3 Pool, kết hợp **code xác định** (Spec Parser, Ambiguity Flagger, Validator, Postman/Excel Exporter) với **4 bước LLM có kiểm soát** (S1 trích yêu cầu, S2 lập ma trận, S3 sinh ca, S4 tự rà soát) và **3 cổng Human-in-the-loop** (G1 duyệt REQ & chốt `D1..Dn`, G2 duyệt ma trận, G3 audit `VALID`/`INCOMPLETE`/`INVALID` và bổ sung `≥ 5` ca `HUM`).

- **Sơ đồ kiến trúc (tự vẽ bằng Excalidraw):** [`test-generator/test-generator-design.png`](test-generator/test-generator-design.png) (nguồn: [`test-generator-design.excalidraw`](test-generator/test-generator-design.excalidraw))
- **Pseudocode đầy đủ:** [`test-generator/test-generator-pseudocode.md`](test-generator/test-generator-pseudocode.md)
- **Video demo Agent Skill `api-testgen` (YouTube):** [https://youtu.be/ElSueX1ivhM](https://youtu.be/ElSueX1ivhM) — demo sinh test case cho `POST /api/login` bằng skill (phase extract → matrix → generate).

![Sơ đồ kiến trúc AI-driven API Test Generator (tự vẽ trên Excalidraw)](test-generator/test-generator-design.png)

---

## 9. Khai báo sử dụng AI & Phụ lục liên kết

> **Khai báo AI:** *"I use AI tools for the following tasks:"* hỗ trợ trích xuất yêu cầu từ đặc tả, lập ma trận bao phủ, sinh bộ test case ban đầu và tự rà soát cho 3 API, hỗ trợ viết script kiểm thử Postman/Newman, đồng bộ dữ liệu Excel, cấu hình GitHub Actions CI/CD và biên tập báo cáo. Toàn bộ kết quả do AI tạo đều được sinh viên kiểm duyệt, chỉnh sửa, bổ sung test case thủ công, thực thi thật trên SUT local và chịu trách nhiệm hoàn toàn.

- **AI Audit Report (Nhật ký 31 phiên làm việc đầy đủ):** [`hw06/AILOG.md`](AILOG.md)
- **AI Critique (267 từ):** [`hw06/AI_Critique.md`](AI_Critique.md)
- **Bug Report & GitHub Issues:** [`bug-report.md`](../bug-report.md)
- **CI/CD Report:** [`hw06/cicd-report.md`](cicd-report.md)
- **Postman Features & Mock/Monitor:** [`hw06/postman-features.md`](postman-features.md)
- **Test Oracle Policy:** [`hw06/test-oracle-policy.md`](test-oracle-policy.md)
- **Git Commit Log:** [`hw06/git-commit-log.txt`](git-commit-log.txt)
- **Excel Test Cases & Test Summary:** [`HW06_TestCases.xlsx`](../HW06_TestCases.xlsx)
- **Postman Collection & Environment:** [`postman/EShop-HW06.postman_collection.json`](../postman/EShop-HW06.postman_collection.json), [`postman/Local.postman_environment.json`](../postman/Local.postman_environment.json)
- **Newman HTML Report (chính):** [`reports/newman-report-all.html`](../reports/newman-report-all.html)
