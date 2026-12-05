# TC-LOGIN-002 · Email hợp lệ nhưng chưa đăng ký

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `email-unregistered` |
| Oracle | api_specification.md §1.2 · README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-002` |

## Preconditions

- Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
- Fixture xác nhận email thử chưa có tài khoản.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "body": {
    "email": "{{UNREGISTERED_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

## Test steps

1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
2. Kiểm tra kết quả xác thực và token được cấp nếu có.

## Expected result

- Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
