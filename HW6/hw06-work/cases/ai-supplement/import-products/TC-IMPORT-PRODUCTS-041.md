# TC-IMPORT-PRODUCTS-041 · Lô lỗi sau đó giữ nguyên lô đã nhập thành công

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `rollback-is-local-to-later-batch` |
| Oracle | README.md FR-16 · api_specification.md §6.3 |
| Nguồn case / ID nguồn | AI / `AI-EXT-C-041` |

## Preconditions

- Dùng SQLite thử riêng và JWT Admin hợp lệ. Chọn mã danh mục có sẵn. Dùng prefix riêng, lưu snapshot ID đầy đủ của catalog.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Theo method/path và tham số nếu có trong JSON. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · Authorization theo actor và từng bước. |
| Body / Fixture | JSON bên dưới. |

```json
{
  "batch1": {
    "products": [
      {
        "name": "{{RUN_TAG}}-P1",
        "price": 25000,
        "description": "Sản phẩm fixture",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  },
  "batch2": {
    "products": [
      {
        "name": "{{RUN_TAG}}-P2",
        "price": 30000,
        "description": "Sản phẩm fixture",
        "imageUrl": "",
        "category_id": 1
      },
      {
        "name": "{{RUN_TAG}}-P3",
        "price": 0,
        "description": "Sản phẩm fixture",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

## Test steps

1. Import lô 1 và ghi ID, tên, giá, danh mục của P1 đã lưu.
2. Gửi lô 2 với P2 hợp lệ và P3 giá 0.
3. Đọc lại catalog, đối chiếu P1 theo ID và kiểm tra delta của lô 2.

## Expected result

- P1 vẫn giữ đúng dữ liệu của lô thành công. P2 và P3 đều không được lưu.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
