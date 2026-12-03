# Pool A — `GET /api/products`: Bộ test case cuối cùng (sau Audit & Bổ sung HUM)

> Đầu vào: `hw06/pool-a/03-testcases-ai.md` (bản AI gốc 65 ca — giữ nguyên), `hw06/pool-a/04-review-ai.md` (§1–§4), `hw06/pool-a/04b-audit.md` (bảng gán nhãn audit) và `hw06/test-oracle-policy.md`.
> Cột **Actual** và **Pass/Fail** để trống — chỉ điền sau khi chạy thật bằng Postman / Newman.

## 0. Quy ước & Kiểm tra chung (đã cập nhật sau Audit)

- **Phân loại kết luận:**
  - **Chắc chắn** — expected có căn cứ trực tiếp (spec, FR/SEC, `test-oracle-policy.md`, D1..D11). Lệch là bug.
  - **Cần xác minh** — kỳ vọng chuẩn của D3 (substring, không phân biệt hoa-thường ASCII); xác nhận sớm bằng `A-AI-004` và `A-AI-006` trước khi kết luận bug.
  - **Exploratory (`[EXP]`)** — tài liệu không quy định; mọi `pm.test` mang tiền tố **`[EXP]`** theo G-08 để tách riêng khỏi thống kê bug.
- **Viết tắt:**
  - `SID`: Header `X-Student-Id: {{studentId}}` gắn bằng `pm.request.headers.upsert(...)` ở pre-request script cấp collection trên **mọi** request.
  - `{{base}}`: `http://localhost:3000`.
  - `SEED_DATA`: Bảng 5 sản phẩm seed tĩnh (`01-requirements.md` §4.2, `id` 1..5, mỗi phần tử 6 field chuẩn). `SEED` = `{1, 2, 3, 4, 5}`.
  - `idSet(body)`: Tập `id` của các phần tử trong body (**không so thứ tự** theo D7).
  - `SAFE`: `pm.response.code < 500`; body parse được JSON (**miễn cho `HEAD`/`OPTIONS`** theo G-03); không lộ dữ liệu nhạy cảm; dữ liệu DB không bị đổi sai.
  - `ERRSCHEMA`: Với status 4xx trên ca Chắc chắn/Cần xác minh: `Content-Type` bắt đầu bằng `application/json`, body có `error` (string), không chứa `/SQLITE_|syntax error|near "/i` và không chứa stack trace `/\n\s+at\s/`.
  - `SENSITIVE`: Các key `password`, `email`, `role`, `token`, `resetToken` (mở rộng từ D1 + response `user` ở §1.2) và giá trị không chứa `@eshop.com`.
  - **Quy tắc Setup / Teardown (G-01, G-02, G-04, G-05):**
    - Không dùng `{{$timestamp}}` trực tiếp trong body; sinh tên duy nhất một lần ở pre-request script và lưu vào collection variable (G-01).
    - Các bước hậu điều kiện "không đổi" so với `snapshot` chụp ngay trước hành động thay vì so cứng `SEED` (G-02).
    - Request setup phụ trợ (`POST`/`PUT`/`DELETE /api/products`, `POST /api/login`) không trả 2xx → đánh ca là **`Blocked`** (hoặc **`N/A`** theo quy tắc riêng của ca), không tính Fail (G-04).
    - Teardown được tách thành request riêng cuối ca/folder; khôi phục DB sạch (F-01: dừng server + `git checkout -- backend/database.sqlite` + khởi động lại) chạy bằng script ngoài collection (G-05).
- **Kiểm tra chung cấp collection (cho `GET /api/products`):** `pm.response.code < 500`; nếu `200` thì `Content-Type` bắt đầu bằng `application/json` và `Array.isArray(body)`; nếu `4xx` trên ca không mang tiền tố `[EXP]` thì áp `ERRSCHEMA`.

---

## 1. Các ca `A-AI` sau audit (61 ca — dùng Expected cuối)

### 1.1 Domain / BVA (39 ca)

