# HW06 — API 2 (`FR-10`): Bước 2 — Human Audit (Rà soát & Chỉnh sửa)

> **API mục tiêu (Pool B — `FR-10` · Mục 4.6):** `PUT /api/orders/:id/cancel`
> **Nguồn đầu vào:** [api2-fr10-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api2-fr10-step1-generate.md) (40 test cases sinh từ AI)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-10`, `FR-11`, `FR-13`, `SEC-01`–`SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 4.3–4.6 & 6.2)

---

## 1. Thống kê kết quả Audit (40 Test Cases)

| Nhãn Audit | Số lượng | Tỷ lệ | Ý nghĩa & Hành động |
| :--- | :---: | :---: | :--- |
| **`VALID`** | **25** | 62.5% | Đúng đặc tả, rõ input/output & tiêu chí Pass/Fail, sẵn sàng thực thi |
| **`INCOMPLETE`** | **10** | 25.0% | Expected status ghi nước đôi, thiếu bước tạo user/hậu kiểm, hoặc gộp 2 HTTP method → **Đã chuẩn hóa & bổ sung** |
| **`INVALID`** | **5** | 12.5% | Giả định API không tồn tại (`FR-13` Dashboard), không tự động hóa được (Expired JWT), hoặc expected mơ hồ → **Đã viết lại hoàn chỉnh** |
| **Tổng cộng** | **40** | **100%** | **40/40 test cases đã sẵn sàng sau khi chỉnh sửa** |

---

## 2. Bảng chi tiết Audit từng Test Case (`TC-FR10-01` → `TC-FR10-40`)

### Nhóm 1 — Domain Partitions & BVA (`TC-FR10-01` → `TC-FR10-12`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-01` | Valid existing order ID (`pending`) | `VALID` | Khớp hoàn toàn `FR-10` & Spec 4.6 (`200 OK`, chuyển `canceled`). | Giữ nguyên. |
| `TC-FR10-02` | Non-existent positive order ID (`999999`) | `VALID` | Phân vùng ID hợp lệ nhưng không tồn tại, expected `404` rõ ràng. | Giữ nguyên. |
| `TC-FR10-03` | Order ID boundary `0` | `INCOMPLETE` | Expected status ghi mơ hồ `400 / 404` và chưa assert JSON error sạch. | Chốt expected `400` (hoặc `404` với JSON `error`, cấm `200`/`500`) và đưa vào dataset BVA. |
| `TC-FR10-04` | Negative order ID (`-1`) | `INCOMPLETE` | Expected status ghi mơ hồ `400 / 404`. | Chốt expected `400` (hoặc `404` với JSON `error`, cấm `200`/`500`). |
| `TC-FR10-05` | Decimal / float order ID (`1.5`) | `INCOMPLETE` | Expected status ghi `400 / 404`, chưa chỉ rõ kiểm tra không hủy nhầm đơn `id = 1`. | Chốt expected `400` (hoặc `404`) + kiểm tra đơn `id = 1` (nếu có) không bị ảnh hưởng. |
| `TC-FR10-06` | Non-numeric string order ID (`abc`) | `VALID` | Biên sai kiểu dữ liệu, expected `400` rõ ràng, không gây lỗi SQL `500`. | Giữ nguyên. |
| `TC-FR10-07` | Very large integer order ID (`999999999999999`) | `INCOMPLETE` | Expected status ghi `404 / 400`, thiếu assertion kiểm tra JSON error schema. | Chốt expected `404` (hoặc `400`) + assert response là JSON có trường `error`. |
| `TC-FR10-08` | Whitespace order ID (`%20`) | `INCOMPLETE` | Expected status ghi `400 / 404`, chưa khẳng định không khớp đơn nào. | Chốt expected `[400, 404]` kèm JSON `error`, không trả `200`/`500`. |
| `TC-FR10-09` | Special characters in order ID (`!@#`) | `INCOMPLETE` | Expected status ghi `400 / 404`, thiếu assertion không trả `500`. | Chốt expected `[400, 404]` kèm JSON `error`, cấm `500`. |
| `TC-FR10-10` | Empty request body (no body) on valid cancel | `VALID` | Spec 4.6 không yêu cầu body → gửi không body vẫn trả `200 OK`, rất chuẩn. | Giữ nguyên. |
| `TC-FR10-11` | Extra benign fields in body (`reason`) | `VALID` | Kiểm tra khả năng bỏ qua trường phụ an toàn, expected `200 OK` rõ ràng. | Giữ nguyên. |
| `TC-FR10-12` | Leading-zero numeric order ID (`00{{orderId}}`) | `INVALID` | Expected status ghi nước đôi `200 / 400` (chấp nhận cả thành công lẫn lỗi) nên không xác định được Pass/Fail rõ ràng. | Sửa tiêu chí chốt: assert từ chối `[400, 404]` với định dạng path param không chuẩn canonical integer (hoặc nếu ghi nhận `200` thì gắn cờ SQLite type coercion). |

---

