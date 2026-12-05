# TC-LOGIN-039 · JWT đăng nhập Admin dùng được cho thao tác chỉ đọc của Admin

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02, FR-12, SEC-02, SEC-03 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `issued-admin-session-authorized-read` |
| Oracle | README.md FR-02, FR-12 và SEC-02–03 · api_specification.md §1.2, §6.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-A-039` |

## Preconditions

- Có tài khoản Admin thử được cấp đúng vai trò, chưa khóa. Dùng endpoint và SQLite thuộc môi trường được phép kiểm thử.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "login": {
    "email": "{{ADMIN_EMAIL}}",
    "password": "{{ADMIN_PASSWORD}}"
  },
  "verificationEndpoint": "GET /api/admin/orders"
}
```

## Test steps

1. Đăng nhập Admin hợp lệ và giữ JWT mới trong biến thử.
2. Dùng JWT mới gọi GET /api/admin/orders ở chế độ chỉ đọc.

## Expected result

- Login Admin trả HTTP 200 và cấp JWT. JWT được chấp nhận cho thao tác đọc danh sách đơn dành cho Admin.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
