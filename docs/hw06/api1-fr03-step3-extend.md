# HW06 — API 1 (`FR-03`): Bước 3 — Human Extension (Mở rộng ≥ 5 Test Cases AI bỏ sót)

> **API mục tiêu (Pool A — `FR-03`):** `POST /api/forgot-password` & `POST /api/reset-password`
> **Nguồn đầu vào:** [api1-fr03-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api1-fr03-step1-generate.md) & [api1-fr03-step2-audit.md](file:///d:/Projects/eshop-sut/docs/hw06/api1-fr03-step2-audit.md) (40 test cases sau Audit)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-01`, `FR-02`, `FR-03`, `SEC-01`–`SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 1.2, 1.3, 1.4, 2.1)
> **Số test cases bổ sung:** **7 test cases** (`TC-FR03-41` → `TC-FR03-47`), nâng tổng số cho API 1 lên **47 test cases**.

---

## 1. Tóm tắt phân loại nguyên nhân AI bỏ sót (Root-Cause Analysis)

| Nhóm nguyên nhân (`Why AI Missed It`) | Số lượng | Các TC ID | Phân tích tổng quan |
| :--- | :---: | :--- | :--- |
| **`Prompt quality`** | **2** | `TC-FR03-43`, `TC-FR03-47` | Prompt Bước 1 chỉ yêu cầu phân vùng lỗi định dạng email & chiếm đoạt chéo email (`cross-email`), chưa yêu cầu kiểm tra chuẩn hóa chuỗi (case/whitespace) và chuỗi chiếm quyền trực tiếp trên tài khoản đặc quyền `admin@eshop.com`. |
| **`Model limitations`** | **2** | `TC-FR03-42`, `TC-FR03-44` | AI kiểm tra độc lập từng request/field (chỉ kiểm tra login mật khẩu cũ, kiểm tra mật khẩu rỗng `""`), bỏ qua vòng đời phiên JWT đang hoạt động sau khi đổi mật khẩu và tính nguyên tử của OTP khi payload bị thiếu key / chỉ chứa khoảng trắng. |
| **`API characteristics`** | **3** | `TC-FR03-41`, `TC-FR03-45`, `TC-FR03-46` | Đặc thù riêng của EShop (Node.js + Express + SQLite): tương tác chéo giữa khóa tài khoản `FR-02` và reset `FR-03`, chính sách tái sử dụng mật khẩu cũ không ghi tường minh trong `README.md`, và ép kiểu ngầm (type affinity) của SQLite khi `resetToken` gửi dạng số/mảng. |
| **Tổng cộng** | **7** | `TC-FR03-41` → `TC-FR03-47` | **Vượt ngưỡng yêu cầu tối thiểu ≥ 5 test cases tự mở rộng / API** |

---

## 2. Bảng chi tiết 7 Test Cases tự mở rộng (`TC-FR03-41` → `TC-FR03-47`)

| TC ID | Category | Title | Preconditions | Method & Endpoint | Headers | Payload / Steps | Expected Status | Expected Schema / Behavior | Oracle Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-41` | Cross-Endpoint State | Reset password on a locked account (`FR-02` × `FR-03`) | Đăng ký user riêng `lock_reset_{ts}@eshop.com` (`OldPass1!`). Gọi `POST /api/login` sai mật khẩu 3 lần liên tiếp để tài khoản bị khóa (`403`). | `POST /api/forgot-password` → `POST /api/reset-password` → `POST /api/login` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}` | 1. `POST /api/forgot-password` `{ "email": "lock_reset_{ts}@eshop.com" }` → lấy `{{otp}}`.<br>2. `POST /api/reset-password` `{ "email": "...", "resetToken": "{{otp}}", "newPassword": "NewPass1!" }`.<br>3. Gọi ngay `POST /api/login` với `NewPass1!`. | `200` (tại bước 2 & 3) | Đặt lại mật khẩu thành công phải đồng thời xóa trạng thái khóa (`login_attempts = 0, locked_until = NULL`) để người dùng khôi phục quyền truy cập ngay bằng mật khẩu mới; không để kẹt `403` do bộ đếm cũ. | `FR-02`, `FR-03` |
| `TC-FR03-42` | Security / Session Lifecycle | Old active JWT invalidated after password reset | Đăng ký user riêng `jwt_inv_{ts}@eshop.com` (`OldPass1!`). Gọi `POST /api/login` lấy `{{oldToken}}`. | `POST /api/forgot-password` → `POST /api/reset-password` → `GET /api/users/me` | `Content-Type: application/json`<br>`Authorization: Bearer {{oldToken}}` (bước 3)<br>`X-Student-Id: {{student_id}}` | 1. Thực hiện đầy đủ `forgot-password` + `reset-password` sang `NewPass1!`.<br>2. Dùng lại `{{oldToken}}` (cấp trước khi đổi mật khẩu) gọi `GET /api/users/me`. | `401` (hoặc `403`) | Phiên đăng nhập/JWT cấp trước khi đặt lại mật khẩu phải bị thu hồi/vô hiệu hóa để ngăn kẻ tấn công tiếp tục chiếm phiên sau khi nạn nhân đã đổi mật khẩu. | `FR-02`, `FR-03`, `SEC-02` |
| `TC-FR03-43` | Domain Normalization | Email case-insensitivity & leading/trailing whitespace on `forgot-password` | User `test@eshop.com` đã tồn tại trong CSDL (chữ thường). | `POST /api/forgot-password` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}` | Gửi lần lượt:<br>- Case A: `{"email": "TEST@ESHOP.COM"}`<br>- Case B: `{"email": "  test@eshop.com  "}` | `200` | Hệ thống chuẩn hóa email (`trim()` + `toLowerCase()`) trước khi tra cứu, trả về `200 OK` cùng `resetToken` hợp lệ thay vì báo nhầm `404 User not found`. | `FR-01`, `FR-03`, Spec 1.3 |
| `TC-FR03-44` | Data Integrity / Atomicity | Omitted `newPassword` (`undefined`/`null`) or 8-space whitespace does NOT consume OTP or crash `500` | Đăng ký user `atom_{ts}@eshop.com` và gọi `POST /api/forgot-password` lấy `{{otp}}` hợp lệ. | `POST /api/reset-password` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}` | 1. Gửi `{"email": "atom_{ts}@eshop.com", "resetToken": "{{otp}}"}` (thiếu `newPassword`).<br>2. Gửi `{"email": "atom_{ts}@eshop.com", "resetToken": "{{otp}}", "newPassword": "        "}` (8 dấu cách).<br>3. Gửi lại đúng `{{otp}}` với `newPassword: "ValidPass1!"`. | Bước 1 & 2: `400`<br>Bước 3: `200` | Bước 1 & 2 bị từ chối `400 Bad Request` (không crash `500`, không ghi đè mật khẩu thành chuỗi khoảng trắng), đồng thời **không làm mất hiệu lực `{{otp}}`** nên Bước 3 vẫn đặt lại thành công `200`. | `FR-01`, `FR-03`, `SEC-07` |
| `TC-FR03-45` | Business Logic Edge Case | Reset password to the exact same current password | Đăng ký user `reuse_{ts}@eshop.com` với mật khẩu `SamePass1!`. Gọi `forgot-password` lấy `{{otp}}`. | `POST /api/reset-password` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}` | `{"email": "reuse_{ts}@eshop.com", "resetToken": "{{otp}}", "newPassword": "SamePass1!"}` | `400` *(hoặc ghi nhận Oracle Gap nếu chấp nhận `200`)* | Chính sách mật khẩu an toàn không nên cho phép đặt lại trùng mật khẩu hiện tại (`400 Bad Request`). Nếu SUT trả `200`, ghi nhận kết quả và kiểm tra xem OTP có bị vô hiệu hóa ngay sau đó không. | `FR-03`, `SEC-01` |
| `TC-FR03-46` | Type Coercion / Protocol Security | JSON numeric/array type coercion on `resetToken` | Đăng ký user `type_{ts}@eshop.com` và gọi `forgot-password` lấy `{{otp}}` (dạng chuỗi số). | `POST /api/reset-password` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}` | 1. Gửi `resetToken` dạng JSON Number không ngoặc kép: `{"email": "type_{ts}@eshop.com", "resetToken": {{otp_as_number}}, "newPassword": "NewPass1!"}`.<br>2. Gửi `resetToken` dạng Array: `{"email": "...", "resetToken": ["{{otp}}"], "newPassword": "NewPass1!"}`. | `400` | `resetToken` phải được kiểm tra chặt kiểu `string` khớp `/^\d{6}$/`; từ chối `400` với kiểu `number`/`array` thay vì để SQLite tự ép kiểu sang text và cho phép đổi mật khẩu. | `FR-03`, `SEC-07`, Spec 1.4 |
| `TC-FR03-47` | Security / Privilege Escalation Chain | Unauthenticated Admin account takeover via demo OTP exposure | Tài khoản quản trị `admin@eshop.com` tồn tại (chạy cuối chuỗi hoặc khôi phục lại `Admin123!` ngay sau test để không hỏng bộ test Admin). | `POST /api/forgot-password` → `POST /api/reset-password` → `POST /api/login` | `Content-Type: application/json`<br>`X-Student-Id: {{student_id}}`<br>*(Không có `Authorization` header)* | 1. Kẻ tấn công chưa đăng nhập gọi `POST /api/forgot-password` với `{"email": "admin@eshop.com"}`.<br>2. Đọc `resetToken` trả trực tiếp trong response.<br>3. Gọi `POST /api/reset-password` đổi mật khẩu admin thành `PwnedAdmin1!`.<br>4. Gọi `POST /api/login` lấy JWT `role = "admin"`. | Bước 1/3 phải chặn lộ OTP (không trả `resetToken` trực tiếp cho tài khoản Admin qua HTTP response không xác thực) | Không được phép để người dùng ẩn danh lấy được OTP của tài khoản `admin@eshop.com` qua HTTP response và chiếm trọn quyền Admin (`SEC-03`, `SEC-07`). *(Ghi nhận rủi ro bảo mật nghiêm trọng của thiết kế trả OTP trực tiếp trong response).* | `FR-03`, `FR-12`, `SEC-03`, `SEC-07` |

