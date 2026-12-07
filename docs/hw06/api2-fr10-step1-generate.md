# HW06 — API 2 (`FR-10`): Bước 1 — Generate Test Cases với AI (4 Lượt)

> **API mục tiêu (Pool B — `FR-10` · Mục 4.6):** `PUT /api/orders/:id/cancel`
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-10`, `FR-11`, `FR-13`, `SEC-01`, `SEC-02`, `SEC-04`, `SEC-05`, `SEC-06`, `SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 4.3, 4.4, 4.5, 4.6 & 6.2)
> **Tổng số test cases sinh ra:** **40 test cases** (vượt ngưỡng tối thiểu ≥ 35 cases/API)
> **Trạng thái:** Raw AI Output — sẵn sàng cho **Bước 2: Human Audit (`VALID` / `INVALID` / `INCOMPLETE`)**.

---

## Tóm tắt phân bổ theo 4 lượt sinh (Disciplined 4-Stage Generation)

| Lượt | Nhóm kỹ thuật | Số lượng | Phạm vi ID |
| :---: | :--- | :---: | :--- |
| **Lượt 1** | Domain Partitions & BVA (`:id` & Body) | 12 | `TC-FR10-01` → `TC-FR10-12` |
| **Lượt 2** | State Transitions (`FR-10` Order State Machine) | 11 | `TC-FR10-13` → `TC-FR10-23` |
| **Lượt 3** | Security (`SEC-02`–`SEC-07`, IDOR, SQLi, XSS, Mass Assignment) | 12 | `TC-FR10-24` → `TC-FR10-35` |
| **Lượt 4** | Schema Validation & Protocol Compliance | 5 | `TC-FR10-36` → `TC-FR10-40` |
| | **Tổng cộng** | **40** | |

---

## Lượt 1 — Domain Partitions & Boundary Value Analysis (12 Test Cases)

*Tham số phân tích:* Path parameter `:id` (mã đơn hàng nguyên dương) và Request Body (tùy chọn/rỗng theo Spec 4.6).
*Header mặc định cho Lượt 1:* `Authorization: Bearer {{userToken}}`, `Content-Type: application/json`, `X-Student-Id: {{student_id}}`.

| TC ID | Title | Preconditions | Method & Endpoint | Payload (JSON) | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-01` | Valid existing order ID (`pending`) | User đã đăng nhập và tạo đơn `{{orderId}}` ở trạng thái `pending` | `PUT /api/orders/{{orderId}}/cancel` | `{}` | `200` | Hủy đơn thành công, trạng thái chuyển sang `canceled` | FR-10, Spec 4.6 |
| `TC-FR10-02` | Non-existent positive order ID | User đã đăng nhập; ID `999999` không tồn tại | `PUT /api/orders/999999/cancel` | `{}` | `404` | Từ chối vì đơn hàng không tồn tại | FR-10, Spec 4.6 |
| `TC-FR10-03` | Order ID boundary `0` | User đã đăng nhập | `PUT /api/orders/0/cancel` | `{}` | `400` / `404` | Từ chối ID không hợp lệ (biên dưới số nguyên dương) | FR-10 |
| `TC-FR10-04` | Negative order ID (`-1`) | User đã đăng nhập | `PUT /api/orders/-1/cancel` | `{}` | `400` / `404` | Từ chối ID âm, không gây lỗi `500` | FR-10 |
| `TC-FR10-05` | Decimal / float order ID (`1.5`) | User đã đăng nhập | `PUT /api/orders/1.5/cancel` | `{}` | `400` / `404` | Từ chối ID không phải số nguyên | FR-10 |
| `TC-FR10-06` | Non-numeric string order ID (`abc`) | User đã đăng nhập | `PUT /api/orders/abc/cancel` | `{}` | `400` | Từ chối ID dạng chữ, không gây lỗi SQL `500` | FR-10 |
| `TC-FR10-07` | Very large integer order ID (overflow boundary) | User đã đăng nhập | `PUT /api/orders/999999999999999/cancel` | `{}` | `404` / `400` | Không crash server, trả lỗi không tìm thấy / không hợp lệ | FR-10 |
| `TC-FR10-08` | Whitespace order ID (`%20`) | User đã đăng nhập | `PUT /api/orders/%20/cancel` | `{}` | `400` / `404` | Từ chối ID chỉ chứa khoảng trắng | FR-10 |
| `TC-FR10-09` | Special characters in order ID (`!@#`) | User đã đăng nhập | `PUT /api/orders/!@%23/cancel` | `{}` | `400` / `404` | Từ chối ký tự đặc biệt trong path param | FR-10 |
| `TC-FR10-10` | Empty request body (no body) on valid cancel | User có đơn `{{orderId}}` trạng thái `pending` | `PUT /api/orders/{{orderId}}/cancel` | *(rỗng)* | `200` | Spec 4.6 không bắt buộc body → vẫn hủy thành công `200 OK` | Spec 4.6 |
| `TC-FR10-11` | Extra benign fields in body (`reason`) | User có đơn `{{orderId}}` trạng thái `pending` | `PUT /api/orders/{{orderId}}/cancel` | `{"reason": "Đổi ý không mua nữa"}` | `200` | Bỏ qua trường phụ an toàn, hủy đơn thành công | Spec 4.6 |
| `TC-FR10-12` | Leading-zero numeric order ID (`00{{orderId}}`) | User có đơn `{{orderId}}` trạng thái `pending` | `PUT /api/orders/00{{orderId}}/cancel` | `{}` | `200` / `400` | Xử lý nhất quán (không gây `500` hoặc lỗi tìm nhầm đơn khác) | FR-10 |

