# TC-LOGIN-032 · JWT đăng nhập đã hết hạn

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `profile-expired-session` |
| Oracle | api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02 |
| Nguồn case / ID nguồn | AI / `A-032` |

## Preconditions

- Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
- Fixture cho phép để JWT do SUT cấp hết hạn trong thời gian kiểm thử.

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
  "tokenCondition": "JWT do chính SUT cấp đã qua exp"
}
```

## Test steps

1. Đăng nhập đúng cho U trên fixture có thể kiểm soát thời gian hoặc thời gian sống hợp lệ.
2. Xác nhận thời điểm kiểm tra vượt exp của token đã cấp mà chưa đăng nhập lại.
3. Gọi GET /api/users/me với token đã hết hạn.

## Expected result

- API hồ sơ từ chối. Không cần giả định thời hạn JWT mặc định.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
