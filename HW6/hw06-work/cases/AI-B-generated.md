# API-B · POST /api/checkout

Bản sinh bởi AI · 35 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-B-cases.json) · [Ma trận coverage](AI-B-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-b-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

[Luồng FR-10 bổ trợ](AI-B-fr10-flows.md) dùng ID FLOW-B riêng và không tính vào số case checkout.

## Hợp đồng HTTP

| Thành phần | Hợp đồng |
| --- | --- |
| Actor | Tài khoản khách hàng đã xác thực bằng Bearer JWT. Sử dụng khách U và V độc lập. |
| Request | API spec §4.3 nêu JSON shipping_address và ví dụ total_amount. Backend phải dùng giỏ để tính tổng theo FR-08. Không có path/query được mô tả. |
| Response | §4.3 chưa công bố status hoặc trường JSON chính xác. Dùng delta lịch sử của chủ đơn và giỏ làm oracle hậu điều kiện. |
| Fixture và hậu điều kiện | Mỗi case dùng fixture riêng. Dùng POST/GET /api/cart để chuẩn bị và kiểm tra, GET /api/orders/my-orders để đọc đơn mới. Các dòng giỏ có đơn giá/số lượng đã biết. |

[Đặc tả API](../../../api_specification.md) · [Oracle nghiệp vụ](../../../README.md) · [Phạm vi HW06](../scope.md)

## Coverage

- **domain** · 18 case · `cart-one-line-one-unit`, `cart-one-line-many-units`, `cart-different-lines`, `cart-same-item-added-twice`, `address-vietnamese`, `address-unit-and-slash`, `amount-below`, `amount-above`, `amount-zero`, `amount-negative`, `amount-fraction`, `amount-string`, `amount-null`, `amount-missing`, `amount-boolean`, `amount-array`, `amount-object`, `amount-large`
- **state** · 8 case · `first-pending-state`, `clear-nonempty-cart`, `repopulate-after-checkout`, `clear-only-actor-cart`, `existing-pending-order-unaffected`, `existing-terminal-order-unaffected`, `retry-with-auth-after-denial`, `stored-total-survives-cart-changes`
- **security** · 8 case · `no-authorization`, `empty-bearer`, `non-bearer-scheme`, `invalid-jwt-format`, `expired-token`, `token-not-in-authorization`, `order-history-owner-isolation`, `owner-from-authenticated-context`
- **schema** · 1 case · `order-documented-business-fields`

## Test case

### B-001 · Tổng giỏ một sản phẩm số lượng một

- **Kỹ thuật** domain
- **Coverage** cart-one-line-one-unit
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Có đơn mới của U với tổng 100000 và giỏ U rỗng.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-002 · Nhân đơn giá với số lượng của một sản phẩm

- **Kỹ thuật** domain
- **Coverage** cart-one-line-many-units
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 3
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 300000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Có đơn mới của U với tổng 300000.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-003 · Cộng các thành tiền từ nhiều sản phẩm

- **Kỹ thuật** domain
- **Coverage** cart-different-lines
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 2
    },
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 350000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Có đơn mới của U với tổng 350000.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-004 · Checkout tính cả hai lượt thêm cùng sản phẩm

- **Kỹ thuật** domain
- **Coverage** cart-same-item-added-twice
- **FR/SEC** FR-07, FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Thêm P1 hai lượt, mỗi lượt 1. Trước checkout xác nhận tổng số lượng P1 là 2. Ghi riêng nếu bước chuẩn bị không đạt FR-07.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 2
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 200000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Đơn mới có tổng 200000 tính theo số lượng 2 đã xác minh trong giỏ.
- **Oracle** README.md FR-07 và FR-08 · api_specification.md §4.1–4.4

### B-005 · Đặt hàng với địa chỉ tiếng Việt có dấu

- **Kỹ thuật** domain
- **Coverage** address-vietnamese
- **FR/SEC** FR-08, FR-18
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "45 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Có đơn mới với địa chỉ giao hàng tiếng Việt tương ứng và tổng 100000.
- **Oracle** api_specification.md §4.3 · README.md FR-08 và FR-18

### B-006 · Địa chỉ có số căn hộ và số nhà dạng phân nhánh

