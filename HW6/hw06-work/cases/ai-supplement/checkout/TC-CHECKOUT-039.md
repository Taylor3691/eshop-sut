# TC-CHECKOUT-039 · Lỗi ghi đơn có kiểm soát giữ nguyên giỏ

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `failed-order-write-preserves-cart` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `AI-EXT-B-039` |

## Preconditions

- Dùng SQLite thử riêng, có JWT hợp lệ của khách U. Ghi snapshot giỏ và danh sách ID đơn trước mỗi thao tác.
- Môi trường thử có cơ chế fault injection được phép để chặn thao tác lưu một đơn trước commit và vẫn cho phép đọc lại. Nếu chưa có, ghi Chờ fixture.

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
      "product": "{{P1_ID}}",
      "price": 100000,
      "quantity": 1
    }
  ],
  "shipping_address": "23 Nguyen Hue, Quan 1",
  "fixtureCondition": "ghi đơn thất bại có kiểm soát"
}
```

## Test steps

1. Chuẩn bị giỏ U với một P1 và lưu snapshot.
2. Kích hoạt điều kiện lỗi ghi riêng của fixture rồi gửi một checkout hợp lệ.
3. Sau khi request kết thúc, đọc lại lịch sử và giỏ trên cùng fixture.

## Expected result

- Checkout không tạo đơn và không báo thành công. Giỏ U vẫn có P1 số lượng 1.
- Nếu không thể xác nhận trạng thái sau kiểm thử, ghi Blocked và lưu bằng chứng lỗi fixture.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
