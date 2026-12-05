# TC-CHECKOUT-026 · Đơn đã tạo giữ tổng tiền khi giỏ sau đó thay đổi

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `stored-total-survives-cart-changes` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `B-026` |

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
  "subsequentCart": [
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ]
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. Xác định ID và tổng của đơn vừa tạo.
3. Thêm P2 vào giỏ mới, chưa checkout lần tiếp theo.
4. Đọc lại tổng của ID đơn đã lưu.

## Expected result

- Tổng đơn trước vẫn 100000 dù giỏ hiện tại có giá trị khác.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
