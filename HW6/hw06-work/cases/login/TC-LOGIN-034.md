# TC-LOGIN-034 · Phản hồi lỗi hạn chế tiết lộ thông tin tài khoản

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `error-does-not-disclose-cause` |
| Oracle | README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-034` |

## Preconditions

- Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
- Xác nhận email thứ hai không có bản ghi.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "existing": "{{U_EMAIL}}",
  "unregistered": "{{UNREGISTERED_EMAIL}}",
  "password": "{{U_WRONG_PASSWORD}}"
}
```

## Test steps

1. Gửi một request sai mật khẩu cho U và một request cho email chưa đăng ký, trên dữ liệu thử.
2. Đối chiếu nội dung lỗi đã loại bí mật.

## Expected result

- Không có JWT được cấp. Thông báo lỗi không chỉ rõ tình trạng tồn tại tài khoản hoặc chi tiết nguyên nhân nhạy cảm.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
