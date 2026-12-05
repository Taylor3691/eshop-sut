# API-C · POST /api/admin/import-products

Bản sinh bởi AI · 37 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-C-cases.json) · [Ma trận coverage](AI-C-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-c-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

## Hợp đồng HTTP

| Thành phần | Hợp đồng |
| --- | --- |
| Actor | Admin có Bearer JWT hợp lệ. Tài khoản khách thông thường hoặc request không xác thực không có quyền nhập. |
| Request | JSON object chứa mảng products. Mỗi dòng mẫu gồm name, price, description, imageUrl và category_id. Kiểm thử đường dẫn này với JSON đã qua bước đọc CSV. |
| Response | §6.3 chưa quy định schema/status. FR-16 yêu cầu báo số dòng thành công, số dòng lỗi và lý do. Khi lỗi ở bất kỳ dòng nào, không dòng nào được lưu. |
| Fixture và hậu điều kiện | Danh mục CAT1/CAT2 hiện hữu, ID kiểu số. Prefix tên riêng theo case. Snapshot sản phẩm trước/sau bằng GET /api/products hoặc kiểm chứng dữ liệu fixture được phép. |

[Đặc tả API](../../../api_specification.md) · [Oracle nghiệp vụ](../../../README.md) · [Phạm vi HW06](../scope.md)

## Coverage

- **domain** · 22 case · `one-valid-row`, `image-url-empty-example`, `products-missing`, `products-null`, `products-object`, `products-string`, `products-empty`, `row-null`, `row-primitive`, `name-missing`, `name-empty`, `name-null`, `price-missing`, `price-null`, `price-zero`, `price-negative`, `price-not-number`, `price-boolean`, `price-small-positive`, `description-contains-comma`, `price-array`, `image-url-populated`, `second-category`
- **state** · 7 case · `commit-all-valid`, `rollback-first-invalid`, `rollback-middle-invalid`, `rollback-last-invalid`, `rollback-multiple-invalid`, `rollback-preserves-existing`, `retry-corrected-batch`
- **security** · 6 case · `admin-no-authorization`, `admin-invalid-jwt`, `admin-wrong-scheme`, `admin-expired-jwt`, `ordinary-user-role`, `admin-bearer-without-token`
- **schema** · 2 case · `all-valid-report`, `rollback-report-count-and-reason`

## Test case

### C-001 · Mảng một dòng hợp lệ với imageUrl rỗng

- **Kỹ thuật** domain
- **Coverage** one-valid-row, image-url-empty-example
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Có đúng một sản phẩm mới mang tên fixture và giá 25000.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-002 · JSON thiếu trường products

- **Kỹ thuật** domain
- **Coverage** products-missing
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {}
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-003 · Trường products là null

- **Kỹ thuật** domain
- **Coverage** products-null
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": null
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-004 · Trường products là object thay vì mảng

- **Kỹ thuật** domain
- **Coverage** products-object
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": {
      "name": "{{PREFIX}}-P1",
      "price": 25000,
      "description": "Mô tả thử",
      "imageUrl": "",
      "category_id": 1
    }
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-005 · Trường products là chuỗi

- **Kỹ thuật** domain
- **Coverage** products-string
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": "sample"
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-006 · Mảng products rỗng

- **Kỹ thuật** domain
- **Coverage** products-empty
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": []
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không có sản phẩm mới. API có thể từ chối hoặc trả kết quả không ghi gì.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-007 · Một phần tử của mảng là null

- **Kỹ thuật** domain
- **Coverage** row-null
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      null
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-008 · Một phần tử của mảng là chuỗi

- **Kỹ thuật** domain
- **Coverage** row-primitive
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      "row 1"
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không ghi mới sản phẩm từ payload. Ghi HTTP status thực tế mà không yêu cầu con số cụ thể.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-009 · Dòng thiếu trường name

- **Kỹ thuật** domain
- **Coverage** name-missing
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-010 · Tên sản phẩm là chuỗi rỗng

- **Kỹ thuật** domain
- **Coverage** name-empty
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "",
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-011 · Tên sản phẩm là null

- **Kỹ thuật** domain
- **Coverage** name-null
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": null,
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-012 · Dòng thiếu giá

- **Kỹ thuật** domain
- **Coverage** price-missing
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-013 · Giá là null

- **Kỹ thuật** domain
- **Coverage** price-null
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": null,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-014 · Giá bằng 0 tại ranh giới

- **Kỹ thuật** domain
- **Coverage** price-zero
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 0,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-015 · Giá âm ngay dưới ranh giới 0

- **Kỹ thuật** domain
- **Coverage** price-negative
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": -1,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-016 · Giá là chuỗi không biểu diễn số

