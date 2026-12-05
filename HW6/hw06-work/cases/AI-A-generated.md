# API-A · POST /api/login

Bản sinh bởi AI · 35 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-A-cases.json) · [Ma trận coverage](AI-A-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-a-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

## Hợp đồng HTTP

| Thành phần | Nội dung |
| --- | --- |
| Endpoint | `POST /api/login` trên base URL của môi trường thử nghiệm. |
| Path và query | §1.2 không mô tả tham số path hoặc query. |
| Body | JSON gồm `email` và `password`. Cả hai là chuỗi trong ví dụ hợp đồng và là dữ liệu người dùng nhập theo FR-02. |
| Header | Dùng `Content-Type: application/json` cho request JSON. Đây là endpoint cấp JWT và §1.2 không đặt JWT làm tiền điều kiện cho đăng nhập. `X-Student-Id` là yêu cầu khi chạy bài kiểm thử theo đề §6.4. |
| Tiền điều kiện luồng thành công | Có tài khoản thử với email đã đăng ký, mật khẩu hợp lệ và tài khoản không trong thời gian khóa. Giữ giá trị fixture ngoài tài liệu nộp. |
| Response thành công | HTTP `200 OK` có `token` là chuỗi JWT và có thông tin `user`. JWT được dùng qua `Authorization: Bearer <token>` ở request cần xác thực. |
| Response lỗi | FR-02 yêu cầu thông báo lỗi phù hợp và hạn chế tiết lộ chi tiết nguyên nhân. §1.2 chưa mô tả status, schema hay chuỗi thông báo cho từng trường hợp lỗi. |

[API specification §1.2 và §2.1](../../../api_specification.md) · [README FR-02](../../../README.md) · [Đề §6.4 và §11](<../../2026.HW06.API Testing_En.pdf>) · [Phạm vi đã chốt](../scope.md)

## Quy tắc làm oracle

| Thao tác hoặc điều kiện | Kết quả cần đối chiếu |
| --- | --- |
| Đăng nhập đúng khi tài khoản chưa bị khóa | Thành công, trả JWT và thông tin người dùng. Có thể dùng `GET /api/users/me` làm request phụ để xác nhận JWT thuộc về tài khoản thử. |
| Một lần đăng nhập sai với tài khoản thử | Bộ đếm sai tăng đúng một đơn vị theo FR-02. Nếu bộ đếm không được trả qua API, bằng chứng hộp đen chỉ cho thấy hành vi tại các mốc khóa quan sát được. |
| Ba lần đăng nhập sai liên tiếp | Tài khoản bị khóa tạm thời trong 30 giây ở môi trường demo. Trong thời gian khóa, đăng nhập với thông tin đúng vẫn bị từ chối. |
| Thời gian khóa đã hết | Với thông tin đúng và không có thay đổi khác trên tài khoản, đăng nhập lại được. Đây là hệ quả của yêu cầu khóa tạm thời. |

Các lượt sau dùng API spec §1.2 cho hợp đồng HTTP và README FR-02 cho nghiệp vụ. SEC-01 liên quan đến lưu trữ mật khẩu và SEC-05 liên quan đến cách truy vấn dữ liệu, nên lưu nguồn kiểm chứng ở đúng tầng. SEC-02 làm căn cứ cho việc dùng JWT ở request phụ cần xác thực. Chi tiết `type="email"` của FR-02 thuộc giao diện. [API specification](../../../api_specification.md) · [README FR-02 và SEC-01–07](../../../README.md)

## Ghi chú từ lượt Contract

| Chủ đề | Chi tiết cần xác nhận |
| --- | --- |
| Phân hoạch đầu vào | Chưa có hợp đồng đầy đủ về email/mật khẩu thiếu hoặc rỗng, giới hạn độ dài, cách xử lý chữ hoa/thường, khoảng trắng hay trường JSON dư. Quy tắc độ mạnh ở FR-01 áp dụng khi đăng ký. |
| Mã lỗi và schema | Chưa có mã HTTP, shape response hoặc nội dung cụ thể cho body sai, email không tồn tại, mật khẩu sai và tài khoản khóa. Chưa có danh sách trường, kiểu con hay quy tắc trường dư của `user`. |
| Vòng đời khóa | FR-02 cho biết ngưỡng và thời gian khóa. Cần ghi giả định cho trường hợp request sai trong lúc bị khóa, thời điểm làm mới bộ đếm sau khi hết khóa và dung sai đo ở mốc 30 giây. |
| JWT | §1.2 yêu cầu JWT. Claims bắt buộc, thời hạn và quy tắc chi tiết của payload chưa được mô tả ở mục này. |

## Coverage

- **domain** · 18 case · `email-registered-password-match`, `email-unregistered`, `password-mismatch`, `email-missing`, `password-missing`, `email-null`, `password-null`, `email-empty`, `password-empty`, `email-number`, `password-number`, `email-object`, `password-array`, `email-malformed`, `password-boolean`, `email-array`, `password-object`, `body-array`
- **state** · 10 case · `one-failure`, `below-threshold`, `lock-on-third-failure`, `lock-until-near-end`, `reopen-after-window`, `lock-is-account-scoped`, `success-breaks-streak`, `new-lock-cycle`, `lock-shared-between-clients`, `failed-counters-separated`
- **security** · 6 case · `issued-jwt-for-profile`, `profile-no-header`, `profile-bearer-without-credential`, `profile-expired-session`, `jwt-identity-per-account`, `error-does-not-disclose-cause`
- **schema** · 1 case · `success-json-token-user`

## Test case

### A-001 · Email đã đăng ký và mật khẩu đúng

- **Kỹ thuật** domain
- **Coverage** email-registered-password-match
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Đăng nhập thành công với HTTP 200.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-002 · Email hợp lệ nhưng chưa đăng ký

- **Kỹ thuật** domain
- **Coverage** email-unregistered
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Fixture xác nhận email thử chưa có tài khoản.

```json
{
  "body": {
    "email": "{{UNREGISTERED_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-003 · Mật khẩu khác mật khẩu của tài khoản

- **Kỹ thuật** domain
- **Coverage** password-mismatch
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_WRONG_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-004 · Body thiếu email

- **Kỹ thuật** domain
- **Coverage** email-missing
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-005 · Body thiếu password

- **Kỹ thuật** domain
- **Coverage** password-missing
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-006 · Email là null

- **Kỹ thuật** domain
- **Coverage** email-null
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": null,
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-007 · Password là null

- **Kỹ thuật** domain
- **Coverage** password-null
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": null
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-008 · Email là chuỗi rỗng

- **Kỹ thuật** domain
- **Coverage** email-empty
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "",
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-009 · Password là chuỗi rỗng

- **Kỹ thuật** domain
- **Coverage** password-empty
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": ""
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-010 · Email là số

- **Kỹ thuật** domain
- **Coverage** email-number
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": 100,
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-011 · Password là số

- **Kỹ thuật** domain
- **Coverage** password-number
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": 12345
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-012 · Email là object

- **Kỹ thuật** domain
- **Coverage** email-object
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": {
      "value": "{{U_EMAIL}}"
    },
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-013 · Password là mảng

- **Kỹ thuật** domain
- **Coverage** password-array
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": [
      "{{U_PASSWORD}}"
    ]
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-014 · Chuỗi email thiếu tên miền

- **Kỹ thuật** domain
- **Coverage** email-malformed
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Xác nhận fixture không có email này.

```json
{
  "body": {
    "email": "fixture@",
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-015 · Password là boolean

- **Kỹ thuật** domain
- **Coverage** password-boolean
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": true
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-016 · Email là mảng

- **Kỹ thuật** domain
- **Coverage** email-array
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": [
      "{{U_EMAIL}}"
    ],
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-017 · Password là object

- **Kỹ thuật** domain
- **Coverage** password-object
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": {
      "value": "{{U_PASSWORD}}"
    }
  }
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-018 · Body là mảng thay vì object đăng nhập

