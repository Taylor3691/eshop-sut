# TC-CHECKOUT-018 · Tổng client tại giới hạn số nguyên an toàn JSON

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `amount-large` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `B-018` |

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
    "total_amount": 9007199254740991
  }
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.

## Expected result

- Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
