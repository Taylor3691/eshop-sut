# TC-CHECKOUT-005 · Đặt hàng với địa chỉ tiếng Việt có dấu

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-18 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `address-vietnamese` |
| Oracle | api_specification.md §4.3 · README.md FR-08 và FR-18 |
| Nguồn case / ID nguồn | AI / `B-005` |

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
    "shipping_address": "45 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    "total_amount": 100000
  }
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.

## Expected result

- Có đơn mới với địa chỉ giao hàng tiếng Việt tương ứng và tổng 100000.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
