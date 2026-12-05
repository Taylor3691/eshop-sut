# TC-IMPORT-PRODUCTS-038 · Import từ chối phần tử mảng lồng trong products

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `nested-array-product-row` |
| Oracle | README.md FR-16 · api_specification.md §6.3 |
| Nguồn case / ID nguồn | AI / `AI-EXT-C-038` |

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
  "products": [
    [
      {
        "name": "{{RUN_TAG}}-P1",
        "price": 25000,
        "description": "Sản phẩm fixture",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  ]
}
```

## Test steps

1. Gửi POST /api/admin/import-products với mảng products có phần tử là mảng lồng.
2. Đọc lại catalog và so toàn bộ delta ID với snapshot ban đầu.

## Expected result

- Không có sản phẩm từ payload được ghi. Nếu trả lỗi, ghi actual mà không áp mã HTTP chưa công bố.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
