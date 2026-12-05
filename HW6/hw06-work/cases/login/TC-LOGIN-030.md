# TC-LOGIN-030 · JWT cấp khi đăng nhập chưa được gửi qua header

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `profile-no-header` |
| Oracle | api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02 |
| Nguồn case / ID nguồn | AI / `A-030` |

## Preconditions

- Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "login": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "profile": "GET /api/users/me",
  "profileAuthorization": null
}
```

## Test steps

1. Đăng nhập đúng cho U.
2. Bằng client mới, gọi GET /api/users/me mà không gửi Authorization.

## Expected result

- API hồ sơ từ chối và không trả dữ liệu tài khoản.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