- **Kỹ thuật** domain
- **Coverage** body-array
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": [
    {
      "email": "{{U_EMAIL}}",
      "password": "{{U_PASSWORD}}"
    }
  ]
}
```

- **Thao tác**
  1. Gửi body đã mô tả tới POST /api/login với Content-Type application/json.
  2. Kiểm tra kết quả xác thực và token được cấp nếu có.
- **Kết quả mong đợi**
  - Không xác thực thành công và không cấp JWT cho dữ liệu đã gửi. Lưu actual mà không áp một mã lỗi cụ thể.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-019 · Đăng nhập đúng sau một lần sai

- **Kỹ thuật** state
- **Coverage** one-failure
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttempts": 1
}
```

- **Thao tác**
  1. Gửi một lần sai cho U.
  2. Gửi ngay một lần đúng cho U.
- **Kết quả mong đợi**
  - Yêu cầu đăng nhập sai bị từ chối.
  - Lần đăng nhập đúng thành công với HTTP 200.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-020 · Lần đúng ngay sau hai lần sai

- **Kỹ thuật** state
- **Coverage** below-threshold
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttempts": 2
}
```

- **Thao tác**
  1. Gửi hai lần sai liên tiếp cho U.
  2. Gửi ngay một lần đúng cho U.
- **Kết quả mong đợi**
  - Hai lần sai bị từ chối.
  - Lần đăng nhập đúng thành công với HTTP 200.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-021 · Khóa ngay sau lần sai thứ ba

- **Kỹ thuật** state
- **Coverage** lock-on-third-failure
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttempts": 3,
  "withinSeconds": 5
}
```