- **Kỹ thuật** domain
- **Coverage** price-not-number
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": "khong-phai-gia",
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-017 · Giá là boolean thay vì số

- **Kỹ thuật** domain
- **Coverage** price-boolean
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": true,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng không hợp lệ. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-018 · Giá nguyên dương 1 ngay trên ranh giới 0

- **Kỹ thuật** domain
- **Coverage** price-small-positive
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 1,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Sản phẩm được tạo với giá 1, đáp ứng điều kiện số dương.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-019 · Mô tả có dấu phẩy sau khi đã đọc CSV

- **Kỹ thuật** domain
- **Coverage** description-contains-comma
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.
  - Fixture cung cấp JSON với một giá trị description duy nhất. Không chạy parser tệp.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 25000,
        "description": "Màu lam, bản giới hạn",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Sản phẩm được tạo với mô tả chứa đầy đủ nội dung ở hai bên dấu phẩy.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-020 · Giá là mảng thay vì một số

- **Kỹ thuật** domain
- **Coverage** price-array
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": [
          25000
        ],
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng có giá không phải số. Lô chỉ có dòng này không tạo sản phẩm mới.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-021 · imageUrl là URL thử không rỗng

- **Kỹ thuật** domain
- **Coverage** image-url-populated
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "https://example.test/product.png",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Sản phẩm nhập thành công và giá trị URL được liên kết với dòng. Chỉ đọc lại dữ liệu, không tải ảnh từ Internet.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-022 · Dòng nhập dùng danh mục có sẵn khác

- **Kỹ thuật** domain
- **Coverage** second-category
- **FR/SEC** FR-15, FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 25000,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 2
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Sản phẩm mới gắn với CAT2 của fixture.
- **Oracle** api_specification.md §3.4 và §6.3 · README.md FR-15 và FR-16

### C-023 · Batch nhiều dòng hợp lệ lưu toàn bộ

- **Kỹ thuật** state
- **Coverage** commit-all-valid
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Cả P1 và P2 tồn tại đúng một lần, với giá riêng đã gửi.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-024 · Lỗi ở dòng đầu ngăn cả dòng hợp lệ phía sau

