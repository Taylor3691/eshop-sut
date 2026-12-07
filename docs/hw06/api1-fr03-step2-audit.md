# HW06 — API 1 (`FR-03`): Bước 2 — Human Audit (Rà soát & Chỉnh sửa)

> **API mục tiêu (Pool A — `FR-03`):** `POST /api/forgot-password` & `POST /api/reset-password`
> **Nguồn đầu vào:** [api1-fr03-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api1-fr03-step1-generate.md) (40 test cases sinh từ AI)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-01`, `FR-03`, `SEC-01`–`SEC-07`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 1.3 & 1.4)

---

## 1. Thống kê kết quả Audit (40 Test Cases)

| Nhãn Audit | Số lượng | Tỷ lệ | Ý nghĩa & Hành động |
| :--- | :---: | :---: | :--- |
| **`VALID`** | **25** | 62.5% | Đúng đặc tả, rõ input/output, sẵn sàng thực thi |
| **`INCOMPLETE`** | **10** | 25.0% | Thiếu precondition, gộp 2 biên vào 1 case, hoặc expected status mơ hồ → **Đã bổ sung & chuẩn hóa** |
| **`INVALID`** | **5** | 12.5% | Không chạy tự động được, giả định TTL không có trong spec, hoặc thiếu ánh xạ oracle → **Đã sửa lại hoàn chỉnh** |
| **Tổng cộng** | **40** | **100%** | **40/40 test cases đã sẵn sàng sau khi chỉnh sửa** |

---

## 2. Bảng chi tiết Audit từng Test Case (`TC-FR03-01` → `TC-FR03-40`)

### Nhóm 1 — Domain Partitions & BVA (`TC-FR03-01` → `TC-FR03-16`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-01` | Valid registered email | `VALID` | Khớp hoàn toàn Spec 1.3 & `FR-03` (trả `200`, `message`, `resetToken` 6 chữ số). | Giữ nguyên. |
| `TC-FR03-02` | Unregistered email | `INCOMPLETE` | Expected status ghi mơ hồ `404 / 400`, chưa có assertion cấm rò rỉ key `resetToken` trong body lỗi. | Chốt expected status `404`, response có `error` và **không** chứa key `resetToken`. |
| `TC-FR03-03` | Invalid email format (missing `@`) | `VALID` | Phù hợp `FR-01`/`FR-03`, input và expected `400` rõ ràng. | Giữ nguyên. |
| `TC-FR03-04` | Invalid email format (missing domain) | `VALID` | Phân vùng lỗi định dạng email khác biệt với `TC-FR03-03`, rõ ràng. | Giữ nguyên. |
| `TC-FR03-05` | Empty email string | `VALID` | Kiểm tra biên chuỗi rỗng `""`, expected `400` đúng oracle. | Giữ nguyên. |
| `TC-FR03-06` | Missing `email` key in body | `VALID` | Kiểm tra thiếu trường bắt buộc `{}`, expected `400` rõ ràng. | Giữ nguyên. |
| `TC-FR03-07` | Wrong data type for `email` (number/null) | `INCOMPLETE` | Tiêu đề ghi `(number/null)` nhưng payload chỉ gửi `123456`, chưa kiểm thử `null`. | Thu hẹp tiêu đề thành `Wrong data type for email (number: 123456)` và bổ sung case `null` vào file CSV data-driven ở Bước 4. |
| `TC-FR03-08` | Valid reset with strong 8-char password | `VALID` | Đúng biên tối thiểu 8 ký tự, đủ chữ hoa/thường/số/ký tự đặc biệt theo `FR-01`. | Giữ nguyên (lưu ý dùng user test riêng để tránh làm hỏng state user mặc định). |
| `TC-FR03-09` | Password 7 chars (BVA below min) | `VALID` | Biên dưới không hợp lệ (7 ký tự < 8), khớp `FR-01` & `FR-03`. | Giữ nguyên. |
| `TC-FR03-10` | Password missing uppercase letter | `VALID` | Phủ đúng quy tắc độ mạnh mật khẩu `FR-01`. | Giữ nguyên. |
| `TC-FR03-11` | Password missing lowercase letter | `VALID` | Phủ đúng quy tắc độ mạnh mật khẩu `FR-01`. | Giữ nguyên. |
| `TC-FR03-12` | Password missing numeric digit | `VALID` | Phủ đúng quy tắc độ mạnh mật khẩu `FR-01`. | Giữ nguyên. |
| `TC-FR03-13` | Password missing special character | `VALID` | Phủ đúng tập ký tự đặc biệt `@$!%*?&` trong `FR-01`. | Giữ nguyên. |
| `TC-FR03-14` | Empty `newPassword` | `VALID` | Biên rỗng cho mật khẩu mới, expected `400` chính xác. | Giữ nguyên. |
| `TC-FR03-15` | Invalid `resetToken` length (5 / 7 digits) | `INCOMPLETE` | Gộp 2 giá trị biên (5 chữ số & 7 chữ số) vào 1 case nhưng payload chỉ test `"12345"`. | Chốt `TC-FR03-15` chỉ test biên dưới 5 chữ số (`"12345"`); đưa biên trên 7 chữ số (`"1234567"`) vào dataset CSV ở Bước 4. |
| `TC-FR03-16` | Missing `resetToken` or non-numeric OTP | `INCOMPLETE` | Gộp 2 lỗi khác nhau (thiếu key vs sai định dạng chữ) nhưng chỉ test `"abcdef"`. | Chốt `TC-FR03-16` test non-numeric OTP (`"abcdef"`), assert `400` kèm JSON `error`. |

