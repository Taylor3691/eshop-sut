# TC-CHECKOUT-038 · Tổng giỏ không phụ thuộc thứ tự thêm dòng

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `cart-order-invariant-total` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `AI-EXT-B-038` |

## Preconditions

- Dùng SQLite thử riêng, có JWT hợp lệ của khách U. Ghi snapshot giỏ và danh sách ID đơn trước mỗi thao tác.
- Chuẩn bị hai khách E và F với giỏ độc lập và cùng giá P1/P2. Ghi thứ tự thao tác chuẩn bị giỏ.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "cartE": [
    {
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 1
    },
    {
      "product": "{{P2_ID}}",
      "price": 50000,
      "quantity": 2
    }
  ],
  "cartF": [
    {
      "product": "{{P2_ID}}",
      "price": 50000,
      "quantity": 2
    },
    {
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 1
    }
  ],
  "expectedTotal": 200000,
  "shipping_address": "23 Nguyen Hue, Quan 1"
}
```

## Test steps

1. Ở giỏ E thêm P1 rồi P2. Ở giỏ F thêm P2 rồi P1, giữ số lượng giống nhau.
2. Xác nhận hai giỏ có cùng tập sản phẩm, giá và số lượng.
3. Checkout từng giỏ bằng JWT tương ứng, ghi ID mới và tổng lưu.

## Expected result

- Mỗi khách có một đơn mới với tổng 200000. Hai tổng bằng nhau dù thứ tự thêm khác nhau.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
