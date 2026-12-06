# Pool B — GET /api/orders/:id

## POOL
b

## P
B

## ENDPOINT
GET /api/orders/:id

## COMMIT_NOUN
order detail

## DOCS
- `api_specification.md`: phần mở đầu, §1.1, §1.2, dòng đầu Mục 4, §4.3, §4.5, §4.6,
  dòng đầu Mục 6 và §6.2 (chỉ §4.5 là đối tượng test; các mục còn lại để tạo fixture).
- `README.md`: Mục 1 (tài khoản mặc định), FR-08, FR-10, FR-11, Mục 9 (SEC-01..SEC-07).

## OBSERVE_REQUESTS
1. POST /api/login bằng test@eshop.com để lấy token
2. POST /api/checkout bằng token đó, body {"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}
3. GET /api/orders/<orderId vừa tạo> bằng token đó

## POSTMAN_FOLDER
Pool-B-Order-Detail

## DATA_FILE_SPEC
tạo postman/data/pool-b-order-ids.json (caseId, idValue, tokenVar, expectedCode, note).