---

### Nhóm 2 — State Transitions (`TC-FR03-17` → `TC-FR03-25`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-17` | Reset password before requesting OTP | `INVALID` | Thiếu bước tạo user mới cụ thể (`POST /api/register`) nên không thể tự động hóa độc lập trong Newman. | Bổ sung Pre-request: `POST /api/register` tạo `nootp_{timestamp}@eshop.com`, sau đó gọi `POST /api/reset-password` với `"123456"` → assert `400`. |
| `TC-FR03-18` | Happy path end-to-end state flow | `VALID` | Luồng `S0 → S1 → S2` chuẩn xác theo `FR-03`. | Giữ nguyên (chạy trên tài khoản test riêng để cô lập dữ liệu). |
| `TC-FR03-19` | Login with NEW password after reset | `INCOMPLETE` | Thay đổi mật khẩu trực tiếp trên `test@eshop.com` mà không khôi phục sẽ gây lỗi hàng loạt cho các test suite khác (State Pollution). | Cô lập bằng tài khoản chuyên dụng `reset_flow@eshop.com` (hoặc khôi phục mật khẩu `Test1234!` sau khi hoàn tất chuỗi test). |
| `TC-FR03-20` | Login with OLD password after reset | `INCOMPLETE` | Expected status ghi mơ hồ `401 / 400` và cùng rủi ro state pollution với `TC-FR03-19`. | Chốt expected status `401` (Unauthorized) và chạy trên tài khoản cô lập `reset_flow@eshop.com`. |
| `TC-FR03-21` | Replay same OTP after successful reset | `VALID` | Kiểm chứng trực tiếp yêu cầu `SEC-07` (vô hiệu hóa OTP sau khi dùng). | Giữ nguyên. |
| `TC-FR03-22` | Re-request OTP invalidates previous OTP | `VALID` | Chuyển trạng thái `S1(OTP1) → S1'(OTP2)` hợp lý, kiểm tra `OTP1` bị hủy. | Giữ nguyên. |
| `TC-FR03-23` | Re-request OTP accepts latest OTP | `VALID` | Kiểm tra `OTP2` mới nhất hoạt động bình thường. | Giữ nguyên. |
| `TC-FR03-24` | Expired OTP rejected after TTL | `INVALID` | `README.md` (`SEC-07`) yêu cầu OTP có thời hạn nhưng **không quy định số giây TTL cụ thể**, nên không thể viết bước "chờ quá TTL" mơ hồ trong Newman. | Sửa thành: kiểm tra response/metadata có thời hạn hay không + test chờ ngưỡng tối thiểu demo (`65s` tương đương >2x thời gian khóa tài khoản 30s) để chứng minh SUT không cài đặt cơ chế hết hạn OTP (`SEC-07` defect). |
| `TC-FR03-25` | Reset password on deleted user account | `INCOMPLETE` | Thiếu chuỗi API setup cụ thể để tạo và xóa user, expected status ghi `404 / 400`. | Ghi rõ chuỗi setup: `POST /api/register` → `POST /api/forgot-password` → Admin `DELETE /api/admin/users/:id` → `POST /api/reset-password`; chốt assert `status` thuộc `[400, 404]` và không phải `200`. |

