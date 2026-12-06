# Pool A — GET /api/products

> Pool A đã được chạy thủ công bằng prompt rời (xem `hw06/AILOG.md` #01–#08). File này
> giữ đúng các tham số đã dùng, để có thể chạy lại bằng skill khi demo.

## POOL
a

## P
A

## ENDPOINT
GET /api/products

## COMMIT_NOUN
products search

## DOCS
- `api_specification.md`: phần mở đầu, §3.1, §3.3 (§3.3 chỉ để tạo fixture).
- `README.md`: Mục 1 (tài khoản mặc định), FR-05, FR-12, Mục 9 (SEC-01..SEC-07).

## OBSERVE_REQUESTS
1. GET /api/products
2. GET /api/products?search=iPhone

## POSTMAN_FOLDER
Pool-A-Products

## DATA_FILE_SPEC
tạo postman/data/pool-a-search.json (caseId, search, expectedCode, expectedIds, note).
