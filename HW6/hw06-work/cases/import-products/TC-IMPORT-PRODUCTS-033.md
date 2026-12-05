# TC-IMPORT-PRODUCTS-033 · JWT Admin đã hết hạn

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-12, SEC-02 |
| Loại test | Security |
| Kỹ thuật | Kiểm tra kiểm soát bảo mật |
| Điều kiện cần bao phủ | `admin-expired-jwt` |
| Oracle | api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03 |
| Nguồn case / ID nguồn | AI / `C-033` |

## Preconditions

- Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
- Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.
- Có JWT do SUT cấp cho Admin đã qua exp, dùng JWT hợp lệ khác cho hậu kiểm nếu cần.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · `Authorization: Bearer {{ADMIN_EXPIRED_JWT}}` |
| Body / Fixture | JSON bên dưới. |

```json
{
  "authorization": "Bearer {{ADMIN_EXPIRED_JWT}}",
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

## Test steps

1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.

## Expected result

- Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