---

## Lượt 2 — State Transitions: `FR-10` Order State Machine (11 Test Cases)

Sơ đồ trạng thái nghiệp vụ `FR-10`:
`pending → confirmed → shipping → delivered` *(Final State)*
Hủy hợp lệ cho User: `pending → canceled`, `confirmed → canceled` *(Final State)*.
Cấm User hủy khi `shipping`, `delivered`, `canceled`; cấm chuyển trạng thái ra khỏi `delivered` hoặc `canceled`.

| TC ID | Title | State Transition | Preconditions & Steps | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-13` | Cancel order in `pending` state | `pending → canceled` (Valid) | User tạo đơn (`pending`) → gọi `PUT /api/orders/{{id}}/cancel` → kiểm tra lại qua `GET /api/orders/{{id}}` | `200` | Hủy thành công, `status === "canceled"` | FR-10 |
| `TC-FR10-14` | Cancel order in `confirmed` state | `confirmed → canceled` (Valid) | User tạo đơn → Admin gọi `PUT /api/admin/orders/{{id}}/status` sang `confirmed` → User gọi `PUT /api/orders/{{id}}/cancel` | `200` | Hủy thành công, `status === "canceled"` | FR-10 |
| `TC-FR10-15` | User attempts to cancel `shipping` order | `shipping → canceled` (Invalid for User) | User tạo đơn → Admin chuyển `confirmed` → `shipping` → User gọi `PUT /api/orders/{{id}}/cancel` | `400` / `403` | **Bị từ chối** vì `FR-10` cấm User tự hủy đơn đang `shipping`; trạng thái vẫn giữ `shipping` | FR-10 |
| `TC-FR10-16` | User attempts to cancel `delivered` order | `delivered → canceled` (Invalid — Final State) | User tạo đơn → Admin chuyển `confirmed → shipping → delivered` → User gọi `PUT /api/orders/{{id}}/cancel` | `400` | **Bị từ chối** vì `delivered` là trạng thái kết thúc; trạng thái vẫn giữ `delivered` | FR-10 |
| `TC-FR10-17` | Re-cancel an already `canceled` order | `canceled → canceled` (Invalid — Final State) | Đơn đã ở trạng thái `canceled` → User gọi lại `PUT /api/orders/{{id}}/cancel` lần 2 | `400` | **Bị từ chối** vì `canceled` là trạng thái kết thúc, không cho phép chuyển tiếp lại | FR-10 |
| `TC-FR10-18` | Reverse from `canceled` to `confirmed` (Admin) | `canceled → confirmed` (Invalid — Final State) | User hủy đơn (`pending → canceled`) → Admin gọi `PUT /api/admin/orders/{{id}}/status` với `{"status": "confirmed"}` | `400` | **Bị từ chối** vì không được chuyển từ trạng thái kết thúc `canceled` sang `confirmed` | FR-10, FR-18 |
| `TC-FR10-19` | Reverse from `canceled` to `shipping` (Admin) | `canceled → shipping` (Invalid — Final State) | User hủy đơn (`confirmed → canceled`) → Admin gọi `PUT /api/admin/orders/{{id}}/status` với `{"status": "shipping"}` | `400` | **Bị từ chối**, trạng thái đơn vẫn giữ `canceled` | FR-10, FR-18 |
| `TC-FR10-20` | Jump from `canceled` to `delivered` (Admin) | `canceled → delivered` (Invalid — Final State) | User hủy đơn (`pending → canceled`) → Admin gọi `PUT /api/admin/orders/{{id}}/status` với `{"status": "delivered"}` | `400` | **Bị từ chối**, trạng thái đơn vẫn giữ `canceled` | FR-10, FR-18 |
| `TC-FR10-21` | Canceled order reflected in order history | `canceled → GET my-orders` (Post-state check) | Sau khi hủy đơn `{{id}}`, gọi `GET /api/orders/my-orders` | `200` | Đơn `{{id}}` vẫn tồn tại trong lịch sử đơn hàng với `status === "canceled"` | FR-10, FR-11 |
| `TC-FR10-22` | Canceling Order A does not mutate Order B | `OrderA(canceled), OrderB(pending)` (Isolation) | Cùng 1 User tạo 2 đơn A và B (`pending`); chỉ gọi hủy đơn A | `200` | Đơn A là `canceled`, đơn B vẫn giữ nguyên `pending` | FR-10 |
| `TC-FR10-23` | Canceled order excluded from Admin revenue | `canceled → Admin Dashboard` (Cross-FR check) | Ghi nhận tổng doanh thu hiện tại, tạo đơn 500.000₫ rồi hủy; kiểm tra lại doanh thu | `200` | Doanh thu Admin (`FR-13`) không tăng vì chỉ tính đơn `delivered` | FR-10, FR-13 |

---

## Lượt 3 — Security Testing: `SEC-02` đến `SEC-07` (12 Test Cases)

| TC ID | Title | Security Vector | Request / Payload Details | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-24` | Missing `Authorization` header | Missing Auth | Gọi `PUT /api/orders/{{orderId}}/cancel` **không gửi** header `Authorization` | `401` | Từ chối truy cập do thiếu JWT Token hợp lệ | SEC-02 |
| `TC-FR10-25` | Empty Bearer token | Missing Auth | Header `Authorization: Bearer ` (chuỗi rỗng sau Bearer) | `401` | Từ chối truy cập `401 Unauthorized` | SEC-02 |
| `TC-FR10-26` | Malformed / forged JWT token | Invalid Token | Header `Authorization: Bearer invalid.jwt.signature` | `403` / `401` | Từ chối token sai chữ ký / sai định dạng | SEC-02 |
| `TC-FR10-27` | Wrong Authorization scheme (`Basic`) | Auth Bypass | Header `Authorization: Basic dGVzdDp0ZXN0` | `401` / `403` | Từ chối vì không phải JWT Bearer hợp lệ | SEC-02 |
| `TC-FR10-28` | Expired JWT token | Expired Token | Gửi JWT đã hết hạn (`exp` trong quá khứ) | `401` / `403` | Từ chối token hết hạn, không cho phép hủy đơn | SEC-02 |
| `TC-FR10-29` | **IDOR:** User B cancels User A's `pending` order | Broken Object Level Auth (IDOR) | User A tạo đơn `{{orderA}}`; User B dùng `{{userBToken}}` gọi `PUT /api/orders/{{orderA}}/cancel` | `403` / `404` | **Bị chặn:** User B không được hủy đơn của User A; hậu kiểm đơn A vẫn là `pending` | FR-11, SEC-07 |
| `TC-FR10-30` | **IDOR:** User B cancels User A's `confirmed` order | Broken Object Level Auth (IDOR) | User A có đơn `confirmed`; User B gọi `PUT /api/orders/{{orderA}}/cancel` | `403` / `404` | **Bị chặn:** Đơn của User A vẫn giữ trạng thái `confirmed` | FR-11, SEC-07 |
| `TC-FR10-31` | SQL Injection in `:id` (`1 OR 1=1`) | SQL Injection | `PUT /api/orders/1%20OR%201=1/cancel` với token hợp lệ | `400` / `404` | Parameterized query chặn SQLi; không hủy hàng loạt đơn hàng khác | SEC-05 |
| `TC-FR10-32` | SQL Injection destructive payload in `:id` | SQL Injection | `PUT /api/orders/1;%20DROP%20TABLE%20orders;--/cancel` | `400` / `404` | Chặn SQLi; gọi `GET /api/orders/my-orders` sau đó vẫn hoạt động bình thường | SEC-05 |
| `TC-FR10-33` | Mass Assignment in cancel body | Privilege / Field Tampering | Gửi body `{"status": "delivered", "total_amount": 0, "user_id": 1}` tới `PUT /api/orders/{{orderId}}/cancel` | `200` / `400` | Nếu `200`, kiểm tra `GET /api/orders/{{orderId}}`: `status` phải là `canceled` (không thành `delivered`), `total_amount` và `user_id` không đổi | FR-08, SEC-06 |
| `TC-FR10-34` | XSS payload in `:id` / body | Reflected / Stored XSS | `PUT /api/orders/%3Cscript%3Ealert(1)%3C%2Fscript%3E/cancel` | `400` / `404` | Từ chối an toàn; response không phản chiếu chuỗi `<script>alert(1)</script>` | SEC-04 |
| `TC-FR10-35` | Malformed JSON body with `application/json` | Error Handling | Gửi raw body `{"reason":` kèm header `Content-Type: application/json` | `400` | Trả về `400 Bad Request` dạng JSON sạch, không lộ stack trace `SyntaxError` của Express | Security Hygiene |

