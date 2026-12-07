# HW06 — API 1 (`FR-03`): Bước 5 — Bug Report (Markdown & GitHub Issues)

> **API mục tiêu (Pool A — `FR-03`):** `POST /api/forgot-password` & `POST /api/reset-password`
> **Nguồn bằng chứng thực thi:** [api1-fr03-newman.html](file:///d:/Projects/eshop-sut/hw06/reports/api1-fr03-newman.html) & [api1-fr03-newman.json](file:///d:/Projects/eshop-sut/hw06/reports/api1-fr03-newman.json) (chạy thật trên `http://localhost:3000`, `X-Student-Id: 23120146`)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-01`, `FR-02`, `FR-03`, `SEC-01`–`SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 1.3 & 1.4)

---

## 1. Bảng tổng hợp 10 Bug thật phát hiện trên API 1 (`FR-03`)

| Bug ID | Tiêu đề ngắn gọn | Mức độ | Oracle Ref | Test Case(s) Fail | Phát hiện bởi | GitHub Issue |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| `BUG-FR03-01` | OTP đặt lại mật khẩu chỉ có 4 chữ số thay vì 6 chữ số | **High** | `FR-03`, `SEC-07` | `TC-FR03-01`, `27`, `36` | AI (Bước 1–2) | [#269](https://github.com/Taylor3691/eshop-sut/issues/269) |
| `BUG-FR03-02` | Không kiểm tra độ mạnh mật khẩu mới ở `POST /api/reset-password` | **High** | `FR-01`, `FR-03` | `TC-FR03-09..14` | AI (Bước 1–2) | [#270](https://github.com/Taylor3691/eshop-sut/issues/270) |
| `BUG-FR03-03` | OTP không có thời hạn (TTL) và không chống brute-force | **High** | `SEC-07` | `TC-FR03-24`, `34` | AI (Bước 1–2) | [#271](https://github.com/Taylor3691/eshop-sut/issues/271) |
| `BUG-FR03-04` | Mật khẩu mới lưu dạng plaintext và lộ qua `GET /api/users/me` | **Critical** | `SEC-01` | `TC-FR03-33` | AI (Bước 1–2) | [#272](https://github.com/Taylor3691/eshop-sut/issues/272) |
| `BUG-FR03-05` | `POST /api/forgot-password` không validate đầu vào; `text/plain` gây `500`, malformed JSON lộ stack trace | **Medium** | `FR-01`, `FR-03` | `TC-FR03-03..07`, `35`, `40` | AI (Bước 1–2) | [#273](https://github.com/Taylor3691/eshop-sut/issues/273) |
| `BUG-FR03-06` | Đặt lại mật khẩu không mở khóa tài khoản đang bị khóa (`locked_until`) | **High** | `FR-02`, `FR-03` | `TC-FR03-41` | **Human (AI sót)** | [#274](https://github.com/Taylor3691/eshop-sut/issues/274) |
| `BUG-FR03-07` | JWT cũ cấp trước khi đổi mật khẩu vẫn còn hiệu lực `200 OK` | **High** | `FR-02`, `FR-03`, `SEC-02` | `TC-FR03-42` | **Human (AI sót)** | [#275](https://github.com/Taylor3691/eshop-sut/issues/275) |
| `BUG-FR03-08` | Thiếu `newPassword` hoặc mật khẩu 8 khoảng trắng (`"        "`) vẫn trả `200 OK`, ghi đè mật khẩu và tiêu thụ mất OTP | **High** | `FR-01`, `FR-03`, `SEC-07` | `TC-FR03-44a`, `44b`, `44c` | **Human (AI sót)** | [#276](https://github.com/Taylor3691/eshop-sut/issues/276) |
| `BUG-FR03-09` | SQLite ép kiểu ngầm chấp nhận `resetToken` kiểu JSON Number (`1234`) | **Medium** | `FR-03`, `SEC-07`, Spec 1.4 | `TC-FR03-46a` | **Human (AI sót)** | [#277](https://github.com/Taylor3691/eshop-sut/issues/277) |
| `BUG-FR03-10` | Lộ OTP tài khoản `admin@eshop.com` cho caller ẩn danh & không chuẩn hóa email / cho phép dùng lại mật khẩu cũ | **Critical** | `FR-03`, `FR-12`, `SEC-03`, `SEC-07` | `TC-FR03-43a/b`, `45`, `47` | **Human (AI sót)** | [#278](https://github.com/Taylor3691/eshop-sut/issues/278) |

---

## 2. Chi tiết từng Bug Report (Copy trực tiếp lên GitHub Issues kèm Screenshot)

### `BUG-FR03-01`: OTP đặt lại mật khẩu chỉ có 4 chữ số thay vì tối thiểu 6 chữ số
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-03`, `SEC-07`
- **Endpoint:** `POST /api/forgot-password`
- **Steps to Reproduce:**
  1. Gửi `POST http://localhost:3000/api/forgot-password` với header `Content-Type: application/json`, `X-Student-Id: 23120146`.
  2. Body: `{"email": "test@eshop.com"}`.
- **Expected Result:** Trả về `200 OK` kèm `resetToken` gồm **6 chữ số ngẫu nhiên** (`/^\d{6}$/`).
- **Actual Result:** Trả về `200 OK` nhưng `resetToken` chỉ có **4 chữ số** (kết quả chạy thực tế từ Newman: `"9513"`, `"5849"`, `"9551"`), giảm không gian khóa từ 1.000.000 xuống 9.000 tổ hợp, dễ bị brute-force.
- **Evidence:** Newman report (`TC-FR03-01`, `TC-FR03-27`, `TC-FR03-36`).

---

### `BUG-FR03-02`: `POST /api/reset-password` không kiểm tra độ mạnh mật khẩu mới
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-01`, `FR-03`
- **Endpoint:** `POST /api/reset-password`
- **Steps to Reproduce:**
  1. Gọi `POST /api/forgot-password` cho `domain_fr03@eshop.com` để lấy `resetToken`.
  2. Gọi `POST /api/reset-password` lần lượt với các mật khẩu yếu: `"Abc12!@"` (7 ký tự), `"abcdef1!"` (thiếu chữ hoa), `"ABCDEF1!"` (thiếu chữ thường), `"Abcdefg!"` (thiếu số), `"Abcdef12"` (thiếu ký tự đặc biệt), và `""` (rỗng).
- **Expected Result:** Tất cả đều bị từ chối với `400 Bad Request` theo quy tắc mật khẩu mạnh `FR-01`.
- **Actual Result:** Tất cả 6 trường hợp đều trả về **`200 OK`** (`{"message": "Password reset successfully"}`) và ghi đè mật khẩu yếu/rỗng vào CSDL.
- **Evidence:** Newman report (`TC-FR03-09` → `TC-FR03-14`).

---

### `BUG-FR03-03`: OTP không có thời hạn (TTL) và không có cơ chế chống brute-force
- **Severity:** High | **Found By:** AI (Step 1–2) | **Oracle Ref:** `SEC-07`
- **Endpoint:** `POST /api/forgot-password`, `POST /api/reset-password`
- **Steps to Reproduce:**
  1. Gọi `POST /api/forgot-password` cho `mass_fr03@eshop.com` lấy `resetToken` (không có trường `expiresAt`/`ttl`).
  2. Gửi liên tiếp 10 request `POST /api/reset-password` với các OTP sai (`000001`..`000010`).
  3. Gửi tiếp request thứ 11 với `resetToken` đúng ban đầu.
- **Expected Result:** OTP phải có thời hạn sử dụng (`SEC-07`) và bị vô hiệu hóa / rate-limit (`400`/`429`) sau nhiều lần đoán sai.
- **Actual Result:** Không có cơ chế TTL; sau 10 lần đoán sai liên tiếp, OTP ban đầu vẫn chấp nhận đổi mật khẩu `200 OK`.
- **Evidence:** Newman report (`TC-FR03-24`, `TC-FR03-34`).

---

### `BUG-FR03-04`: Mật khẩu sau khi đặt lại được lưu plaintext và lộ nguyên văn qua `GET /api/users/me`
- **Severity:** Critical | **Found By:** AI (Step 1–2) | **Oracle Ref:** `SEC-01`
- **Endpoint:** `POST /api/reset-password` → `GET /api/users/me`
- **Steps to Reproduce:**
  1. Đặt lại mật khẩu cho `mass_fr03@eshop.com` thành `"NewMassPass1!"`.
  2. Đăng nhập bằng `POST /api/login` lấy JWT token.
  3. Gọi `GET /api/users/me` với header `Authorization: Bearer <token>`.
- **Expected Result:** Mật khẩu phải được băm (hash) trong CSDL (`SEC-01`) và tuyệt đối không trả về trường `password` trong API response.
- **Actual Result:** `GET /api/users/me` trả `200 OK` kèm nguyên chuỗi `"password": "NewMassPass1!"` dạng plaintext.
- **Evidence:** Newman report (`TC-FR03-33`).

---

### `BUG-FR03-05`: Thiếu validation đầu vào, `Content-Type: text/plain` gây `500`, malformed JSON lộ stack trace
- **Severity:** Medium | **Found By:** AI (Step 1–2) | **Oracle Ref:** `FR-01`, `FR-03`
- **Endpoint:** `POST /api/forgot-password`
- **Steps to Reproduce:**
  1. Gửi email sai định dạng (`"testeshop.com"`, `"test@"`, `""`, `{}`, `123456`).
  2. Gửi raw JSON lỗi cú pháp `{"email": "test@eshop.com",`.
  3. Gửi body JSON nhưng đặt header `Content-Type: text/plain`.
- **Expected Result:** Trả về `400 Bad Request` (hoặc `415`) dạng JSON sạch, không lộ stack trace và không crash `500`.
- **Actual Result:**
  - Các email sai định dạng/rỗng/sai kiểu đều trả `404 User not found` thay vì `400`.
  - Malformed JSON trả HTML chứa nguyên stack trace `SyntaxError` của Express.
  - Header `Content-Type: text/plain` gây **`500 Internal Server Error`** (`req.body` là `undefined`).
- **Evidence:** Newman report (`TC-FR03-03` → `TC-FR03-07`, `TC-FR03-35`, `TC-FR03-40`).

---

### `BUG-FR03-06` *(AI Missed)*: Đặt lại mật khẩu không mở khóa tài khoản đang bị tạm khóa (`FR-02` × `FR-03`)
- **Severity:** High | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-02`, `FR-03`
- **Endpoint:** `POST /api/reset-password` → `POST /api/login`
- **Steps to Reproduce:**
  1. Đăng ký `lock_reset_fr03@eshop.com` (`OldPass1!`), cố tình đăng nhập sai 3 lần để tài khoản bị khóa (`403`).
  2. Gọi `POST /api/forgot-password` → `POST /api/reset-password` sang `NewPass1!` (`200 OK`).
  3. Gọi ngay `POST /api/login` với `NewPass1!`.
- **Expected Result:** Đặt lại mật khẩu thành công phải reset `login_attempts = 0` và `locked_until = NULL` để user đăng nhập lại ngay (`200 OK`).
- **Actual Result:** `POST /api/login` vẫn trả về **`403 Forbidden`** dù mật khẩu vừa được đổi thành công.
- **Evidence:** Newman report (`TC-FR03-41`).

---

### `BUG-FR03-07` *(AI Missed)*: Phiên JWT cũ vẫn còn hiệu lực sau khi đặt lại mật khẩu
- **Severity:** High | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-02`, `FR-03`, `SEC-02`
- **Endpoint:** `POST /api/reset-password` → `GET /api/users/me`
- **Steps to Reproduce:**
  1. Đăng nhập tài khoản `jwt_inv_fr03@eshop.com` lấy `oldJwtToken`.
  2. Thực hiện `forgot-password` + `reset-password` sang `NewPass1!`.
  3. Dùng lại `oldJwtToken` gọi `GET /api/users/me`.
- **Expected Result:** JWT cấp trước khi đổi mật khẩu phải bị thu hồi/vô hiệu hóa (`401`/`403`).
- **Actual Result:** `GET /api/users/me` vẫn trả về **`200 OK`** cùng toàn bộ thông tin người dùng.
- **Evidence:** Newman report (`TC-FR03-42`).

---

### `BUG-FR03-08` *(AI Missed)*: Thiếu trường `newPassword` hoặc mật khẩu 8 khoảng trắng vẫn trả `200 OK`, ghi đè mật khẩu và tiêu thụ mất OTP
- **Severity:** High | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-01`, `FR-03`, `SEC-07`
- **Endpoint:** `POST /api/reset-password`
- **Steps to Reproduce:**
  1. Tạo `atom_fr03@eshop.com` và gọi `POST /api/forgot-password` lấy `atomOtp`.
  2. Gọi `POST /api/reset-password` với body thiếu `newPassword`: `{"email": "atom_fr03@eshop.com", "resetToken": "{{atomOtp}}"}`.
  3. Gọi tiếp `POST /api/reset-password` với đúng `atomOtp` và `newPassword: "ValidPass1!"`.
  4. Xin `atomOtp2` mới và gọi `POST /api/reset-password` với mật khẩu 8 dấu cách `{"email": "atom_fr03@eshop.com", "resetToken": "{{atomOtp2}}", "newPassword": "        "}`.
- **Expected Result:** Bước 2 và Bước 4 phải bị từ chối `400 Bad Request` và **không tiêu thụ `atomOtp`** để Bước 3 thành công `200 OK`.
- **Actual Result:** Bước 2 trả về **`200 OK`** (ghi `NULL` vào `password` và xóa `reset_token = NULL`), khiến Bước 3 bị **`400 Invalid token or email`**. Ở Bước 4 (dùng `atomOtp2` mới), backend cũng chấp nhận mật khẩu 8 khoảng trắng với **`200 OK`**.
- **Evidence:** Newman report (`TC-FR03-44a`, `TC-FR03-44b`, `TC-FR03-44c`).

---

### `BUG-FR03-09` *(AI Missed)*: Ép kiểu ngầm (Type Coercion) chấp nhận `resetToken` kiểu JSON Number
- **Severity:** Medium | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-03`, `SEC-07`, Spec 1.4
- **Endpoint:** `POST /api/reset-password`
- **Steps to Reproduce:**
  1. Lấy `typeOtp` của `type_fr03@eshop.com`.
  2. Gửi `POST /api/reset-password` với `resetToken` là số nguyên không dấu ngoặc kép (VD `{"email": "type_fr03@eshop.com", "resetToken": 4821, "newPassword": "NewPass1!"}`).
- **Expected Result:** Kiểm tra chặt kiểu `string` khớp `/^\d{6}$/`, từ chối `400 Bad Request`.
- **Actual Result:** Trả về **`200 OK`** do SQLite tự động ép kiểu số sang chuỗi khi so sánh `reset_token = ?`.
- **Evidence:** Newman report (`TC-FR03-46a`).

---

### `BUG-FR03-10` *(AI Missed)*: Rủi ro chiếm quyền Admin qua OTP công khai (`admin@eshop.com`), không chuẩn hóa email & cho phép tái sử dụng mật khẩu cũ
- **Severity:** Critical (Security Design Risk) | **Found By:** **Human Extension (Step 3)** | **Oracle Ref:** `FR-03`, `FR-12`, `SEC-03`, `SEC-07`
- **Endpoint:** `POST /api/forgot-password`, `POST /api/reset-password`
- **Steps to Reproduce:**
  1. Gọi `POST /api/forgot-password` không cần xác thực với `{"email": "admin@eshop.com"}`.
  2. Đọc trực tiếp `resetToken` từ HTTP response để đổi mật khẩu tài khoản `admin@eshop.com`.
  3. *(Liên quan chuẩn hóa & mật khẩu cũ)*: Gửi `"TEST@ESHOP.COM"` hoặc `"  test@eshop.com  "` bị `404`; đặt lại trùng mật khẩu cũ (`SamePass1!`) vẫn trả `200 OK`.
- **Expected Result:** Không cho phép caller ẩn danh thu hoạch OTP chiếm quyền tài khoản đặc quyền `admin@eshop.com`; chuẩn hóa email (`trim/lowercase`) và cân nhắc chặn tái sử dụng mật khẩu hiện tại.
- **Actual Result:** Trả thẳng `resetToken` của `admin@eshop.com` trong HTTP response (`200 OK`), cho phép chiếm trọn quyền quản trị.
- **Evidence:** Newman report (`TC-FR03-47`, `TC-FR03-43a/b`, `TC-FR03-45`).

---

## 3. Hướng dẫn tạo GitHub Issues (Bắt buộc cho HW06)
1. Mở tab **Issues** trên repo GitHub public của bạn (`https://github.com/Taylor3691/eshop-sut/issues`).
2. Tạo GitHub Issue cho từng bug (`BUG-FR03-01` → `BUG-FR03-10`), dán nội dung từng mục ở trên và **đính kèm ảnh chụp màn hình** (từ Postman / Newman HTML report) vào **mỗi Issue**.
3. Cập nhật lại cột **GitHub Issue** trong bảng Mục 1 và chụp ảnh tổng quan trang GitHub Issues để đưa vào báo cáo nộp bài.
