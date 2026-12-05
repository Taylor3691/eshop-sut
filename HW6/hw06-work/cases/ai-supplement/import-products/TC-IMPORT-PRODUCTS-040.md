# TC-IMPORT-PRODUCTS-040 · Import giữ tên sản phẩm tiếng Việt có dấu

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | Phân lớp đầu vào / kiểm tra biên |
| Điều kiện cần bao phủ | `unicode-product-name-round-trip` |
| Oracle | README.md FR-05 và FR-16 · api_specification.md §3.1–3.2 và §6.3 |
| Nguồn case / ID nguồn | AI / `AI-EXT-C-040` |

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
      "name": "{{RUN_TAG}}-Đèn bàn thử",
      "price": 25000,
      "description": "Sản phẩm fixture",
      "imageUrl": "",
      "category_id": 1
    }
  ]
}
```

## Test steps

1. Import một dòng hợp lệ với tên có dấu. Xác định ID mới bằng delta catalog.
2. Đọc lại bản ghi bằng ID và đối chiếu tên tiếng Việt, ghi rõ cách so ký tự.

## Expected result

- Có đúng một sản phẩm mới. Tên đọc lại giữ đầy đủ chữ và dấu của dữ liệu tên đã gửi.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