- **Thao tác**
  1. Gửi ba lần sai liên tiếp cho U và ghi nhận t0 sau phản hồi thứ ba.
  2. Gửi lần đúng trong vòng 5 giây từ t0.
- **Kết quả mong đợi**
  - Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-022 · Khóa vẫn còn gần cuối cửa sổ 30 giây

- **Kỹ thuật** state
- **Coverage** lock-until-near-end
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttempts": 3,
  "retryAtSeconds": 27
}
```

- **Thao tác**
  1. Gửi ba lần sai liên tiếp, ghi t0 sau phản hồi thứ ba.
  2. Dùng đồng hồ đơn điệu gửi lần đúng quanh t0 + 27 giây. Ghi độ trễ, chạy lại nếu thao tác vượt cửa sổ 30 giây.
- **Kết quả mong đợi**
  - Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-023 · Đăng nhập sau khi hết 30 giây

- **Kỹ thuật** state
- **Coverage** reopen-after-window
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttempts": 3,
  "retryAtSeconds": 31
}
```

- **Thao tác**
  1. Gửi ba lần sai liên tiếp, ghi t0 sau phản hồi thứ ba.
  2. Đợi ít nhất 31 giây mà không gửi thêm request cho U.
  3. Gửi lần đúng.
- **Kết quả mong đợi**
  - Lần đăng nhập đúng thành công với HTTP 200.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-024 · Tài khoản khác vẫn dùng được khi U bị khóa

- **Kỹ thuật** state
- **Coverage** lock-is-account-scoped
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Tài khoản V cũng đã đăng ký, chưa khóa và có 0 lần sai. Dùng hai bộ thông tin riêng.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttemptsU": 3,
  "otherAccount": "V"
}
```

- **Thao tác**
  1. Gửi ba lần sai liên tiếp cho U.
  2. Trong cửa sổ khóa, đăng nhập đúng cho V.
- **Kết quả mong đợi**
  - V đăng nhập thành công dù U bị khóa.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-025 · Lần thành công ngắt chuỗi sai liên tiếp

- **Kỹ thuật** state
- **Coverage** success-breaks-streak
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "sequence": [
    "sai",
    "sai",
    "đúng",
    "sai",
    "sai",
    "đúng"
  ]
}
```

- **Thao tác**
  1. Gửi hai lần sai và một lần đúng cho U.
  2. Gửi hai lần sai mới, sau đó gửi một lần đúng.
