# TC-IMPORT-PRODUCTS-029 · Sửa dữ liệu rồi nhập lại sau một lô bị lỗi

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-C / Import Products |
| Method / Path | `POST /api/admin/import-products` |
| Requirement ID | FR-16 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `retry-corrected-batch` |
| Oracle | api_specification.md §6.3 · README.md FR-16 |
| Nguồn case / ID nguồn | AI / `C-029` |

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
  "firstBody": {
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
        "price": 0,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  },
  "retryBody": {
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
      }
    ]
  }
}
```

## Test steps

1. Gửi lô đầu có P2 giá 0. Kiểm tra không có P1 và P2 trong catalog.
2. Sửa giá P2 thành 30000 rồi gửi lô lần hai cùng prefix.
3. Đọc catalog và đếm từng tên.

## Expected result

- Lô đầu không ghi dòng nào. Sau lần sửa, P1 và P2 xuất hiện đúng một lần mỗi tên.

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
