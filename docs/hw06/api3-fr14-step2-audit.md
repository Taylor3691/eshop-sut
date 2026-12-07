# HW06 — API 3 (`FR-14`): Bước 2 — Human Audit (Rà soát & Chỉnh sửa)

> **API mục tiêu (Pool C — `FR-14` · Mục 3.4):** `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id` *(đối chiếu `GET /api/categories`)*
> **Nguồn đầu vào:** [api3-fr14-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api3-fr14-step1-generate.md) (40 test cases sinh từ AI)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-12`, `FR-14`, `FR-15`, `SEC-01`–`SEC-06`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 3.4 & Mục 6)

---

## 1. Thống kê kết quả Audit (40 Test Cases)

| Nhãn Audit | Số lượng | Tỷ lệ | Ý nghĩa & Hành động |
| :--- | :---: | :---: | :--- |
| **`VALID`** | **25** | 62.5% | Đúng đặc tả, rõ input/output, sẵn sàng thực thi |
| **`INCOMPLETE`** | **10** | 25.0% | Expected status ghi nước đôi (`200 / 201`), gộp 2 biên/endpoint vào 1 case, hoặc thiếu dữ liệu cụ thể → **Đã chuẩn hóa & tách rõ** |
| **`INVALID`** | **5** | 12.5% | Nhầm ràng buộc từ `FR-15` (255 ký tự) sang `FR-14`, expected nước đôi `200 / 400`, hoặc thiếu cấu hình raw body → **Đã sửa lại hoàn chỉnh** |
| **Tổng cộng** | **40** | **100%** | **40/40 test cases đã sẵn sàng sau khi chỉnh sửa** |

---

## 2. Bảng chi tiết Audit từng Test Case (`TC-FR14-01` → `TC-FR14-40`)

### Nhóm 1 — Domain Partitions & BVA (`TC-FR14-01` → `TC-FR14-14`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-01` | Valid category name (Vietnamese Unicode) | `INCOMPLETE` | Expected status ghi `200 / 201` (chuẩn Express EShop trả `200 OK`) và chưa lưu `id` trả về để dọn dẹp/kiểm chứng. | Chốt expected `200`, assert có `id` > 0 và lưu `catId01` để dùng/cleanup. |
| `TC-FR14-02` | Minimum valid length `name` (1 char) | `INCOMPLETE` | Expected status ghi `200 / 201`. | Chốt expected `200` (tự động xóa sau khi test để tránh rác DB). |
| `TC-FR14-03` | Empty `name` string (`""`) | `VALID` | Khớp trực tiếp `FR-14` (*"Tên danh mục là bắt buộc, không được để trống"*), expected `400`. | Giữ nguyên. |
| `TC-FR14-04` | Whitespace-only `name` (`"   "`) | `VALID` | Phân vùng biên khoảng trắng hợp lý theo `FR-14`, expected `400`. | Giữ nguyên. |
| `TC-FR14-05` | Missing `name` key in body (`{}`) | `VALID` | Thiếu trường bắt buộc `name`, expected `400` rõ ràng. | Giữ nguyên. |
| `TC-FR14-06` | `name` is `null` | `VALID` | Biên `null`, expected `400` (không gây `500`), rất chuẩn. | Giữ nguyên. |
| `TC-FR14-07` | Wrong data type for `name` (number/array) | `INCOMPLETE` | Tiêu đề gộp `number/array` nhưng payload chỉ gửi `12345`. | Thu hẹp `TC-FR14-07` test `number: 12345`; tách `array: ["Cat"]` vào file CSV data-driven ở Bước 4. |
| `TC-FR14-08` | Max-length boundary `name` (255 chars) | `INCOMPLETE` | Expected `200 / 201` và dùng placeholder `<chuỗi 255 ký tự>` thay vì dữ liệu thực thi được. | Chốt expected `200` và sinh chuỗi `"A".repeat(255)` trong Pre-request Script của Postman. |
| `TC-FR14-09` | Exceed max-length boundary `name` (256 chars) | `INVALID` | **AI nhầm đặc tả giữa 2 FR (Cross-FR Hallucination):** `README.md` chỉ quy định tối đa 255 ký tự ở **`FR-15` (Product)**, **không** quy định ở `FR-14` (Category). | Sửa lại ghi rõ là kiểm thử giới hạn độ dài hợp lý (`"A".repeat(256)` — Oracle Gap) và không trích dẫn nhầm `FR-14` có ràng buộc 255 ký tự. |
| `TC-FR14-10` | `PUT` update category with valid `name` | `VALID` | Đúng Spec 3.4 & `FR-14`, expected `200` rõ ràng. | Giữ nguyên. |
| `TC-FR14-11` | `PUT` update category with empty `name` | `VALID` | Kiểm tra ràng buộc không rỗng trên `PUT` kèm giữ nguyên tên cũ, expected `400`. | Giữ nguyên. |
| `TC-FR14-12` | `PUT` update non-existent category ID (`999999`) | `VALID` | Rất hay (sẽ bắt được bug thật EShop trả `200` khi `this.changes === 0`), expected `404` rõ ràng. | Giữ nguyên. |
| `TC-FR14-13` | `DELETE` non-existent category ID (`999999`) | `VALID` | Đúng chuẩn REST (`404`), sẽ bắt được bug thật EShop không kiểm tra `this.changes === 0`. | Giữ nguyên. |
| `TC-FR14-14` | `DELETE` invalid `:id` (`abc` / `-1`) | `INCOMPLETE` | Gộp 2 giá trị (`abc` và `-1`) vào tiêu đề nhưng chỉ gửi `abc`, expected `400 / 404`. | Chốt `TC-FR14-14` test `abc` với expected `[400, 404]` (cấm `200`/`500`), đưa `-1` vào CSV BVA ở Bước 4. |