### Nhóm 2 — State Transitions (`TC-FR10-13` → `TC-FR10-23`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-13` | Cancel order in `pending` state | `VALID` | Chuyển trạng thái hợp lệ `pending → canceled` kèm bước hậu kiểm `GET /api/orders/{{id}}`. | Giữ nguyên. |
| `TC-FR10-14` | Cancel order in `confirmed` state | `VALID` | Đủ chuỗi setup Admin chuyển `confirmed` → User hủy `canceled`. | Giữ nguyên. |
| `TC-FR10-15` | User attempts to cancel `shipping` order | `INCOMPLETE` | Expected status ghi `400 / 403` và thiếu bước hậu kiểm rõ ràng bằng `GET /api/orders/{{id}}` khẳng định trạng thái vẫn là `shipping`. *(Trọng tâm bắt bug thật của EShop!)*. | Chốt expected `[400, 403]` (cấm `200`) + thêm request hậu kiểm `GET /api/orders/{{id}}` assert `status === "shipping"`. |
| `TC-FR10-16` | User attempts to cancel `delivered` order | `VALID` | Kiểm chứng trạng thái kết thúc `delivered` theo `FR-10`, expected `400` chính xác. | Giữ nguyên. |
| `TC-FR10-17` | Re-cancel an already `canceled` order | `VALID` | Kiểm chứng trạng thái kết thúc `canceled` không được hủy lại lần 2 (`400`). | Giữ nguyên. |
| `TC-FR10-18` | Reverse from `canceled` to `confirmed` (Admin) | `VALID` | Kiểm chứng hậu điều kiện Final State `canceled` theo `FR-10` & `FR-18`. | Giữ nguyên (bổ sung hậu kiểm `GET /api/orders/{{id}}` vẫn là `canceled`). |
| `TC-FR10-19` | Reverse from `canceled` to `shipping` (Admin) | `VALID` | Kiểm chứng cấm nhảy ngược từ `canceled` sang `shipping`. | Giữ nguyên. |
| `TC-FR10-20` | Jump from `canceled` to `delivered` (Admin) | `VALID` | Kiểm chứng cấm nhảy cóc từ `canceled` sang `delivered`. | Giữ nguyên. |
| `TC-FR10-21` | Canceled order reflected in order history | `VALID` | Kiểm chứng tích hợp `FR-10` × `FR-11` (`GET /api/orders/my-orders`). | Giữ nguyên. |
| `TC-FR10-22` | Canceling Order A does not mutate Order B | `VALID` | Kiểm tra cô lập dữ liệu (tránh lỗi SQL thiếu mệnh đề `WHERE id = ?`). | Giữ nguyên. |
| `TC-FR10-23` | Canceled order excluded from Admin revenue | `INVALID` | Mô tả gọi *"kiểm tra lại doanh thu Admin Dashboard (`FR-13`)"* nhưng trong `api_specification.md` và `server.js` **không tồn tại endpoint `/api/admin/dashboard`** — doanh thu do client tự tính từ `GET /api/admin/orders`. | Sửa bước kiểm chứng: gọi `GET /api/admin/orders` (bằng `adminToken`), tính tổng `total_amount` của các đơn có `status === "delivered"` trước & sau khi tạo + hủy đơn mới, khẳng định tổng doanh thu không đổi. |

---

