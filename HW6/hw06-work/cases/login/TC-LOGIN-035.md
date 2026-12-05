# TC-LOGIN-035 · Schema phản hồi thành công được công bố

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Schema |
| Kỹ thuật | Schema Validation |
| Điều kiện cần bao phủ | `success-json-token-user` |
| Oracle | api_specification.md §1.2 · README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-035` |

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
  "body": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

## Test steps

1. Đăng nhập đúng.
2. Xác nhận HTTP 200 và đọc phần phản hồi JSON.
3. Kiểm tra token và user theo các trường đã mô tả.

## Expected result

- Có token dạng chuỗi JWT có thể phân tích cấu trúc và có thông tin user. Không áp danh sách trường con hoặc quy tắc trường dư.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
