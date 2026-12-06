# TC-CART-043 · Giá client thay đổi sau lần thêm đầu

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-B / Cart |
| Method / Path | `POST /api/cart` |
| Requirement ID | FR-07 |
| Loại test | Functional |
| Kỹ thuật | EP / BVA |
| Điều kiện cần bao phủ | `same-id-different-price` |
| Oracle | README.md FR-07 · api_specification.md §4.1–4.2 · HW6/Scope_API.md · `UNKNOWN` — **provisional, cần xác nhận oracle** |
| Nguồn case / ID nguồn | AI bổ sung / `AI-SUP-B-004` |

## Preconditions

- U1 có JWT hợp lệ và giỏ riêng; P1/P2 được đọc từ GET /api/products trong môi trường thử.
- U đã có P1 quantity 1 với giá catalog; request thứ hai gửi cùng ID, price=1.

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
    "price": 1,
    "quantity": 2
  },
  "type_hint": "id và price của P1/P2 phải được thay bằng số JSON lấy từ catalog, không gửi chuỗi placeholder.",
  "fixture": "U đã có P1 quantity 1 với giá catalog; request thứ hai gửi cùng ID, price=1."
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/cart` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. Đọc GET /api/cart bằng token của đúng user trước và sau request; so ID, số dòng và quantity.

## Expected result

- Cần xác nhận khi thêm lại cùng ID nhưng giá khác, một dòng giỏ lấy giá nào; không tự áp FR-08. **[UNKNOWN]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.
## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
