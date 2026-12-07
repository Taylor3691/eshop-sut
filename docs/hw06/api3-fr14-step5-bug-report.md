# HW06 — API 3 (`FR-14`): Bước 5 — Bug Report (Markdown & GitHub Issues)

> **API mục tiêu (Pool C — `FR-14` · Mục 3.4):** `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id`
> **Nguồn bằng chứng thực thi:** [api3-fr14-newman.html](file:///d:/Projects/eshop-sut/hw06/reports/api3-fr14-newman.html) & [api3-fr14-newman.json](file:///d:/Projects/eshop-sut/hw06/reports/api3-fr14-newman.json) (chạy thật trên `http://localhost:3000`, `X-Student-Id: 23120146`)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-12`, `FR-14`, `FR-15`, `FR-19`, `SEC-02`–`SEC-05`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 3.4 & Mục 6)

---

## 1. Bảng tổng hợp 9 Bug thật phát hiện trên API 3 (`FR-14`)

| Bug ID | Tiêu đề ngắn gọn | Mức độ | Oracle Ref | Test Case(s) Fail | Phát hiện bởi | GitHub Issue |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| `BUG-FR14-01` | Thiếu kiểm tra phân quyền Admin (`role = 'admin'`) trên `POST/PUT/DELETE /api/categories` — User thường tạo/sửa/xóa được danh mục | **Critical** | `FR-12`, `SEC-03` | `TC-FR14-27`, `28`, `29` | AI (Bước 1–2) | [#285](https://github.com/Taylor3691/eshop-sut/issues/285) |
| `BUG-FR14-02` | Không validate trường `name` trên `POST` & `PUT` — chấp nhận `""`, `"   "`, `{}`, `null`, số `12345` với `200 OK` | **High** | `FR-14` | `TC-FR14-03..07`, `11`, `43a/b` | AI + Human | [#286](https://github.com/Taylor3691/eshop-sut/issues/286) |
| `BUG-FR14-03` | `PUT` & `DELETE` không kiểm tra `this.changes === 0` — ID không tồn tại (`999999`), đã xóa, `abc`, hoặc SQLi vẫn trả `200 OK` | **High** | `FR-14`, Spec 3.4 | `TC-FR14-12..14`, `19`, `20`, `31`, `32` | AI (Bước 1–2) | [#287](https://github.com/Taylor3691/eshop-sut/issues/287) |
| `BUG-FR14-04` | Cho phép xóa danh mục đang có sản phẩm tham chiếu (`DELETE /api/categories/:id` trả `200 OK`, gây dữ liệu mồ côi) | **High** | `FR-14`, `FR-15` | `TC-FR14-22` | AI (Bước 1–2) | [#288](https://github.com/Taylor3691/eshop-sut/issues/288) |
| `BUG-FR14-05` | Chấp nhận Stored XSS (`<script>alert('xss')</script>` & `<img src=x onerror=alert(1)>`) trên cả `POST` và `PUT` | **High** | `SEC-04` | `TC-FR14-33`, `46a` | AI + **Human (`PUT`)** | [#289](https://github.com/Taylor3691/eshop-sut/issues/289) |
| `BUG-FR14-06` | `Content-Type: text/plain` gây `500 Internal Server Error` & malformed JSON lộ HTML stack trace `SyntaxError` | **Medium** | Spec 3.4 | `TC-FR14-35`, `40` | AI (Bước 1–2) | [#290](https://github.com/Taylor3691/eshop-sut/issues/290) |
| `BUG-FR14-07` | JWT của tài khoản đã bị Admin xóa vẫn tạo được danh mục mới (`200 OK`) | **Critical** | `FR-12`, `FR-19`, `SEC-02`, `SEC-03` | `TC-FR14-41` | **Human (AI sót)** | [#291](https://github.com/Taylor3691/eshop-sut/issues/291) |
| `BUG-FR14-08` | Cho phép tạo trùng tên danh mục (cả trùng chính xác, khác hoa/thường & khoảng trắng, và gửi đồng thời) | **Medium** | `FR-14` | `TC-FR14-16`, `42`, `44` | AI + **Human** | [#292](https://github.com/Taylor3691/eshop-sut/issues/292) |
| `BUG-FR14-09` | SQLite ép kiểu ngầm cho phép leading-zero ID (`00{{catId}}`) sửa/xóa bản ghi thật (`200 OK`) | **Medium** | `FR-14`, Spec 3.4 | `TC-FR14-45a`, `45b` | **Human (AI sót)** | [#293](https://github.com/Taylor3691/eshop-sut/issues/293) |

---

## 2. Chi tiết từng Bug Report (Copy trực tiếp lên GitHub Issues kèm Screenshot)

### `BUG-FR14-01`: Broken Access Control — User thường (`role = 'user'`) có thể Thêm/Sửa/Xóa danh mục
- **Severity:** Critical | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-12`, `SEC-03`
- **Endpoints:** `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id`
- **Steps to Reproduce:**
  1. Đăng nhập tài khoản khách hàng thường `test@eshop.com` / `Test1234!` để lấy `userToken` (`role: "user"`).
  2. Gửi `POST /api/categories` (`{"name": "Hacked Customer Cat"}`), `PUT /api/categories/{{catSec}}`, và `DELETE /api/categories/{{catSec}}` kèm `Authorization: Bearer {{userToken}}`, `X-Student-Id: 23120146`.
- **Expected Result:** Tất cả 3 request đều phải bị chặn với **`403 Forbidden`** theo `FR-12` & `SEC-03` (*"API Admin phải kiểm tra `role = 'admin'` trong Token, không chỉ kiểm tra sự tồn tại của Token"*).
- **Actual Result:** Cả 3 request đều trả về **`200 OK`** và thay đổi trực tiếp dữ liệu danh mục trong CSDL.
- **Evidence:** Newman report (`TC-FR14-27`, `TC-FR14-28`, `TC-FR14-29`).

---

### `BUG-FR14-02`: Thiếu kiểm tra trường bắt buộc `name` trên `POST` và `PUT /api/categories`
- **Severity:** High | **Found By:** AI (Step 1–2) + Human (`PUT` missing/null) | **Oracle Ref:** `FR-14`
- **Endpoints:** `POST /api/categories`, `PUT /api/categories/:id`
- **Steps to Reproduce:**
  1. Gửi `POST /api/categories` với các payload không hợp lệ: `{"name": ""}`, `{"name": "   "}`, `{}`, `{"name": null}`, `{"name": 12345}`.
  2. Gửi `PUT /api/categories/{{catId}}` với `{"name": ""}`, `{}`, `{"name": null}`.
- **Expected Result:** Tất cả phải bị từ chối với **`400 Bad Request`** theo `FR-14` (*"Tên danh mục là bắt buộc, không được để trống"*).
- **Actual Result:** Tất cả đều trả về **`200 OK`**, chèn hoặc ghi đè các bản ghi danh mục có `name` rỗng / `NULL` vào CSDL.
- **Evidence:** Newman report (`TC-FR14-03..07`, `TC-FR14-11`, `TC-FR14-43a`, `TC-FR14-43b`).

---

### `BUG-FR14-03`: `PUT` & `DELETE /api/categories/:id` trả `200 OK` giả mạo cho ID không tồn tại, đã xóa, hoặc sai định dạng
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-14`, Spec 3.4
- **Endpoints:** `PUT /api/categories/:id`, `DELETE /api/categories/:id`
- **Steps to Reproduce:**
  1. Gửi `PUT /api/categories/999999` và `DELETE /api/categories/999999`.
  2. Gửi `DELETE /api/categories/abc` và `DELETE /api/categories/1%20OR%201=1`.
  3. Xóa danh mục `{{catLife}}` lần 1 (`200`), rồi gửi lại `DELETE` và `PUT` cho chính `{{catLife}}` lần 2.
- **Expected Result:** Trả về **`404 Not Found`** (hoặc `400 Bad Request` cho `abc` / SQLi).
- **Actual Result:** Backend không kiểm tra `this.changes === 0` nên luôn trả về **`200 OK`** (`{"message": "Category updated"}` / `{"message": "Category deleted"}`).
- **Evidence:** Newman report (`TC-FR14-12..14`, `TC-FR14-19`, `TC-FR14-20`, `TC-FR14-31`, `TC-FR14-32`).

---

### `BUG-FR14-04`: Cho phép xóa danh mục đang được sản phẩm tham chiếu (Mất toàn vẹn tham chiếu)
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-14`, `FR-15`
- **Endpoint:** `DELETE /api/categories/:id`
- **Steps to Reproduce:**
  1. Tạo danh mục `{{catUsed}}` và tạo sản phẩm gắn `category_id = {{catUsed}}`.
  2. Gửi `DELETE /api/categories/{{catUsed}}`.
- **Expected Result:** Từ chối với `400` / `409 Conflict` vì danh mục đang có sản phẩm sử dụng.
- **Actual Result:** Trả về **`200 OK`**, xóa mất danh mục và để lại sản phẩm trỏ tới `category_id` không tồn tại.
- **Evidence:** Newman report (`TC-FR14-22`).

---

### `BUG-FR14-05`: Lưu trữ raw Stored XSS payload trên cả `POST` và `PUT /api/categories`
- **Severity:** High | **Found By:** AI (`POST`) + **Human Extension (`PUT`)** | **Oracle Ref:** `SEC-04`
- **Endpoints:** `POST /api/categories`, `PUT /api/categories/:id`
- **Steps to Reproduce:**
  1. Gửi `POST /api/categories` với `{"name": "<script>alert('xss')</script>"}`.
  2. Gửi `PUT /api/categories/{{catId}}` với `{"name": "<img src=x onerror=alert(1)>"}`.
- **Expected Result:** Từ chối `400 Bad Request` hoặc sanitize sạch thẻ HTML/JS nguy hiểm (`SEC-04`).
- **Actual Result:** Cả `POST` và `PUT` đều trả về **`200 OK`** và lưu nguyên raw script vào CSDL.
- **Evidence:** Newman report (`TC-FR14-33`, `TC-FR14-46a`).

---

### `BUG-FR14-06`: `Content-Type: text/plain` gây `500 Internal Server Error` & malformed JSON lộ stack trace
- **Severity:** Medium | **Found By:** AI (Step 1–2) | **Oracle Ref:** Spec 3.4
- **Endpoint:** `POST /api/categories`
- **Steps to Reproduce:**
  1. Gửi raw `{"name":"Plain"}` với header `Content-Type: text/plain`.
  2. Gửi raw malformed JSON `{"name": "Broken"` với `Content-Type: application/json`.
- **Expected Result:** Trả về `400` / `415` dạng JSON sạch, không `500` và không lộ stack trace.
- **Actual Result:** `text/plain` gây **`500 Internal Server Error`**; malformed JSON trả HTML lộ nguyên `SyntaxError` stack trace Express.
- **Evidence:** Newman report (`TC-FR14-35`, `TC-FR14-40`).

---

### `BUG-FR14-07` *(AI Missed)*: Tài khoản đã bị Admin xóa vẫn dùng JWT cũ tạo được danh mục mới
- **Severity:** Critical | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-12`, `FR-19`, `SEC-02`, `SEC-03`
- **Endpoint:** `POST /api/categories`
- **Steps to Reproduce:**
  1. Đăng ký `del_cat@eshop.com`, đăng nhập lấy `delCatToken`.
  2. Admin xóa `del_cat@eshop.com` qua `DELETE /api/admin/users/:id`.
  3. Dùng `delCatToken` gọi `POST /api/categories` với `{"name": "Ghost Deleted User Cat"}`.
- **Expected Result:** Từ chối `401 Unauthorized` / `403 Forbidden`.
- **Actual Result:** Trả về **`200 OK`** và tạo thành công danh mục mới (lỗ hổng kép: không kiểm tra user tồn tại + không kiểm tra `role = 'admin'`).
- **Evidence:** Newman report (`TC-FR14-41`).

---

### `BUG-FR14-08` *(AI Missed Normalization & Concurrency)*: Cho phép tạo nhiều danh mục trùng tên (chính xác, hoa/thường, và đồng thời)
- **Severity:** Medium | **Found By:** AI (`TC-FR14-16`) + **Human Extension (`TC-FR14-42`, `44`)** | **Oracle Ref:** `FR-14`
- **Endpoint:** `POST /api/categories`
- **Steps to Reproduce:**
  1. Tạo `"Thiết bị IoT"` rồi tạo lại `"Thiết bị IoT"`.
  2. Tạo `"Âm Thanh Hi-Fi"` rồi tạo `"  âm thanh hi-fi  "`.
  3. Gửi đồng thời 2 request `POST /api/categories` với cùng `{"name": "Race Condition Cat"}`.
- **Expected Result:** Từ chối bản ghi trùng tên (`400` / `409`).
- **Actual Result:** Cả 3 kịch bản đều trả **`200 OK`** và tạo nhiều bản ghi trùng tên trong bảng `categories`.
- **Evidence:** Newman report (`TC-FR14-16`, `TC-FR14-42`, `TC-FR14-44`).

---

### `BUG-FR14-09` *(AI Missed)*: SQLite ép kiểu ngầm cho phép leading-zero ID (`00{{catId}}`) sửa và xóa danh mục thật
- **Severity:** Medium | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-14`, Spec 3.4
- **Endpoints:** `PUT /api/categories/:id`, `DELETE /api/categories/:id`
- **Steps to Reproduce:**
  1. Tạo danh mục `{{catId45}}`.
  2. Gửi `PUT /api/categories/00{{catId45}}` và `DELETE /api/categories/00{{catId45}}`.
- **Expected Result:** Từ chối định dạng path param không chuẩn canonical integer (`400` / `404`).
- **Actual Result:** Cả `PUT` và `DELETE` đều trả về **`200 OK`** do SQLite ép kiểu `"00X"` sang `X`.
- **Evidence:** Newman report (`TC-FR14-45a`, `TC-FR14-45b`).
