# TC-CHECKOUT-006 · Địa chỉ có số căn hộ và số nhà dạng phân nhánh

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-18 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `address-unit-and-slash` |
| Oracle | api_specification.md §4.3 · README.md FR-08 và FR-18 |
| Nguồn case / ID nguồn | AI / `B-006` |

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
    "shipping_address": "12/3A Nguyen Trai, can 4B",
    "total_amount": 100000
  }
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.

## Expected result

- Đơn mới giữ số nhà 12/3A và căn 4B trong địa chỉ giao hàng.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