---

## 3. Phân tích chi tiết "Tại sao AI bỏ sót?" (Dùng cho `AI-audit-report.md` & `AI-critique.md`)

1. **`TC-FR03-41` (Reset mật khẩu trên tài khoản bị khóa) — `API characteristics`:**
   - AI sinh test case theo từng endpoint rời rạc (`FR-03`), không tự liên kết bảng `users` dùng chung các cột `login_attempts`, `locked_until` (`FR-02`) với `reset_token`, `password` (`FR-03`). Trong thực tế EShop (`backend/server.js`), câu lệnh `UPDATE users SET password = ?, reset_token = NULL` bỏ quên việc reset `locked_until` nên user bị khóa dù đổi mật khẩu thành công vẫn bị từ chối đăng nhập `403`.
2. **`TC-FR03-42` (Thu hồi JWT cũ sau khi đổi mật khẩu) — `Model limitations`:**
   - Ở Bước 1, AI nghĩ ra việc kiểm tra đăng nhập bằng mật khẩu cũ (`TC-FR03-20`), nhưng bỏ sót mối đe dọa thực tế hơn: phiên JWT đã cấp trước khi đổi mật khẩu vẫn còn sống. Đây là giới hạn phổ biến của LLM khi kiểm thử hệ thống stateless JWT mà không mô hình hóa vòng đời token xuyên suốt nhiều endpoint (`login` → `reset-password` → `users/me`).