- **Kỹ thuật** state
- **Coverage** rollback-first-invalid
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "body": {
    "products": [
      {
        "name": "{{PREFIX}}-P1",
        "price": 0,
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

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu P1 hoặc P2. Trong báo cáo có thông tin lỗi dòng đầu.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-025 · Lỗi ở giữa lô rollback cả dòng trước và sau

- **Kỹ thuật** state
- **Coverage** rollback-middle-invalid
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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
        "price": 0,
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

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - P1, P2 và P3 đều không được lưu.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-026 · Lỗi ở dòng cuối rollback mọi dòng trước

- **Kỹ thuật** state
- **Coverage** rollback-last-invalid
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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
        "price": -1,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - P1, P2 và P3 đều không được lưu.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-027 · Hai dòng sai khác lý do vẫn giữ lô nguyên tử

- **Kỹ thuật** state
- **Coverage** rollback-multiple-invalid
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Không lưu dòng mang tên P2. Catalog fixture không tăng số sản phẩm vì lô.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-028 · Lô lỗi không thay đổi sản phẩm đã có

- **Kỹ thuật** state
- **Coverage** rollback-preserves-existing
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.
  - Tạo trước sản phẩm E với tên khác prefix và lưu snapshot chi tiết.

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
        "price": 0,
        "description": "Mô tả thử",
        "imageUrl": "",
        "category_id": 1
      }
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc lại snapshot catalog và so sánh đúng ID sản phẩm E.
- **Kết quả mong đợi**
  - Không tạo sản phẩm mới từ lô. Sản phẩm E có sẵn vẫn giữ nguyên ID, tên, giá và danh mục.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-029 · Sửa dữ liệu rồi nhập lại sau một lô bị lỗi

- **Kỹ thuật** state
- **Coverage** retry-corrected-batch
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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

- **Thao tác**
  1. Gửi lô đầu có P2 giá 0. Kiểm tra không có P1 và P2 trong catalog.
  2. Sửa giá P2 thành 30000 rồi gửi lô lần hai cùng prefix.
  3. Đọc catalog và đếm từng tên.
- **Kết quả mong đợi**
  - Lô đầu không ghi dòng nào. Sau lần sửa, P1 và P2 xuất hiện đúng một lần mỗi tên.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-030 · Nhập sản phẩm thiếu Authorization

- **Kỹ thuật** security
- **Coverage** admin-no-authorization
- **FR/SEC** FR-12, SEC-02
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "authorization": null,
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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-031 · Bearer JWT sai định dạng

- **Kỹ thuật** security
- **Coverage** admin-invalid-jwt
- **FR/SEC** FR-12, SEC-02
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "authorization": "Bearer not-a-jwt",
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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-032 · Header dùng scheme khác Bearer

- **Kỹ thuật** security
- **Coverage** admin-wrong-scheme
- **FR/SEC** FR-12, SEC-02
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "authorization": "Basic dGVzdA==",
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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-033 · JWT Admin đã hết hạn

- **Kỹ thuật** security
- **Coverage** admin-expired-jwt
- **FR/SEC** FR-12, SEC-02
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.
  - Có JWT do SUT cấp cho Admin đã qua exp, dùng JWT hợp lệ khác cho hậu kiểm nếu cần.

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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-034 · JWT hợp lệ của user thường không cấp quyền import

- **Kỹ thuật** security
- **Coverage** ordinary-user-role
- **FR/SEC** FR-12, SEC-03
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.
  - Xác minh fixture USER_JWT đến từ tài khoản có vai trò user.

```json
{
  "authorization": "Bearer {{USER_JWT}}",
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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-035 · Header Bearer không có giá trị token

- **Kỹ thuật** security
- **Coverage** admin-bearer-without-token
- **FR/SEC** FR-12, SEC-02
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

```json
{
  "authorization": "Bearer",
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

- **Thao tác**
  1. Gửi lô hợp lệ với Authorization đúng trạng thái đã mô tả. Tắt header mặc định của client nếu cần.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và catalog không có sản phẩm mới từ lô.
- **Oracle** api_specification.md §6 và §6.3 · README.md FR-12, SEC-02 và SEC-03

### C-036 · Báo cáo của lô thành công nêu số dòng thành công và lỗi

- **Kỹ thuật** schema
- **Coverage** all-valid-report
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
  3. Đọc thông tin báo cáo trả về hoặc điểm xuất báo cáo được SUT cung cấp. Ghi riêng tầng quan sát.
- **Kết quả mong đợi**
  - Catalog có ba sản phẩm mới. Báo cáo thể hiện ba dòng thành công và không có dòng lỗi. Không áp tên trường JSON chưa được công bố.
- **Oracle** api_specification.md §6.3 · README.md FR-16

### C-037 · Báo cáo lô lỗi nêu số dòng lỗi và nguyên nhân

- **Kỹ thuật** schema
- **Coverage** rollback-report-count-and-reason
- **FR/SEC** FR-16
- **Tiền điều kiện**
  - Admin A có JWT hợp lệ và chưa hết hạn. Dùng SQLite thử riêng. CAT1 ID 1 và CAT2 ID 2 phải có sẵn hoặc map sang hai ID số của fixture.
  - Tạo PREFIX riêng cho case và xác nhận sản phẩm với prefix này chưa tồn tại. Lưu snapshot catalog trước request.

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

- **Thao tác**
  1. Gửi POST /api/admin/import-products với Bearer JWT và JSON đã ghi.
  2. Đọc catalog độc lập sau request rồi so với snapshot bằng tên fixture và ID.
  3. Đọc báo cáo và đối chiếu nguyên nhân với dòng thiếu name và dòng có price âm.
- **Kết quả mong đợi**
  - Báo cáo nêu hai dòng lỗi và lý do tương ứng. Không có sản phẩm của lô được lưu. Nếu báo cáo có số dòng hợp lệ về dữ liệu, phải phân biệt được với số dòng thực sự được lưu.
- **Oracle** api_specification.md §6.3 · README.md FR-16

## Điểm cần làm rõ

- §6.3 không quy định status, danh sách khóa JSON của báo cáo hay quy tắc trường dư. Kiểm tra ý nghĩa báo cáo và lưu actual riêng.
- Tệp .csv, header và dấu nháy RFC 4180 thuộc trình đọc CSV phía frontend. Một ca JSON chỉ kiểm tra giá trị đã đọc, không chứng minh parser CSV hoạt động đúng.
- FR-16 yêu cầu tên không rỗng và giá là số dương. Chưa rõ xử lý tên chỉ toàn khoảng trắng, độ dài tên, giá lẻ theo đơn vị tiền, ép kiểu chuỗi số, hay giới hạn kích thước lô.
- Cần làm rõ quan hệ FR-15 và FR-16 cho category_id thiếu/sai/không tồn tại, giới hạn của name, và các kiểu không hợp lệ của description/imageUrl. Không gán pass/fail cho phần oracle thiếu.
- Mảng rỗng có thể trả no-op hoặc từ chối. Chỉ kiểm chứng không phát sinh sản phẩm.
- Path/query không có tham số theo §6.3. Content-Type thiếu/sai, chính sách tải ảnh và việc trùng tên chưa có oracle cho API này.
