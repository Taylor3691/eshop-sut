# HW06 — API 1 (`FR-03`): Bước 1 — Generate Test Cases với AI (4 Lượt)

> **API mục tiêu (Pool A — `FR-03`):** `POST /api/forgot-password` & `POST /api/reset-password`
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-03`, `FR-01`, `SEC-01`, `SEC-04`, `SEC-05`, `SEC-06`, `SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 1.3 & 1.4)
> **Tổng số test cases sinh ra:** **40 test cases** (vượt ngưỡng tối thiểu ≥ 35 cases/API)
> **Trạng thái:** Raw AI Output — sẵn sàng cho **Bước 2: Human Audit (`VALID` / `INVALID` / `INCOMPLETE`)**.

---

## Tóm tắt phân bổ theo 4 lượt sinh (Disciplined 4-Stage Generation)

| Lượt | Nhóm kỹ thuật | Số lượng | Phạm vi ID |
| :---: | :--- | :---: | :--- |
| **Lượt 1** | Domain Partitions & BVA | 16 | `TC-FR03-01` → `TC-FR03-16` |
| **Lượt 2** | State Transitions (OTP & Account Lifecycle) | 9 | `TC-FR03-17` → `TC-FR03-25` |
| **Lượt 3** | Security (`SEC-01`–`SEC-07`) | 10 | `TC-FR03-26` → `TC-FR03-35` |
| **Lượt 4** | Schema Validation & Protocol | 5 | `TC-FR03-36` → `TC-FR03-40` |
| | **Tổng cộng** | **40** | |

---

## Lượt 1 — Domain Partitions & Boundary Value Analysis (16 Test Cases)

### 1A. Endpoint `POST /api/forgot-password` (Tham số `email`)

