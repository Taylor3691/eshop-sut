# TC-IMPORT-PRODUCTS-036 · Báo cáo của lô thành công nêu số dòng thành công và lỗi

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Schema |
| Kỹ thuật | Schema Validation |
| Điều kiện cần bao phủ | `all-valid-report` |
| Oracle | api_specification.md §6.3 · README.md FR-16 |
| Nguồn case / ID nguồn | AI / `C-036` |

## Preconditions

- Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
- Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      },
      {
        "name": "{{PREFIX}}-P2",
        "price": 30000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      },
      {
        "name": "{{PREFIX}}-P3",
        "price": 45000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

## Test steps

1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
3. Đọc thông tin báo cáo trả về hoặc điểm xuất báo cáo được SUT cung cấp. Ghi riêng tầng quan sát.

## Expected result

- Catalog có ba sản phẩm mới. Báo cáo thể hiện ba dòng thành công và không có dòng lỗi. Không áp tên trường JSON chưa được công bố.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
