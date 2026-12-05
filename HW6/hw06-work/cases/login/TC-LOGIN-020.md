# TC-LOGIN-020 · Lần đúng ngay sau hai lần sai

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `below-threshold` |
| Oracle | api_specification.md §1.2 · README.md FR-02 |
| Nguồn case / ID nguồn | AI / `A-020` |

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
  "failedAttempts": 2
}
```

## Test steps

1. Gửi hai lần sai liên tiếp cho U.
2. Gửi ngay một lần đúng cho U.

## Expected result

- Hai lần sai bị từ chối.
- Lần đăng nhập đúng thành công với HTTP 200.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