| TC ID | Title | Preconditions | Payload (JSON) | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-01` | Valid registered email | User `test@eshop.com` tồn tại | `{"email": "test@eshop.com"}` | `200` | Trả về `message` và `resetToken` gồm 6 chữ số ngẫu nhiên | FR-03, Spec 1.3 |
| `TC-FR03-02` | Unregistered email | Email chưa đăng ký | `{"email": "notfound@eshop.com"}` | `404` / `400` | Từ chối tạo OTP cho email không tồn tại | FR-03 |
| `TC-FR03-03` | Invalid email format (missing `@`) | Không có | `{"email": "testeshop.com"}` | `400` | Từ chối do sai định dạng email | FR-01, FR-03 |
| `TC-FR03-04` | Invalid email format (missing domain) | Không có | `{"email": "test@"}` | `400` | Từ chối do sai định dạng email | FR-01, FR-03 |
| `TC-FR03-05` | Empty email string | Không có | `{"email": ""}` | `400` | Từ chối do thiếu email bắt buộc | FR-03 |
| `TC-FR03-06` | Missing `email` key in body | Không có | `{}` | `400` | Từ chối do thiếu trường `email` | FR-03 |
| `TC-FR03-07` | Wrong data type for `email` (number/null) | Không có | `{"email": 123456}` | `400` | Từ chối do sai kiểu dữ liệu (không gây 500) | FR-03 |

### 1B. Endpoint `POST /api/reset-password` (Tham số `email`, `resetToken`, `newPassword`)

| TC ID | Title | Preconditions | Payload (JSON) | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-08` | Valid reset with strong 8-char password (BVA min valid) | Đã gọi `forgot-password` lấy `{{otp}}` cho `test@eshop.com` | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "Abc123!@"}` | `200` | Đặt lại mật khẩu thành công (đúng biên 8 ký tự, đủ hoa/thường/số/đặc biệt) | FR-01, FR-03 |
| `TC-FR03-09` | Password 7 chars (BVA below min) | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "Abc12!@"}` | `400` | Từ chối vì mật khẩu < 8 ký tự | FR-01, FR-03 |
| `TC-FR03-10` | Password missing uppercase letter | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "abcdef1!"}` | `400` | Từ chối vì thiếu chữ hoa | FR-01, FR-03 |
| `TC-FR03-11` | Password missing lowercase letter | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "ABCDEF1!"}` | `400` | Từ chối vì thiếu chữ thường | FR-01, FR-03 |
| `TC-FR03-12` | Password missing numeric digit | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "Abcdefg!"}` | `400` | Từ chối vì thiếu chữ số | FR-01, FR-03 |
| `TC-FR03-13` | Password missing special character (`@$!%*?&`) | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "Abcdef12"}` | `400` | Từ chối vì thiếu ký tự đặc biệt | FR-01, FR-03 |
| `TC-FR03-14` | Empty `newPassword` | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": ""}` | `400` | Từ chối do mật khẩu mới rỗng | FR-01, FR-03 |
| `TC-FR03-15` | Invalid `resetToken` length (5 digits / 7 digits) | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "12345", "newPassword": "NewPassword123!"}` | `400` | Từ chối OTP không đủ 6 chữ số hoặc không khớp | FR-03, SEC-07 |
| `TC-FR03-16` | Missing `resetToken` or non-numeric OTP | Có `{{otp}}` hợp lệ | `{"email": "test@eshop.com", "resetToken": "abcdef", "newPassword": "NewPassword123!"}` | `400` | Từ chối OTP không phải 6 chữ số | FR-03, SEC-07 |

---

## Lượt 2 — State Transitions (9 Test Cases)

Sơ đồ trạng thái nghiệp vụ `FR-03`:
`S0 (No OTP)` → `POST /api/forgot-password` → `S1 (OTP Active)` → `POST /api/reset-password` → `S2 (Password Updated & OTP Consumed)`

| TC ID | Title | State Transition | Preconditions & Steps | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-17` | Reset password before requesting OTP | `S0 → Reset` (Invalid) | User mới đăng ký chưa từng gọi `forgot-password`; gửi `reset-password` với OTP bất kỳ `123456` | `400` | Từ chối vì chưa có OTP nào được phát hành | FR-03, SEC-07 |
| `TC-FR03-18` | Happy path end-to-end state flow | `S0 → S1 → S2` (Valid) | Gọi `forgot-password` nhận `{{otp}}` → gọi `reset-password` với `NewPass123!` | `200` | Đổi mật khẩu thành công, chuyển sang `S2` | FR-03 |
| `TC-FR03-19` | Login with NEW password after reset | `S2 → Login(new)` (Valid) | Sau `TC-FR03-18`, gọi `POST /api/login` với `NewPass123!` | `200` | Đăng nhập thành công, nhận JWT token mới | FR-02, FR-03 |
| `TC-FR03-20` | Login with OLD password after reset | `S2 → Login(old)` (Invalid) | Sau `TC-FR03-18`, gọi `POST /api/login` với mật khẩu cũ `Test1234!` | `401` / `400` | Mật khẩu cũ không còn hiệu lực | FR-02, FR-03 |
| `TC-FR03-21` | Replay same OTP after successful reset | `S2 → Reset(same OTP)` (Invalid) | Sau `TC-FR03-18`, gọi lại `POST /api/reset-password` với chính `{{otp}}` đã dùng và `AnotherPass1!` | `400` | Từ chối vì OTP phải bị vô hiệu hóa ngay sau khi dùng | SEC-07 |
| `TC-FR03-22` | Re-request OTP invalidates previous OTP | `S1(OTP1) → S1'(OTP2) → Reset(OTP1)` (Invalid) | Gọi `forgot-password` lần 1 (`OTP1`), gọi tiếp lần 2 (`OTP2`), thử reset bằng `OTP1` | `400` | `OTP1` phải hết hiệu lực khi `OTP2` được tạo | FR-03, SEC-07 |
| `TC-FR03-23` | Re-request OTP accepts latest OTP | `S1(OTP1) → S1'(OTP2) → Reset(OTP2)` (Valid) | Gọi `forgot-password` 2 lần, thử reset bằng `OTP2` mới nhất | `200` | Đặt lại mật khẩu thành công với `OTP2` | FR-03 |
| `TC-FR03-24` | Expired OTP rejected after TTL | `S1 → Expired → Reset` (Invalid) | Tạo OTP, chờ quá thời hạn TTL của OTP rồi gọi `POST /api/reset-password` | `400` | Từ chối OTP đã hết hạn | SEC-07 |
| `TC-FR03-25` | Reset password on deleted user account | `S_Deleted → Forgot/Reset` (Invalid) | Tạo user tạm, tạo OTP, Admin xóa user đó, sau đó gọi `reset-password` | `404` / `400` | Từ chối vì tài khoản không còn tồn tại | FR-03, FR-19 |

---

## Lượt 3 — Security Testing: `SEC-01` đến `SEC-07` (10 Test Cases)