- **Kỹ thuật** domain
- **Coverage** address-unit-and-slash
- **FR/SEC** FR-08, FR-18
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "12/3A Nguyen Trai, can 4B",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Đơn mới giữ số nhà 12/3A và căn 4B trong địa chỉ giao hàng.
- **Oracle** api_specification.md §4.3 · README.md FR-08 và FR-18

### B-007 · Tổng client thấp hơn tổng giỏ một đơn vị

- **Kỹ thuật** domain
- **Coverage** amount-below
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 99999
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-008 · Tổng client cao hơn tổng giỏ một đơn vị

- **Kỹ thuật** domain
- **Coverage** amount-above
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100001
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-009 · Tổng client bằng 0 với giỏ có giá trị

- **Kỹ thuật** domain
- **Coverage** amount-zero
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 0
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-010 · Tổng client âm

- **Kỹ thuật** domain
- **Coverage** amount-negative
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": -1
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-011 · Tổng client có phần thập phân

- **Kỹ thuật** domain
- **Coverage** amount-fraction
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000.25
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-012 · Tổng client là chuỗi số

- **Kỹ thuật** domain
- **Coverage** amount-string
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": "90000"
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-013 · Tổng client là null

- **Kỹ thuật** domain
- **Coverage** amount-null
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": null
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-014 · Request không có total_amount

- **Kỹ thuật** domain
- **Coverage** amount-missing
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1"
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-015 · Tổng client là boolean

- **Kỹ thuật** domain
- **Coverage** amount-boolean
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": true
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-016 · Tổng client là mảng

- **Kỹ thuật** domain
- **Coverage** amount-array
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": [
      90000
    ]
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-017 · Tổng client là object

- **Kỹ thuật** domain
- **Coverage** amount-object
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": {
      "value": 90000
    }
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-018 · Tổng client tại giới hạn số nguyên an toàn JSON

- **Kỹ thuật** domain
- **Coverage** amount-large
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 9007199254740991
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc giỏ U và delta ID đơn trong lịch sử U sau request. Tính tổng từ giá × số lượng của giỏ trước checkout.
- **Kết quả mong đợi**
  - Nếu thành công, đơn mới có tổng 100000 tính từ giỏ và giỏ U rỗng. Nếu server từ chối, không tạo đơn mới và giỏ U giữ nguyên.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-019 · Đơn mới bắt đầu ở pending

- **Kỹ thuật** state
- **Coverage** first-pending-state
- **FR/SEC** FR-08, FR-10
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Xác định ID đơn mới bằng delta lịch sử U.
  3. Đọc trạng thái trước mọi thao tác Admin.
- **Kết quả mong đợi**
  - Đơn vừa tạo thuộc U và ở trạng thái pending.
- **Oracle** README.md FR-08 và FR-10 · api_specification.md §4.3–4.4

### B-020 · Checkout thành công chuyển giỏ U sang trống

- **Kỹ thuật** state
- **Coverage** clear-nonempty-cart
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    },
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 250000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Xác nhận đã tạo được đơn mới rồi gọi GET /api/cart của U.
- **Kết quả mong đợi**
  - Giỏ của U không còn các dòng sản phẩm đặt mua.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-021 · Đặt đơn thứ hai từ giỏ mới, không mang giá trị giỏ cũ

