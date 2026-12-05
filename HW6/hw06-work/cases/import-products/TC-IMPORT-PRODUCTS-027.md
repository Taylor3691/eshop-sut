# TC-IMPORT-PRODUCTS-027 · Hai dòng sai khác lý do vẫn giữ lô nguyên tử

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `rollback-multiple-invalid` |
| Oracle | api_specification.md §6.3 · README.md FR-16 |
| Nguồn case / ID nguồn | AI / `C-027` |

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
        "price": -1,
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

## Expected result

- Không lưu dòng mang tên P2. Catalog fixture không tăng số sản phẩm vì lô.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
