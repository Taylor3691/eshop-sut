# TC-LOGIN-036 · Bộ đếm tăng đúng một sau từng lần sai

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `per-request-counter-delta` |
| Oracle | README.md FR-02 · api_specification.md §1.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-A-036` |

## Preconditions

- Dùng SQLite thử riêng và tài khoản fixture U còn hoạt động. Xác minh bộ đếm sai của U bằng 0 trước case.
- Có quyền đọc trường login_attempts của đúng fixture U qua phương tiện chẩn đoán chỉ đọc. Chỉ lưu giá trị đếm vào bằng chứng.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "badLogin": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_WRONG_PASSWORD}}"
  },
  "attempts": 2,
  "expectedCounters": [
    0,
    1,
    2
  ]
}
```

## Test steps

1. Đọc bộ đếm của U trước khi gửi request.
2. Gửi một lần sai tới POST /api/login, chờ phản hồi rồi đọc lại bộ đếm U.
3. Lặp lại một lần sai nữa và đọc bộ đếm ngay sau phản hồi, dùng cùng U.

## Expected result

- Cả hai lần sai bị từ chối và không cấp JWT.
- Bộ đếm quan sát theo thứ tự là 0, 1, 2. Mỗi lần sai có delta đúng 1.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
