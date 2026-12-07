# HW06 — API 2 (`FR-10`): Bước 5 — Bug Report (Markdown & GitHub Issues)

> **API mục tiêu (Pool B — `FR-10` · Mục 4.6):** `PUT /api/orders/:id/cancel`
> **Nguồn bằng chứng thực thi:** [api2-fr10-newman.html](file:///d:/Projects/eshop-sut/hw06/reports/api2-fr10-newman.html) & [api2-fr10-newman.json](file:///d:/Projects/eshop-sut/hw06/reports/api2-fr10-newman.json) (chạy thật trên `http://localhost:3000`, `X-Student-Id: 23120146`)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-07`, `FR-08`, `FR-09`, `FR-10`, `FR-18`, `FR-19`, `SEC-02`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 4.6)

---

## 1. Bảng tổng hợp 6 Bug thật phát hiện trên API 2 (`FR-10`)

| Bug ID | Tiêu đề ngắn gọn | Mức độ | Oracle Ref | Test Case(s) Fail | Phát hiện bởi | GitHub Issue |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| `BUG-FR10-01` | User có thể tự hủy đơn hàng đang ở trạng thái `shipping` | **Critical** | `FR-10` | `TC-FR10-15` + Post-check | AI (Bước 1–2) | [#279](https://github.com/Taylor3691/eshop-sut/issues/279) |
| `BUG-FR10-02` | Admin có thể chuyển đơn từ trạng thái kết thúc `canceled` sang `delivered` | **High** | `FR-10`, `FR-18` | `TC-FR10-20` | AI (Bước 1–2) | [#280](https://github.com/Taylor3691/eshop-sut/issues/280) |
| `BUG-FR10-03` | Thiếu validate `:id` (`abc` → `404`, `004` ép kiểu hủy đơn `4` → `200`) & malformed JSON lộ stack trace | **Medium** | `FR-10`, Spec 4.6 | `TC-FR10-06`, `12`, `35` | AI (Bước 1–2) | [#281](https://github.com/Taylor3691/eshop-sut/issues/281) |
| `BUG-FR10-04` | JWT của tài khoản đã bị Admin xóa vẫn hủy đơn hàng thành công (`200 OK`) | **High** | `FR-19`, `SEC-02` | `TC-FR10-42` | **Human (AI sót)** | [#282](https://github.com/Taylor3691/eshop-sut/issues/282) |
| `BUG-FR10-05` | Giỏ hàng không được xóa sau khi checkout & hủy đơn (`GET /api/cart` vẫn còn sản phẩm) | **Medium** | `FR-07`, `FR-08`, `FR-10` | `TC-FR10-44` | **Human (AI sót)** | [#283](https://github.com/Taylor3691/eshop-sut/issues/283) |
| `BUG-FR10-06` | Hủy đơn `pending` không hoàn lại lượt dùng mã giảm giá `SAVE10` (`max_uses_per_user = 1`) | **Medium** | `FR-09`, `FR-10` *(Oracle Gap)* | `TC-FR10-45` | **Human (AI sót)** | [#284](https://github.com/Taylor3691/eshop-sut/issues/284) |

---

## 2. Chi tiết từng Bug Report (Copy trực tiếp lên GitHub Issues kèm Screenshot)

### `BUG-FR10-01`: User có thể tự hủy đơn hàng đang ở trạng thái `shipping`
- **Severity:** Critical | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-10`
- **Endpoint:** `PUT /api/orders/:id/cancel`
- **Steps to Reproduce:**
  1. User đăng nhập (`test@eshop.com`), tạo đơn hàng mới qua `POST /api/checkout` (trạng thái `pending`).
  2. Admin chuyển trạng thái đơn hàng: `pending → confirmed → shipping` qua `PUT /api/admin/orders/:id/status`.
  3. User gọi `PUT http://localhost:3000/api/orders/{{orderId}}/cancel` với `Authorization: Bearer {{userToken}}`, `X-Student-Id: 23120146`.
  4. Hậu kiểm bằng `GET /api/orders/{{orderId}}`.
- **Expected Result:** Từ chối với `400 Bad Request` (hoặc `403 Forbidden`) theo `FR-10` (*"Khi đơn hàng đã ở trạng thái `shipping`, User không được phép tự hủy"*); trạng thái đơn vẫn là `shipping`.
- **Actual Result:** Trả về **`200 OK`** (`{"message": "Order canceled successfully"}`) và hậu kiểm `GET /api/orders/{{orderId}}` cho thấy `status` đã bị đổi thành **`"canceled"`**.
- **Evidence:** Newman report (`TC-FR10-15` + `Post-check TC-FR10-15`).

---

### `BUG-FR10-02`: Có thể chuyển đơn từ trạng thái kết thúc `canceled` sang `delivered`
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-10`, `FR-18`
- **Endpoint:** `PUT /api/admin/orders/:id/status` *(hậu điều kiện của `PUT /api/orders/:id/cancel`)*
- **Steps to Reproduce:**
  1. User hủy thành công đơn `{{orderId}}` (`pending → canceled`).
  2. Admin gọi `PUT http://localhost:3000/api/admin/orders/{{orderId}}/status` với body `{"status": "delivered"}`.
- **Expected Result:** Từ chối với `400 Bad Request` vì `canceled` là trạng thái kết thúc (Final State — `FR-10`).
- **Actual Result:** Trả về **`200 OK`** và chuyển trạng thái đơn đã hủy thành **`"delivered"`** (làm sai lệch hoàn toàn trạng thái đơn và doanh thu `FR-13`!).
- **Evidence:** Newman report (`TC-FR10-20`).

---

### `BUG-FR10-03`: Thiếu validate path param `:id` (`004` ép kiểu hủy đơn `4`, `abc` trả `404`) & malformed JSON lộ HTML stack trace
- **Severity:** Medium | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-10`, Spec 4.6
- **Endpoint:** `PUT /api/orders/:id/cancel`
- **Steps to Reproduce:**
  1. Gửi `PUT /api/orders/abc/cancel` (ID không phải số).
  2. Tạo đơn `id = 4` (`pending`), gửi `PUT /api/orders/004/cancel` (ID có số 0 đứng đầu không chuẩn).
  3. Gửi `PUT /api/orders/{{orderId}}/cancel` với raw malformed JSON `{"reason":` và `Content-Type: application/json`.
- **Expected Result:** Trả về `400 Bad Request` dạng JSON sạch; không ép kiểu ngầm `"004"` thành `4` và không lộ stack trace Express.
- **Actual Result:**
  - `abc` trả `404 Order not found` thay vì `400`.
  - `004` bị SQLite ép kiểu sang `4` và hủy thành công với **`200 OK`**.
  - Malformed JSON trả trang HTML chứa nguyên `SyntaxError` stack trace của Express.
- **Evidence:** Newman report (`TC-FR10-06`, `TC-FR10-12`, `TC-FR10-35`).

---

### `BUG-FR10-04` *(AI Missed)*: JWT của tài khoản đã bị Admin xóa vẫn hủy được đơn hàng
- **Severity:** High | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-19`, `SEC-02`
- **Endpoint:** `PUT /api/orders/:id/cancel`
- **Steps to Reproduce:**
  1. Đăng ký tài khoản tạm `del_order@eshop.com`, đăng nhập lấy `delOrderToken`, tạo đơn hàng `{{orderId}}` (`pending`).
  2. Admin xóa tài khoản `del_order@eshop.com` qua `DELETE /api/admin/users/{{delOrderUserId}}` (`200 OK`).
  3. Dùng lại `delOrderToken` gọi `PUT /api/orders/{{orderId}}/cancel`.
- **Expected Result:** Từ chối `401 Unauthorized` (hoặc `403 Forbidden`) vì tài khoản sở hữu JWT không còn tồn tại.
- **Actual Result:** Trả về **`200 OK`** và vẫn hủy đơn thành công vì middleware `authenticateToken` không kiểm tra sự tồn tại của user trong CSDL.
- **Evidence:** Newman report (`TC-FR10-42`).

---

### `BUG-FR10-05` *(AI Missed)*: Giỏ hàng không bị xóa sau khi Checkout & Hủy đơn
- **Severity:** Medium | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-07`, `FR-08`, `FR-10`
- **Endpoint:** `POST /api/cart` → `POST /api/checkout` → `PUT /api/orders/:id/cancel` → `GET /api/cart`
- **Steps to Reproduce:**
  1. Thêm 1 sản phẩm vào giỏ hàng qua `POST /api/cart`.
  2. Đặt hàng qua `POST /api/checkout` (tạo đơn `pending`), sau đó hủy đơn qua `PUT /api/orders/:id/cancel`.
  3. Gọi `GET /api/cart`.
- **Expected Result:** `GET /api/cart` trả về mảng rỗng `[]` (theo `FR-08`: *"Sau thanh toán thành công, giỏ hàng được xóa"*).
- **Actual Result:** `GET /api/cart` vẫn trả về **`1` sản phẩm** cũ trong giỏ vì backend `POST /api/checkout` không xóa dữ liệu bảng `cart`.
- **Evidence:** Newman report (`TC-FR10-44`).

---

### `BUG-FR10-06` *(AI Missed — Oracle Gap)*: Hủy đơn `pending` không hoàn lại lượt dùng mã giảm giá `SAVE10`
- **Severity:** Medium | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-09`, `FR-10`
- **Endpoint:** `PUT /api/orders/:id/cancel` → `POST /api/apply-coupon`
- **Steps to Reproduce:**
  1. Đăng ký `coupon_cancel@eshop.com`, áp dụng `SAVE10` (`max_uses_per_user = 1`) và ghi nhận lượt dùng (`POST /api/coupon-usage`), tạo đơn `pending`.
  2. Hủy đơn `pending` qua `PUT /api/orders/:id/cancel` (`200 OK`).
  3. Gọi lại `POST /api/apply-coupon` với `code: "SAVE10"`, `total_amount: 500000`.
- **Expected Result:** Hoàn lại lượt sử dụng mã giảm giá khi đơn `pending` bị hủy (`200 OK`).
- **Actual Result:** Trả về **`400 Bad Request`** (báo đã hết lượt dùng) dù đơn hàng đã bị hủy ngay từ trạng thái `pending`.
- **Evidence:** Newman report (`TC-FR10-45`).

---

## 3. Ghi chú về State Pollution đã tự phát hiện & sửa khi chạy Bước 4
- Trong lần chạy Newman đầu tiên, `TC-FR10-20` (bắt bug Admin chuyển `canceled → delivered`) dùng `orderId13` khiến `TC-FR10-21` ngay sau đó bị **False Failure** (`expected 'delivered' to equal 'canceled'`).
- Đã sửa `TC-FR10-21` kiểm tra trên `orderId14` độc lập và chạy lại Newman — **0 False Positive, 0 False Failure**.