- **Kỹ thuật** state
- **Coverage** repopulate-after-checkout
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "firstCart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "secondCart": [
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ],
  "firstTotal": 100000,
  "secondTotal": 150000,
  "address": "123 Le Loi, Quan 1"
}
```

- **Thao tác**
  1. Checkout ở giỏ thứ nhất, xác nhận đơn 1 thành công và giỏ trống.
  2. Thêm các dòng giỏ thứ hai rồi checkout lần hai.
  3. Đọc hai ID và tổng tiền trong lịch sử U.
- **Kết quả mong đợi**
  - Đơn thứ hai có ID riêng và tổng 150000, không cộng thêm 100000 của giỏ cũ.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-022 · Checkout U không xóa giỏ V

- **Kỹ thuật** state
- **Coverage** clear-only-actor-cart
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Tài khoản V có JWT riêng và giỏ khác. Xác nhận lịch sử và giỏ của cả hai trước request.

```json
{
  "cartU": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "cartV": [
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Xác nhận đơn mới của U rồi đọc độc lập giỏ U và V.
- **Kết quả mong đợi**
  - Giỏ U rỗng và giỏ V vẫn giữ nguyên sản phẩm, số lượng.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-023 · Checkout mới không ghi đè đơn pending đã có

- **Kỹ thuật** state
- **Coverage** existing-pending-order-unaffected
- **FR/SEC** FR-08, FR-10
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - U có một đơn pending khác đã được định danh.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  },
  "existingStatus": "pending"
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc delta ID và đọc lại đơn pending đã lưu.
- **Kết quả mong đợi**
  - Có ID đơn mới. Trạng thái và tổng của đơn pending cũ giữ nguyên.
- **Oracle** README.md FR-08 và FR-10 · api_specification.md §4.3–4.4

### B-024 · Checkout mới không thay đổi đơn delivered đã có

- **Kỹ thuật** state
- **Coverage** existing-terminal-order-unaffected
- **FR/SEC** FR-08, FR-10
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Có đơn cũ của U ở delivered từ fixture Admin đúng luồng.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  },
  "existingStatus": "delivered"
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. So sánh trạng thái của đơn delivered cũ theo đúng ID với snapshot ban đầu.
- **Kết quả mong đợi**
  - Đơn cũ vẫn delivered. Đơn mới có ID riêng.
- **Oracle** README.md FR-08 và FR-10 · api_specification.md §4.3–4.4

### B-025 · Một lần checkout bị từ chối rồi thử lại có xác thực

- **Kỹ thuật** state
- **Coverage** retry-with-auth-after-denial
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  },
  "firstAuthorization": null,
  "secondAuthorization": "{{U_JWT}}"
}
```

- **Thao tác**
  1. Gửi checkout từ client mới không có Authorization.
  2. Xác nhận chưa có ID đơn mới rồi gửi lại cùng body với JWT hợp lệ.
  3. Đọc delta ID và giỏ của U sau lần hợp lệ.
- **Kết quả mong đợi**
  - Lần không xác thực không tạo đơn. Sau lần hợp lệ có đúng một đơn mới và giỏ U rỗng.
- **Oracle** README.md FR-08 và SEC-02 · api_specification.md §4

### B-026 · Đơn đã tạo giữ tổng tiền khi giỏ sau đó thay đổi

- **Kỹ thuật** state
- **Coverage** stored-total-survives-cart-changes
- **FR/SEC** FR-08
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  },
  "subsequentCart": [
    {
      "product": "P2",
      "unitPrice": 50000,
      "quantity": 3
    }
  ]
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Xác định ID và tổng của đơn vừa tạo.
  3. Thêm P2 vào giỏ mới, chưa checkout lần tiếp theo.
  4. Đọc lại tổng của ID đơn đã lưu.
- **Kết quả mong đợi**
  - Tổng đơn trước vẫn 100000 dù giỏ hiện tại có giá trị khác.
- **Oracle** README.md FR-08 · api_specification.md §4.1–4.4

### B-027 · Checkout thiếu Authorization

- **Kỹ thuật** security
- **Coverage** no-authorization
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": null,
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-028 · Bearer có scheme nhưng không có giá trị JWT

- **Kỹ thuật** security
- **Coverage** empty-bearer
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": "Bearer",
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-029 · Checkout dùng scheme khác Bearer

- **Kỹ thuật** security
- **Coverage** non-bearer-scheme
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": "Basic dGVzdA==",
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-030 · JWT không hợp lệ về định dạng

- **Kỹ thuật** security
- **Coverage** invalid-jwt-format
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": "Bearer not-a-jwt",
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-031 · JWT đã hết hạn

- **Kỹ thuật** security
- **Coverage** expired-token
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Dùng token do SUT cấp và đã qua exp, đồng thời có JWT hợp lệ riêng làm hậu kiểm.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": "Bearer {{U_EXPIRED_JWT}}",
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-032 · JWT không được gửi trong Authorization

- **Kỹ thuật** security
- **Coverage** token-not-in-authorization
- **FR/SEC** FR-08, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "authorization": null,
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000,
    "token": "{{U_JWT}}"
  }
}
```

- **Thao tác**
  1. Gửi checkout với đúng trạng thái Authorization đã mô tả. Không để client tự thêm token mặc định.
  2. Dùng JWT hợp lệ trong request hậu kiểm riêng để so sánh lịch sử và giỏ U.
