# Pool C — PUT /api/admin/orders/:id/status

## POOL
c

## P
C

## ENDPOINT
PUT /api/admin/orders/:id/status

## COMMIT_NOUN
admin order status

## DOCS
- `api_specification.md`: phần mở đầu, §1.2, §4.3, §4.5, dòng đầu Mục 6, §6.2
  (đối tượng test là PUT .../status; các mục còn lại để tạo fixture và kiểm tra hậu điều kiện).
- `README.md`: Mục 1 (tài khoản mặc định), FR-10, FR-12, FR-18, Mục 9 (SEC-01..SEC-07).

## OBSERVE_REQUESTS
1. POST /api/login bằng admin@eshop.com và bằng test@eshop.com để lấy 2 token
2. POST /api/checkout bằng token user, body {"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}
3. GET /api/admin/orders bằng token admin
4. PUT /api/admin/orders/<orderId>/status bằng token admin, body {"status":"confirmed"}
5. GET /api/orders/<orderId> bằng token user

## POSTMAN_FOLDER
Pool-C-Admin-Order-Status

## DATA_FILE_SPEC
tạo postman/data/pool-c-transitions.json (caseId, from, to, setupPath, expectedCode,
  expectedFinalStatus). Mỗi iteration: checkout đơn mới → đi theo setupPath về trạng thái from
  (assert từng bước) → PUT status = to → đọc lại đơn, assert status = expectedFinalStatus.
