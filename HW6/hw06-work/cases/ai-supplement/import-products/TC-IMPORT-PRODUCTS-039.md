# TC-IMPORT-PRODUCTS-039 · Import không nhận price dạng object

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `object-valued-price` |
| Oracle | README.md FR-16 · api_specification.md §6.3 |
| Nguồn case / ID nguồn | AI / `AI-EXT-C-039` |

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
    {
      "name": "{{RUN_TAG}}-P1",
      "price": {
        "value": 25000
      },
      "description": "Sản phẩm fixture",
      "imageUrl": "",
      "category_id": 1
    }
  ]
}
```

## Test steps

1. Gửi lô một dòng, trong đó price là object chứa một trường số.
2. Kiểm tra delta ID và catalog theo prefix sau request.

## Expected result

- Không phát sinh sản phẩm từ lô vì giá tại trường price không phải một số dương.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
