# HW06 — API 3 (`FR-14`): Bước 1 — Generate Test Cases với AI (4 Lượt)

> **API mục tiêu (Pool C — `FR-14` · Mục 3.4):** `POST /api/categories` *(kèm `PUT /api/categories/:id`, `DELETE /api/categories/:id` & đối chiếu `GET /api/categories`)*
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-12`, `FR-14`, `FR-15`, `SEC-01`–`SEC-06`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 3.4 & Mục 6)
> **Tổng số test cases sinh ra:** **40 test cases** (vượt ngưỡng tối thiểu ≥ 35 cases/API)
> **Trạng thái:** Raw AI Output — sẵn sàng cho **Bước 2: Human Audit (`VALID` / `INVALID` / `INCOMPLETE`)**.

---

## Tóm tắt phân bổ theo 4 lượt sinh (Disciplined 4-Stage Generation)

| Lượt | Nhóm kỹ thuật | Số lượng | Phạm vi ID |
| :---: | :--- | :---: | :--- |
| **Lượt 1** | Domain Partitions & BVA (`name` & `:id`) | 14 | `TC-FR14-01` → `TC-FR14-14` |
| **Lượt 2** | State Transitions (Category CRUD Lifecycle) | 8 | `TC-FR14-15` → `TC-FR14-22` |
| **Lượt 3** | Security (`FR-12` RBAC, `SEC-02`–`SEC-06`, SQLi, XSS) | 13 | `TC-FR14-23` → `TC-FR14-35` |
| **Lượt 4** | Schema Validation & Protocol Compliance | 5 | `TC-FR14-36` → `TC-FR14-40` |
| | **Tổng cộng** | **40** | |

---

## Lượt 1 — Domain Partitions & Boundary Value Analysis (14 Test Cases)

*Tham số phân tích:* JSON body field `name` (bắt buộc, không được để trống theo `FR-14`) và Path parameter `:id` (số nguyên dương).
*Header mặc định cho Lượt 1:* `Authorization: Bearer {{adminToken}}`, `Content-Type: application/json`, `X-Student-Id: {{student_id}}`.

| TC ID | Title | Preconditions | Method & Endpoint | Payload (JSON) | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-01` | Valid category name (Vietnamese Unicode) | Admin đã đăng nhập (`adminToken`) | `POST /api/categories` | `{"name": "Phụ kiện Gaming"}` | `200` / `201` | Tạo danh mục thành công, trả về `message` và `id` mới | FR-14, Spec 3.4 |
| `TC-FR14-02` | Minimum valid length `name` (1 char) | Admin đã đăng nhập | `POST /api/categories` | `{"name": "A"}` | `200` / `201` | Biên tối thiểu hợp lệ (1 ký tự không rỗng) được chấp nhận | FR-14 |
| `TC-FR14-03` | Empty `name` string (`""`) | Admin đã đăng nhập | `POST /api/categories` | `{"name": ""}` | `400` | Từ chối vì tên danh mục bắt buộc, không được để trống | FR-14 |
| `TC-FR14-04` | Whitespace-only `name` (`"   "`) | Admin đã đăng nhập | `POST /api/categories` | `{"name": "   "}` | `400` | Từ chối tên danh mục chỉ gồm khoảng trắng | FR-14 |
| `TC-FR14-05` | Missing `name` key in body (`{}`) | Admin đã đăng nhập | `POST /api/categories` | `{}` | `400` | Từ chối do thiếu trường bắt buộc `name` | FR-14 |
| `TC-FR14-06` | `name` is `null` | Admin đã đăng nhập | `POST /api/categories` | `{"name": null}` | `400` | Từ chối giá trị `null`, không chèn bản ghi rỗng hoặc gây `500` | FR-14 |
| `TC-FR14-07` | Wrong data type for `name` (number/array) | Admin đã đăng nhập | `POST /api/categories` | `{"name": 12345}` | `400` | Từ chối sai kiểu dữ liệu (không phải `string`) | FR-14 |
| `TC-FR14-08` | Max-length boundary `name` (255 chars) | Admin đã đăng nhập | `POST /api/categories` | `{"name": "<chuỗi 255 ký tự>"}` | `200` / `201` | Biên trên hợp lệ (255 ký tự) tạo thành công | FR-14 |
| `TC-FR14-09` | Exceed max-length boundary `name` (256 chars) | Admin đã đăng nhập | `POST /api/categories` | `{"name": "<chuỗi 256 ký tự>"}` | `400` | Từ chối vì vượt quá độ dài tối đa 255 ký tự | FR-14 |
| `TC-FR14-10` | `PUT` update category with valid `name` | Đã tạo danh mục `{{catId}}` | `PUT /api/categories/{{catId}}` | `{"name": "Phụ kiện Pro"}` | `200` | Cập nhật tên danh mục thành công | FR-14, Spec 3.4 |
| `TC-FR14-11` | `PUT` update category with empty `name` | Đã tạo danh mục `{{catId}}` | `PUT /api/categories/{{catId}}` | `{"name": ""}` | `400` | Từ chối cập nhật tên rỗng; tên cũ của `{{catId}}` giữ nguyên | FR-14 |
| `TC-FR14-12` | `PUT` update non-existent category ID | ID `999999` không tồn tại | `PUT /api/categories/999999` | `{"name": "Ghost Category"}` | `404` | Báo không tìm thấy danh mục (`404`), không trả `200` | FR-14, Spec 3.4 |
| `TC-FR14-13` | `DELETE` non-existent category ID | ID `999999` không tồn tại | `DELETE /api/categories/999999` | *(rỗng)* | `404` | Báo không tìm thấy danh mục (`404`), không trả `200` | FR-14, Spec 3.4 |
| `TC-FR14-14` | `DELETE` invalid `:id` (`abc` / `-1`) | Admin đã đăng nhập | `DELETE /api/categories/abc` | *(rỗng)* | `400` / `404` | Từ chối ID sai định dạng, không gây `500` | FR-14 |

