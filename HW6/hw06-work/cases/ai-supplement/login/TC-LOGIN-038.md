# TC-LOGIN-038 · Đăng nhập thành công từ client khác ngắt chuỗi sai

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `cross-client-success-breaks-streak` |
| Oracle | README.md FR-02 · api_specification.md §1.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-A-038` |

## Preconditions

- Dùng SQLite thử riêng và tài khoản fixture U còn hoạt động. Xác minh bộ đếm sai của U bằng 0 trước case.
- Chuẩn bị hai client HTTP độc lập C1 và C2 cùng dùng tài khoản U. Không tự động retry hoặc gửi request nền.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "client1": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_WRONG_PASSWORD}}"
  },
  "client2": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "firstFailures": 2,
  "secondFailures": 2
}
```

## Test steps

1. C1 gửi hai lần sai liên tiếp cho U.
2. C2 gửi thông tin đúng của U.
3. C1 tiếp tục gửi hai lần sai mới cho U.
4. C2 gửi thông tin đúng lần thứ hai.

## Expected result

- Hai lần đúng đều trả HTTP 200 và cấp JWT. Chuỗi sai thứ hai được tính sau lần thành công từ C2.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
