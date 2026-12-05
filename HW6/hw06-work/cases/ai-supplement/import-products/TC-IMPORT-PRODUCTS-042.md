# TC-IMPORT-PRODUCTS-042 · Khách tìm thấy sản phẩm vừa được Admin nhập

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-05, FR-16 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `imported-product-visible-in-public-search` |
| Oracle | README.md FR-05 và FR-16 · api_specification.md §3.1 và §6.3 |
| Nguồn case / ID nguồn | AI / `AI-EXT-C-042` |

## Preconditions

- Dùng SQLite thử riêng và JWT Admin hợp lệ. Chọn mã danh mục có sẵn. Dùng prefix riêng, lưu snapshot ID đầy đủ của catalog.
- Có trình khách mới dùng để đọc catalog công khai và chuỗi tìm kiếm duy nhất cho fixture.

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
      "name": "{{RUN_TAG}}-SEARCH",
      "price": 25000,
      "description": "Sản phẩm fixture",
      "imageUrl": "",
      "category_id": 1
    }
  ],
  "search": "{{RUN_TAG}}-SEARCH"
}
```

## Test steps

1. Từ trình khách, kiểm tra catalog chưa có sản phẩm mang tên tìm kiếm.
2. Admin import dòng hợp lệ và xác nhận ID mới.
3. Từ trình khách mới, gọi GET /api/products với query search đã ghi.

## Expected result

- Kết quả tìm kiếm có đúng một bản ghi của sản phẩm vừa nhập mang tên thử và đúng ID đã ghi nhận.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
