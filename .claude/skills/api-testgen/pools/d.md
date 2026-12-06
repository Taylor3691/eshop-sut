# Pool D (demo) — POST /api/login

> Pool phụ dùng để demo video: chứng minh thêm API mới chỉ cần thêm một file pool.
> Thuộc nhóm tính năng Pool A (Authentication, FR-02).

## POOL
d

## P
D

## ENDPOINT
POST /api/login

## COMMIT_NOUN
login

## DOCS
- `api_specification.md`: phần mở đầu và §1.2.
- `README.md`: Mục 1 (tài khoản mặc định), FR-02 (khóa tài khoản sau 3 lần sai, 30 giây), SEC-01, SEC-05.

## OBSERVE_REQUESTS
1. POST /api/login bằng test@eshop.com và mật khẩu mặc định (README Mục 1)
2. POST /api/login bằng admin@eshop.com và mật khẩu mặc định
3. POST /api/login với body thiếu field password
4. POST /api/login với email không tồn tại (chỉ 1 lần, tránh kích hoạt khóa tài khoản test@eshop.com)

## POSTMAN_FOLDER
Pool-D-Login

## DATA_FILE_SPEC
tạo postman/data/pool-d-login.json (caseId, email, password, expectedCode, expectedHasToken).