- **Kết quả mong đợi**
  - Cả hai lần dùng mật khẩu đúng thành công. Hai nhóm lỗi không cộng thành chuỗi sai liên tiếp.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-026 · Tài khoản khóa lại ở chu kỳ mới sau khi mở

- **Kỹ thuật** state
- **Coverage** new-lock-cycle
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttemptsPerCycle": 3,
  "waitAfterFirstSeconds": 31
}
```

- **Thao tác**
  1. Gửi ba lần sai cho U, đợi hơn 30 giây và xác nhận U đăng nhập đúng được.
  2. Sau lần thành công, thực hiện chuỗi ba lần sai mới.
  3. Thử mật khẩu đúng trong 5 giây sau lần sai thứ ba của chuỗi mới.
- **Kết quả mong đợi**
  - Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-027 · Khóa theo tài khoản qua hai client

- **Kỹ thuật** state
- **Coverage** lock-shared-between-clients
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "firstClientFailed": 2,
  "secondClientFailed": 1
}
```

- **Thao tác**
  1. Client 1 gửi hai lần sai cho U, đợi từng phản hồi.
  2. Client 2 gửi một lần sai cho cùng U.
  3. Client 1 thử đúng trong 5 giây sau lần sai thứ ba.
- **Kết quả mong đợi**
  - Lần đăng nhập đúng bị từ chối và không cấp JWT khi khóa.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-028 · Lần sai của U không tích lũy vào bộ đếm V

- **Kỹ thuật** state
- **Coverage** failed-counters-separated
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Tài khoản V cũng đã đăng ký, chưa khóa và có 0 lần sai. Dùng hai bộ thông tin riêng.

```json
{
  "account": "U",
  "correctPassword": "{{U_PASSWORD}}",
  "wrongPassword": "{{U_WRONG_PASSWORD}}",
  "failedAttemptsU": 2,
  "failedAttemptsV": 1
}
```

- **Thao tác**
  1. Gửi hai lần sai cho U, sau đó một lần sai cho V.
  2. Gửi ngay một lần đúng cho V.
- **Kết quả mong đợi**
  - V đăng nhập thành công vì chỉ có một lần sai của V.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-029 · JWT mới cấp được chấp nhận cho hồ sơ tài khoản

- **Kỹ thuật** security
- **Coverage** issued-jwt-for-profile
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "login": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "profile": "GET /api/users/me"
}
```

- **Thao tác**
  1. Đăng nhập đúng cho U và giữ token trong biến.
  2. Gọi GET /api/users/me với Bearer token vừa cấp.
- **Kết quả mong đợi**
  - Yêu cầu hồ sơ thành công và định danh là U.
- **Oracle** api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02

### A-030 · JWT cấp khi đăng nhập chưa được gửi qua header

- **Kỹ thuật** security
- **Coverage** profile-no-header
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "login": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "profile": "GET /api/users/me",
  "profileAuthorization": null
}
```

- **Thao tác**
  1. Đăng nhập đúng cho U.
  2. Bằng client mới, gọi GET /api/users/me mà không gửi Authorization.
- **Kết quả mong đợi**
  - API hồ sơ từ chối và không trả dữ liệu tài khoản.
- **Oracle** api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02

### A-031 · Header Bearer không có token

