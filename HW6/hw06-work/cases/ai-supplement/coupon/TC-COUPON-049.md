# TC-COUPON-049 · Mã mới xuất hiện đúng một lần trong danh sách

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Coupon |
| Method / Path | `POST /api/admin/coupons` |
| Requirement ID | FR-17 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `created-code-readback` |
| Oracle | README.md FR-17 · api_specification.md §6.4 · HW6/Scope_API.md · `INFERENCE` |
| Nguồn case / ID nguồn | AI bổ sung / `AI-SUP-C-002` |

## Preconditions

- Admin có JWT hợp lệ; codeUnique chưa có trong GET /api/coupons.
- Snapshot danh sách trước khi gửi request.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Không có tham số path/query trong API trọng tâm. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · `Authorization: Bearer {{adminJwt}}` |
| Body / Fixture | JSON bên dưới; trường có `{{...}}` lấy từ fixture của lần chạy. |

```json
{
  "body": {
    "code": "{{codeUnique}}",
    "type": "percent",
    "discount_value": 15,
    "min_order_amount": 200000,
    "expired_at": "2099-12-31",
    "max_uses_per_user": 1
  },
  "fixture": "Snapshot danh sách trước khi gửi request."
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/admin/coupons` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. So danh sách GET /api/coupons trước/sau; xóa đúng coupon fixture do ca tạo khi cần.

## Expected result

- GET /api/coupons của Admin có đúng một mục mang code và dữ liệu fixture sau tạo. **[INFERENCE]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.
## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Pass |
| Test run | [Newman 06/12/2026](../../../reports/newman/results.json) |
| Related bugs | — |