---

### Nhóm 3 — Security Testing (`TC-FR03-26` → `TC-FR03-35`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-26` | Cross-email OTP hijacking | `INCOMPLETE` | Expected status ghi `400 / 403` và thiếu bước hậu kiểm xác nhận mật khẩu của `admin@eshop.com` không bị đổi. | Chốt expected `400` (hoặc `403`) + thêm bước hậu kiểm `POST /api/login` với `admin@eshop.com` / `Admin123!` phải trả `200`. |
| `TC-FR03-27` | OTP entropy & randomness check | `VALID` | Rất sắc bén — kiểm tra trực tiếp `FR-03` & `SEC-07` (OTP 6 chữ số ngẫu nhiên; sẽ bắt được bug 4 chữ số thực tế của SUT). | Giữ nguyên. |
| `TC-FR03-28` | SQL Injection in `forgot-password` email | `VALID` | Phù hợp `SEC-05`, payload chuẩn, assert không trả OTP và không lỗi 500. | Giữ nguyên. |
| `TC-FR03-29` | SQL Injection in `reset-password` email | `VALID` | Phù hợp `SEC-05`, kiểm tra bảo vệ tài khoản admin. | Giữ nguyên. |
| `TC-FR03-30` | SQL Injection in `resetToken` | `VALID` | Phù hợp `SEC-05`, ngăn bypass điều kiện `AND reset_token = ?`. | Giữ nguyên. |
| `TC-FR03-31` | XSS payload in `email` / `resetToken` | `VALID` | Phù hợp `SEC-04`, kiểm tra không phản chiếu raw script. | Giữ nguyên. |
| `TC-FR03-32` | Mass Assignment (`role: "admin"`) in reset body | `INVALID` | Expected status ghi nước đôi `200 (hoặc 400)` mà không định nghĩa bước xác minh cuối cùng để kết luận Pass/Fail. | Sửa tiêu chí Pass rõ ràng: Sau khi gửi `POST /api/reset-password` kèm `"role": "admin"`, gọi `POST /api/login` và assert `response.user.role === "user"` (không leo thang lên `"admin"`). |
| `TC-FR03-33` | Password plaintext/hash leakage check | `VALID` | Phù hợp `SEC-01`, kiểm tra cả response `reset-password` và `GET /api/users/me` (sẽ phát hiện bug lộ mật khẩu plaintext thực tế!). | Giữ nguyên. |
| `TC-FR03-34` | Brute-force wrong OTP attempts | `INCOMPLETE` | Chưa kiểm tra bước hậu kiểm xem OTP đúng ban đầu có bị vô hiệu hóa sau 10 lần nhập sai liên tiếp hay không. | Bổ sung bước 11: gửi lại OTP đúng ban đầu để kiểm tra hệ thống có khóa/vô hiệu hóa OTP sau nhiều lần đoán sai hay không (`SEC-07`). |
| `TC-FR03-35` | Malformed JSON payload | `INVALID` | Oracle Ref ghi `"Security Hygiene"` không gắn với yêu cầu hệ thống; thiếu cấu hình gửi raw malformed body trong Postman. | Ánh xạ về chuẩn bảo mật xử lý đầu vào (không lộ stack trace Express), chỉ định Postman `body.mode = raw` với chuỗi JSON lỗi `{"email": "test@eshop.com",` và assert `400` + không chứa chuỗi `"SyntaxError"` / đường dẫn file. |

