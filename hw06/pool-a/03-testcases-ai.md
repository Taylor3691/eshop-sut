# Pool A — `GET /api/products`: Test case do AI sinh

> Đầu vào: `hw06/pool-a/02-matrix.md` (DP/ST/SC/SV, fixture F-xx) và `hw06/test-oracle-policy.md`.
> Đây là **bản AI sinh, chưa audit**. Cột Actual và Pass/Fail để trống, điền khi chạy Newman.

## 0. Quy ước

**Nhãn** (ghi trong cột Nguồn, giữ nguyên từ ma trận):

- **Chắc chắn** — expected có căn cứ trực tiếp (policy, spec, FR/SEC, quyết định D1..D11 trong `01-requirements.md` §6). Lệch là bug.
- **Cần xác minh** — kỳ vọng chuẩn của D3 (substring, không phân biệt hoa-thường ASCII), xác nhận khi chạy trước khi báo bug.
- **Exploratory (chưa quy định)** — tài liệu không quy định; chỉ assert `SAFE`. Không tính vào thống kê bug nếu không có căn cứ FR/SEC.

**Viết tắt:**

| Ký hiệu | Nghĩa |
| --- | --- |
| `SID` | Header `X-Student-Id: {{studentId}}` — gắn bằng pre-request script cấp collection, có trên **mọi** request |
| `{{base}}` | `http://localhost:3000` |
| `SAFE` | Status không phải 5xx; body parse được JSON; không lộ dữ liệu nhạy cảm; dữ liệu không bị đổi sai (policy, "Điểm tài liệu không quy định") |
| `idSet(body)` | Tập `id` của các phần tử trong body. **Không so thứ tự** (D7) |
| `SEED` | Tập id seed {1, 2, 3, 4, 5} |
| `SENSITIVE` | Các key `password`, `email`, `role`, `token`, `resetToken` |
| `ERRSCHEMA` | Nếu status 4xx: `Content-Type` là `application/json`, body là object có `error` string, không chứa `SQLITE`, tên bảng, stack trace (policy, schema lỗi; SV-09) |

**Kiểm tra chung cấp collection** (chạy sau mọi request GET `/api/products`): `pm.response.code < 500`; nếu `200` thì body là array (SV-01, SV-02); nếu 4xx thì `ERRSCHEMA` (SV-09). Các ca dưới đây chỉ ghi assertion riêng.

Dữ liệu seed (S0): `1 iPhone 15 Pro Max`, `2 Samsung Galaxy S24 Ultra`, `3 MacBook Pro M3`, `4 Tai nghe AirPods Pro 2`, `5 Bàn phím cơ Keychron Q1`.