- **Kết quả mong đợi**
  - Checkout bị từ chối, không có ID đơn mới và giỏ U giữ nguyên.
- **Oracle** api_specification.md §4 và §4.3 · README.md FR-08 và SEC-02

### B-033 · Đơn checkout của U không xuất hiện trong lịch sử V

- **Kỹ thuật** security
- **Coverage** order-history-owner-isolation
- **FR/SEC** FR-08, FR-11, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Tài khoản V có JWT riêng và giỏ khác. Xác nhận lịch sử và giỏ của cả hai trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc lịch sử U để lấy ID đơn mới.
  3. Đọc lịch sử bằng JWT hợp lệ của V.
- **Kết quả mong đợi**
  - Đơn mới xuất hiện trong lịch sử của U. Lịch sử V không chứa ID đó.
- **Oracle** README.md FR-08, FR-11 và SEC-02 · api_specification.md §4.3–4.4

### B-034 · Thông tin chủ đơn bổ sung trong JSON không thay danh tính xác thực

- **Kỹ thuật** security
- **Coverage** owner-from-authenticated-context
- **FR/SEC** FR-08, FR-11, SEC-02
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.
  - Tài khoản V có JWT riêng và giỏ khác. Xác nhận lịch sử và giỏ của cả hai trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000,
    "user_id": "{{V_ID}}"
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. So sánh delta lịch sử của U và V từ hai phiên thử đã xác thực.
- **Kết quả mong đợi**
  - Nếu tạo đơn, đơn thuộc U. Nếu từ chối vì trường dư, không tạo đơn ở cả hai lịch sử. V không nhận đơn do request của U.
- **Oracle** README.md FR-08, FR-11 và SEC-02 · api_specification.md §4.3–4.4

### B-035 · Đơn mới hiển thị các trường nghiệp vụ của lịch sử

- **Kỹ thuật** schema
- **Coverage** order-documented-business-fields
- **FR/SEC** FR-08, FR-11
- **Tiền điều kiện**
  - Dùng tài khoản U có JWT hợp lệ và fixture riêng. Chuẩn bị sản phẩm có đơn giá như dữ liệu, xác nhận giỏ chứa đúng dòng/số lượng. Ghi danh sách ID đơn trước request.

```json
{
  "cart": [
    {
      "product": "P1",
      "unitPrice": 100000,
      "quantity": 1
    }
  ],
  "body": {
    "shipping_address": "123 Le Loi, Quan 1",
    "total_amount": 100000
  }
}
```

- **Thao tác**
  1. Gửi POST /api/checkout với JWT của U và đúng JSON đã khai báo.
  2. Đọc record mới bằng GET /api/orders/my-orders.
- **Kết quả mong đợi**
  - Có thể nhận diện mã đơn, ngày đặt, tổng tiền và trạng thái theo FR-11. Không yêu cầu tên khóa hoặc format ngày cụ thể vì spec chưa mô tả.
- **Oracle** README.md FR-08 và FR-11 · api_specification.md §4.3–4.4

## Điểm cần làm rõ

- FR-08 ưu tiên tổng do backend tính. Với total_amount không hợp lệ, đặc tả chưa chọn giữa bỏ qua và từ chối hay quy định mã lỗi. Case chỉ có oracle về tổng tiền và hiệu ứng khi bị từ chối.
- Chưa có oracle rõ cho giỏ trống. Quan sát riêng trường hợp giỏ trống và gửi lại checkout sau khi giỏ đã được xóa. Không gán pass/fail từ giả định.
- shipping_address thiếu, null, rỗng, sai kiểu, độ dài, chuẩn hóa Unicode/xuống dòng chưa có quy tắc đầy đủ. Không áp mã lỗi hoặc quy tắc chấp nhận từ UI cho API.
- Path/query, Content-Type sai và trường JSON dư nói chung chưa có quy tắc chấp nhận. Các trường do client cung cấp không thay thế user xác thực.
- §4.3 không công bố response JSON của checkout hoặc quy tắc extra fields. Schema case dựa vào dữ liệu đơn quan sát được theo FR-11.
- README FR-10 chưa xác định rõ Admin có được hủy từ shipping hay không. Ghi quan sát ở luồng FR-10 và tránh gán oracle nhánh này.
