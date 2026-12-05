# API-A demo · POST /api/login

Bản sinh bởi AI · 11 case · Hồ sơ kiểm thử chưa thực thi.

## Coverage

- **domain** · 5 case · `registered-email-and-correct-password`, `unknown-email`, `incorrect-password`, `missing-email`, `missing-password`
- **state** · 3 case · `before-lockout-threshold`, `locked-after-third-failure`, `expired-lockout`
- **security** · 2 case · `issued-token-identifies-fixture-account`, `protected-request-without-token`
- **schema** · 1 case · `documented-success-response`

## Test case

### A-001 · Email đã đăng ký và mật khẩu đúng

- **Kỹ thuật** domain
- **Coverage** registered-email-and-correct-password
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản thử đã đăng ký, chưa có lần sai và không bị khóa.

```json
{
  "email": "{{testUserEmail}}",
  "password": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi JSON tới POST /api/login.
- **Kết quả mong đợi**
  - Đăng nhập thành công với HTTP 200.
- **Oracle** api_specification.md §1.2 · README.md FR-02

### A-002 · Email đúng định dạng nhưng chưa đăng ký

- **Kỹ thuật** domain
- **Coverage** unknown-email
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Xác nhận email thử không có bản ghi tài khoản trong fixture.

```json
{
  "email": "{{unregisteredEmail}}",
  "password": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi JSON tới POST /api/login.
- **Kết quả mong đợi**
  - Yêu cầu không xác thực thành công và không cấp token đăng nhập.
- **Oracle** README.md FR-02 · api_specification.md §1.2

### A-003 · Mật khẩu không khớp

- **Kỹ thuật** domain
- **Coverage** incorrect-password
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản thử đã đăng ký, chưa có lần sai và không bị khóa.

```json
{
  "email": "{{testUserEmail}}",
  "password": "{{incorrectPassword}}"
}
```

- **Thao tác**
  1. Gửi JSON tới POST /api/login.
- **Kết quả mong đợi**
  - Yêu cầu không xác thực thành công và không cấp token đăng nhập.
- **Oracle** README.md FR-02

### A-004 · Thiếu trường email trong JSON

- **Kỹ thuật** domain
- **Coverage** missing-email
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Gửi request độc lập, dùng mật khẩu fixture đã biết.

```json
{
  "password": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi JSON không có trường email tới POST /api/login.
- **Kết quả mong đợi**
  - Yêu cầu không xác thực thành công và không cấp token đăng nhập.
- **Oracle** README.md FR-02 · api_specification.md §1.2

### A-005 · Thiếu trường password trong JSON

- **Kỹ thuật** domain
- **Coverage** missing-password
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản thử đã đăng ký và không bị khóa.

```json
{
  "email": "{{testUserEmail}}"
}
```

- **Thao tác**
  1. Gửi JSON không có trường password tới POST /api/login.
- **Kết quả mong đợi**
  - Yêu cầu không xác thực thành công và không cấp token đăng nhập.
- **Oracle** README.md FR-02 · api_specification.md §1.2

### A-006 · Đăng nhập đúng sau hai lần sai liên tiếp

- **Kỹ thuật** state
- **Coverage** before-lockout-threshold
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản riêng bắt đầu ở trạng thái chưa khóa, bộ đếm sai bằng 0.

```json
{
  "failedAttempts": 2,
  "email": "{{testUserEmail}}",
  "wrong": "{{incorrectPassword}}",
  "correct": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi hai yêu cầu đăng nhập dùng mật khẩu sai liên tiếp cho cùng tài khoản.
  2. Gửi ngay yêu cầu tiếp theo với mật khẩu đúng.
- **Kết quả mong đợi**
  - Hai yêu cầu đầu bị từ chối. Yêu cầu cuối thành công với HTTP 200.
- **Oracle** README.md FR-02 · api_specification.md §1.2

### A-007 · Từ chối mật khẩu đúng trong thời gian khóa

- **Kỹ thuật** state
- **Coverage** locked-after-third-failure
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản riêng bắt đầu ở trạng thái chưa khóa, bộ đếm sai bằng 0.

```json
{
  "failedAttempts": 3,
  "retryWithinSeconds": 5,
  "email": "{{testUserEmail}}",
  "wrong": "{{incorrectPassword}}",
  "correct": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi ba yêu cầu đăng nhập sai liên tiếp và ghi mốc lúc yêu cầu thứ ba bị từ chối.
  2. Gửi yêu cầu với mật khẩu đúng trong vòng 5 giây từ mốc đó.
- **Kết quả mong đợi**
  - Yêu cầu với mật khẩu đúng vẫn bị từ chối trong thời gian khóa và không nhận token.
- **Oracle** README.md FR-02

### A-008 · Đăng nhập đúng sau khi hết thời gian khóa

- **Kỹ thuật** state
- **Coverage** expired-lockout
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Tài khoản riêng bắt đầu ở trạng thái chưa khóa, bộ đếm sai bằng 0.

```json
{
  "failedAttempts": 3,
  "waitSeconds": 31,
  "email": "{{testUserEmail}}",
  "wrong": "{{incorrectPassword}}",
  "correct": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Gửi ba yêu cầu đăng nhập sai liên tiếp và ghi mốc lúc yêu cầu thứ ba bị từ chối.
  2. Đợi ít nhất 31 giây, không gửi request cho tài khoản này trong thời gian đợi.
  3. Gửi yêu cầu đăng nhập với mật khẩu đúng.
- **Kết quả mong đợi**
  - Tài khoản có thể đăng nhập lại. Yêu cầu trả HTTP 200 cùng JWT.
- **Oracle** README.md FR-02 · api_specification.md §1.2

### A-009 · JWT vừa cấp dùng được cho hồ sơ của tài khoản thử

- **Kỹ thuật** security
- **Coverage** issued-token-identifies-fixture-account
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Có tài khoản fixture không bị khóa và biết hồ sơ định danh của tài khoản.

```json
{
  "email": "{{testUserEmail}}",
  "password": "{{testUserPassword}}",
  "profilePath": "/api/users/me"
}
```

- **Thao tác**
  1. Đăng nhập bằng thông tin fixture và lấy token từ response.
  2. Gọi GET /api/users/me với Authorization Bearer dùng token vừa cấp.
- **Kết quả mong đợi**
  - API xác định hồ sơ là của đúng tài khoản thử.
- **Oracle** api_specification.md §1.2, §2.1 · README.md FR-02, SEC-02

### A-010 · JWT đăng nhập phải được gửi khi lấy hồ sơ

- **Kỹ thuật** security
- **Coverage** protected-request-without-token
- **FR/SEC** FR-02, SEC-02
- **Tiền điều kiện**
  - Có tài khoản thử hợp lệ. Dùng hai client thử độc lập, không tự thêm Authorization.

```json
{
  "email": "{{testUserEmail}}",
  "password": "{{testUserPassword}}",
  "profilePath": "/api/users/me"
}
```

- **Thao tác**
  1. Đăng nhập bằng client thứ nhất và lấy JWT, xác nhận lần đăng nhập thành công.
  2. Dùng client thứ hai gọi GET /api/users/me mà không gửi JWT vừa cấp. Kiểm tra request không có Authorization.
- **Kết quả mong đợi**
  - Yêu cầu bị từ chối và response không chứa hồ sơ tài khoản.
- **Oracle** api_specification.md §2.1 · README.md SEC-02

### A-011 · Phản hồi đăng nhập thành công có token và user

- **Kỹ thuật** schema
- **Coverage** documented-success-response
- **FR/SEC** FR-02
- **Tiền điều kiện**
  - Có tài khoản thử hợp lệ, chưa bị khóa.

```json
{
  "email": "{{testUserEmail}}",
  "password": "{{testUserPassword}}"
}
```

- **Thao tác**
  1. Đăng nhập và phân tích JSON của response HTTP 200.
- **Kết quả mong đợi**
  - Response có token là chuỗi JWT và trường user chứa thông tin người dùng.
- **Oracle** api_specification.md §1.2 · README.md FR-02

## Điểm cần làm rõ

- API spec §1.2 không quy định mã HTTP và schema lỗi khi thiếu trường, sai thông tin hoặc đang bị khóa.
- API spec §1.2 chưa liệt kê thuộc tính con của user, quy tắc trường dư hay claims bắt buộc của JWT.
- README FR-02 quy định khóa 30 giây, chưa quy định dung sai tại đúng mốc 30 giây hoặc cách request sai trong lúc khóa tác động đến bộ đếm.