---

### Nhóm 2 — State Transitions (`TC-FR14-15` → `TC-FR14-22`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-15` | Full CRUD lifecycle happy path (`S0→S1→S2→S3`) | `VALID` | Chuỗi `POST → GET → PUT → GET → DELETE → GET` đầy đủ, tự dọn dẹp sạch. | Giữ nguyên. |
| `TC-FR14-16` | Create duplicate category name | `INCOMPLETE` | Expected ghi `409 / 400`, cần làm rõ `README.md` không nêu tường minh `UNIQUE` nhưng kiểm tra không sinh 2 bản ghi trùng tên trong `GET /api/categories`. | Chốt expected `[400, 409]` + hậu kiểm số bản ghi tên `"Thiết bị IoT"` trong `GET /api/categories` chỉ bằng `1`. |
| `TC-FR14-17` | Update Category A does not mutate Category B | `VALID` | Kiểm tra cô lập dữ liệu trên `PUT` (tránh lỗi thiếu `WHERE id = ?`). | Giữ nguyên. |
| `TC-FR14-18` | Delete Category A does not delete Category B | `VALID` | Kiểm tra cô lập dữ liệu trên `DELETE`. | Giữ nguyên. |
| `TC-FR14-19` | Double-delete an already deleted category | `VALID` | Kiểm chứng trạng thái kết thúc `S3 (Deleted)`, expected `404` rõ ràng. | Giữ nguyên. |
| `TC-FR14-20` | Update an already deleted category | `VALID` | Kiểm chứng cấm `PUT` trên tài nguyên đã xóa (`404`). | Giữ nguyên. |
| `TC-FR14-21` | Recreate category using previously deleted name | `INCOMPLETE` | Expected status ghi `200 / 201`. | Chốt expected `200` và xóa bản ghi tạm sau khi test xong. |
| `TC-FR14-22` | Delete category still referenced by products | `INCOMPLETE` | Thiếu chuỗi API cụ thể tạo sản phẩm (`POST /api/products`) gắn `category_id` và xóa sản phẩm sau test; expected ghi `400 / 409`. | Bổ sung chuỗi setup `POST /api/categories` → `POST /api/products` → `DELETE /api/categories/{{usedCatId}}`; chốt expected `[400, 409]` + cleanup sản phẩm tạm. |

---

### Nhóm 3 — Security Testing (`TC-FR14-23` → `TC-FR14-35`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-23` | `POST /api/categories` without JWT token | `VALID` | Đúng `FR-12` & `SEC-02`, expected `401`. | Giữ nguyên. |
| `TC-FR14-24` | `PUT /api/categories/:id` without JWT token | `VALID` | Đúng `FR-12` & `SEC-02`, expected `401`. | Giữ nguyên. |
| `TC-FR14-25` | `DELETE /api/categories/:id` without JWT token | `VALID` | Đúng `FR-12` & `SEC-02`, expected `401`. | Giữ nguyên. |
| `TC-FR14-26` | `POST /api/categories` with malformed/forged JWT | `INCOMPLETE` | Expected ghi `403 / 401` và thiếu hậu kiểm không tạo bản ghi `"BadToken"`. | Chốt expected `[401, 403]` + hậu kiểm `GET /api/categories` không chứa `"BadToken"`. |
| `TC-FR14-27` | **RBAC:** Customer token calls `POST /api/categories` | `VALID` | Trọng tâm `FR-12` & `SEC-03` (`403 Forbidden`), sẽ bắt bug phân quyền nghiêm trọng của EShop! | Giữ nguyên. |
| `TC-FR14-28` | **RBAC:** Customer token calls `PUT /api/categories/:id` | `VALID` | Đúng `FR-12` & `SEC-03` (`403`) kèm hậu kiểm tên không đổi. | Giữ nguyên. |
| `TC-FR14-29` | **RBAC:** Customer token calls `DELETE /api/categories/:id` | `VALID` | Đúng `FR-12` & `SEC-03` (`403`) kèm hậu kiểm danh mục vẫn tồn tại. | Giữ nguyên. |
| `TC-FR14-30` | SQL Injection in `POST /api/categories` `name` | `INVALID` | Expected status ghi nước đôi `200 / 400` và không dọn dẹp bản ghi SQLi nếu lỡ chèn thành công (`200`). | Sửa chốt: gửi payload `Cat'); DROP TABLE categories;--`, assert status thuộc `[200, 400]` (không `500`), hậu kiểm `GET /api/categories` trả `200` (bảng nguyên vẹn), và tự `DELETE` bản ghi rác nếu `200`. |
| `TC-FR14-31` | SQL Injection in `PUT /api/categories/:id` | `VALID` | Đúng `SEC-05`, kiểm tra không ghi đè hàng loạt danh mục. | Giữ nguyên. |
| `TC-FR14-32` | SQL Injection in `DELETE /api/categories/:id` | `VALID` | Đúng `SEC-05`, kiểm tra không xóa toàn bộ bảng `categories`. | Giữ nguyên. |
| `TC-FR14-33` | Stored XSS payload in `POST /api/categories` `name` | `VALID` | Đúng `SEC-04`, expected `400` (không lưu raw `<script>`). | Giữ nguyên (bổ sung cleanup nếu SUT lỡ trả `200`). |
| `TC-FR14-34` | Mass Assignment (`id: 999`) in `POST /api/categories` | `INVALID` | Expected ghi nước đôi `200 / 400` thiếu tiêu chí assertion rõ ràng. | Sửa chốt: nếu `200`, assert `response.id !== 999` (DB tự sinh auto-increment, không nhận `id` từ client), sau đó xóa bản ghi tạm. |
| `TC-FR14-35` | Malformed JSON body on `POST /api/categories` | `INVALID` | Oracle Ref ghi `"Security Hygiene"` chung chung, thiếu cấu hình `body.mode = raw` và assertion cấm `"SyntaxError"` / `"node_modules"`. | Chỉ định `body.mode = raw` (`{"name": "Broken"`), assert `400` và response không chứa `"SyntaxError"` / `"node_modules"`. |

