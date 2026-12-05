# TC-LOGIN-033 · Hai JWT khác tài khoản xác định đúng hai chủ thể

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `jwt-identity-per-account` |
| Oracle | api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02 |
| Nguồn case / ID nguồn | AI / `A-033` |

## Preconditions

- Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
- Tài khoản V cũng đã đăng ký, chưa khóa và có 0 lần sai. Dùng hai bộ thông tin riêng.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "users": [
    "U",
    "V"
  ],
  "profile": "GET /api/users/me"
}
```

## Test steps

1. Đăng nhập đúng cho U và V. Giữ token trong hai biến độc lập.
2. Dùng lần lượt từng token gọi GET /api/users/me.

## Expected result

- Token của U trả hồ sơ U. Token của V trả hồ sơ V.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