---

### Nhóm 4 — Schema Validation & Protocol (`TC-FR03-36` → `TC-FR03-40`)

| TC ID | Title | Nhãn Audit | Lý do (Reasoning) | Chỉnh sửa đã áp dụng (Correction) |
| :--- | :--- | :---: | :--- | :--- |
| `TC-FR03-36` | Exact 200 OK schema on `forgot-password` | `VALID` | Kiểm tra đầy đủ `Content-Type`, kiểu dữ liệu `message` & `resetToken` 6 chữ số theo Spec 1.3. | Giữ nguyên. |
| `TC-FR03-37` | Exact 200 OK schema on `reset-password` | `VALID` | Kiểm tra `Content-Type`, trường `message`, không lộ thông tin nhạy cảm theo Spec 1.4. | Giữ nguyên. |
| `TC-FR03-38` | Error 4xx schema on `forgot-password` | `INCOMPLETE` | Gộp 2 tình huống (`400` sai định dạng vs `404` không tồn tại) vào cùng 1 case schema. | Tách rõ test schema lỗi `404` khi gửi email không tồn tại: assert `Content-Type: application/json` và có key `error` kiểu `string`. |
| `TC-FR03-39` | Error 4xx schema on `reset-password` | `VALID` | Kiểm tra schema JSON lỗi `400` khi OTP sai, không trả HTML/500. | Giữ nguyên. |
| `TC-FR03-40` | Missing or wrong `Content-Type` header | `INVALID` | Thiếu payload mẫu cụ thể và ghi expected `400 / 415` chưa gắn điều kiện rõ với Express `express.json()`. | Sửa rõ payload raw `"{\"email\":\"test@eshop.com\"}"` kèm header `Content-Type: text/plain`; assert status `400` hoặc `415` và **không** được trả `500`. |

---

## 3. Nhận xét tổng hợp sau Bước 2 (Dùng cho AI Critique)
1. **Điểm AI làm tốt:** Phủ nhanh 40 test cases trên đủ 4 mảng, bắt được các quy tắc quan trọng trong `README.md` (độ mạnh mật khẩu `FR-01`, OTP 6 chữ số `FR-03`/`SEC-07`, SQLi `SEC-05`, lộ mật khẩu `SEC-01`).
2. **Các lỗi điển hình của AI phát hiện qua Human Audit:**
   - **Thiếu cô lập trạng thái (State Pollution):** AI dùng trực tiếp `test@eshop.com` cho các case đổi mật khẩu (`TC-FR03-19`, `20`) mà không khôi phục, dễ làm fail dây chuyền toàn bộ Postman Collection.
   - **Expected Status mơ hồ:** Thường ghi nước đôi (`404 / 400`, `200 (hoặc 400)`) khiến assertion tự động không xác định rõ Pass/Fail.
   - **Gộp nhiều điều kiện biên vào 1 test case:** (`TC-FR03-07`, `15`, `16`, `38`) tiêu đề nói 2 trường hợp nhưng payload chỉ gửi 1.
   - **Giả định chi tiết không có trong spec:** Đặt kỳ vọng chờ TTL OTP (`TC-FR03-24`) dù `README.md` chưa nêu rõ thời gian TTL.

---

## Git Commit đề xuất cho Bước 2
```powershell
git add docs/hw06/api1-fr03-step2-audit.md
git commit -m "api1(FR-03): step 2 - human audit 40 test cases and fix 15 invalid/incomplete cases"
```
