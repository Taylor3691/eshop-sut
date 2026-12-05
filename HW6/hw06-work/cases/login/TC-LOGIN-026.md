# TC-LOGIN-026 · Tài khoản khóa lại ở chu kỳ mới sau khi mở

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `new-lock-cycle` |
| Oracle | api_specification.md §1.2 · README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-026` |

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
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttemptsPerCycle": 3,
  "waitAfterFirstSeconds": 31
}
```

## Test steps

1. Gửi ba lần sai cho U, đợi hơn 30 giây và xác nhận U đăng nhập đúng được.
2. Sau lần thành công, thực hiện chuỗi ba lần sai mới.
3. Thử mật khẩu đúng trong 5 giây sau lần sai thứ ba của chuỗi mới.

## Expected result

- Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
