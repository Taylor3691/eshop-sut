# HW06 — API 2 (`FR-10`): Bước 3 — Human Extension (Mở rộng ≥ 5 Test Cases AI bỏ sót)

> **API mục tiêu (Pool B — `FR-10` · Mục 4.6):** `PUT /api/orders/:id/cancel`
> **Nguồn đầu vào:** [api2-fr10-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api2-fr10-step1-generate.md) & [api2-fr10-step2-audit.md](file:///d:/Projects/eshop-sut/docs/hw06/api2-fr10-step2-audit.md) (40 test cases sau Audit)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-07`, `FR-08`, `FR-09`, `FR-10`, `FR-18`, `FR-19`, `SEC-02`, `SEC-05`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 4.1–4.6, 5.1, 6.1–6.2)
> **Số test cases bổ sung:** **6 test cases** (`TC-FR10-41` → `TC-FR10-46`), nâng tổng số cho API 2 lên **46 test cases**.

---

## 1. Tóm tắt phân loại nguyên nhân AI bỏ sót (Root-Cause Analysis)

| Nhóm nguyên nhân (`Why AI Missed It`) | Số lượng | Các TC ID | Phân tích tổng quan |
| :--- | :---: | :--- | :--- |
| **`Prompt quality`** | **2** | `TC-FR10-41`, `TC-FR10-44` | Prompt Bước 1 chỉ yêu cầu kiểm tra IDOR giữa 2 User thường và doanh thu Admin (`FR-13`), chưa yêu cầu kiểm tra ranh giới quyền Admin gọi endpoint User và tác dụng phụ lên giỏ hàng (`FR-07`/`FR-08`) sau khi hủy đơn. |
| **`Model limitations`** | **2** | `TC-FR10-42`, `TC-FR10-43` | AI chỉ kiểm tra JWT tĩnh (thiếu/sai/hết hạn) và hủy lặp tuần tự (`TC-FR10-17`), bỏ qua vòng đời token sau khi tài khoản bị Admin xóa (`FR-19`) và lỗi tranh chấp đồng thời (TOCTOU Race Condition) khi 2 request hủy gửi cùng lúc. |
| **`API characteristics`** | **2** | `TC-FR10-45`, `TC-FR10-46` | Đặc thù riêng của EShop (Node.js + Express + SQLite): liên kết nghiệp vụ ngầm giữa mã giảm giá 1 lần dùng (`FR-09`) với hủy đơn (`FR-10`), và cách Express/SQLite xử lý ký tự phân tách đường dẫn mã hóa URL (`%2F`) trong `:id`. |
| **Tổng cộng** | **6** | `TC-FR10-41` → `TC-FR10-46` | **Vượt ngưỡng yêu cầu tối thiểu ≥ 5 test cases tự mở rộng / API** |

---

## 2. Bảng chi tiết 6 Test Cases tự mở rộng (`TC-FR10-41` → `TC-FR10-46`)

| TC ID | Category | Title | Preconditions | Method & Endpoint | Headers | Payload / Steps | Expected Status | Expected Schema / Behavior | Oracle Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-41` | Cross-Role Boundary | Admin JWT calls user-scoped `/api/orders/:id/cancel` on a customer's `pending` order | Customer A (`userA_fr10@eshop.com`) tạo đơn `{{orderA}}` (`pending`). Admin đăng nhập lấy `{{adminToken}}`. | `PUT /api/orders/{{orderA}}/cancel` | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | Gửi `{}` bằng `adminToken` lên endpoint của User (không phải `/api/admin/orders/:id/status`). Sau đó kiểm tra `GET /api/orders/{{orderA}}`. | `404` *(hoặc `403`)* | Endpoint `/api/orders/:id/cancel` chỉ thuộc phạm vi chủ đơn (`user_id = req.user.id`); Admin phải thao tác qua `/api/admin/orders/:id/status` (`FR-18`). Đơn `{{orderA}}` không bị đổi trạng thái ngoài ý muốn. | `FR-10`, `FR-18`, Spec 4.6 |
| `TC-FR10-42` | Security / Deleted Account JWT | Deleted user's still-valid JWT cancels an existing order (`FR-19` × `FR-10`) | Đăng ký user tạm `del_order@eshop.com`, đăng nhập lấy `{{delToken}}`, tạo đơn `{{delOrderId}}` (`pending`). Admin xóa user này qua `DELETE /api/admin/users/{{delUserId}}`. | `PUT /api/orders/{{delOrderId}}/cancel` | `Authorization: Bearer {{delToken}}`<br>`X-Student-Id: {{student_id}}` | Dùng lại `{{delToken}}` của tài khoản đã bị xóa gọi `PUT /api/orders/{{delOrderId}}/cancel` với `{}`. | `401` (hoặc `403`) | Token của tài khoản đã bị xóa phải bị từ chối truy cập (`SEC-02`), không được phép tiếp tục thay đổi trạng thái đơn hàng sau khi tài khoản không còn tồn tại trong CSDL. | `FR-10`, `FR-19`, `SEC-02` |
| `TC-FR10-43` | Concurrency / TOCTOU Race | Concurrent double-cancel on the same `pending` order | User tạo 1 đơn `{{raceOrderId}}` ở trạng thái `pending`. | `PUT /api/orders/{{raceOrderId}}/cancel` (×2 đồng thời) | `Authorization: Bearer {{userToken}}`<br>`X-Student-Id: {{student_id}}` | Gửi **đồng thời 2 request** hủy cùng `{{raceOrderId}}` (1 request qua `pm.sendRequest` trong Pre-request Script không chờ, 1 request chính ngay sau đó). | Đúng **1 request `200`** và **1 request `400`** *(không được cả hai cùng `200`)* | Đảm bảo tính nguyên tử (atomicity): không để xảy ra lỗi TOCTOU khiến cả 2 request đều đọc thấy `status = 'pending'` và cùng trả `200 OK` cho một trạng thái kết thúc `canceled`. | `FR-10` |
| `TC-FR10-44` | Cross-Endpoint State Integrity | Canceling an order does not corrupt or repopulate emptied cart (`FR-07` × `FR-08` × `FR-10`) | User thêm sản phẩm vào giỏ (`POST /api/cart`), đặt hàng (`POST /api/checkout` → giỏ bị xóa sạch, sinh đơn `{{cartOrderId}}` ở `pending`). | `PUT /api/orders/{{cartOrderId}}/cancel` → `GET /api/cart` | `Authorization: Bearer {{userToken}}`<br>`X-Student-Id: {{student_id}}` | 1. Hủy đơn `{{cartOrderId}}` (`200 OK`).<br>2. Gọi `GET /api/cart` kiểm tra trạng thái giỏ hàng.<br>3. Gọi `GET /api/orders/my-orders` kiểm tra đơn ở trạng thái `canceled`. | `200` | Giỏ hàng vẫn là mảng rỗng `[]` (không bị ghi đè/hỏng dữ liệu sau khi hủy đơn) và đơn trong lịch sử có `status === "canceled"`. | `FR-07`, `FR-08`, `FR-10` |
| `TC-FR10-45` | Cross-FR Business Logic (Oracle Gap) | Coupon `max_uses_per_user = 1` quota behavior after canceling `pending` order (`FR-09` × `FR-10`) | Đăng ký user riêng `coupon_cancel@eshop.com`, áp dụng mã `SAVE10` (`max_uses_per_user = 1`) + ghi nhận lượt dùng (`POST /api/coupon-usage`), tạo đơn `{{cpOrderId}}` (`pending`). | `PUT /api/orders/{{cpOrderId}}/cancel` → `POST /api/apply-coupon` | `Authorization: Bearer {{cpToken}}`<br>`X-Student-Id: {{student_id}}` | 1. Hủy đơn `{{cpOrderId}}` (`200 OK`).<br>2. Gọi `POST /api/apply-coupon` với `{"code": "SAVE10", "total_amount": 500000, "user_id": {{cpUserId}}}`. | `200` *(hoàn lượt mã khi hủy đơn `pending`)* | Kiểm chứng tính nhất quán giữa `FR-09` và `FR-10`: nếu hệ thống không hoàn lại lượt mã giảm giá khi đơn `pending` bị hủy (trả `400`), ghi nhận **Oracle Gap / Defect** vì người dùng mất oan mã giảm giá dù đơn chưa giao. | `FR-09`, `FR-10` |
| `TC-FR10-46` | Protocol / Routing Security | URL-encoded path traversal (`1%2F..%2F2`) in `:id` (`46a`) & trailing slash (`46b`) | User có đơn `{{orderId}}` ở trạng thái `pending`. *(Tách thành 2 request `46a` và `46b` trong Postman theo chuẩn Audit Bước 2).* | `46a`: `PUT /api/orders/1%2F..%2F2/cancel`<br>`46b`: `PUT /api/orders/{{orderId}}/cancel/` | `Authorization: Bearer {{userToken}}`<br>`X-Student-Id: {{student_id}}` | 1. `46a`: Gửi `:id` chứa `%2F..%2F` → kiểm tra không hủy nhầm đơn `1` hay `2`.<br>2. `46b`: Gửi đường dẫn có dấu `/` cuối cùng. | `46a`: `400` hoặc `404`<br>`46b`: `200` hoặc `404` *(không `500`)* | `46a` bị từ chối an toàn, không gây path traversal hay lỗi SQL `500`; `46b` xử lý ổn định theo chuẩn Express router. | `FR-10`, `SEC-05` |

---

## 3. Phân tích chi tiết "Tại sao AI bỏ sót?" (Dùng cho `AI-audit-report.md` & `AI-critique.md`)

1. **`TC-FR10-41` (Admin gọi endpoint hủy của User) — `Prompt quality`:**
   - Prompt Lượt 3 chỉ tập trung kiểm tra leo thang quyền chiều lên (`User B → User A` IDOR), không nhắc AI kiểm tra chiều ngang/ngược (`Admin` gọi endpoint thuộc phạm vi User `PUT /api/orders/:id/cancel` thay vì `/api/admin/orders/:id/status`).
2. **`TC-FR10-42` (JWT của tài khoản đã bị xóa vẫn hủy được đơn) — `Model limitations`:**
   - AI xem xác thực JWT như kiểm tra độc lập 1 request (thiếu token, sai chữ ký, hết hạn), không tự xâu chuỗi nghiệp vụ xóa tài khoản (`FR-19`) với việc thu hồi phiên JWT. Trên EShop (`server.js`), `authenticateToken` chỉ gọi `jwt.verify()` mà không kiểm tra user còn tồn tại trong bảng `users`, tạo lỗ hổng bảo mật thực tế.
3. **`TC-FR10-43` (Double-Cancel Race Condition / TOCTOU) — `Model limitations`:**
   - AI sinh test case tuần tự (`TC-FR10-17`: hủy lần 1 xong rồi mới gửi lần 2), hiếm khi tự nghĩ ra kịch bản đồng thời (concurrency). Trong `server.js`, endpoint thực hiện `db.get(...)` rồi mới gọi `db.run("UPDATE orders SET status = 'canceled' WHERE id = ?")` mà không có điều kiện `AND status IN ('pending','confirmed')` trong câu `UPDATE`, dễ bị TOCTOU khi 2 request đến song song.
4. **`TC-FR10-44` (Ảnh hưởng tới giỏ hàng `FR-07`/`FR-08` sau khi hủy đơn) — `Prompt quality`:**
   - Prompt Lượt 2 chỉ dẫn dắt AI kiểm tra State Machine `FR-10` và doanh thu `FR-13`, bỏ qua kiểm chứng tính toàn vẹn của giỏ hàng sau chuỗi `Cart → Checkout → Cancel`.
5. **`TC-FR10-45` (Hoàn lượt mã giảm giá `FR-09` khi hủy đơn `FR-10`) — `API characteristics`:**
   - `README.md` mô tả `FR-09` (Coupon) và `FR-10` (Order State Machine) ở hai mục tách biệt và không nêu rõ chính sách hoàn lại lượt dùng mã khi hủy đơn. AI chỉ bám sát câu chữ trong spec nên bỏ sót khoảng trống đặc tả (Oracle Gap) giữa 2 tính năng này.
6. **`TC-FR10-46` (URL-encoded path separator `%2F..%2F` & trailing slash) — `API characteristics`:**
   - AI thường kiểm tra các payload SQLi/XSS phổ biến (`1 OR 1=1`, `<script>`), nhưng bỏ qua các biên xử lý route đặc thù của Express với ký tự mã hóa URL `%2F` trong path parameter `:id`.

---

## 4. Tổng hợp bộ Test Cases hoàn chỉnh cho API 2 (`FR-10`) trước Bước 4

| Giai đoạn | Phạm vi ID | Số lượng | Trạng thái |
| :--- | :--- | :---: | :--- |
| Bước 1 + Bước 2 (AI Generate + Human Audit & Fix) | `TC-FR10-01` → `TC-FR10-40` | 40 | Đã chuẩn hóa (25 `VALID`, 10 `INCOMPLETE` đã sửa, 5 `INVALID` đã sửa) |
| Bước 3 (Human Extension) | `TC-FR10-41` → `TC-FR10-46` | 6 | Mới bổ sung (Cross-Role, Deleted JWT, Race Condition, Cart Integrity, Coupon Oracle Gap, URL Routing) |
| **Tổng cộng API 2 (`FR-10`)** | **`TC-FR10-01` → `TC-FR10-46`** | **46** | **Sẵn sàng đưa vào Postman Collection & Newman (Bước 4)** |

---

## Git Commit đề xuất cho Bước 3 (API 2)
```powershell
git add docs/hw06/api2-fr10-step3-extend.md
git commit -m "api2(FR-10): step 3 - extend 6 missed security, concurrency, and cross-FR state cases"
```
