# TC-CHECKOUT-036 · Checkout dùng số lượng mới khi client giữ tổng giỏ cũ

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `stale-quote-after-cart-change` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `AI-EXT-B-036` |

## Preconditions

- Dùng SQLite thử riêng, có JWT hợp lệ của khách U. Ghi snapshot giỏ và danh sách ID đơn trước mỗi thao tác.
- Chuẩn bị P1 giá 100000. Giỏ ban đầu có một P1 và cần có khả năng thêm một P1 hợp lệ nữa.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "initialCart": [
    {
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 1
    }
  ],
  "addedQuantity": 1,
  "oldTotal": 100000,
  "newTotal": 200000,
  "shipping_address": "23 Nguyen Hue, Quan 1"
}
```

## Test steps

1. Đọc giỏ ban đầu của U, giữ tổng 100000 trong biến dữ liệu đã đọc.
2. Thêm một P1 nữa theo thao tác hỗ trợ của fixture, xác nhận tổng từ giỏ hiện tại là 200000.
3. Gửi POST /api/checkout với total_amount còn mang giá trị cũ. Đọc delta ID, tổng lưu và giỏ.

## Expected result

- Nếu tạo đơn, có đúng một đơn mới của U với tổng 200000 và giỏ U được xóa.
- Nếu từ chối dữ liệu, không có đơn mới và giỏ vẫn chứa đủ hai P1. Ghi server error hoặc timeout riêng.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