3. **`TC-FR03-43` (Chuẩn hóa hoa/thường & khoảng trắng email) — `Prompt quality`:**
   - Prompt Lượt 1 chỉ tập trung vào email hợp lệ vs. sai cú pháp (`missing @`, `missing domain`, chuỗi rỗng), không nhắc AI kiểm tra biến thể tương đương hợp lệ về mặt ngữ nghĩa (case-folding & whitespace trimming) đối với email đã đăng ký.
4. **`TC-FR03-44` (Thiếu key `newPassword` / 8 khoảng trắng & tính nguyên tử của OTP) — `Model limitations`:**
   - AI chỉ kiểm tra `newPassword: ""` và thiếu từng nhóm ký tự (`TC-FR03-09..14`), bỏ qua hai biên nguy hiểm: (a) lược bỏ hoàn toàn key `newPassword` (`undefined` dễ làm lỗi ràng buộc `NOT NULL` trong SQLite hoặc gây `500`), và (b) chuỗi 8 dấu cách `"        "` vượt qua kiểm tra `length >= 8` sơ sài. Quan trọng hơn, AI không kiểm tra xem lỗi validation ở request đầu có vô tình tiêu thụ mất OTP hợp lệ hay không.
5. **`TC-FR03-45` (Đặt lại trùng mật khẩu cũ) — `API characteristics`:**
   - `README.md` chỉ nêu điều kiện độ mạnh mật khẩu theo `FR-01`, không đề cập tường minh quy tắc cấm tái sử dụng mật khẩu cũ. AI chỉ dịch các quy tắc viết rõ trong spec nên bỏ qua các nghiệp vụ ngầm (implicit business rules) và không phát hiện khoảng trống đặc tả (Oracle Gap).