---

## Lượt 2 — State Transitions: Category CRUD Lifecycle (8 Test Cases)

Sơ đồ trạng thái vòng đời danh mục (`FR-14`):
`S0 (Not Exists)` → `POST /api/categories` → `S1 (Created)` → `PUT /api/categories/:id` → `S2 (Updated)` → `DELETE /api/categories/:id` → `S3 (Deleted)`

| TC ID | Title | State Transition | Preconditions & Steps | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-15` | Full CRUD lifecycle happy path | `S0 → S1 → S2 → S3` (Valid) | `POST` tạo mới → `GET /api/categories` xác nhận tồn tại → `PUT` đổi tên → `GET` xác nhận tên mới → `DELETE` xóa → `GET` xác nhận đã biến mất | `200` | Mọi chuyển đổi hợp lệ thành công và đồng bộ với `GET /api/categories` | FR-14, Spec 3.4 |
| `TC-FR14-16` | Create duplicate category name | `S1 → POST same name` (Conflict) | Tạo `"Thiết bị IoT"` (`200`) → gửi `POST /api/categories` lại với chính `"Thiết bị IoT"` | `409` / `400` | Từ chối tạo trùng tên danh mục đã tồn tại | FR-14 |
| `TC-FR14-17` | Update Category A does not mutate Category B | `CatA(S2), CatB(S1)` (Isolation) | Tạo 2 danh mục A và B → gọi `PUT /api/categories/{{catAId}}` đổi tên A → gọi `GET /api/categories` | `200` | Chỉ tên danh mục A thay đổi; danh mục B giữ nguyên tên ban đầu | FR-14 |
| `TC-FR14-18` | Delete Category A does not delete Category B | `CatA(S3), CatB(S1)` (Isolation) | Tạo 2 danh mục A và B → gọi `DELETE /api/categories/{{catAId}}` → gọi `GET /api/categories` | `200` | Chỉ danh mục A bị xóa; danh mục B vẫn tồn tại nguyên vẹn | FR-14 |
| `TC-FR14-19` | Double-delete an already deleted category | `S3 → DELETE same :id` (Invalid) | Tạo danh mục `{{catId}}` → `DELETE` lần 1 (`200`) → gọi `DELETE /api/categories/{{catId}}` lần 2 | `404` | Từ chối vì danh mục đã bị xóa ở lần 1 | FR-14 |
| `TC-FR14-20` | Update an already deleted category | `S3 → PUT deleted :id` (Invalid) | Tạo danh mục `{{catId}}` → `DELETE` (`200`) → gọi `PUT /api/categories/{{catId}}` với `{"name": "Revived"}` | `404` | Từ chối cập nhật danh mục không còn tồn tại | FR-14 |
| `TC-FR14-21` | Recreate category using previously deleted name | `S3 → POST same name` (Valid) | Tạo `"Temp Cat"` → `DELETE` → gọi `POST /api/categories` lại với `"Temp Cat"` | `200` / `201` | Cho phép tạo mới lại tên danh mục sau khi bản ghi cũ đã bị xóa | FR-14 |
| `TC-FR14-22` | Delete category still referenced by products | `S1(InUse) → DELETE` (Referential Integrity) | Tạo danh mục `{{usedCatId}}`, tạo sản phẩm gắn `category_id = {{usedCatId}}`, sau đó gọi `DELETE /api/categories/{{usedCatId}}` | `400` / `409` | Chặn xóa danh mục đang có sản phẩm tham chiếu (hoặc xử lý an toàn không làm lỗi `GET /api/products`) | FR-14, FR-15 |

---

## Lượt 3 — Security Testing: `FR-12` RBAC & `SEC-02` đến `SEC-06` (13 Test Cases)

| TC ID | Title | Security Vector | Request / Payload Details | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-23` | `POST /api/categories` without JWT token | Missing Auth | Gọi `POST /api/categories` (`{"name": "NoAuth"}`) **không gửi** `Authorization` | `401` | Từ chối truy cập do thiếu JWT Token hợp lệ | FR-12, SEC-02 |
| `TC-FR14-24` | `PUT /api/categories/:id` without JWT token | Missing Auth | Gọi `PUT /api/categories/{{catId}}` (`{"name": "NoAuth"}`) **không gửi** `Authorization` | `401` | Từ chối truy cập `401 Unauthorized` | FR-12, SEC-02 |
| `TC-FR14-25` | `DELETE /api/categories/:id` without JWT token | Missing Auth | Gọi `DELETE /api/categories/{{catId}}` **không gửi** `Authorization` | `401` | Từ chối truy cập `401 Unauthorized`; danh mục không bị xóa | FR-12, SEC-02 |
| `TC-FR14-26` | `POST /api/categories` with malformed/forged JWT | Invalid Token | Header `Authorization: Bearer invalid.token.sig` với `{"name": "BadToken"}` | `403` / `401` | Từ chối token sai chữ ký / sai định dạng | FR-12, SEC-02 |
| `TC-FR14-27` | **RBAC:** Customer token calls `POST /api/categories` | Privilege Escalation | Dùng `{{userToken}}` (`test@eshop.com`, `role: "user"`) gọi `POST /api/categories` (`{"name": "Hacked Cat"}`) | `403` | **Bị chặn `403 Forbidden`** vì `FR-12` & `SEC-03` yêu cầu `role = 'admin'` trong Token | FR-12, SEC-03 |
| `TC-FR14-28` | **RBAC:** Customer token calls `PUT /api/categories/:id` | Privilege Escalation | Dùng `{{userToken}}` (`role: "user"`) gọi `PUT /api/categories/{{catId}}` (`{"name": "Hacked Name"}`) | `403` | **Bị chặn `403 Forbidden`**; hậu kiểm tên danh mục không thay đổi | FR-12, SEC-03 |
| `TC-FR14-29` | **RBAC:** Customer token calls `DELETE /api/categories/:id` | Privilege Escalation | Dùng `{{userToken}}` (`role: "user"`) gọi `DELETE /api/categories/{{catId}}` | `403` | **Bị chặn `403 Forbidden`**; hậu kiểm danh mục vẫn tồn tại trong `GET /api/categories` | FR-12, SEC-03 |
| `TC-FR14-30` | SQL Injection in `POST /api/categories` `name` | SQL Injection | `{"name": "Cat'); DROP TABLE categories;--"}` với `adminToken` | `200` / `400` | Parameterized query chặn thực thi SQL; gọi `GET /api/categories` sau đó bảng vẫn nguyên vẹn | SEC-05 |
| `TC-FR14-31` | SQL Injection in `PUT /api/categories/:id` | SQL Injection | `PUT /api/categories/1%20OR%201=1` với `{"name": "SQLi Updated"}` | `400` / `404` | Chặn SQLi, không ghi đè tên toàn bộ danh mục khác | SEC-05 |
| `TC-FR14-32` | SQL Injection in `DELETE /api/categories/:id` | SQL Injection | `DELETE /api/categories/1%20OR%201=1` | `400` / `404` | Chặn SQLi, không xóa toàn bộ bảng `categories` | SEC-05 |
| `TC-FR14-33` | Stored XSS payload in `POST /api/categories` `name` | Stored XSS | `{"name": "<script>alert('xss')</script>"}` với `adminToken` | `400` | Từ chối hoặc sanitize chuỗi chứa thẻ `<script>` nguy hiểm, không lưu raw script | SEC-04 |
| `TC-FR14-34` | Mass Assignment (`id` injection) in `POST /api/categories` | Field Tampering | `{"id": 999, "name": "MassAssign Cat"}` với `adminToken` | `200` / `400` | Nếu `200`, `response.id` phải do CSDL tự tăng (`!== 999`), không cho client ép ID | SEC-06 |
| `TC-FR14-35` | Malformed JSON body on `POST /api/categories` | Input Handling | Gửi raw body `{"name": "Broken"` kèm `Content-Type: application/json` | `400` | Trả về `400 Bad Request` dạng JSON sạch, không lộ stack trace `SyntaxError` của Express | Security Hygiene |

