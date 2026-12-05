# TC-CHECKOUT-025 · Một lần checkout bị từ chối rồi thử lại có xác thực

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, SEC-02 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `retry-with-auth-after-denial` |
| Oracle | README.md FR-08 và SEC-02 · api_specification.md §4 |
| Nguồn case / ID nguồn | AI / `B-025` |

## Preconditions

- Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  },
  "firstAuthorization": null,
  "secondAuthorization": "{{U_JWT}}"
}
```

## Test steps

1. Gửi checkout từ client mới không có Authorization.
2. Xác nhận chưa có ID đơn mới rồi gửi lại cùng body với JWT hợp lệ.
3. Đọc delta ID và giỏ của U sau lần hợp lệ.

## Expected result

- Lần không xác thực không tạo đơn. Sau lần hợp lệ có đúng một đơn mới và giỏ U rỗng.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
