# Video demo · API-A · POST /api/login

Bản sinh bởi AI · 8 case · Hồ sơ kiểm thử chưa thực thi.

## Coverage

- **domain** · 3 case · `valid-credentials`, `wrong-password`, `unknown-email`
- **state** · 3 case · `below-threshold`, `lock-threshold`, `lock-expiry`
- **security** · 1 case · `generic-error`
- **schema** · 1 case · `success-envelope`

## Test case

### VD-001 · Tài khoản hợp lệ đăng nhập thành công

- **Kỹ thuật** domain
- **Coverage** valid-credentials
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U với email và mật khẩu hợp lệ từ fixture, chưa bị khóa.

```json
{
  "email": "{{userEmail}}",
  "password": "{{validPassword}}"
}
```

- **Thao tác**
  1. Gửi POST /api/login với thông tin của U.
- **Kết quả mong đợi**
  - HTTP 200, trả token JWT và thông tin U.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-002 · Sai mật khẩu không cấp phiên

- **Kỹ thuật** domain
- **Coverage** wrong-password
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U mới, chưa có lần đăng nhập sai.

```json
{
  "email": "{{userEmail}}",
  "password": "{{wrongPassword}}"
}
```

- **Thao tác**
  1. Gửi POST /api/login với email U và mật khẩu sai.
- **Kết quả mong đợi**
  - Đăng nhập bị từ chối, không cấp token.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-003 · Email chưa đăng ký không cấp phiên

- **Kỹ thuật** domain
- **Coverage** unknown-email
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Dùng email fixture chưa tồn tại trong SUT thử nghiệm.

```json
{
  "email": "{{unregisteredEmail}}",
  "password": "{{validPassword}}"
}
```

- **Thao tác**
  1. Gửi POST /api/login với email chưa đăng ký.
- **Kết quả mong đợi**
  - Đăng nhập bị từ chối, không cấp token.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-004 · Hai lần sai vẫn còn dưới ngưỡng khóa

- **Kỹ thuật** state
- **Coverage** below-threshold
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U mới có bộ đếm bằng 0.

```json
{
  "actor": "U",
  "wrongAttempts": 2
}
```

- **Thao tác**
  1. Gửi hai lần đăng nhập sai liên tiếp.
  2. Gửi ngay một lần với mật khẩu đúng.
- **Kết quả mong đợi**
  - Hai request đầu bị từ chối.
  - Request đúng thành công vì chưa đạt ngưỡng ba lần sai.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-005 · Ba lần sai kích hoạt khóa tạm

- **Kỹ thuật** state
- **Coverage** lock-threshold
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U mới độc lập có bộ đếm bằng 0.

```json
{
  "actor": "U",
  "wrongAttempts": 3,
  "lockDurationSeconds": 30
}
```

- **Thao tác**
  1. Gửi ba lần sai mật khẩu liên tiếp.
  2. Thử mật khẩu đúng trong vòng 30 giây sau lần sai thứ ba.
- **Kết quả mong đợi**
  - Lần dùng mật khẩu đúng trong cửa sổ khóa bị từ chối và không nhận token.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-006 · Mở khóa sau cửa sổ 30 giây

- **Kỹ thuật** state
- **Coverage** lock-expiry
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U mới độc lập có bộ đếm bằng 0.

```json
{
  "actor": "U",
  "wrongAttempts": 3,
  "waitSeconds": 31
}
```

- **Thao tác**
  1. Gửi ba lần sai mật khẩu liên tiếp, ghi thời điểm phản hồi lần cuối.
  2. Chờ ít nhất 31 giây, rồi gửi mật khẩu đúng.
- **Kết quả mong đợi**
  - Đăng nhập đúng thành công sau khi thời hạn khóa kết thúc.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-007 · Lỗi xác thực không tiết lộ lý do nhận diện

- **Kỹ thuật** security
- **Coverage** generic-error
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Chuẩn bị U chưa bị khóa và email fixture chưa đăng ký.

```json
{
  "scenarios": [
    "{{userEmail}} + {{wrongPassword}}",
    "{{unregisteredEmail}} + {{wrongPassword}}"
  ]
}
```

- **Thao tác**
  1. Gửi một lần sai mật khẩu của U và một lần bằng email chưa đăng ký.
  2. Kiểm tra thông báo ở hai phản hồi từ chối.
- **Kết quả mong đợi**
  - Thông báo không chỉ rõ email tồn tại, sai mật khẩu hay chi tiết nội bộ.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### VD-008 · Phản hồi HTTP 200 có token JWT và dữ liệu người dùng

- **Kỹ thuật** schema
- **Coverage** success-envelope
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tạo U hợp lệ, chưa bị khóa.

```json
{
  "email": "{{userEmail}}",
  "password": "{{validPassword}}"
}
```

- **Thao tác**
  1. Đăng nhập bằng fixture hợp lệ.
  2. Đọc trường token và thông tin người dùng từ phản hồi JSON.
- **Kết quả mong đợi**
  - HTTP 200. token là chuỗi JWT và phản hồi cung cấp thông tin U.
- **Oracle** api_specification.md §1.2 · README.md FR-02

## Điểm cần làm rõ

- API spec §1.2 không quy định mã HTTP và schema cụ thể cho từng nhánh đăng nhập thất bại.
- FR-02 quy định tăng bộ đếm, nhưng API spec không công bố cách đọc bộ đếm trực tiếp. Demo quan sát kết quả tại ngưỡng khóa.
