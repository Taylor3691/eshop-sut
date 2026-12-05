# TC-CHECKOUT-021 · Đặt đơn thứ hai từ giỏ mới, không mang giá trị giỏ cũ

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `repopulate-after-checkout` |
| Oracle | README.md FR-08 · api_specification.md §4.1–4.4 |
| Nguồn case / ID nguồn | AI / `B-021` |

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
  "firstCart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "secondCart": [
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ],
  "firstTotal": 100000,
  "secondTotal": 150000,
  "address": "123 Le Loi, Quan 1"
}
```

## Test steps

1. Checkout ở giỏ thứ nhất, xác nhận đơn 1 thành công và giỏ trống.
2. Thêm các dòng giỏ thứ hai rồi checkout lần hai.
3. Đọc hai ID và tổng tiền trong lịch sử U.

## Expected result

- Đơn thứ hai có ID riêng và tổng 150000, không cộng thêm 100000 của giỏ cũ.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