| TC ID | Title | Security Vector | Payload / Request Details | Expected Status | Expected Behavior / Oracle | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-26` | Cross-email OTP hijacking | Account Takeover | Lấy `{{otp}}` của `test@eshop.com`, gửi `reset-password` với `email: "admin@eshop.com"` và `resetToken: "{{otp}}"` | `400` / `403` | Từ chối: OTP chỉ hợp lệ cho đúng email đã yêu cầu | FR-03, SEC-07 |
| `TC-FR03-27` | OTP entropy & randomness check | Weak OTP | Gọi `POST /api/forgot-password` 3 lần liên tiếp cho `test@eshop.com` | `200` | `resetToken` phải khớp regex `/^\d{6}$/` và sinh ngẫu nhiên (không cố định 1 mã hoặc < 6 chữ số) | FR-03, SEC-07 |
| `TC-FR03-28` | SQL Injection in `forgot-password` email | SQLi | `{"email": "' OR '1'='1"}` | `400` / `404` | Không trả về OTP của user khác, không lỗi SQL 500 | SEC-05 |
| `TC-FR03-29` | SQL Injection in `reset-password` email | SQLi | `{"email": "admin@eshop.com' --", "resetToken": "000000", "newPassword": "Hacked123!"}` | `400` | Parameterized query chặn SQLi, không đổi mật khẩu admin | SEC-05 |
| `TC-FR03-30` | SQL Injection in `resetToken` | SQLi | `{"email": "test@eshop.com", "resetToken": "' OR '1'='1", "newPassword": "Hacked123!"}` | `400` | Chặn SQLi, không vượt qua kiểm tra OTP | SEC-05 |
| `TC-FR03-31` | XSS payload in `email` / `resetToken` | Reflected/Stored XSS | `{"email": "<script>alert(1)</script>@eshop.com"}` | `400` | Từ chối định dạng, response không phản chiếu raw `<script>` | SEC-04 |
| `TC-FR03-32` | Mass Assignment (`role: "admin"`) in reset body | Privilege Escalation | `{"email": "test@eshop.com", "resetToken": "{{otp}}", "newPassword": "NewPass123!", "role": "admin"}` | `200` (hoặc `400`) | Nếu 200, login lại và kiểm tra `user.role` vẫn là `"user"` (không thành `"admin"`) | SEC-06 |
| `TC-FR03-33` | Password plaintext/hash leakage check | Sensitive Data Exposure | Gọi `reset-password` hợp lệ, kiểm tra response body & sau đó gọi `GET /api/users/me` | `200` | Response không chứa `newPassword` hay chuỗi `password` plaintext | SEC-01 |
| `TC-FR03-34` | Brute-force wrong OTP attempts | Rate Limit / Lockout | Gửi liên tiếp 10 request `POST /api/reset-password` với các OTP sai `000001`..`000010` | `400` / `429` | Không cho phép đoán OTP thành công; kiểm tra có cơ chế giới hạn/chống brute-force hay không | SEC-07 |
| `TC-FR03-35` | Malformed JSON payload | Input Handling | Gửi raw body `{"email": "test@eshop.com",` với header `Content-Type: application/json` | `400` | Trả về `400 Bad Request` dạng JSON sạch, không lộ stack trace Express | Security Hygiene |

---

## Lượt 4 — Schema Validation & Protocol Compliance (5 Test Cases)

| TC ID | Title | Endpoint | Validation Criteria | Expected Status | Expected Schema / Headers | Oracle Ref |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-36` | Exact 200 OK schema on `forgot-password` | `POST /api/forgot-password` | Kiểm tra header & JSON schema | `200` | `Content-Type: application/json`; body chứa đúng `message` (string) và `resetToken` (string 6 chữ số); không lộ `password`/`id`/`role` | Spec 1.3 |
| `TC-FR03-37` | Exact 200 OK schema on `reset-password` | `POST /api/reset-password` | Kiểm tra header & JSON schema | `200` | `Content-Type: application/json`; body chứa `message` (string, non-empty); không lộ `password`/`resetToken` | Spec 1.4 |
| `TC-FR03-38` | Error 4xx schema on `forgot-password` | `POST /api/forgot-password` | Gửi email không hợp lệ/không tồn tại | `400` / `404` | `Content-Type: application/json`; body là JSON object hợp lệ có trường `error` hoặc `message` (string), không trả HTML | Spec 1.3 |
| `TC-FR03-39` | Error 4xx schema on `reset-password` | `POST /api/reset-password` | Gửi OTP sai | `400` | `Content-Type: application/json`; body là JSON object hợp lệ có `error` hoặc `message` (string), không trả `500` | Spec 1.4 |
| `TC-FR03-40` | Missing or wrong `Content-Type` header | `POST /api/forgot-password` | Gửi body JSON nhưng đặt `Content-Type: text/plain` | `400` / `415` | Không gây crash `500 Internal Server Error`; xử lý lỗi rõ ràng | Protocol |

---

## Bước tiếp theo (Dành cho Bước 2 — Human Audit)
1. Tạo Git commit cho Bước 1:
   ```powershell
   git add docs/HW06-quy-trinh-5-buoc.md docs/hw06/api1-fr03-step1-generate.md
   git commit -m "api1(FR-03): step 1 - generate 40 test cases across 4 stages with AI"
   ```
2. Rà soát từng test case từ `TC-FR03-01` đến `TC-FR03-40` và gắn nhãn **`VALID` / `INVALID` / `INCOMPLETE`** kèm lý do + sửa chữa (Bước 2).
3. Lưu ý kiểm tra các điểm dễ bị `INVALID`/`INCOMPLETE` khi Audit:
   - `TC-FR03-24` (OTP TTL): Cần xác định chính xác xem `README.md` có quy định con số TTL cụ thể hay không (trong `README.md` chỉ nói *"có thời hạn"*, chưa nêu rõ bao nhiêu phút → cần làm rõ trong Bước 2 Audit!).
   - `TC-FR03-32` (Mass Assignment): Expected status đang ghi mơ hồ `200 (hoặc 400)` → nên chốt rõ theo đặc tả trong Bước 2 Audit!
   - `TC-FR03-02` & `TC-FR03-20`: Expected status đang ghi `404 / 400` và `401 / 400` → nên chốt 1 mã chuẩn rõ ràng kèm lý do khi Audit.
