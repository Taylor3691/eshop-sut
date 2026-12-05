# TC-CHECKOUT-040 · Hai đơn liên tiếp giữ đúng địa chỉ riêng theo ID

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-18 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `address-snapshot-per-order` |
| Oracle | README.md FR-08 và FR-18 · api_specification.md §4.3–4.4 và §6.2 |
| Nguồn case / ID nguồn | AI / `AI-EXT-B-040` |

## Preconditions

- Dùng SQLite thử riêng, có JWT hợp lệ của khách U. Ghi snapshot giỏ và danh sách ID đơn trước mỗi thao tác.
- Có cách đọc địa chỉ của đơn theo đúng ID trong fixture, qua bản ghi được phép xem hoặc quyền Admin thử nghiệm.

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
  "firstAddress": "23 Nguyen Hue, Quan 1",
  "secondAddress": "18 Hai Ba Trung, Quan 3"
}
```

## Test steps

1. Checkout U với địa chỉ thứ nhất và ghi ID đơn 1.
2. Thêm lại đúng sản phẩm, checkout với địa chỉ thứ hai và ghi ID đơn 2.
3. Đọc bản ghi của cả hai ID và so từng địa chỉ với request tương ứng.

## Expected result

- Hai ID khác nhau. Đơn 1 giữ địa chỉ thứ nhất và đơn 2 giữ địa chỉ thứ hai.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
