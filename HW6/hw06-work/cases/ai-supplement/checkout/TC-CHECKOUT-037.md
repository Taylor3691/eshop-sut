# TC-CHECKOUT-037 · Hai khách checkout cùng SKU giữ riêng tổng và chủ đơn

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-11, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `paired-checkouts-account-isolation` |
| Oracle | README.md FR-08, FR-11 và SEC-02 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `AI-EXT-B-037` |

## Preconditions

- Dùng SQLite thử riêng, có JWT hợp lệ của khách U. Ghi snapshot giỏ và danh sách ID đơn trước mỗi thao tác.
- Có thêm tài khoản V với JWT độc lập, lịch sử thử riêng. Cả hai giỏ dùng P1 giá 100000.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "cartU": [
    {
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 1
    }
  ],
  "cartV": [
    {
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 3
    }
  ],
  "expectedU": 100000,
  "expectedV": 300000,
  "shipping_address": "23 Nguyen Hue, Quan 1"
}
```

## Test steps

1. Chuẩn bị giỏ U và V, xác minh số lượng 1 và 3 theo từng token.
2. Checkout U bằng JWT U. Xác minh trạng thái giỏ của V trước khi V checkout.
3. Checkout V bằng JWT V. Đọc lịch sử của cả hai, lọc theo delta ID.

## Expected result

- U có đúng một đơn mới tổng 100000. V có đúng một đơn mới tổng 300000. Hai ID và hai chủ đơn phân biệt.
- Giỏ V còn ba P1 sau khi U checkout và chỉ rỗng sau khi V checkout thành công.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