---

## Lượt 4 — Schema Validation & Protocol Compliance (5 Test Cases)

| TC ID | Title | Endpoint | Validation Criteria | Expected Status | Expected Schema / Headers | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-36` | Exact `200 OK` JSON schema on valid cancel | `PUT /api/orders/{{orderId}}/cancel` | Kiểm tra header & cấu trúc JSON thành công | `200` | `Content-Type: application/json`; body là JSON object hợp lệ có trường `message` (string, non-empty) | Spec 4.6 |
| `TC-FR10-37` | Error `4xx` JSON schema on invalid state cancel | `PUT /api/orders/{{deliveredId}}/cancel` | Hủy đơn ở trạng thái `delivered` | `400` | `Content-Type: application/json`; body có trường `error` hoặc `message` (string), không trả HTML/`500` | FR-10, Spec 4.6 |
| `TC-FR10-38` | Error `401` JSON schema when unauthenticated | `PUT /api/orders/{{orderId}}/cancel` | Gọi không có `Authorization` header | `401` | `Content-Type: application/json`; body chứa `error` (string, VD `"Unauthorized"`), không lộ thông tin đơn hàng | SEC-02 |
| `TC-FR10-39` | Wrong HTTP method on cancel endpoint | `DELETE /api/orders/{{orderId}}/cancel` | Gửi `DELETE` hoặc `POST` thay vì `PUT` | `404` / `405` | Không thực hiện hủy đơn; không trả `200` hay `500` | Spec 4.6, Protocol |
| `TC-FR10-40` | No sensitive data leakage in cancel response | `PUT /api/orders/{{orderId}}/cancel` | Kiểm tra toàn bộ keys trả về khi hủy đơn hợp lệ | `200` | Response không chứa `password`, `reset_token`, `SECRET_KEY`, hay thông tin nội bộ CSDL | SEC-01 |

---

## Bước tiếp theo (Dành cho Bước 2 — Human Audit)
1. Tạo Git commit cho Bước 1 của API 2:
   ```powershell
   git add docs/hw06/api2-fr10-step1-generate.md
   git commit -m "api2(FR-10): step 1 - generate 40 test cases across 4 stages with AI"
   ```
2. Rà soát thủ công **40/40 test cases** (`TC-FR10-01` → `TC-FR10-40`), gắn nhãn **`VALID` / `INVALID` / `INCOMPLETE`** kèm lý do + chỉnh sửa ở **Bước 2 (Human Audit)**.
3. Gợi ý các điểm cần soi kỹ khi Audit Bước 2:
   - Các mã status ghi nước đôi (`400 / 404` ở `TC-FR10-03..05`, `400 / 403` ở `TC-FR10-15`, `403 / 404` ở `TC-FR10-29..30`, `200 / 400` ở `TC-FR10-12`, `33`) cần chốt rõ tiêu chí Pass/Fail.
   - `TC-FR10-23` (kiểm tra doanh thu Admin Dashboard `FR-13`) cần kiểm tra xem `api_specification.md` có endpoint dashboard riêng hay tính từ `GET /api/admin/orders`.
   - `TC-FR10-28` (Expired JWT) cần kiểm tra xem `POST /api/login` có cấp `exp` hay không, hoặc phải tự ký/tạo JWT hết hạn như thế nào khi chạy tự động trong Newman.