- **Kỹ thuật** security
- **Coverage** profile-bearer-without-credential
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "login": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "profile": "GET /api/users/me",
  "profileAuthorization": "Bearer"
}
```

- **Thao tác**
  1. Đăng nhập đúng cho U.
  2. Gọi GET /api/users/me chỉ gửi scheme Bearer mà không có giá trị token.
- **Kết quả mong đợi**
  - API hồ sơ không xác thực được request và không trả hồ sơ.
- **Oracle** api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02

### A-032 · JWT đăng nhập đã hết hạn

- **Kỹ thuật** security
- **Coverage** profile-expired-session
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Fixture cho phép để JWT do SUT cấp hết hạn trong thời gian kiểm thử.

```json
{
  "login": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  },
  "profile": "GET /api/users/me",
  "tokenCondition": "JWT do chính SUT cấp đã qua exp"
}
```

- **Thao tác**
  1. Đăng nhập đúng cho U trên fixture có thể kiểm soát thời gian hoặc thời gian sống hợp lệ.
  2. Xác nhận thời điểm kiểm tra vượt exp của token đã cấp mà chưa đăng nhập lại.
  3. Gọi GET /api/users/me với token đã hết hạn.
- **Kết quả mong đợi**
  - API hồ sơ từ chối. Không cần giả định thời hạn JWT mặc định.
- **Oracle** api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02

### A-033 · Hai JWT khác tài khoản xác định đúng hai chủ thể

- **Kỹ thuật** security
- **Coverage** jwt-identity-per-account
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Tài khoản V cũng đã đăng ký, chưa khóa và có 0 lần sai. Dùng hai bộ thông tin riêng.

```json
{
  "users": [
    "U",
    "V"
  ],
  "profile": "GET /api/users/me"
}
```

- **Thao tác**
  1. Đăng nhập đúng cho U và V. Giữ token trong hai biến độc lập.
  2. Dùng lần lượt từng token gọi GET /api/users/me.
- **Kết quả mong đợi**
  - Token của U trả hồ sơ U. Token của V trả hồ sơ V.
- **Oracle** api_specification.md §1.2 và §2.1 · README.md FR-02 và SEC-02

### A-034 · Phản hồi lỗi hạn chế tiết lộ thông tin tài khoản

- **Kỹ thuật** security
- **Coverage** error-does-not-disclose-cause
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.
  - Xác nhận email thứ hai không có bản ghi.

```json
{
  "existing": "{{U_EMAIL}}",
  "unregistered": "{{UNREGISTERED_EMAIL}}",
  "password": "{{U_WRONG_PASSWORD}}"
}
```

- **Thao tác**
  1. Gửi một request sai mật khẩu cho U và một request cho email chưa đăng ký, trên dữ liệu thử.
  2. Đối chiếu nội dung lỗi đã loại bí mật.
- **Kết quả mong đợi**
  - Không có JWT được cấp. Thông báo lỗi không chỉ rõ tình trạng tồn tại tài khoản hoặc chi tiết nguyên nhân nhạy cảm.
- **Oracle** README.md FR-02

### A-035 · Schema phản hồi thành công được công bố

- **Kỹ thuật** schema
- **Coverage** success-json-token-user
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng SQLite thử nghiệm. Tài khoản U đã đăng ký, chưa bị khóa và có 0 lần sai liên tiếp.

```json
{
  "body": {
    "email": "{{U_EMAIL}}",
    "password": "{{U_PASSWORD}}"
  }
}
```

- **Thao tác**
  1. Đăng nhập đúng.
  2. Xác nhận HTTP 200 và đọc phần phản hồi JSON.
  3. Kiểm tra token và user theo các trường đã mô tả.
- **Kết quả mong đợi**
  - Có token dạng chuỗi JWT có thể phân tích cấu trúc và có thông tin user. Không áp danh sách trường con hoặc quy tắc trường dư.
- **Oracle** api_specification.md §1.2 · README.md FR-02

## Điểm cần làm rõ

- API spec §1.2 chưa quy định status, schema lỗi hoặc chi tiết nội dung user và trường dư. Chỉ kiểm tra các trường thành công đã mô tả.
- FR-02 nêu định dạng email ở giao diện. Ca API email sai cú pháp chỉ xác minh thông tin đó không tạo được phiên cho fixture. Quy tắc trim và không phân biệt hoa thường cần nguồn riêng.
- FR-01 quy định độ mạnh khi đăng ký. API login chưa có oracle về giới hạn độ dài/mật khẩu ở tầng API.
- FR-02 chưa mô tả hiệu ứng lần sai trong lúc đang khóa, thời hạn JWT mặc định hoặc dung sai ở đúng mốc 30 giây. Các ca timing chọn điểm cách mốc và dùng đồng hồ đơn điệu.
- API spec chưa mô tả xử lý header Content-Type thiếu/sai hoặc query và trường JSON dư. Giữ các trường hợp này ở danh sách thăm dò.
