# TC-CHECKOUT-024 · Checkout mới không thay đổi đơn delivered đã có

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-10 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `existing-terminal-order-unaffected` |
| Oracle | README.md FR-08 và FR-10 · api_specification.md §4.3–4.4 |
| Nguồn case / ID nguồn | AI / `B-024` |

## Preconditions

- Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
- Có đơn cũ của U ở delivered từ fixture Admin đúng luồng.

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
  "existingStatus": "delivered"
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. So sánh trạng thái của đơn delivered cũ theo đúng ID với snapshot ban đầu.

## Expected result

- Đơn cũ vẫn delivered. Đơn mới có ID riêng.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