| ID | Trạng thái audit | Nguồn & Nhãn cuối | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON / schema / hậu điều kiện (cuối) | Cách xác nhận (cuối) | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-001 | VALID | DP-01, DP-32, SC-02 · Chắc chắn (D2, D6, D7) | S0 (F-01) | `GET {{base}}/api/products` | `SID` (không `Authorization`) | — | `200` | JSON array; `idSet = SEED` | `code === 200`; so `idSet` đã sắp xếp với `[1,2,3,4,5]` |  |  |
| A-AI-002 | VALID | DP-02 · Chắc chắn (§3.1; FR-05) | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone 15 Pro Max` | `200` | `idSet = {1}` | `code === 200`; `idSet = [1]` |  |  |
| A-AI-003 | VALID | DP-03 · Cần xác minh (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone` | `200` | `idSet = {1}` | `code === 200`; `idSet = [1]` |  |  |
| A-AI-004 | VALID | DP-04 · Cần xác minh (D3 — substring) | S0 | `GET {{base}}/api/products` | `SID` | `search=Pro` | `200` | `idSet = {1, 3, 4}` | `code === 200`; `idSet = [1,3,4]` (**chạy sớm** chốt D3) |  |  |
| A-AI-005 | VALID | DP-05 · Cần xác minh (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=Q1` | `200` | `idSet = {5}` | `code === 200`; `idSet = [5]` |  |  |
| A-AI-006 | VALID | DP-06 · Cần xác minh (D3 — hoa-thường ASCII) | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=iphone`; `search=IPHONE` | `200` | Mỗi dòng: `idSet = {1}` | `code === 200`; `idSet = [1]` (**chạy sớm** chốt D3) |  |  |
| A-AI-007 | VALID | DP-07 · Chắc chắn (D3; §3.1; FR-05) | S0 | `GET {{base}}/api/products` | `SID` | `search=Apple` | `200` | `[]` ("Apple" chỉ có trong `description` của `id=1`) | `code === 200`; `body.length === 0` |  |  |
| A-AI-008 | Sửa từ INVALID | DP-08 · `[EXP]` Exploratory (D3 — tiếng Việt có dấu) | S0 | `GET {{base}}/api/products` | `SID` | `search=Bàn phím` (gửi chuẩn Unicode NFC, UTF-8 encode) | Không 5xx (kỳ vọng `200`) | `SAFE`; ghi nhận có trả `{5}` không | `[EXP]` `SAFE`; ghi `idSet` vào Actual |  |  |
| A-AI-009 | VALID | DP-09 · `[EXP]` Exploratory (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=Ban phim` | Không 5xx | `SAFE`; ghi nhận có chứa `id=5` không | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-010 | VALID | DP-10 · Cần xác minh (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=Pro Max` | `200` | `idSet = {1}` | `code === 200`; `idSet = [1]` |  |  |
| A-AI-011 | VALID | DP-11 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | `search=Max Pro` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-012 | VALID | DP-12 · Cần xác minh (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=2` | `200` | `idSet = {2, 4}` | `code === 200`; `idSet = [2,4]` |  |  |
| A-AI-013 | VALID | DP-13, SV-07 · Chắc chắn (D2; policy) | S0 | `GET {{base}}/api/products` | `SID` | `search=zzzz-khong-ton-tai` | `200` (không `404`) | `[]`; `Content-Type: application/json` | `code === 200`; `Array.isArray(body) && body.length === 0` |  |  |
| A-AI-014 | Sửa từ INVALID | DP-14 · Dòng 1: Cần xác minh (D3); Dòng 2: `[EXP]` Exploratory (WHATWG `application/x-www-form-urlencoded`) | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: (1) `search=iPhone%2015`; (2) `search=iPhone+15` | (1) `200`; (2) Không 5xx | (1) `idSet = {1}`; (2) `SAFE`, ghi nhận có trùng body dòng 1 không | (1) `code === 200`, `idSet = [1]`; (2) `[EXP]` `SAFE`, ghi `idSet` so sánh dòng 1 |  |  |
| A-AI-015 | VALID | DP-15 · `[EXP]` Exploratory (D4) | S0 | `GET {{base}}/api/products` | `SID` | `search=` | Không 5xx (kỳ vọng `200`) | `SAFE`; ghi nhận `idSet` (kỳ vọng `SEED`) | `[EXP]` `SAFE`; ghi status và `idSet` |  |  |
| A-AI-016 | VALID | DP-16 · `[EXP]` Exploratory (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=%20%20` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-017 | VALID | DP-17 · `[EXP]` Exploratory (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=%20iPhone%20` | Không 5xx | `SAFE`; ghi nhận có trim (`{1}`) hay không (`[]`) | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-018 | VALID | DP-18 · Cần xác minh (D3) | S0 | `GET {{base}}/api/products` | `SID` | `search=Q` (biên dưới 1 ký tự) | `200` | `idSet = {5}` | `code === 200`; `idSet = [5]` |  |  |
| A-AI-019 | VALID | DP-19 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | `search=` + 255 × `a` | Không 5xx | `SAFE`; kỳ vọng `[]` | `[EXP]` `SAFE`; ghi status, `body.length` |  |  |
| A-AI-020 | Sửa từ INVALID | DP-20 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | `search=` + 10 000 × `a` | Không 5xx (`200` hoặc 4xx) | `SAFE` (bỏ ngưỡng cứng `< 5000ms` không có căn cứ) | `[EXP]` `SAFE`; chỉ ghi `status` và `responseTime` vào Actual |  |  |
| A-AI-021 | VALID | DP-21 · `[EXP]` Exploratory (D5) | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: `search=%25`; `search=_` | Không 5xx | `SAFE`; ghi nhận trả `[]` hay `SEED` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-022 | Sửa từ INCOMPLETE | DP-21 · `[EXP]` Exploratory (D5) | S5: F-02 + F-08 (tạo 2 SP `Sale 50% off`, `a_b test`; setup không 2xx → `Blocked`) | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: `search=%25`; `search=_` | Không 5xx | `SAFE`; ghi nhận chỉ khớp đúng SP chứa ký tự đó hay trả cả danh sách | `[EXP]` `SAFE`; ghi `idSet`. **Teardown tách thành request riêng sau ca**: admin `DELETE` 2 SP F-08 |  |  |
| A-AI-023 | VALID | DP-22, SV-09 · Chắc chắn (D5; SEC-05; policy) | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search='`; `search="` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`. Không `500`, không HTML | `[200,400].includes(code)`; nhánh `200`: `body.length === 0`; nhánh `400`: `ERRSCHEMA` |  |  |
| A-AI-024 | VALID | DP-24 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | `search=📱` | Không 5xx | `SAFE`; kỳ vọng `[]` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-025 | VALID | DP-25 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: `search=%00`; `search=%0A` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi status |  |  |
| A-AI-026 | Sửa từ INVALID | DP-26 · `[EXP]` Exploratory (`04` §4 — ngoại lệ có chủ đích với policy HTML lỗi) | S0 | `GET {{base}}/api/products` | `SID` | Raw URL: `search=%E0%A4%A` (percent-encoding hỏng) | Không 5xx | Chỉ assert không 5xx; nếu trả 4xx dạng HTML thì ghi nhận là Observation (không đánh Fail, không tính bug) | `[EXP]` `pm.response.code < 500`; ghi status, `Content-Type` và body rút gọn vào Actual |  |  |
| A-AI-027 | VALID | DP-27 · `[EXP]` Exploratory (D4) | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone&search=Samsung` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi status, `idSet` |  |  |
| A-AI-028 | VALID | DP-28 · `[EXP]` Exploratory (D4) | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search[]=iPhone`; `search[a]=b` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi status, `idSet` |  |  |
| A-AI-029 | VALID | DP-29 · `[EXP]` Exploratory (D4) | S0 | `GET {{base}}/api/products` | `SID` | `foo=bar` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-030 | VALID | DP-30 · `[EXP]` Exploratory (D4) | S0 | `GET {{base}}/api/products` | `SID` | `Search=iPhone` | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-031 | VALID | DP-31 · `[EXP]` Exploratory (D7) | S0 | `GET {{base}}/api/products` | `SID` | `page=2&limit=1&sort=price` | Không 5xx | `SAFE`; theo D7 kỳ vọng `idSet = SEED` | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-032 | Sửa từ INCOMPLETE | DP-33 · Chắc chắn (D6) | S0; F-03 (login `POST /api/login` trích field `token` → `userToken`; login lỗi → `Blocked`) | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer {{userToken}}` | — | `200` | Đủ 5 phần tử seed khớp đủ 6 field chuẩn theo `SEED_DATA` | `code === 200`; `idSet = SEED`; so đủ 6 field theo `id` với `SEED_DATA` tĩnh |  |  |
| A-AI-033 | Sửa từ INCOMPLETE | DP-34 · Chắc chắn (D6) | S0; F-02 (login `POST /api/login` trích `token` → `adminToken`; login lỗi → `Blocked`) | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer {{adminToken}}` | — | `200` | Đủ 5 phần tử seed khớp đủ 6 field chuẩn theo `SEED_DATA` (field thừa chỉ ghi nhận) | `code === 200`; `idSet = SEED`; so đủ 6 field theo `id` với `SEED_DATA` tĩnh |  |  |
| A-AI-034 | VALID | DP-35, SV-09 · `[EXP]` Exploratory (D6) | S0; F-04 | `GET {{base}}/api/products` | `SID`, `Authorization: Bearer abc.def.ghi` | — | `200` hoặc `401`; không 5xx | `200` → `idSet = SEED`; `401` → ghi nhận JSON lỗi | `[EXP]` `[200,401].includes(code)`; ghi nhánh nào vào Actual |  |  |
| A-AI-035 | VALID | DP-36 · `[EXP]` Exploratory (D6) | S0; F-03 | `GET {{base}}/api/products` | `SID` + 2 dòng: `Authorization: {{userToken}}`; `Authorization: Basic eHg6eHg=` | — | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi status |  |  |
| A-AI-036 | VALID | DP-37 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` + 2 dòng: `Accept: text/html`; `Accept: application/xml` | — | Không 5xx | `SAFE`; ghi nhận `Content-Type` trả về | `[EXP]` `SAFE`; ghi header `Content-Type` |  |  |
| A-AI-037 | VALID | DP-38 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID`, `Content-Type: application/json` | Body `{"search":"iPhone"}` | Không 5xx | `SAFE`; ghi nhận body bị bỏ qua (`SEED`) hay được dùng (`{1}`) | `[EXP]` `SAFE`; ghi `idSet` |  |  |
| A-AI-038 | VALID | DP-39 · `[EXP]` Exploratory | S0 | 2 dòng: `GET {{base}}/api/products/`; `GET {{base}}/API/products` | `SID` | — | Không 5xx | `SAFE` | `[EXP]` `SAFE`; ghi status, `idSet` |  |  |
| A-AI-039 | Sửa từ INVALID | DP-40 · `[EXP]` Exploratory (RFC 9110 §9.3.2; G-02, G-03) | S0 (chụp `snapshotIds` trước `PATCH`) | 3 dòng: `PATCH`, `HEAD`, `OPTIONS` `{{base}}/api/products` | `SID` | — | Không 5xx | `HEAD`: miễn kiểm JSON body, không có body; `OPTIONS`: miễn kiểm JSON body, ghi header CORS; `PATCH`: sau đó `GET` có `idSet === snapshotIds` (chỉ kiểm exploratory method) | `[EXP]` `code < 500`; `HEAD`: `pm.response.text() === ''`; `OPTIONS`: ghi CORS; sau `PATCH` gọi `GET` so với `snapshotIds` |  |  |

### 1.2 State / Data State (9 ca)

| ID | Trạng thái audit | Nguồn & Nhãn cuối | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON / schema / hậu điều kiện (cuối) | Cách xác nhận (cuối) | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-040 | VALID | ST-01 · Chắc chắn (policy) | S0 | `GET {{base}}/api/products` gọi 2 lần liên tiếp | `SID` | — | `200` cả hai | Hai body bằng nhau (so từng phần tử theo `id`, không theo thứ tự) | Lưu body lần 1; lần 2 so từng phần tử theo `id` |  |  |
| A-AI-041 | Sửa từ INCOMPLETE | ST-02 · Chắc chắn (D10, D1, D8) | S0; F-02; pre-request sinh `productName = "HW06 Fixture " + Date.now()` (`category_id: 1` theo `01` §4.2) | (1) `POST {{base}}/api/products` (setup) → (2) `GET {{base}}/api/products` | (1) `SID` + Bearer admin; (2) `SID` | (1) `{"name":"{{productName}}","price":100000,"description":"fixture","imageUrl":"http://example.com/p.png","category_id":1}` | (1) setup 2xx (lỗi → `Blocked`); (2) `200` | Phần tử có `name === productName` xuất hiện trong `GET`, khớp 5 field đã gửi và đạt schema 6 field + `price` integer ≥ 1 (G-07) | Tìm phần tử theo `productName` trong `GET` để lưu `productId` (chính); kiểm tra đủ 6 field + kiểu + giá trị đã gửi |  |  |
| A-AI-042 | Sửa từ INCOMPLETE | ST-03 · Chắc chắn (D10) | S1 (sau A-AI-041; nếu A-AI-041 `Blocked` hoặc thiếu `productId`/`productName` → `Blocked`) | `GET {{base}}/api/products` | `SID` | `search={{productName}}` | `200` | `idSet = {productId}` | `code === 200`; `idSet = [productId]` |  |  |
| A-AI-043 | Sửa từ INCOMPLETE | ST-04 · Chắc chắn (D10, D1, D8) | S1; F-02 (nếu A-AI-041 `Blocked` → `Blocked`); pre-request lưu `oldProductName = productName`, sinh `newProductName = "HW06 Renamed " + Date.now()` | (1) `PUT {{base}}/api/products/{{productId}}` (setup) → (2) `GET` không lọc → (3) `GET ?search={{oldProductName}}` → (4) `GET ?search={{newProductName}}` | (1) `SID` + Bearer admin; (2)–(4) `SID` | (1) `name = {{newProductName}}`, giữ nguyên các field còn lại | (1) setup 2xx (lỗi → `Blocked`); (2)–(4) `200` | (2) `productId` mang `newProductName` và đạt schema 6 field + kiểu (G-07), 5 phần tử seed khớp `SEED_DATA` tĩnh; (3) `[]`; (4) `idSet = {productId}` | So `productId` + schema + 5 phần tử `SEED_DATA`; (3) `body.length === 0`; (4) `idSet = [productId]` |  |  |
| A-AI-044 | Sửa từ INCOMPLETE | ST-05 · Chắc chắn (D10) | S2; F-02 (nếu không có `productId` → `Blocked`) | (1) `DELETE {{base}}/api/products/{{productId}}` (setup) → (2) `GET` không lọc → (3) `GET ?search={{newProductName}}` | (1) `SID` + Bearer admin; (2)–(3) `SID` | — | (1) setup 2xx (lỗi → `Blocked`); (2)–(3) `200` | (2) `idSet` không chứa `productId` và trở về `SEED`; (3) `[]` | (2) `!ids.includes(productId)` & `idSet = SEED`; (3) `body.length === 0`. Có request dọn dẹp an toàn cuối folder xóa mọi SP bắt đầu `HW06 ` |  |  |
| A-AI-045 | Sửa từ INVALID | ST-08, SC-03 · Chắc chắn (policy 401; D11; FR-12; SEC-02) | S0; pre-request sinh `unauthName = "HW06 Unauth " + Date.now()` và chụp `snapshotIds` từ `GET` trước `POST` | (1) `POST {{base}}/api/products` → (2) `GET` không lọc → (3) `GET ?search={{unauthName}}` | (1) `SID` (không `Authorization`); (2)–(3) `SID` | (1) `name = {{unauthName}}`, `price: 100000`, `category_id: 1` | (1) `401`; (2)–(3) `200` | (1) `ERRSCHEMA`; (2) `idSet === snapshotIds`; (3) `[]` (tìm nguyên tên, không phụ thuộc D3) | (1) `code === 401` + `ERRSCHEMA`; (2) so `idSet` với `snapshotIds`; (3) `body.length === 0` |  |  |
| A-AI-046 | Sửa từ INVALID | ST-09, SC-04 · Chắc chắn (policy 403; D11; FR-12; SEC-03) | S0; F-03 (`userToken`); pre-request sinh `userWriteName = "HW06 User " + Date.now()` và chụp `snapshotIds` | (1) `POST {{base}}/api/products` → (2) `GET` không lọc → (3) `GET ?search={{userWriteName}}` | (1) `SID` + Bearer `{{userToken}}`; (2)–(3) `SID` | (1) `name = {{userWriteName}}`, `price: 100000`, `category_id: 1` | (1) `403` (bắt buộc không 2xx); (2)–(3) `200` | (1) không 2xx, `ERRSCHEMA`; (2) `idSet === snapshotIds`; (3) `[]` (tìm nguyên tên) | (1) `code === 403` + `ERRSCHEMA`; (2) so `idSet` với `snapshotIds`; (3) `body.length === 0` |  |  |
| A-AI-047 | Sửa từ INCOMPLETE | ST-06, SV-07 · Chắc chắn (D2, D7, D10) | S0; F-02. **Phá DB — chạy cuối cùng** | (1) `GET` lấy toàn bộ `id` hiện có rồi admin `DELETE /api/products/{id}` (setup) → (2) `GET` không lọc | (1) `SID` + Bearer admin; (2) `SID` | — | (1) setup 2xx mọi lần (lỗi → `Blocked`); (2) `200` | `[]`, `Content-Type: application/json` | (2) `Array.isArray(body) && body.length === 0`. **Ngoài collection:** chạy script F-01 khôi phục DB sau A-AI-048 |  |  |
| A-AI-048 | Sửa từ INCOMPLETE | ST-07, SV-07 · Chắc chắn (D2) | S4 (sau A-AI-047; nếu A-AI-047 `Blocked` hoặc DB chưa rỗng → `Blocked`) | `GET {{base}}/api/products` | `SID` | `search=iPhone` | `200` | `[]` | `code === 200`; `body.length === 0` |  |  |

### 1.3 Security (10 ca)

| ID | Trạng thái audit | Nguồn & Nhãn cuối | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON / schema / hậu điều kiện (cuối) | Cách xác nhận (cuối) | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-049 | Sửa từ INCOMPLETE | SC-01 (SEC-01 phụ) · Chắc chắn (D1; policy) | S0; F-02 | 2 dòng: `GET {{base}}/api/products` không token; có Bearer admin | `SID` (+ Bearer `{{adminToken}}` ở dòng 2) | — | `200` | Không phần tử nào có key thuộc `SENSITIVE` và không có giá trị chuỗi nào chứa `@eshop.com` | Duyệt mọi phần tử: không có key thuộc `SENSITIVE` và `!pm.response.text().includes('@eshop.com')` |  |  |
| A-AI-050 | Sửa từ INCOMPLETE | SC-05, DP-23 (SEC-04) · Chắc chắn (D2, D9) | S0 | `GET {{base}}/api/products` | `SID` | `search=<script>alert(1)</script>` | `200` | `[]`; `Content-Type: application/json`; body không phản chiếu `<script>` | `code === 200`; `body.length === 0`; `Content-Type` JSON; `!text.includes('<script>')` |  |  |
| A-AI-051 | Sửa từ INCOMPLETE | SC-06 (SEC-04) · `[EXP]` Exploratory (D9) | S5: F-02 + F-06 (admin `POST` tên `<script>alert(1)</script>`; nếu `POST` bị từ chối → `N/A`) | `GET {{base}}/api/products` | `SID` | — | Không 5xx | `Content-Type: application/json` (không phải `text/html`); ghi nhận `name` trả nguyên văn hay encode | `[EXP]` `SAFE`; kiểm `Content-Type` JSON; ghi `name`. **Teardown tách thành request riêng**: admin `DELETE` SP F-06 |  |  |
| A-AI-052 | VALID | SC-07 (SEC-05) · Chắc chắn (D5) | S0 | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng: `search=' OR '1'='1`; `search=' OR 1=1--` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`. Trả `SEED` → bug SQLi | `[200,400].includes(code)`; nhánh `200`: `body.length === 0`; nhánh `400`: `ERRSCHEMA` |  |  |
| A-AI-053 | Sửa từ INVALID | SC-08 (SEC-05) · Chắc chắn (D5) | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: `search=%25'%20--`; `search=iPhone%25'%20--` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`. Không `500`, không HTML, không bypass trả `SEED`/`{1}` | `[200,400].includes(code)`; nhánh `200`: `body.length === 0` cho cả 2 dòng; nhánh `400`: `ERRSCHEMA` |  |  |
| A-AI-054 | Sửa từ INCOMPLETE | SC-09 (SEC-05) · Chắc chắn (D5, D1) | S0 | `GET {{base}}/api/products` | `SID` | `search=' UNION SELECT id,email,password,role,name,1 FROM users--` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`; tuyệt đối không lộ `@eshop.com`/dữ liệu `users` | `[200,400].includes(code)`; nhánh `200`: `body.length === 0`; `!text.includes('@eshop.com')`; nhánh `400`: `ERRSCHEMA` |  |  |
| A-AI-055 | Sửa từ INCOMPLETE | SC-10 (SEC-05) · Chắc chắn (D5; policy) | S0 (chụp `snapshotIds` trước request 1; chạy sau các ca S0, trước A-AI-047) | (1) `GET {{base}}/api/products?search=...` → (2) `GET` không lọc | `SID` | (1) `search='; DROP TABLE products;--` | (1) `200` hoặc `400`; (2) `200` | (1) `200` → `[]` hoặc `400` → `ERRSCHEMA`; (2) `idSet === snapshotIds` | (1) `[200,400].includes(code)`, nhánh `200`: `body.length === 0`; (2) so `idSet` với `snapshotIds` |  |  |
| A-AI-056 | Sửa từ INCOMPLETE | SC-11, SV-09 (SEC-05) · Chắc chắn (D5; policy schema lỗi) | S0 | `GET {{base}}/api/products` | `SID` | `search='))` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA` (không `500`, không HTML, không `/SQLITE_|syntax error|near "/i`, không `/\n\s+at\s/`) | `[200,400].includes(code)`; nhánh `200`: `body.length === 0`; nhánh `400`: `ERRSCHEMA` |  |  |
| A-AI-057 | Sửa từ INVALID | SC-12 (SEC-05) · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | `search=' AND randomblob(500000000)--` | Không 5xx | `SAFE` (bỏ điều kiện Pass/Fail "tương đương A-AI-001") | `[EXP]` `SAFE`; ghi `responseTime` vào Actual để quan sát |  |  |
| A-AI-058 | VALID | SC-13 · `[EXP]` Exploratory (không có SEC tương ứng) | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | Ghi nhận header `X-Powered-By` | `[EXP]` Ghi giá trị header vào Actual |  |  |

### 1.4 Schema (3 ca — sau khi gộp 060, 061, 062, 065 vào A-AI-059 theo G-09)

| ID | Trạng thái audit | Nguồn & Nhãn cuối | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON / schema / hậu điều kiện (cuối) | Cách xác nhận (cuối) | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-059 | Sửa từ INCOMPLETE *(hợp nhất SV-01..SV-05, SV-10)* | SV-01..SV-04 · Chắc chắn (D1, D8); SV-05, SV-10 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | — | `200` | `Content-Type` JSON; body là array; mọi phần tử đủ 6 field `required` (`id, name, price, description, imageUrl, category_id`), đúng kiểu (`id/category_id/price` integer, `price` `minimum: 1`, 3 field còn lại string). Quan sát `[EXP]`: field thừa (SV-05) & không trùng `id` (SV-10) | `pm.test` chính dùng Ajv validate JSON Schema (`minimum: 1` cho `price`); 2 `pm.test` riêng có tiền tố `[EXP]` ghi nhận key thừa và `new Set(ids).size === ids.length` |  |  |
| A-AI-063 | Sửa từ INCOMPLETE | SV-06 · Chắc chắn (D1, D8) | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone 15 Pro Max` *(tránh phụ thuộc D3 và tránh mảng rỗng)* | `200` | `body.length > 0` và mọi phần tử thỏa JSON Schema chuẩn của A-AI-059 (`minimum: 1`) | `body.length > 0` + Ajv validate bằng schema A-AI-059 |  |  |
| A-AI-064 | Sửa từ INCOMPLETE | SV-08 · Chắc chắn (D1) | S5: F-02 + F-10; pre-request sinh `noDescName = "HW06 NoDesc " + Date.now()`; admin `POST` chỉ gửi `name, price, category_id` (từ chối → `N/A`) | `GET {{base}}/api/products` | `SID` | — | `200` | Phần tử `noDescName` có `description`, `imageUrl` là `string` (không `null`, không `undefined`) | Tìm phần tử theo `noDescName`; `typeof p.description === 'string' && typeof p.imageUrl === 'string'`. **Teardown tách riêng**: admin `DELETE` |  |  |

---

## 2. Các ca `A-AI` bị loại / gộp sau audit (4 ca)

| ID | Nhãn audit | Lý do loại / gộp | Chuyển về ID |
| --- | --- | --- | --- |
| A-AI-060 | **INVALID** | Trùng hoàn toàn request (`GET /api/products` trên `S0`) và cùng mục tiêu JSON Schema với A-AI-059 (vi phạm yêu cầu gộp ca trùng mục đích — quyết định G-09 trong `04-review-ai.md` §4). | Gộp vào **A-AI-059** (SV-03 `required` 6 field) |
| A-AI-061 | **INVALID** | Trùng request và cùng mục tiêu JSON Schema với A-AI-059 (G-09); đồng thời dùng `exclusiveMinimum: 0` dạng số không tương thích draft-04. | Gộp vào **A-AI-059** (SV-04 kiểu dữ liệu, đổi sang `minimum: 1` theo D8) |
| A-AI-062 | **INVALID** | Trùng request trên `S0` và cùng phạm vi Schema với A-AI-059 (G-09). | Gộp vào **A-AI-059** (`pm.test` mang tiền tố `[EXP]` ghi nhận field thừa — SV-05) |
| A-AI-065 | **INVALID** | Trùng request trên `S0` và cùng phạm vi Schema với A-AI-059 (G-09). | Gộp vào **A-AI-059** (`pm.test` mang tiền tố `[EXP]` kiểm không trùng `id` — SV-10) |

---

## 3. Các ca do sinh viên tự bổ sung (`A-HUM-001`..`A-HUM-007` — 7 ca thật sự mới)

Mỗi ca dưới đây kiểm tra một khoảng trống **không tồn tại** trong bộ `A-AI-001`..`065`, ghi rõ **Nguồn phát hiện** (`spec-based`, `white-box`, hoặc `exploratory`) và **nguyên nhân AI bỏ sót**.

| ID | Nhóm | Nguồn phát hiện | Nguồn yêu cầu & Nhãn | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON / schema / hậu điều kiện | Cách xác nhận | Vì sao AI bỏ sót | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-HUM-001 | Domain/BVA | `spec-based` | §3.1; FR-05 · Chắc chắn | F-02; pre-request sinh `tok = "HW06Tok" + Date.now()`; admin `POST` 2 SP: `SP1` (`name = tok + " Laptop"`, `description = "other"`) và `SP2` (`name = "Other Item"`, `description = "contains " + tok`). Setup lỗi → `Blocked` | `GET {{base}}/api/products` | `SID` | `search={{tok}}` | `200` | Trả **đúng** `{id_SP1}` (chứng minh khớp ở `name`) và **không chứa** `id_SP2` (chứng minh loại khớp ở `description`) trên cùng 1 từ khóa | `code === 200`; `ids.includes(id_SP1) && !ids.includes(id_SP2)`. Teardown tách riêng: admin `DELETE` `SP1`, `SP2` | Do giới hạn mô hình khi thiết kế theo từng phân hoạch rời rạc: AI tách riêng ca "khớp tên" (`A-AI-002..004`) và ca "chỉ khớp mô tả" trên seed (`A-AI-007` trả `[]`), không tạo cặp đối chứng dương–âm (*positive + negative control*) với cùng 1 từ khóa để loại trừ pass giả nếu chức năng search luôn trả `[]`. |  |  |
| A-HUM-002 | Security | `white-box` | SEC-05; SEC-04; policy schema lỗi · Chắc chắn | S0 | `GET {{base}}/api/products` | `SID` | `search='<img src=x onerror=alert(1)>` | `200` hoặc `400` | `200` → `[]` hoặc `400` → `ERRSCHEMA`; `Content-Type` bắt đầu `application/json`; **không** `500`, **không** `text/html`, body không phản chiếu `<img` và không lộ `SQLITE_ERROR` | `[200,400].includes(code)`; `Content-Type` JSON; `!text.includes('<img')`; `!text.includes('<h1>Database Error</h1>')`; nhánh `200`: `body.length === 0`; nhánh `400`: `ERRSCHEMA` | **AI chỉ được cung cấp spec (black-box), không có mã nguồn `backend/server.js`** nên không biết tại `server.js:144-149`, nhánh lỗi SQLite gọi `res.status(500).send("<h1>Database Error</h1><p>" + err.message + "</p>")` — vừa trả `text/html` sai schema lỗi, vừa phản chiếu trực tiếp payload HTML từ input gây Reflected XSS trong phản hồi lỗi. |  |  |
| A-HUM-003 | Security | `white-box` | SEC-05; FR-11; policy · Chắc chắn | F-03 + tạo 1 đơn hàng fixture qua `POST /api/checkout` với `shipping_address = "HW06_SECRET_ADDR"` (setup lỗi → `Blocked`) | `GET {{base}}/api/products` | `SID` | Data-driven 2 dòng (khớp đúng 6 cột của `products`): (1) `search=' UNION SELECT id,shipping_address,total_amount,status,created_at,user_id FROM orders--`; (2) `search=' UNION SELECT id,code,discount_value,type,expired_at,is_active FROM coupons--` | `200` hoặc `400` | `200` → `[]`; `400` → `ERRSCHEMA`; không lộ `HW06_SECRET_ADDR`, không lộ mã `SAVE10`/`VIP100`, không `500`/HTML | `[200,400].includes(code)`; `!text.includes('HW06_SECRET_ADDR')`; `!text.includes('SAVE10')`; nhánh `200`: `body.length === 0`; nhánh `400`: `ERRSCHEMA` | **AI chỉ được cung cấp spec, không có `backend/database.js` và `backend/server.js`** nên không biết cấu trúc chính xác 6 cột của `SELECT * FROM products` và tên các bảng/cột nội bộ `orders`, `coupons` để dựng payload `UNION SELECT` khai thác chéo bảng (AI chỉ thử `users` ở `A-AI-054`). |  |  |
| A-HUM-004 | Security | `white-box` | SEC-05; policy schema lỗi · Chắc chắn | S0 | `GET {{base}}/api/products` | `SID` | `search=iPhone&search=' OR '1'='1` | `200` hoặc `400` | `200` → `[]` hoặc `400` → `ERRSCHEMA`; không `500`, không HTML, không bị bypass trả về `SEED` | `[200,400].includes(code)`; nhánh `200`: `body.length === 0` (không trả `SEED`); nhánh `400`: `ERRSCHEMA` | **AI không có mã nguồn `backend/server.js`** nên không thấy Express parse tham số lặp thành mảng và `server.js:144` nối trực tiếp `${searchQuery}` (ép mảng thành chuỗi có dấu phẩy) vào SQL mà không kiểm `typeof === 'string'`; ngoài ra AI tách rời nhóm "tham số lặp" (`A-AI-027`) và "SQLi" (`A-AI-052`) nên không tổ hợp hai chiều này. |  |  |
| A-HUM-005 | Security | `spec-based` | SEC-05 · Chắc chắn | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: (1) `search=iPhone%25'%20AND%20'1'%3D'1`; (2) `search=iPhone%25'%20AND%20'1'%3D'2` | `200` hoặc `400` | Cả 2 dòng phải trả cùng kết quả an toàn (`200 []` hoặc `400 ERRSCHEMA`); nếu dòng (1) trả `{1}` còn dòng (2) trả `[]` → **bug Boolean-based Blind SQLi** | `[200,400].includes(code)` cho cả 2 dòng; nhánh `200`: `body.length === 0` ở cả 2 dòng (so sánh dòng 1 và dòng 2 không được chênh lệch) | Do giới hạn mô hình và phạm vi gợi ý trong prompt: AI sinh các mẫu SQLi kinh điển (OR tautology, UNION, DROP, error, randomblob) nhưng bỏ sót kỹ thuật **Boolean-based Blind SQLi (`AND` true vs `AND` false)** — vốn là bài kiểm tra sống còn khi server ẩn lỗi 500. |  |  |
| A-HUM-006 | Domain/BVA | `exploratory` | FR-05; D3 · `[EXP]` Exploratory | S0 + F-02: tạo 1 SP fixture tên `"Sạc & Cáp #1"` cho dòng 2 (teardown tách riêng xóa SP này) | `GET {{base}}/api/products` | `SID` | 2 dòng: (1) `search=BÀN PHÍM` (tiếng Việt có dấu **IN HOA** so với `"Bàn phím cơ Keychron Q1"`); (2) Raw URL `search=S%E1%BA%A1c%20%26%20C%C3%A1p%20%231` (ký tự dành riêng URL `&`, `#`) | Không 5xx (kỳ vọng `200`) | `SAFE`; ghi nhận: (1) `LIKE` có không phân biệt hoa-thường với ký tự tiếng Việt có dấu (`À`/`à`, `Í`/`í`) hay không; (2) `%26` và `%23` có giữ nguyên khi decode query để khớp `"Sạc & Cáp #1"` hay bị cắt param/fragment | `[EXP]` `SAFE`; ghi `idSet` của cả 2 dòng vào Actual | Do đặc thù tiếng Việt của EShop + giới hạn mô hình: AI chỉ kiểm hoa-thường trên ASCII (`A-AI-006`: `iphone`/`IPHONE`) và gửi đúng hoa-thường tiếng Việt (`A-AI-008`: `Bàn phím`), chưa tính đến trường hợp non-ASCII case-folding của SQLite `LIKE` và tên sản phẩm TMĐT chứa `&`, `#`. |  |  |
| A-HUM-007 | Domain/BVA | `white-box` | §3.1; D5 · `[EXP]` Exploratory | S0 | `GET {{base}}/api/products` | `SID` | Raw URL 2 dòng: (1) `search=iPhone_15`; (2) `search=iPhone%25Max` | Không 5xx (kỳ vọng `200`) | `SAFE`; ghi nhận xem `_` có bị hiểu thành wildcard 1 ký tự (khớp dấu cách của `iPhone 15 Pro Max`) và `%` có khớp chuỗi con giữa tên hay trả `[]` đúng nghĩa ký tự thường | `[EXP]` `SAFE`; ghi `idSet` của cả 2 dòng (nếu trả `{1}` → ghi nhận hành vi wildcard `LIKE` chưa được escape) | **AI chỉ có spec, không đọc `backend/server.js:144`** nên không thấy câu `WHERE name LIKE '%${searchQuery}%'` không có mệnh đề `ESCAPE`; trong bộ AI (`A-AI-021`/`022`), AI chỉ thử `%` và `_` đứng độc lập chứ chưa thử wildcard xen giữa từ khóa thực tế để chứng minh khớp nhầm dấu cách / chuỗi giữa tên. |  |  |

---

## 4. Thứ tự chạy đề xuất & Cơ chế dọn dữ liệu

1. **Ngoài collection (script pre-run):** Chạy F-01 (dừng server nếu đang chạy, `git checkout -- backend/database.sqlite`, khởi động `node server.js`, đợi `GET /api/products` trả `200`).
2. **Setup folder (`00-Setup-Auth`):** Gọi `POST /api/login` cho admin (`admin@eshop.com`) và user (`test@eshop.com`), lưu `adminToken` và `userToken` từ field `token`.
3. **Chốt D3 sớm:** `A-AI-004`, `A-AI-006`.
4. **Nhóm chỉ đọc trên S0:** `A-AI-001..003`, `005`, `007..021`, `023..040`, `049`, `050`, `052..054`, `056..059` (hợp nhất), `063`; `A-HUM-002`, `004`, `005`, `007`.
5. **Nhóm có fixture + teardown riêng (tự dọn ngay sau mỗi ca):** `A-AI-022`, `051`, `064`; chuỗi `A-AI-041 → 044`; `A-AI-045`, `046`; `A-HUM-001`, `003`, `006`; tiếp theo là request dọn dẹp an toàn xóa mọi sản phẩm bắt đầu bằng `HW06 `.
6. **Ca có nguy cơ phá DB:** `A-AI-055`.
7. **Cuối cùng (phá dữ liệu seed):** `A-AI-047 → 048`.
8. **Ngoài collection (script post-run):** Chạy lại F-01 để trả DB về trạng thái sạch.

---

## 5. Tổng hợp số lượng & Bảng truy vết (Traceability)

### 5.1 Thống kê bộ test case cuối cùng (Pool A)

| Nguồn | Tổng ban đầu | Giữ nguyên (VALID) | Đã sửa (INCOMPLETE / INVALID) | Loại / gộp | Số ca chạy cuối cùng |
| --- | ---: | ---: | ---: | ---: | ---: |
| **AI tạo (`A-AI`)** | 65 | 34 | 27 *(18 INCOMPLETE + 9 INVALID)* | 4 *(060, 061, 062, 065 → 059)* | **61** |
| **Sinh viên bổ sung (`A-HUM`)** | 7 | — | — | 0 | **7** *(2 `spec-based`, 4 `white-box`, 1 `exploratory`)* |
| **Tổng Pool A** | **72** | — | — | **4** | **68** |

Phân theo nhóm coverage (68 ca cuối):
- **Domain/BVA:** 42 ca (39 `A-AI` + 3 `A-HUM`: `001`, `006`, `007`)
- **State / Data State:** 9 ca (9 `A-AI`)
- **Security:** 14 ca (10 `A-AI` + 4 `A-HUM`: `002`, `003`, `004`, `005`)
- **Schema:** 3 ca (3 `A-AI`: `059` hợp nhất 6 hàng SV, `063`, `064`; kết hợp SV-09 trong các ca lỗi)

### 5.2 Cập nhật truy vết các hàng bị thay đổi sau Audit & Bổ sung

Tất cả 72 hàng của `hw06/pool-a/02-matrix.md` giữ nguyên ánh xạ như `03-testcases-ai.md` §7, ngoại trừ các cập nhật sau:

| Hàng ma trận / Khoảng trống mới | Test case cuối cùng |
| --- | --- |
| `SV-01`, `SV-02`, `SV-03`, `SV-04`, `SV-05`, `SV-10` | **A-AI-059** *(đã gộp `060`, `061`, `062`, `065` theo G-09)* |
| `DP-07` (bổ sung cặp đối chứng dương–âm) | `A-AI-007`, **A-HUM-001** |
| `SC-05` / `SC-11` / `SV-09` (Reflected XSS trong trang lỗi HTML 500) | **A-HUM-002** |
| `SC-09` (UNION SELECT chéo bảng `orders`, `coupons`) | `A-AI-054`, **A-HUM-003** |
| `DP-27` × `SC-07` (SQLi qua mảng query lặp của Express) | **A-HUM-004** |
| `SEC-05` (Boolean-based Blind SQLi `AND` true/false) | **A-HUM-005** |
| `DP-08` / URL reserved (`&`, `#`) + non-ASCII case-folding | **A-HUM-006** |
| `DP-21` (Wildcard `%`, `_` xen giữa từ khóa thực tế) | `A-AI-021`, `A-AI-022`, **A-HUM-007** |
