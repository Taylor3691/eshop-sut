# TC-LOGIN-037 · Danh tính chưa đăng ký không làm khóa tài khoản thật

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `unknown-identity-lock-isolation` |
| Oracle | README.md FR-02 · api_specification.md §1.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-A-037` |

## Preconditions

- Dùng SQLite thử riêng và tài khoản fixture U còn hoạt động. Xác minh bộ đếm sai của U bằng 0 trước case.
- Xác nhận email N không tồn tại trong fixture. U và N là hai chuỗi email riêng, đã có thông tin đúng của U.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "unknown": {
    "email": "{{UNREGISTERED_EMAIL}}",
    "password": "{{DUMMY_PASSWORD}}"
  },
  "unknownAttempts": 3,
  "valid": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

## Test steps

1. Gửi ba lần đăng nhập với N. Chờ phản hồi mỗi lần.
2. Xác nhận các request N không cấp JWT.
3. Đăng nhập đúng bằng U ngay sau chuỗi request N.

## Expected result

- N không được xác thực. U đăng nhập thành công với HTTP 200 và có JWT.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
