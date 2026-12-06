# TC-CART-042 · Mười lượt thêm tuần tự cùng sản phẩm

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Cart |
| Method / Path | `POST /api/cart` |
| Requirement ID | FR-07 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `repeated-add-same-sku` |
| Oracle | README.md FR-07 · api_specification.md §4.1–4.2 · HW6/Scope_API.md · `INFERENCE` |
| Nguồn case / ID nguồn | AI bổ sung / `AI-SUP-B-003` |

## Preconditions

- U1 có JWT hợp lệ và giỏ riêng; P1/P2 được đọc từ GET /api/products trong môi trường thử.
- Dùng user và giỏ riêng; gửi mười POST P1 quantity 1 tuần tự.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Không có tham số path/query trong API trọng tâm. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · `Authorization: Bearer {{userJwt}}` |
| Body / Fixture | JSON bên dưới; trường có `{{...}}` lấy từ fixture của lần chạy. |

```json
{
  "body": {
    "id": "{{P1.id}}",
    "name": "{{P1.name}}",
    "price": "{{P1.price}}",
    "quantity": 1
  },
  "type_hint": "id và price của P1/P2 phải được thay bằng số JSON lấy từ catalog, không gửi chuỗi placeholder.",
  "fixture": "Dùng user và giỏ riêng; gửi mười POST P1 quantity 1 tuần tự."
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/cart` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. Đọc GET /api/cart bằng token của đúng user trước và sau request; so ID, số dòng và quantity.

## Expected result

- Sau mười lượt thêm P1, giỏ có một dòng quantity 10. **[INFERENCE]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.
## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Fail |
| Test run | [Newman 06/12/2026](../../../reports/newman/results.json) |
| Related bugs | [BUG-03](../../../reports/bugs.md) · [Issue #263](https://github.com/Taylor3691/eshop-sut/issues/263) |
