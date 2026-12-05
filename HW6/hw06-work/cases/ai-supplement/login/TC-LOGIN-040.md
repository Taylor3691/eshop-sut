# TC-LOGIN-040 · Phiên sẵn có không xác thực hộ lần đăng nhập sai

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Login |
| Method / Path | `POST /api/login` |
| Requirement ID | FR-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `existing-session-does-not-authorize-bad-login` |
| Oracle | README.md FR-02 · api_specification.md §1.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-A-040` |

## Preconditions

- Dùng SQLite thử riêng và tài khoản fixture U còn hoạt động. Xác minh bộ đếm sai của U bằng 0 trước case.
- Dùng một client thử nghiệm và lấy được JWT hợp lệ từ lần đăng nhập ban đầu.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Request hồ sơ, nếu có, dùng Authorization theo từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "initialLogin": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "secondLogin": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_WRONG_PASSWORD}}"
  },
  "initialAuthorization": "Bearer {{U_JWT_BEFORE}}"
}
```

## Test steps

1. Đăng nhập đúng cho U và ghi nhận JWT ban đầu đã được cấp.
2. Dùng cùng client gửi một yêu cầu POST /api/login với mật khẩu sai trong khi vẫn còn phiên hợp lệ, giữ header đúng dữ liệu fixture.
3. Đánh giá riêng response của lần đăng nhập sai.

## Expected result

- Lần sau bị từ chối xác thực và không trả JWT đăng nhập cho mật khẩu sai. Tình trạng của token cũ được ghi riêng nếu quan sát.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
