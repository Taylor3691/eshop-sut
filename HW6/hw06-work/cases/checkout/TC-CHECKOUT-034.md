# TC-CHECKOUT-034 · Thông tin chủ đơn bổ sung trong JSON không thay danh tính xác thực

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Checkout |
| Method / Path | `POST /api/checkout` |
| Requirement ID | FR-08, FR-11, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `owner-from-authenticated-context` |
| Oracle | README.md FR-08, FR-11 và SEC-02 · api_specification.md §4.3–4.4 |
| Nguồn case / ID nguồn | AI / `B-034` |

## Preconditions

- Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
- Tài khoản V có JWT riêng và giỏ khác. Xác nhận lịch sử và giỏ của cả hai trước request.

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
    "total_amount": 100000,
    "user_id": "{{V_ID}}"
  }
}
```

## Test steps

1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
2. So sánh delta lịch sử của U và V từ hai phiên thử đã xác thực.

## Expected result

- Nếu tạo đơn, đơn thuộc U. Nếu từ chối vì trường dư, không tạo đơn ở cả hai lịch sử. V không nhận đơn do request của U.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
