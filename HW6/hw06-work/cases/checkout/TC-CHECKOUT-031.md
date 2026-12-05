# TC-CHECKOUT-031 · JWT đã hết hạn

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `expired-token` |
| Oracle | api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02 |
| Nguồn case / ID nguồn | AI / `B-031` |

## Preconditions

- Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
- Dùng token do SUT cấp và đã qua exp, đồng thời có JWT hợp lệ riêng làm hậu kiểm.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · `Authorization: Bearer {{U_EXPIRED_JWT}}` |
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
  "authorization": "Bearer {{U_EXPIRED_JWT}}",
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

## Test steps

1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.

## Expected result

- Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
