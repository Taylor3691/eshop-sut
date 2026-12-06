# API-A · POST /api/register · Test case AI ban đầu

**Số lượng:** 43 ca AI; domain 33, state 4, security 4, schema 2. **Provisional/UNKNOWN:** 8. Mọi ca `Not Run`.

Nguồn: [Scope_API](../../Scope_API.md), [README](../../../README.md), [API specification](../../../api_specification.md). [JSON nguồn](raw/AI-A-cases.json) · [Coverage](AI-A-coverage.md).

| Test case | ID nguồn | Nhóm | Mục tiêu | Hành vi | Oracle |
| --- | --- | --- | --- | --- | --- |
| [TC-REGISTER-001](register/TC-REGISTER-001.md) | `A-001` | state | `new-to-registered` | Đăng ký bằng dữ liệu hợp lệ | SPEC |
| [TC-REGISTER-002](register/TC-REGISTER-002.md) | `A-002` | state | `duplicate-email` | Email đã đăng ký không tạo tài khoản thứ hai | SPEC |
| [TC-REGISTER-003](register/TC-REGISTER-003.md) | `A-003` | state | `rejected-then-corrected` | Request sai mật khẩu không chiếm email | SPEC |
| [TC-REGISTER-004](register/TC-REGISTER-004.md) | `A-004` | state | `distinct-emails` | Hai email khác nhau tạo hai tài khoản | SPEC |
| [TC-REGISTER-005](register/TC-REGISTER-005.md) | `A-005` | domain | `name-missing` | Thiếu họ tên | SPEC |
| [TC-REGISTER-006](register/TC-REGISTER-006.md) | `A-006` | domain | `name-empty` | Họ tên rỗng | INFERENCE |
| [TC-REGISTER-007](register/TC-REGISTER-007.md) | `A-007` | domain | `name-null` | Họ tên null | INFERENCE |
| [TC-REGISTER-008](register/TC-REGISTER-008.md) | `A-008` | domain | `name-whitespace` | Họ tên toàn khoảng trắng | ASSUMPTION |
| [TC-REGISTER-009](register/TC-REGISTER-009.md) | `A-009` | domain | `name-number` | Họ tên là số | ASSUMPTION |
| [TC-REGISTER-010](register/TC-REGISTER-010.md) | `A-010` | domain | `name-unicode` | Họ tên tiếng Việt có dấu | ASSUMPTION |
| [TC-REGISTER-011](register/TC-REGISTER-011.md) | `A-011` | domain | `email-missing` | Thiếu email | SPEC |
| [TC-REGISTER-012](register/TC-REGISTER-012.md) | `A-012` | domain | `email-empty` | Email rỗng | INFERENCE |
| [TC-REGISTER-013](register/TC-REGISTER-013.md) | `A-013` | domain | `email-null` | Email null | INFERENCE |
| [TC-REGISTER-014](register/TC-REGISTER-014.md) | `A-014` | domain | `email-no-at` | Email thiếu ký tự @ | SPEC |
| [TC-REGISTER-015](register/TC-REGISTER-015.md) | `A-015` | domain | `email-no-local` | Email thiếu phần trước @ | INFERENCE |
| [TC-REGISTER-016](register/TC-REGISTER-016.md) | `A-016` | domain | `email-no-domain` | Email thiếu domain | INFERENCE |
| [TC-REGISTER-017](register/TC-REGISTER-017.md) | `A-017` | domain | `email-internal-space` | Email có khoảng trắng ở giữa | INFERENCE |
| [TC-REGISTER-018](register/TC-REGISTER-018.md) | `A-018` | domain | `email-case-duplicate` | Email trùng khác chữ hoa chữ thường | ASSUMPTION |
| [TC-REGISTER-019](register/TC-REGISTER-019.md) | `A-019` | domain | `email-plus` | Email có dấu cộng ở local part | ASSUMPTION |
| [TC-REGISTER-020](register/TC-REGISTER-020.md) | `A-020` | domain | `email-trim` | Email có khoảng trắng đầu cuối | ASSUMPTION |
| [TC-REGISTER-021](register/TC-REGISTER-021.md) | `A-021` | domain | `password-missing` | Thiếu mật khẩu | SPEC |
| [TC-REGISTER-022](register/TC-REGISTER-022.md) | `A-022` | domain | `password-empty` | Mật khẩu rỗng | SPEC |
| [TC-REGISTER-023](register/TC-REGISTER-023.md) | `A-023` | domain | `password-null` | Mật khẩu null | INFERENCE |
| [TC-REGISTER-024](register/TC-REGISTER-024.md) | `A-024` | domain | `password-length-7` | Mật khẩu 7 ký tự | SPEC |
| [TC-REGISTER-025](register/TC-REGISTER-025.md) | `A-025` | domain | `password-length-8` | Mật khẩu đúng 8 ký tự | SPEC |
| [TC-REGISTER-026](register/TC-REGISTER-026.md) | `A-026` | domain | `password-length-9` | Mật khẩu 9 ký tự | SPEC |
| [TC-REGISTER-027](register/TC-REGISTER-027.md) | `A-027` | domain | `password-no-upper` | Mật khẩu không có chữ hoa | SPEC |
| [TC-REGISTER-028](register/TC-REGISTER-028.md) | `A-028` | domain | `password-no-lower` | Mật khẩu không có chữ thường | SPEC |
| [TC-REGISTER-029](register/TC-REGISTER-029.md) | `A-029` | domain | `password-no-digit` | Mật khẩu không có chữ số | SPEC |
| [TC-REGISTER-030](register/TC-REGISTER-030.md) | `A-030` | domain | `password-no-special` | Mật khẩu không có ký tự đặc biệt | SPEC |
| [TC-REGISTER-031](register/TC-REGISTER-031.md) | `A-031` | domain | `special-at` | Ký tự đặc biệt @ được chấp nhận | SPEC |
| [TC-REGISTER-032](register/TC-REGISTER-032.md) | `A-032` | domain | `special-dollar` | Ký tự đặc biệt $ được chấp nhận | SPEC |
| [TC-REGISTER-033](register/TC-REGISTER-033.md) | `A-033` | domain | `special-percent` | Ký tự đặc biệt % được chấp nhận | SPEC |
| [TC-REGISTER-034](register/TC-REGISTER-034.md) | `A-034` | domain | `special-star` | Ký tự đặc biệt * được chấp nhận | SPEC |
| [TC-REGISTER-035](register/TC-REGISTER-035.md) | `A-035` | domain | `special-question` | Ký tự đặc biệt ? được chấp nhận | SPEC |
| [TC-REGISTER-036](register/TC-REGISTER-036.md) | `A-036` | domain | `special-amp` | Ký tự đặc biệt & được chấp nhận | SPEC |
| [TC-REGISTER-037](register/TC-REGISTER-037.md) | `A-037` | domain | `special-hash` | Ký tự # ngoài tập được liệt kê | ASSUMPTION |
| [TC-REGISTER-038](register/TC-REGISTER-038.md) | `A-038` | security | `name-sql-payload` | Payload SQL trong tên không được thực thi | INFERENCE |
| [TC-REGISTER-039](register/TC-REGISTER-039.md) | `A-039` | security | `email-sql-payload` | Payload SQL trong email không đổi logic truy vấn | INFERENCE |
| [TC-REGISTER-040](register/TC-REGISTER-040.md) | `A-040` | security | `password-response-exposure` | Response không chứa mật khẩu | INFERENCE |
| [TC-REGISTER-041](register/TC-REGISTER-041.md) | `A-041` | security | `role-mass-assignment` | Trường role do client gửi không cấp Admin | INFERENCE |
| [TC-REGISTER-042](register/TC-REGISTER-042.md) | `A-042` | schema | `register-success-shape` | Shape phản hồi đăng ký thành công | SPEC |
| [TC-REGISTER-043](register/TC-REGISTER-043.md) | `A-043` | schema | `register-reject-shape` | Shape phản hồi đăng ký trùng email | UNKNOWN |