---

## Lượt 4 — Schema Validation & Protocol Compliance (5 Test Cases)

| TC ID | Title | Endpoint | Validation Criteria | Expected Status | Expected Schema / Headers | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-36` | Exact `200 OK` JSON schema on `POST /api/categories` | `POST /api/categories` | Kiểm tra header & JSON schema khi tạo thành công | `200` | `Content-Type: application/json`; body chứa `message` (string) và `id` (integer > 0) | Spec 3.4 |
| `TC-FR14-37` | Exact `200 OK` JSON schema on `GET /api/categories` | `GET /api/categories` | Kiểm tra danh sách danh mục trả về | `200` | `Content-Type: application/json`; body là JSON Array, mỗi phần tử có `id` (number) & `name` (string) | Spec 3.4 |
| `TC-FR14-38` | Exact `200 OK` JSON schema on `PUT` & `DELETE` | `PUT` / `DELETE /api/categories/:id` | Kiểm tra schema cập nhật & xóa thành công | `200` | `Content-Type: application/json`; body chứa `message` (string, non-empty) | Spec 3.4 |
| `TC-FR14-39` | Error `4xx` JSON schema on unauthenticated `POST` | `POST /api/categories` | Gọi không có `Authorization` header | `401` | `Content-Type: application/json`; body có `error` (string), không trả HTML/`500` | SEC-02, Spec 3.4 |
| `TC-FR14-40` | Wrong `Content-Type` header (`text/plain`) on `POST` | `POST /api/categories` | Gửi raw `"{\"name\":\"Plain\"}"` với `Content-Type: text/plain` | `400` / `415` | Từ chối an toàn, **không** crash `500 Internal Server Error` | Protocol |

---

## Bước tiếp theo (Dành cho Bước 2 — Human Audit)
1. Tạo Git commit cho Bước 1 của API 3:
   ```powershell
   git add docs/hw06/api3-fr14-step1-generate.md
   git commit -m "api3(FR-14): step 1 - generate 40 test cases across 4 stages with AI"
   ```
2. Rà soát thủ công **40/40 test cases** (`TC-FR14-01` → `TC-FR14-40`), gắn nhãn **`VALID` / `INVALID` / `INCOMPLETE`** kèm lý do + chỉnh sửa ở **Bước 2 (Human Audit)**.
3. Gợi ý các điểm cần soi kỹ khi Audit Bước 2:
   - Status code ghi nước đôi (`200 / 201` ở `TC-FR14-01`, `02`, `08`, `21` — kiểm tra chuẩn Express của EShop trong `api_specification.md` là `200 OK`).
   - Giới hạn độ dài `255` ký tự (`TC-FR14-08`, `09`) và ràng buộc trùng tên (`TC-FR14-16`): kiểm tra xem `README.md` (`FR-14`) có quy định tường minh hay chỉ áp dụng cho `FR-15` (Product) → rất hay để đánh dấu khi Audit!
   - Gộp 2 tình huống vào 1 case (`TC-FR14-07`, `TC-FR14-14`, `TC-FR14-38`) cần tách rõ trước khi đưa vào Postman.