---

### Nhóm 4 — Schema Validation & Protocol (`TC-FR14-36` → `TC-FR14-40`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-36` | Exact `200 OK` JSON schema on `POST /api/categories` | `VALID` | Kiểm tra đầy đủ `Content-Type`, `message` (string) và `id` (number > 0). | Giữ nguyên. |
| `TC-FR14-37` | Exact `200 OK` JSON schema on `GET /api/categories` | `VALID` | Kiểm tra JSON Array và từng phần tử có `id` (number) & `name` (string). | Giữ nguyên. |
| `TC-FR14-38` | Exact `200 OK` JSON schema on `PUT` & `DELETE` | `INCOMPLETE` | Gộp cả 2 endpoint `PUT` và `DELETE` vào cùng 1 test case. | Tách thành `TC-FR14-38a` (`PUT` schema) và `TC-FR14-38b` (`DELETE` schema) trong Postman Collection. |
| `TC-FR14-39` | Error `401` JSON schema on unauthenticated `POST` | `VALID` | Kiểm tra `401` + `Content-Type: application/json` + trường `error` (string). | Giữ nguyên. |
| `TC-FR14-40` | Wrong `Content-Type` header (`text/plain`) on `POST` | `INVALID` | Oracle Ref ghi `"Protocol"` chung chung và kỳ vọng `400 / 415` chưa chỉ rõ raw payload & assertion cấm `500`. | Chỉ định raw body `"{\"name\":\"Plain\"}"` kèm `Content-Type: text/plain`; assert `[400, 415]` và **không** được trả `500`. |

---

## 3. Nhận xét tổng hợp sau Bước 2 (Dùng cho AI Critique)
1. **Điểm AI làm tốt:** Phủ tốt đủ 4 nhóm, đặc biệt mạnh ở nhóm RBAC `FR-12`/`SEC-03` (`TC-FR14-27..29`) và vòng đời CRUD (`TC-FR14-15..22`).
2. **Các lỗi điển hình của AI phát hiện qua Human Audit:**
   - **Nhầm lẫn ràng buộc giữa các FR (`TC-FR14-09` — Cross-FR Hallucination):** AI áp đặt giới hạn 255 ký tự của `FR-15` (Product) sang `FR-14` (Category) dù `FR-14` không hề có quy định này.
   - **Expected Status nước đôi (`TC-FR14-01`, `02`, `08`, `21`, `30`, `34`):** Thường ghi `200 / 201` hoặc `200 / 400` thay vì chốt chuẩn `200` của Express EShop.
   - **Gộp nhiều điều kiện/endpoint vào 1 case (`TC-FR14-07`, `14`, `38`):** Gộp `number/array`, `abc/-1`, và `PUT & DELETE` trong cùng 1 dòng.
   - **Thiếu cleanup dữ liệu thử nghiệm (`TC-FR14-22`, `30`, `33`, `34`):** Không dọn dẹp các danh mục rác/XSS/SQLi tạo ra khi chạy test.

---

## Git Commit đề xuất cho Bước 2 (API 3)
```powershell
git add docs/hw06/api3-fr14-step2-audit.md
git commit -m "api3(FR-14): step 2 - human audit 40 test cases and fix 15 invalid/incomplete cases"
```