## 1. Domain / BVA

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-001 | DP-01, DP-32, SC-02 · Chắc chắn (D2, D6, D7) | Domain/BVA | S0 (F-01) | `GET {{base}}/api/products` | `SID` (không `Authorization`) | — | `200` | Array; `idSet = SEED` | `pm.response.code === 200`; so `idSet` đã sắp xếp với `[1,2,3,4,5]` |  |  |
| A-AI-002 | DP-02 · Chắc chắn | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone 15 Pro Max` | `200` | `idSet = {1}` | Status 200; `idSet` = `[1]` |  |  |
| A-AI-003 | DP-03 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone` | `200` | `idSet = {1}` | Status 200; `idSet` = `[1]` |  |  |
| A-AI-004 | DP-04 · Cần xác minh (D3 — substring) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Pro` | `200` | `idSet = {1, 3, 4}` | Status 200; `idSet` = `[1,3,4]`. **Chạy sớm** để chốt D3 |  |  |
| A-AI-005 | DP-05 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Q1` | `200` | `idSet = {5}` | Status 200; `idSet` = `[5]` |  |  |
| A-AI-006 | DP-06 · Cần xác minh (D3 — hoa-thường) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=iphone`; `search=IPHONE` | `200` | Mỗi dòng: `idSet = {1}` | Status 200; `idSet` = `[1]` cho cả 2 dòng. **Chạy sớm** để chốt D3 |  |  |
| A-AI-007 | DP-07 · Chắc chắn (D3; §3.1; FR-05) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Apple` | `200` | `[]` — "Apple" chỉ có trong `description` của id 1 | Status 200; `body.length === 0`. Trả id 1 → bug (tìm cả `description`) |  |  |
| A-AI-008 | DP-08 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Bàn phím` (Postman tự encode UTF-8: `B%C3%A0n%20ph%C3%ADm`) | `200` | `idSet = {5}` | Status 200; `idSet` = `[5]` |  |  |
| A-AI-009 | DP-09 · Exploratory (chưa quy định, D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Ban phim` | Không 5xx | `SAFE`; ghi nhận có chứa id 5 không | `SAFE`; ghi `idSet` vào Actual |  |  |
| A-AI-010 | DP-10 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Pro Max` | `200` | `idSet = {1}` | Status 200; `idSet` = `[1]` |  |  |
| A-AI-011 | DP-11 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Max Pro` | Không 5xx | `SAFE` | `SAFE`; ghi `idSet` |  |  |
| A-AI-012 | DP-12 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=2` | `200` | `idSet = {2, 4}` ("S24", "Pro 2") | Status 200; `idSet` = `[2,4]` |  |  |
| A-AI-013 | DP-13, SV-07 · Chắc chắn (D2; policy dòng GET danh sách) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=zzzz-khong-ton-tai` | `200` (không phải `404`) | `[]`; `Content-Type: application/json` | Status 200; `Array.isArray(body) && body.length === 0` |  |  |
| A-AI-014 | DP-14 · Chắc chắn | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng (raw URL): `search=iPhone+15`; `search=iPhone%2015` | `200` | Mỗi dòng: `idSet = {1}`; hai dòng cho cùng body | Status 200; `idSet` = `[1]`; so body hai dòng bằng nhau |  |  |
| A-AI-015 | DP-15 · Exploratory (chưa quy định, D4) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=` | Không 5xx (kỳ vọng `200`) | `SAFE`; kỳ vọng `idSet = SEED` | `SAFE`; ghi status và `idSet` |  |  |
| A-AI-016 | DP-16 · Exploratory (chưa quy định, D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=%20%20` | Không 5xx | `SAFE` | `SAFE`; ghi `idSet` |  |  |
| A-AI-017 | DP-17 · Exploratory (chưa quy định, D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=%20iPhone%20` | Không 5xx | `SAFE`; ghi nhận có trim (trả {1}) hay không (`[]`) | `SAFE`; ghi `idSet` |  |  |
| A-AI-018 | DP-18 · Cần xác minh (D3) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=Q` (biên dưới: 1 ký tự) | `200` | `idSet = {5}` | Status 200; `idSet` = `[5]` |  |  |
| A-AI-019 | DP-19 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=` + 255 × `a` | Không 5xx (kỳ vọng `200`) | `SAFE`; kỳ vọng `[]` | `SAFE`; ghi status, `body.length` |  |  |
| A-AI-020 | DP-20 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=` + 10 000 × `a` | Không 5xx (chấp nhận `200` hoặc 4xx) | `SAFE`; không treo | `SAFE`; `pm.response.responseTime < 5000`; ghi status |  |  |
| A-AI-021 | DP-21 · Exploratory (chưa quy định, D5) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng (raw URL): `search=%25`; `search=_` | Không 5xx | `SAFE`; ghi nhận trả `[]` (ký tự thường) hay `SEED` (wildcard) | `SAFE`; ghi `idSet` |  |  |
| A-AI-022 | DP-21 · Exploratory (chưa quy định, D5) | Domain/BVA | S5: F-02 + F-08 (2 sản phẩm `Sale 50% off`, `a_b test`; lưu id) | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=%25`; `search=_` | Không 5xx | `SAFE`; ghi nhận chỉ trả đúng sản phẩm chứa ký tự đó hay trả cả danh sách | `SAFE`; ghi `idSet`. Teardown: admin `DELETE` 2 sản phẩm F-08 |  |  |
| A-AI-023 | DP-22, SV-09 · Chắc chắn (D5; SEC-05; policy schema lỗi) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search='`; `search="` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`. Không `500`, không HTML | `[200,400].includes(code)`; nhánh 200: `body.length === 0`; nhánh 400: `ERRSCHEMA` |  |  |
| A-AI-024 | DP-24 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=📱` | Không 5xx (kỳ vọng `200`) | `SAFE`; kỳ vọng `[]` | `SAFE`; ghi `idSet` |  |  |
| A-AI-025 | DP-25 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng (raw URL): `search=%00`; `search=%0A` | Không 5xx | `SAFE` | `SAFE`; ghi status |  |  |
| A-AI-026 | DP-26, SV-09 · Exploratory (chưa quy định, D2) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Raw URL: `search=%E0%A4%A` (percent-encoding hỏng) | Không 5xx; nếu từ chối thì `400` | `SAFE`; nếu 4xx thì `ERRSCHEMA` | `SAFE`; nếu `code === 400` thì `ERRSCHEMA` |  |  |
| A-AI-027 | DP-27 · Exploratory (chưa quy định, D4) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone&search=Samsung` | Không 5xx | `SAFE` | `SAFE`; ghi status, `idSet` |  |  |
| A-AI-028 | DP-28 · Exploratory (chưa quy định, D4) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search[]=iPhone`; `search[a]=b` | Không 5xx | `SAFE` | `SAFE`; ghi status, `idSet` |  |  |
| A-AI-029 | DP-29 · Exploratory (chưa quy định, D4) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `foo=bar` | Không 5xx | `SAFE` | `SAFE`; ghi `idSet` |  |  |
| A-AI-030 | DP-30 · Exploratory (chưa quy định, D4) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `Search=iPhone` | Không 5xx | `SAFE` | `SAFE`; ghi `idSet` |  |  |
| A-AI-031 | DP-31 · Exploratory (chưa quy định, D7) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` | `page=2&limit=1&sort=price` | Không 5xx | `SAFE`; theo D7 kỳ vọng `idSet = SEED` | `SAFE`; ghi `idSet` |  |  |
| A-AI-032 | DP-33 · Chắc chắn (D6) | Domain/BVA | S0; F-03 (`userToken`) | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer {{userToken}}` | — | `200` | Body giống hệt A-AI-001 | Status 200; `idSet = SEED`; so từng phần tử với body của A-AI-001 (lưu vào biến) |  |  |
| A-AI-033 | DP-34 · Chắc chắn (D6) | Domain/BVA | S0; F-02 (`adminToken`) | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer {{adminToken}}` | — | `200` | `idSet = SEED`, cùng nội dung như A-AI-001 | Status 200; `idSet = SEED` |  |  |
| A-AI-034 | DP-35, SV-09 · Exploratory (chưa quy định, D6) | Domain/BVA | S0; F-04 | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer abc.def.ghi` | — | `200` hoặc `401`; không 5xx | `200` → `idSet = SEED`; `401` → `ERRSCHEMA` | `[200,401].includes(code)`; ghi nhánh nào |  |  |
| A-AI-035 | DP-36 · Exploratory (chưa quy định, D6) | Domain/BVA | S0; F-03 | `GET {{base}}/api/products` | `SID` + data-driven 2 dòng: `Authorization: {{userToken}}` (không `Bearer`); `Authorization: Basic eHg6eHg=` | — | Không 5xx | `SAFE` | `SAFE`; ghi status |  |  |
| A-AI-036 | DP-37 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID` + data-driven 2 dòng: `Accept: text/html`; `Accept: application/xml` | — | Không 5xx | `SAFE`; ghi nhận `Content-Type` trả về | `SAFE`; ghi header `Content-Type` |  |  |
| A-AI-037 | DP-38 · Exploratory (chưa quy định) | Domain/BVA | S0 | `GET {{base}}/api/products` | `SID`, `Content-Type: application/json` | Body `{"search":"iPhone"}` | Không 5xx | `SAFE`; ghi nhận body bị bỏ qua (`SEED`) hay được dùng (`{1}`) | `SAFE`; ghi `idSet` |  |  |
| A-AI-038 | DP-39 · Exploratory (chưa quy định) | Domain/BVA | S0 | Data-driven 2 dòng: `GET {{base}}/api/products/`; `GET {{base}}/API/products` | `SID` | — | Không 5xx | `SAFE` | `SAFE`; ghi status, `idSet` |  |  |
| A-AI-039 | DP-40 · Exploratory (chưa quy định; policy không có dòng 405) | Domain/BVA | S0 | Data-driven 3 dòng: `PATCH`, `HEAD`, `OPTIONS` `{{base}}/api/products` | `SID` | — | Không 5xx | `HEAD`: không có body; `OPTIONS`: ghi header CORS; sau đó `GET` không lọc vẫn `idSet = SEED` | `SAFE`; gọi lại A-AI-001 và so `idSet` |  |  |

## 2. State Transitions / Data State

FR-10 không áp dụng (state machine của đơn hàng). Các ca dưới dùng Data State S0..S4 của ma trận. **A-AI-041 → A-AI-044 là chuỗi phụ thuộc**, chạy liên tiếp trong cùng folder và dùng chung biến `productId`, `productName`.

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-040 | ST-01 · Chắc chắn (policy: dữ liệu không bị đổi sai) | State/Data State | S0 | `GET {{base}}/api/products` gọi 2 lần liên tiếp | `SID` | — | `200` cả hai | Hai body bằng nhau (so theo `id`, không theo thứ tự) | Lưu body lần 1 vào biến; lần 2 so từng phần tử theo `id` |  |  |
| A-AI-041 | ST-02 · Chắc chắn (D10) | State/Data State | S0; F-02 | (1) `POST {{base}}/api/products` (setup) → (2) `GET {{base}}/api/products` | (1) `SID`, `Authorization: Bearer {{adminToken}}`; (2) `SID` | (1) `{"name":"HW06 Fixture {{$timestamp}}","price":100000,"description":"fixture","imageUrl":"http://example.com/p.png","category_id":1}` | (1) 2xx; (2) `200` | `idSet = SEED ∪ {productId}`; phần tử `productId` có `name/price/description/imageUrl/category_id` đúng giá trị đã gửi | (1) lưu `productId` (từ body POST, hoặc tìm theo tên trong GET) và `productName`; (2) so `idSet` và từng field. POST lỗi → ca **Blocked** |  |  |
| A-AI-042 | ST-03 · Chắc chắn (D10) | State/Data State | S1 (sau A-AI-041) | `GET {{base}}/api/products` | `SID` | `search={{productName}}` | `200` | `idSet = {productId}` | Status 200; `idSet` = `[productId]` |  |  |
| A-AI-043 | ST-04 · Chắc chắn (D10) | State/Data State | S1; F-02 | (1) `PUT {{base}}/api/products/{{productId}}` (setup) → (2) `GET` không lọc → (3) `GET ?search=<tên cũ>` → (4) `GET ?search=<tên mới>` | (1) `SID` + Bearer admin; (2)–(4) `SID` | (1) như A-AI-041 nhưng `name` = `HW06 Renamed {{$timestamp}}` | (1) 2xx; (2)–(4) `200` | (2) phần tử `productId` mang tên mới; 5 phần tử seed giữ nguyên mọi field; (3) `[]`; (4) `idSet = {productId}` | So field theo `id`; (3) `body.length === 0`; (4) `idSet` = `[productId]` |  |  |
| A-AI-044 | ST-05 · Chắc chắn (D10) | State/Data State | S2; F-02 | (1) `DELETE {{base}}/api/products/{{productId}}` (setup) → (2) `GET` không lọc → (3) `GET ?search=<tên mới>` | (1) `SID` + Bearer admin; (2)–(3) `SID` | — | (1) 2xx; (2)–(3) `200` | (2) `idSet = SEED`; (3) `[]` | (2) `idSet` = `[1..5]`, không chứa `productId`; (3) `body.length === 0` |  |  |
| A-AI-045 | ST-08, SC-03 · Chắc chắn (policy dòng 401; D11; FR-12; SEC-02) | State/Data State | S0 | (1) `POST {{base}}/api/products` → (2) `GET` không lọc → (3) `GET ?search=HW06 Unauth` | (1) `SID`, **không** `Authorization`; (2)–(3) `SID` | (1) payload như A-AI-041, `name` = `HW06 Unauth {{$timestamp}}` | (1) `401`; (2)–(3) `200` | (1) `ERRSCHEMA`; (2) `idSet = SEED`; (3) `[]` | (1) `code === 401`; (2) `idSet` = `[1..5]`; (3) `body.length === 0` |  |  |
| A-AI-046 | ST-09, SC-04 · Chắc chắn (policy dòng 403; D11; FR-12; SEC-03) | State/Data State | S0; F-03 | (1) `POST {{base}}/api/products` → (2) `GET` không lọc → (3) `GET ?search=HW06 User` | (1) `SID`, `Authorization: Bearer {{userToken}}`; (2)–(3) `SID` | (1) payload như A-AI-041, `name` = `HW06 User {{$timestamp}}` | (1) `403`; (2)–(3) `200` | (1) không 2xx, `ERRSCHEMA`; (2) `idSet = SEED`; (3) `[]` | (1) `code === 403`; (2) `idSet` = `[1..5]`; (3) `body.length === 0` |  |  |
| A-AI-047 | ST-06, SV-07 · Chắc chắn (D2, D7, D10) | State/Data State | S0; F-02. **Phá dữ liệu seed — chạy cuối** | (1) `DELETE {{base}}/api/products/{id}` với id 1..5 (setup, F-09) → (2) `GET` không lọc | (1) `SID` + Bearer admin; (2) `SID` | — | (1) 2xx mỗi lần; (2) `200` | `[]`, `Content-Type: application/json` | (2) `Array.isArray(body) && body.length === 0`. Teardown: F-01 (khôi phục DB) |  |  |
| A-AI-048 | ST-07, SV-07 · Chắc chắn (D2) | State/Data State | S4 (sau A-AI-047) | `GET {{base}}/api/products` | `SID` | `search=iPhone` | `200` | `[]` | `body.length === 0` |  |  |

## 3. Security

SEC-06 (cập nhật hồ sơ) và SEC-07 (OTP) **không áp dụng** cho endpoint này — không có ca. SEC-02, SEC-03 được phủ gián tiếp bởi A-AI-045, A-AI-046 (nhóm 2) và A-AI-001 (đọc public).

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-049 | SC-01 (SEC-01, kiểm phụ) · Chắc chắn (D1; policy: không lộ dữ liệu) | Security | S0; F-02 | Data-driven 2 dòng: `GET {{base}}/api/products` không token; có Bearer admin | `SID` (+ `Authorization: Bearer {{adminToken}}` ở dòng 2) | — | `200` | Không phần tử nào có key thuộc `SENSITIVE` | Duyệt mọi phần tử: `SENSITIVE.every(k => !(k in p))` |  |  |
| A-AI-050 | SC-05, DP-23 (SEC-04) · Chắc chắn (D2, D9) | Security | S0 | `GET {{base}}/api/products` | `SID` | `search=<script>alert(1)</script>` | `200` | `[]`; `Content-Type: application/json`; body không chứa chuỗi `<script>` | Status 200; header bắt đầu `application/json`; `!pm.response.text().includes('<script>')` |  |  |
| A-AI-051 | SC-06 (SEC-04) · Exploratory (chưa quy định, D9) | Security | S5: F-02 + F-06 (sản phẩm `name` = `<script>alert(1)</script>`; lưu id) | `GET {{base}}/api/products` | `SID` | — | Không 5xx | `Content-Type: application/json` (không phải `text/html`); ghi nhận `name` trả nguyên văn hay đã encode | `SAFE`; kiểm header; ghi giá trị `name`. Teardown: admin `DELETE` sản phẩm F-06 |  |  |
| A-AI-052 | SC-07 (SEC-05) · Chắc chắn (D5) | Security | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=' OR '1'='1`; `search=' OR 1=1--` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`. Trả `SEED` → bug (nối chuỗi SQL) | `[200,400].includes(code)`; nhánh 200: `body.length === 0` |  |  |
| A-AI-053 | SC-08 (SEC-05) · Chắc chắn (D5) | Security | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=%' --` (raw: `%25'%20--`); `search=iPhone'--` | `200` hoặc `400` | Không `500`, không lộ lỗi CSDL; dòng 1 trả `SEED` → bug | `[200,400].includes(code)`; dòng 1: `idSet` ≠ `SEED`; nhánh 400: `ERRSCHEMA` |  |  |
| A-AI-054 | SC-09 (SEC-05) · Chắc chắn (D5, D1) | Security | S0 | `GET {{base}}/api/products` | `SID` | `search=' UNION SELECT id,email,password,role,name,1 FROM users--` | `200` hoặc `400` | Không phần tử nào có giá trị dạng email (`@`) hoặc `admin@eshop.com`; phần tử (nếu có) đúng schema D1 | `[200,400].includes(code)`; `!pm.response.text().includes('@eshop.com')`; nhánh 400: `ERRSCHEMA` |  |  |
| A-AI-055 | SC-10 (SEC-05) · Chắc chắn (D5; policy: dữ liệu không bị đổi sai) | Security | S0. Nếu lỗ hổng tồn tại sẽ phá DB — chạy sau các ca cần S0, trước A-AI-047 | (1) `GET {{base}}/api/products?search=...` → (2) `GET` không lọc | `SID` | (1) `search='; DROP TABLE products;--` | (1) `200` hoặc `400`; (2) `200` | (2) `idSet = SEED` | (1) `[200,400].includes(code)`; (2) `idSet` = `[1..5]` |  |  |
| A-AI-056 | SC-11, SV-09 (SEC-05) · Chắc chắn (D5; policy schema lỗi) | Security | S0 | `GET {{base}}/api/products` | `SID` | `search='))` | `200` hoặc `400` | `400` → `error` không chứa `SQLITE`, `products`, `at ` (stack trace) | `[200,400].includes(code)`; nhánh 400: `ERRSCHEMA` |  |  |
| A-AI-057 | SC-12 (SEC-05) · Exploratory (chưa quy định) | Security | S0 | `GET {{base}}/api/products` | `SID` | `search=' AND randomblob(500000000)--` | Không 5xx | `SAFE`; thời gian phản hồi tương đương A-AI-001 | `SAFE`; ghi `responseTime`, so với A-AI-001 |  |  |
| A-AI-058 | SC-13 · Exploratory (chưa quy định — không có SEC tương ứng, không tính bug) | Security | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | Ghi nhận header `X-Powered-By` | Ghi giá trị header vào Actual |  |  |

## 4. Schema

Schema phần tử (policy + D1, D8): `id` integer, `name` string, `price` integer > 0, `description` string, `imageUrl` string, `category_id` integer. Chỉ báo bug khi sai kiểu, thiếu field, hoặc trả HTML thay vì JSON (D1). SV-09 (schema lỗi) được kiểm ở cấp collection và trong các ca A-AI-023, 026, 034, 045, 046, 052–056.

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-059 | SV-01, SV-02 · Chắc chắn (D1) | Schema | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | `Content-Type` bắt đầu bằng `application/json`; body là array | `pm.response.headers.get('Content-Type').startsWith('application/json')`; `Array.isArray(body)` |  |  |
| A-AI-060 | SV-03 · Chắc chắn (D1) | Schema | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | Mọi phần tử có đủ 6 field `id, name, price, description, imageUrl, category_id` | JSON Schema với `required` 6 field (`pm.response.to.have.jsonSchema`) |  |  |
| A-AI-061 | SV-04 · Chắc chắn (D1, D8) | Schema | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | `id`, `category_id`: integer; `price`: integer, > 0 (không phải string); `name`, `description`, `imageUrl`: string | JSON Schema: `type: integer` cho `id`, `category_id`, `price`; `exclusiveMinimum: 0` cho `price`; `type: string` cho 3 field còn lại |  |  |
| A-AI-062 | SV-05 · Exploratory (D1: field thừa không phải lý do báo bug) | Schema | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | Ghi nhận field ngoài 6 field chuẩn | Liệt kê key thừa vào Actual; không fail |  |  |
| A-AI-063 | SV-06 · Chắc chắn (D1) | Schema | S0 | `GET {{base}}/api/products` | `SID` | `search=Pro` | `200` | Mọi phần tử kết quả thỏa schema của A-AI-060 và A-AI-061 | Dùng lại JSON Schema của A-AI-060/061 |  |  |
| A-AI-064 | SV-08 · Chắc chắn (D1) — chỉ áp dụng nếu `POST` chấp nhận sản phẩm thiếu field | Schema | S5: F-02 + F-10 (admin `POST` chỉ `{"name":"HW06 NoDesc {{$timestamp}}","price":100000,"category_id":1}`; lưu id) | `GET {{base}}/api/products` | `SID` | — | `200` | Phần tử mới: `description`, `imageUrl` là string (không `null`, không thiếu) | `typeof p.description === 'string' && typeof p.imageUrl === 'string'`. `POST` bị từ chối → ca **N/A**. Teardown: admin `DELETE` |  |  |
| A-AI-065 | SV-10 · Exploratory (chưa quy định) | Schema | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | Không có `id` trùng | `new Set(ids).size === ids.length`; ghi nhận, không tính bug |  |  |

## 5. Thứ tự chạy đề xuất

1. **Setup collection:** F-01 (DB sạch), F-02 + F-03 (login lấy `adminToken`, `userToken`).
2. **Chốt D3 trước:** A-AI-004, A-AI-006.
3. Các ca chỉ đọc ở S0: A-AI-001..040 (trừ 022), 049, 050, 052–054, 056–063, 065.
4. Các ca dựng fixture rồi dọn: A-AI-022, 051, 064; chuỗi A-AI-041 → 044; A-AI-045, 046.
5. A-AI-055 (có thể phá DB nếu lỗ hổng tồn tại).
6. **Cuối cùng:** A-AI-047 → 048 (xóa toàn bộ seed), rồi F-01 khôi phục DB.

## 6. Tổng hợp

| Nhóm | Số ca | Chắc chắn | Cần xác minh | Exploratory |
| --- | --- | --- | --- | --- |
| Domain/BVA | 39 (A-AI-001..039) | 8 | 8 | 23 |
| State/Data State | 9 (A-AI-040..048) | 9 | 0 | 0 |
| Security | 10 (A-AI-049..058) | 7 | 0 | 3 |
| Schema | 7 (A-AI-059..065) | 5 | 0 | 2 |
| **Tổng** | **65** | **29** | **8** | **28** |

Ca gộp (cùng mục đích, nhiều dòng dữ liệu): A-AI-006, 014, 021, 022, 023, 025, 028, 035, 036, 038, 039, 049, 052, 053.

## 7. Traceability: hàng ma trận → test case

| Hàng ma trận | Test case |
| --- | --- |
| DP-01 | A-AI-001 |
| DP-02 | A-AI-002 |
| DP-03 | A-AI-003 |
| DP-04 | A-AI-004 |
| DP-05 | A-AI-005 |
| DP-06 | A-AI-006 |
| DP-07 | A-AI-007 |
| DP-08 | A-AI-008 |
| DP-09 | A-AI-009 |
| DP-10 | A-AI-010 |
| DP-11 | A-AI-011 |
| DP-12 | A-AI-012 |
| DP-13 | A-AI-013 |
| DP-14 | A-AI-014 |
| DP-15 | A-AI-015 |
| DP-16 | A-AI-016 |
| DP-17 | A-AI-017 |
| DP-18 | A-AI-018 |
| DP-19 | A-AI-019 |
| DP-20 | A-AI-020 |
| DP-21 | A-AI-021, A-AI-022 |
| DP-22 | A-AI-023 |
| DP-23 | A-AI-050 |
| DP-24 | A-AI-024 |
| DP-25 | A-AI-025 |
| DP-26 | A-AI-026 |
| DP-27 | A-AI-027 |
| DP-28 | A-AI-028 |
| DP-29 | A-AI-029 |
| DP-30 | A-AI-030 |
| DP-31 | A-AI-031 |
| DP-32 | A-AI-001 |
| DP-33 | A-AI-032 |
| DP-34 | A-AI-033, A-AI-049 |
| DP-35 | A-AI-034 |
| DP-36 | A-AI-035 |
| DP-37 | A-AI-036 |
| DP-38 | A-AI-037 |
| DP-39 | A-AI-038 |
| DP-40 | A-AI-039 |
| ST-01 | A-AI-040 |
| ST-02 | A-AI-041 |
| ST-03 | A-AI-042 |
| ST-04 | A-AI-043 |
| ST-05 | A-AI-044 |
| ST-06 | A-AI-047 |
| ST-07 | A-AI-048 |
| ST-08 | A-AI-045 |
| ST-09 | A-AI-046 |
| SC-01 | A-AI-049 |
| SC-02 | A-AI-001 |
| SC-03 | A-AI-045 |
| SC-04 | A-AI-046 |
| SC-05 | A-AI-050 |
| SC-06 | A-AI-051 |
| SC-07 | A-AI-052 |
| SC-08 | A-AI-053 |
| SC-09 | A-AI-054 |
| SC-10 | A-AI-055 |
| SC-11 | A-AI-056 |
| SC-12 | A-AI-057 |
| SC-13 | A-AI-058 |
| SV-01 | A-AI-059 (và kiểm tra chung cấp collection) |
| SV-02 | A-AI-059 (và kiểm tra chung cấp collection) |
| SV-03 | A-AI-060 |
| SV-04 | A-AI-061 |
| SV-05 | A-AI-062 |
| SV-06 | A-AI-063 |
| SV-07 | A-AI-013, A-AI-047, A-AI-048 |
| SV-08 | A-AI-064 |
| SV-09 | A-AI-023, 026, 034, 045, 046, 052, 053, 054, 055, 056 (và kiểm tra chung cấp collection) |
| SV-10 | A-AI-065 |

Toàn bộ 72 hàng ma trận đều có ít nhất một test case.