### Nhóm 3 — Security Testing (`TC-FR10-24` → `TC-FR10-35`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-24` | Missing `Authorization` header | `VALID` | Đúng `SEC-02`, expected `401` chính xác. | Giữ nguyên. |
| `TC-FR10-25` | Empty Bearer token | `VALID` | Biên rỗng của header `Authorization: Bearer `, expected `401` rõ ràng. | Giữ nguyên. |
| `TC-FR10-26` | Malformed / forged JWT token | `INCOMPLETE` | Expected status ghi `403 / 401` và thiếu hậu kiểm đơn hàng không bị đổi sang `canceled`. | Chốt expected `[401, 403]` + hậu kiểm `GET /api/orders/{{orderId}}` vẫn giữ `pending`. |
| `TC-FR10-27` | Wrong Authorization scheme (`Basic`) | `VALID` | Kiểm tra từ chối scheme không phải Bearer JWT (`401`/`403`). | Giữ nguyên. |
| `TC-FR10-28` | Expired JWT token | `INVALID` | Chỉ ghi *"Gửi JWT đã hết hạn (`exp` trong quá khứ)"* nhưng không cung cấp token hết hạn cụ thể hoặc cách tạo tự động → không thể chạy trong Newman. | Bổ sung chuỗi JWT mẫu có payload `{"id": 2, "role": "user", "exp": 1600000000}` đã ký hoặc hết hạn cứng trong Collection variable `expiredToken`, assert `[401, 403]`. |
| `TC-FR10-29` | **IDOR:** User B cancels User A's `pending` order | `INCOMPLETE` | Thiếu chuỗi API đăng ký/đăng nhập 2 user tách biệt (`userA`, `userB`) để tự động hóa độc lập trong Newman. | Bổ sung Pre-request setup: tạo `userA_idor@eshop.com` (tạo đơn `orderA`) và `userB_idor@eshop.com` (lấy `userBToken`); assert `[403, 404]` + hậu kiểm `orderA.status === "pending"`. |
| `TC-FR10-30` | **IDOR:** User B cancels User A's `confirmed` order | `VALID` | Phủ đúng IDOR ở trạng thái `confirmed`, có hậu kiểm giữ nguyên `confirmed`. | Giữ nguyên (tái sử dụng cặp `userA`/`userB` cô lập từ `TC-FR10-29`). |
| `TC-FR10-31` | SQL Injection in `:id` (`1 OR 1=1`) | `VALID` | Đúng `SEC-05`, kiểm tra không hủy hàng loạt đơn hàng khác. | Giữ nguyên. |
| `TC-FR10-32` | SQL Injection destructive payload in `:id` | `VALID` | Đúng `SEC-05`, có bước hậu kiểm `GET /api/orders/my-orders` sau payload `DROP TABLE`. | Giữ nguyên. |
| `TC-FR10-33` | Mass Assignment in cancel body | `INVALID` | Expected status ghi nước đôi `200 / 400` và thiếu bước lưu `originalTotalAmount` & `originalUserId` trước khi hủy để đối chiếu. | Sửa thành luồng 3 bước: (1) lưu `total_amount`/`user_id` gốc, (2) gửi `PUT /api/orders/{{id}}/cancel` kèm `{"status":"delivered","total_amount":0,"user_id":1}`, (3) `GET /api/orders/{{id}}` assert `status === "canceled"` và `total_amount`/`user_id` không đổi. |
| `TC-FR10-34` | XSS payload in `:id` | `VALID` | Đúng `SEC-04`, kiểm tra không phản chiếu raw `<script>` trong response. | Giữ nguyên. |
| `TC-FR10-35` | Malformed JSON body with `application/json` | `INVALID` | Oracle Ref ghi `"Security Hygiene"` chung chung, chưa chỉ định cấu hình raw body trong Postman và assertion cụ thể chống lộ stack trace Express. | Chỉ định `body.mode = raw` (`{"reason":`), `Content-Type: application/json`; assert status `400` và response body **không** chứa `"SyntaxError"` / `"node_modules"`. |

---

### Nhóm 4 — Schema Validation & Protocol (`TC-FR10-36` → `TC-FR10-40`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR10-36` | Exact `200 OK` JSON schema on valid cancel | `VALID` | Kiểm tra đầy đủ `Content-Type`, kiểu `message` non-empty theo Spec 4.6. | Giữ nguyên. |
| `TC-FR10-37` | Error `4xx` JSON schema on invalid state cancel | `VALID` | Kiểm tra JSON error sạch khi hủy đơn `delivered` (`400`), không trả HTML/`500`. | Giữ nguyên. |
| `TC-FR10-38` | Error `401` JSON schema when unauthenticated | `VALID` | Kiểm tra schema `401` chuẩn theo `SEC-02`, không lộ thông tin đơn hàng. | Giữ nguyên. |
| `TC-FR10-39` | Wrong HTTP method on cancel endpoint | `INCOMPLETE` | Gộp 2 HTTP method (`DELETE hoặc POST`) trong cùng 1 test case. | Chốt `TC-FR10-39` test riêng method `DELETE /api/orders/{{orderId}}/cancel`, assert `[404, 405]` + hậu kiểm đơn vẫn là `pending`. |
| `TC-FR10-40` | No sensitive data leakage in cancel response | `VALID` | Đúng `SEC-01`, kiểm tra không lộ `password`, `reset_token`, `SECRET_KEY`. | Giữ nguyên. |

---

## 3. Nhận xét tổng hợp sau Bước 2 (Dùng cho AI Critique)
1. **Điểm AI làm tốt:** Phủ tốt toàn bộ State Machine `FR-10` (`pending`/`confirmed`/`shipping`/`delivered`/`canceled`), IDOR, SQLi và Schema Validation trên 40 cases.
2. **Các lỗi điển hình của AI phát hiện qua Human Audit:**
   - **Ảo giác endpoint (`TC-FR10-23`):** AI giả định tồn tại API Admin Dashboard (`FR-13`) dù backend không có endpoint đó, cần tính từ `GET /api/admin/orders`.
   - **Expected Status nước đôi (`TC-FR10-03..05`, `12`, `15`, `33`):** Ghi kiểu `200 / 400` hoặc `400 / 404` thiếu bước hậu kiểm dữ liệu thực tế trong CSDL.
   - **Thiếu điều kiện chạy tự động (`TC-FR10-28`, `29`):** Yêu cầu Expired JWT và 2 tài khoản IDOR nhưng không định nghĩa cách tạo dữ liệu/token trong Postman/Newman.
   - **Gộp nhiều điều kiện vào 1 case (`TC-FR10-39`):** Gộp `DELETE` và `POST` vào cùng 1 dòng test case.

---

## Git Commit đề xuất cho Bước 2 (API 2)
```powershell
git add docs/hw06/api2-fr10-step2-audit.md
git commit -m "api2(FR-10): step 2 - human audit 40 test cases and fix 15 invalid/incomplete cases"
```