6. **`TC-FR03-46` (Ép kiểu JSON `number`/`array` trên `resetToken`) — `API characteristics`:**
   - AI đã tạo case sai kiểu dữ liệu cho `email` (`TC-FR03-07`) nhưng bỏ qua `resetToken` — trường rất dễ bị ép kiểu ngầm trong Express + SQLite (SQLite tự chuyển integer `1234` khớp với cột `TEXT` `"1234"`), dẫn đến hành vi chấp nhận sai schema Spec 1.4.
7. **`TC-FR03-47` (Chuỗi chiếm quyền Admin qua `forgot-password` không xác thực) — `Prompt quality`:**
   - Ở Bước 1, AI chỉ kiểm tra lấy OTP của `test@eshop.com` rồi gán sang `admin@eshop.com` (`TC-FR03-26`), nhưng không đánh giá chuỗi tấn công trực tiếp (chaining attack) gọi thẳng `forgot-password` cho `admin@eshop.com` để thu `resetToken` từ HTTP response và chiếm quyền quản trị.

---

## 4. Tổng hợp bộ Test Cases hoàn chỉnh cho API 1 (`FR-03`) trước Bước 4

| Giai đoạn | Phạm vi ID | Số lượng | Trạng thái |
| :--- | :--- | :---: | :--- |
| Bước 1 + Bước 2 (AI Generate + Human Audit & Fix) | `TC-FR03-01` → `TC-FR03-40` | 40 | Đã chuẩn hóa (25 `VALID`, 10 `INCOMPLETE` đã sửa, 5 `INVALID` đã sửa) |
| Bước 3 (Human Extension) | `TC-FR03-41` → `TC-FR03-47` | 7 | Mới bổ sung (Cross-endpoint State, Session, Data Integrity, Security Chain) |
| **Tổng cộng API 1 (`FR-03`)** | **`TC-FR03-01` → `TC-FR03-47`** | **47** | **Sẵn sàng đưa vào Postman Collection & Newman (Bước 4)** |

---

## Git Commit đề xuất cho Bước 3
```powershell
git add docs/hw06/api1-fr03-step3-extend.md
git commit -m "api1(FR-03): step 3 - extend 7 missed security, state, and data-integrity test cases"
```
