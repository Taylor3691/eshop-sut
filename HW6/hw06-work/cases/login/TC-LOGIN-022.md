# TC-LOGIN-022 · Khóa vẫn còn gần cuối cửa sổ 30 giây

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `lock-until-near-end` |
| Oracle | api_specification.md §1.2 · README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-022` |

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
  "failedAttempts": 3,
  "retryAtSeconds": 27
}
```

## Test steps

1. Gửi ba lần sai liên tiếp, ghi t0 sau phản hồi thứ ba.
2. Dùng đồng hồ đơn điệu gửi lần đúng quanh t0 + 27 giây. Ghi độ trễ, chạy lại nếu thao tác vượt cửa sổ 30 giây.

## Expected result

- Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
