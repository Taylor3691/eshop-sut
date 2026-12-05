# AI Audit Log – HW06 API Testing

**Tuyên bố:** I use AI tools for the following tasks.

| AI tool | Model | Dùng cho |
|---|---|---|
| Grok Build | Claude Opus 5.5 | Pool A: trích xuất yêu cầu `GET /api/products`, quan sát SUT qua curl, lập ma trận kiểm thử, chuyển bộ ca đã audit sang Postman collection |

Mỗi mục gồm đúng 4 trường bắt buộc theo đề (mục 9): **AI tool**, **Date & time**, **Prompt**, **AI output** (kèm ghi chú quyết định giữ/sửa/loại sau khi tự review).

---

## #01 — Pool A — Trích xuất yêu cầu GET /api/products

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 21:01
- **Prompt:**

```
Tôi làm HW06 API Testing cho GET /api/products của EShop.

Tự đọc đúng các mục sau:
- `2026.HW06.API Testing_En.md`: Mục 6, bước 1.
- `api_specification.md`: phần mở đầu, §3.1, §3.3 (§3.3 chỉ để tạo fixture).
- `README.md`: Mục 1 (tài khoản mặc định), FR-05, FR-12, Mục 9 (SEC-01..SEC-07).
KHÔNG đọc thư mục backend/ và file HW06-KE-HOACH.md (SUT là black-box).

Quan sát thật: trong backend/ chạy `node server.js` (DB tự seed lại), rồi dùng curl -i gọi đúng các request sau, không gọi thêm:
1. GET /api/products
2. GET /api/products?search=iPhone
Xong thì dừng server và chạy `git checkout -- backend/database.sqlite`.

Lập bảng: Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu.
Tách phạm vi endpoint và UI. Tài liệu không nêu status code, field hoặc hành vi thì ghi "chưa quy định".
Cuối bảng liệt kê câu hỏi cần xác minh. Chưa lập ma trận.
Lưu vào hw06/pool-a/01-requirements.md, kèm phần "Quan sát thật" ghi lệnh và response (che token thành <token>).
```

- **AI output:**
  - Chạy `node server.js`, gọi đúng 2 request bằng `curl -i`: cả hai trả `200 OK`, JSON array; không query → 5 sản phẩm seed (`id` 1..5); `?search=iPhone` → 1 sản phẩm (`id=1`). Sau đó dừng server, `git checkout -- backend/database.sqlite`. Không có token nào trong 2 request.
  - Lập 13 yêu cầu phạm vi endpoint (RQ-01..RQ-13), bảng đối chiếu SEC-01..SEC-07 (SEC-05 trực tiếp qua `search`; SEC-02/03 gián tiếp; SEC-01/06/07 không áp dụng), 7 yêu cầu phạm vi UI (UI-01..UI-07), phần "Quan sát thật" và 11 câu hỏi cần xác minh.
  - Thiếu sót chính của đặc tả: không có schema response (trong khi đề yêu cầu "response shape exactly matches the spec"), không có status code, ngữ nghĩa tìm kiếm chưa rõ (hoa-thường, chuỗi con/tiền tố, có tìm `description`), không nói thẳng endpoint là public.
  - Cần xác minh: `hw06/test-oracle-policy.md` suy schema từ cấu trúc CSDL, mâu thuẫn nguyên tắc black-box; lấy token admin cho fixture cần §1.2 (ngoài các mục được giao). AI đã đọc toàn bộ `README.md` và `api_specification.md` nhưng chỉ trích các mục được chỉ định; không đọc `backend/` và `HW06-KE-HOACH.md`.
  - Quyết định giữ/sửa/loại: <người dùng điền sau khi review>
  - File: `hw06/pool-a/01-requirements.md`

---

## #02 — Pool A — Lập ma trận kiểm thử GET /api/products (bản đầu)

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 21:22
- **Prompt:**

```
Đọc hw06/pool-a/01-requirements.md (tôi đã duyệt, sửa và trả lời các câu hỏi xác minh ở cuối file)
và hw06/test-oracle-policy.md.

Lập ma trận kiểm thử cho GET /api/products, phủ 4 nhóm:
1. Domain partitions & giá trị biên cho mọi tham số (path/query/body/header).
2. State transitions (FR-10 nếu áp dụng; nếu endpoint không có state machine thì dùng Data State).
3. Security, đối chiếu từng mục SEC-01..SEC-07.
4. Schema validation theo test-oracle-policy.

Expected status chỉ lấy theo test-oracle-policy. FR/SEC không áp dụng thì ghi lý do;
điểm chưa rõ ghi "cần xác minh" hoặc "exploratory". Liệt kê fixture cần có. Chưa viết test case.
Lưu vào hw06/pool-a/02-matrix.md.
```

- **AI output:**
  - AI kiểm tra `git diff` và phát hiện `01-requirements.md` trên đĩa chưa có câu trả lời (file chưa được lưu), đồng thời `test-oracle-policy.md` không có dòng status cho ca thành công. AI dừng lại hỏi 2 câu; người dùng chọn: (1) cứ lập ma trận, đánh dấu điểm phụ thuộc câu hỏi mở là "cần xác minh"; (2) ca GET thành công dùng `200` + JSON array, người dùng sẽ tự bổ sung vào policy.
  - Lập ma trận 79 điều kiện: 40 domain partition (DP), 13 Data State (ST; FR-10 không áp dụng vì là state machine đơn hàng), 15 security (SC; SEC-05 trực tiếp, SEC-02/03 gián tiếp, SEC-01 kiểm phụ, SEC-06/07 không áp dụng), 11 schema (SV); 11 fixture (F-01..F-11).
  - Quyết định: bản này được thay thế ở #03 sau khi người dùng lưu câu trả lời.
  - File: `hw06/pool-a/02-matrix.md`

---

## #03 — Pool A — Cập nhật ma trận theo quyết định xác minh D1..D11

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:23
- **Prompt:**

```
tôi đã trả lời các câu hỏi trong @hw06/pool-a/01-requirements.md bạn có thể đọc lại và chỉnh sửa phần matrix cho phù hợp
```

- **AI output:**
  - Đọc mục 6 "Quyết định xác minh" (D1..D11) do người dùng viết trong `01-requirements.md`, viết lại `02-matrix.md`: còn 72 điều kiện (37 chắc chắn, 8 cần xác minh, 27 exploratory).
  - D11: cắt ca ghi trái phép còn 2 (`POST` không token → `401`, token user → `403`, kèm `GET` kiểm danh sách không đổi); loại user `PUT`/`DELETE`, token giả mạo trên request ghi, thao tác lên sản phẩm đã xóa (ghi lý do: thuộc Pool C). D10: ca đọc lại sau thêm/sửa/xóa thành chắc chắn. D2/D6: không có kết quả → `200 []`, gọi không token/token hợp lệ → `200` chắc chắn; token sai exploratory. D3: tìm theo `name` chắc chắn; 8 ô "cần xác minh" đều chờ xác nhận substring + không phân biệt hoa-thường. D4/D5: tham số lạ và wildcard exploratory; injection chấp nhận `200 []` hoặc `400`, cấm `500`/lộ lỗi CSDL/bypass. D1/D8: `price` integer > 0, field thừa chỉ ghi nhận, `null` là sai kiểu. D7: bỏ assert thứ tự. Bỏ fixture F-07 (thuộc FR-15).
  - Việc còn mở: `test-oracle-policy.md` chưa có dòng "GET thành công → `200` + JSON array"; ma trận đang lấy căn cứ từ D2.
  - Quyết định giữ/sửa/loại: <người dùng điền sau khi review>
  - File: `hw06/pool-a/02-matrix.md`

---

## #04 — Bổ sung dòng status `200` cho GET danh sách vào test-oracle-policy

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:27
- **Prompt:**

```
hãy thêm việc này 
Việc còn mở: `test-oracle-policy.md` vẫn chưa có dòng "GET thành công → `200` + JSON array". Ma trận đang lấy căn cứ này từ D2 và ghi chú ngay ở bảng quy ước. Bạn nên bổ sung dòng đó vào policy để hai file khớp nhau.
```

- **AI output:**
  - Thêm dòng đầu bảng Status code của `test-oracle-policy.md`: "GET danh sách thành công, kể cả tìm kiếm không có kết quả → `200` + JSON array (có thể rỗng `[]`); không dùng `404` cho kết quả rỗng", căn cứ RFC 9110 §15.3.1 và D2. Viết chung cho "GET danh sách" để dùng lại cho Pool B/C.
  - Cập nhật `02-matrix.md`: ký hiệu `200+[]` trỏ về dòng mới của policy; bỏ ghi chú "Việc còn mở".
  - Quyết định giữ/sửa/loại: <người dùng điền sau khi review>
  - File: `hw06/test-oracle-policy.md`, `hw06/pool-a/02-matrix.md`

---

## #05 — Pool A — Sinh test case GET /api/products (bước 1: Generate)

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:29
- **Prompt:**

```
Đọc hw06/pool-a/02-matrix.md (tôi đã duyệt và sửa) và hw06/test-oracle-policy.md.

Sinh ít nhất 35 test case khác nhau cho GET /api/products, ID A-AI-001, A-AI-002...,
chia 4 nhóm: Domain/BVA, State Transitions/Data State, Security, Schema.
Cột: ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body |
Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận.
Gộp ca trùng mục đích; giữ nhãn "chưa quy định"/"exploratory"; để trống Actual và Pass/Fail.
Cuối file thêm bảng traceability: hàng ma trận → các ID.
Lưu vào hw06/pool-a/03-testcases-ai.md.
```

- **AI output:**
  - Sinh 65 test case A-AI-001..065: Domain/BVA 39, State/Data State 9, Security 10, Schema 7; theo nhãn: 29 chắc chắn, 8 cần xác minh (D3), 28 exploratory (chưa quy định). AI ghi nhận `02-matrix.md` không thay đổi so với commit `d08677e`.
  - Gộp ca: DP-01 + DP-32 + SC-02 → A-AI-001; DP-23 + SC-05 → A-AI-050; SV-07 gộp vào A-AI-013/047/048; 14 ca data-driven nhiều dòng cho biến thể cùng mục đích. SV-09 (schema lỗi) và "không 5xx" đưa vào kiểm tra chung cấp collection.
  - Kèm thứ tự chạy đề xuất (chốt D3 bằng A-AI-004/006 trước; chuỗi A-AI-041→044; A-AI-055 gần cuối; A-AI-047/048 phá seed chạy cuối) và bảng traceability 72 hàng ma trận → test case (không hàng nào thiếu). Kiểm tra bằng script: 65 ID duy nhất, đủ 12 cột.
  - Quyết định giữ/sửa/loại: <người dùng điền ở bước Audit — gắn VALID / INVALID / INCOMPLETE>
  - File: `hw06/pool-a/03-testcases-ai.md`

---

## #06 — Pool A — AI tự review test case GET /api/products (hỗ trợ bước 2: Audit)

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:35
- **Prompt:**

```
Đọc lại các mục tài liệu ở Prompt 1 (vẫn không đọc backend/ và HW06-KE-HOACH.md),
hw06/test-oracle-policy.md, hw06/pool-a/02-matrix.md và hw06/pool-a/03-testcases-ai.md.

Với từng ID, chỉ ra: expected thiếu căn cứ hoặc bịa status code, thiếu fixture/setup,
ca trùng mục đích, assertion chưa đủ (nhất là schema và hậu điều kiện).
Đề xuất sửa kèm lý do và nguồn (file + mục). Giữ nguyên ID, không sửa file 03.
Không gắn nhãn VALID/INVALID/INCOMPLETE, tôi tự chốt.
Lưu vào hw06/pool-a/04-review-ai.md.
```

- **AI output:**
  - Review đủ 65 ID: 5 mức Cao (014, 041, 045, 046, 053), 17 mức TB, 8 mức Thấp, 35 không phát hiện vấn đề; thêm 9 vấn đề chung G-01..G-09. Không phát hiện status code bịa; chỉ `2xx` của bước setup ghi (G-04) và ngưỡng 5 s ở 020 thiếu nguồn.
  - Phát hiện chính: 053 dòng 2 (`iPhone'--`) không phân biệt được SUT an toàn với SUT nối chuỗi → đề xuất `iPhone%' --`; 045/046 kiểm hậu điều kiện bằng `search` tiền tố, phụ thuộc D3 (có thể pass sai); `{{$timestamp}}` sinh lại mỗi lần tham chiếu làm lệch tên fixture (G-01); 014 và 008 nhãn sai so với D3; 063 kiểm schema trên mảng có thể rỗng (luôn pass); 050/054/056 thiếu `body.length === 0`; 039 `HEAD`/`OPTIONS` không có body xung đột với SAFE.
  - Cần người dùng chốt: A-AI-026 (lỗi `400` dạng HTML là bug theo policy hay chỉ ghi nhận); cách đếm các ca dùng chung request (G-09).
  - Quyết định giữ/sửa/loại: <người dùng điền khi chốt nhãn VALID / INVALID / INCOMPLETE>
  - File: `hw06/pool-a/04-review-ai.md`

---

## #07 — Pool A — Ghi nhận quyết định của người dùng về A-AI-026 và G-09

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:47
- **Prompt:**

```
1. Về A-AI-026 (search=%E0%A4%A — percent-encoding hỏng). Đề xuất: Chỉ ghi nhận (Observation), KHÔNG tính là bug.
2. Về G-09 (9 ca cùng gọi GET /api/products không tham số). Đề xuất: Gộp nhóm trùng lặp thuần Schema (059, 060, 061, 062 và có thể cả 065), giữ tách các ca khác nhóm coverage
  (001, 040, 049, 058).
```

- **AI output:**
  - Thêm mục 4 "Quyết định của người dùng" vào `04-review-ai.md`; không sửa file 03.
  - A-AI-026: giữ Exploratory, assertion cứng chỉ còn "không 5xx", lỗi 4xx dạng HTML ghi vào Actual như quan sát, tiền tố `[EXP]`; AI lưu ý đây là ngoại lệ có chủ đích với quy tắc "phản hồi lỗi HTML là không đạt" của policy, nên giải thích ở phần Audit.
  - G-09: gộp 059–062 (tùy chọn 065) thành một ca Schema (SV-01..SV-04 cứng; SV-05, SV-10 là `pm.test` riêng tiền tố `[EXP]`); giữ tách 001, 040, 049, 058; giữ 063, 064. Tổng còn 62 (hoặc 61 nếu gộp 065), vẫn ≥ 35.
  - Còn mở: người dùng chốt có gộp 065 hay không.
  - Quyết định giữ/sửa/loại: quyết định do người dùng đưa ra; AI chỉ ghi lại và nêu hệ quả.
  - File: `hw06/pool-a/04-review-ai.md`

---

## #08 — Pool A — Tạo khung file audit (bước 2)

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 22:52
- **Prompt:**

```
tôi gán nhãn ở đâu
```

```
tạo sẵn khung đi
```

- **AI output:**
  - Đề xuất gán nhãn ở file riêng `05-audit.md`, giữ nguyên `03-testcases-ai.md` làm bằng chứng output gốc của AI và không trộn nhãn vào `04-review-ai.md` (gợi ý của AI).
  - Tạo khung `05-audit.md` bằng script đọc file 03 và 04: 65 dòng chia 4 nhóm; điền sẵn ID, Nhóm, Nhãn AI, Review AI (loại · mức), tham chiếu G-0x và §4; để trống **Nhãn audit**, **Lý do**, **Sửa đổi**, bảng tổng hợp và mục ghi chú cho AI Critique. AI không điền nhãn VALID / INVALID / INCOMPLETE nào.
  - Quyết định giữ/sửa/loại: nhãn audit do sinh viên tự điền.
  - File: `hw06/pool-a/05-audit.md`

---

## #09 — Pool A — Chuyển bộ ca đã audit sang Postman collection (Prompt 5)

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 23:18
- **Prompt:**

```
Đọc hw06/pool-a/05-testcases-final.md (bộ ca cuối đã audit, gồm A-AI đã sửa và A-HUM)
và hw06/test-oracle-policy.md.

Thêm folder "Pool-A-Products" vào postman/EShop-HW06.postman_collection.json:
- Mỗi ca một request, tên "<ID> — <mô tả ngắn>", giữ đúng expected cuối.
- Dùng {{baseUrl}} và token do folder 00-Setup-Auth lưu; không sửa pre-request script cấp collection.
- Test script: status code, business assertion, JSON Schema bằng Ajv theo test-oracle-policy.
- Ca lặp theo input: tạo postman/data/pool-a-search.json (caseId, search, expectedCode, expectedIds, note).
Không chạy Newman, không điền Actual/Pass/Fail.
```

Tin nhắn nối tiếp trong cùng bước (trả lời câu hỏi AI nêu về biến `studentId`):

```
sstudent id của tôi là 23120175
```

- **AI output:**
  - Phát hiện `postman/EShop-HW06.postman_collection.json` và folder `00-Setup-Auth` **chưa tồn tại** (repo chưa có thư mục `postman/`), nên tạo mới cả collection nền, pre-request script cấp collection và `00-Setup-Auth` thay vì chỉ thêm folder. Đã báo rõ sai lệch này với người dùng trước khi làm.
  - Tạo `postman/EShop-HW06.postman_collection.json`: **115 request** — 2 ở `00-Setup-Auth` (login admin F-02, login user F-03) và 113 ở `Pool-A-Products` (**88 request kiểm thử + 25 request `[setup]` / `[teardown]`**). Bảy subfolder: `A1-Domain-Partitions-BVA`, `A2-State-Data-State`, `A3-Security`, `A4-Schema-Validation`, `A5-Human-Added`, `A0-Data-Driven-Search`, `A9-Teardown`.
  - Pre-request script cấp collection làm 2 việc: `pm.request.headers.upsert` gắn `X-Student-Id: {{studentId}}` cho mọi request + log ra Console (đề Mục 11), và nạp thư viện assertion dùng chung vào biến `hw06Helpers`; mỗi test script bắt đầu bằng `eval(pm.collectionVariables.get("hw06Helpers"))`. Nhờ đó `SAFE`, `ERRSCHEMA`, `SENSITIVE`, `SEED_DATA` và JSON Schema `products` được định nghĩa **một chỗ duy nhất** theo `test-oracle-policy.md`.
  - Schema Ajv: `required` đủ 6 field, `id` / `category_id` / `price` integer, `price` `minimum: 1` (D8, thay cho `exclusiveMinimum` dạng số không tương thích draft-04 đã bị loại ở audit). Ca exploratory giữ tiền tố `[EXP]` trên mọi `pm.test` (G-08); setup không 2xx thì ca phụ thuộc dùng `pm.test.skip` để ra **Blocked / N/A**, không tính Fail (G-04); hậu điều kiện so với `snapshotIds` chụp ngay trước hành động (G-02); tên fixture duy nhất sinh một lần ở pre-request, không dùng `{{$timestamp}}` trực tiếp trong body (G-01); teardown tách thành request riêng (G-05).
  - Tạo `postman/data/pool-a-search.json`: **10 dòng** cho các ca chỉ khác nhau ở giá trị `search` — `A-AI-006#1/#2`, `A-AI-023#1/#2`, `A-AI-052#1/#2`, `A-AI-053#1/#2` (payload đã sửa thành `%' --` sau review), `A-HUM-005#1/#2`. Cột `expectedCode` chấp nhận dạng `"200|400"` để biểu diễn nhánh “200 + `[]` hoặc 400 + ERRSCHEMA” của policy.
  - Kiểm chứng tĩnh (không chạy Newman): JSON parse hợp lệ; nạp bằng SDK `postman-collection` → 115 item, 100% URL dùng `{{baseUrl}}`; chạy thử thư viện helper + 5 test script tiêu biểu (`A-AI-059`, `001`, `013`, `008`, `054`) trong sandbox Node có `ajv@6` → schema compile và validate đúng.
  - Cảnh báo kỹ thuật đã ghi vào `description` từng request liên quan: Postman/Newman tự mã hoá query param nên 4 ca phụ thuộc byte thô — `A-AI-014 (2)` (`+`), `A-AI-025 (1)/(2)` (`%00`, `%0A`), `A-AI-026` (`%E0%A4%A`) — có thể bị gửi thành `%2B` / `%25...`; khi chạy thật phải đối chiếu bằng `curl` trước khi kết luận.
  - Quyết định giữ/sửa/loại: người dùng cung cấp MSSV `23120175` và AI đặt làm giá trị mặc định của biến collection `studentId`. Các quyết định còn lại (có tạo `Local.postman_environment.json` riêng hay không, cách xử lý 4 ca phụ thuộc encoding) vẫn chờ người dùng chốt.
  - Chưa chạy Newman, chưa điền `Actual` / `Pass/Fail`. Hai bước trước đó (hoàn tất nhãn audit `04b-audit.md` và chốt bộ ca `05-testcases-final.md`) chưa có mục nhật ký tương ứng — cần bổ sung để nhật ký đủ theo đề Mục 9.
  - File: `postman/EShop-HW06.postman_collection.json`, `postman/data/pool-a-search.json`, `hw06/AILOG.md`

---

## #10 — Pool A — Rà soát Not run / Partial và đồng bộ Excel

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:39
- **Prompt:**

```
Trong repo HW06, hãy rà soát các dòng Not run và Partial trong sheet Pool-A của HW06_TestCases.xlsx. Đối chiếu từng mã ca với Expected cuối trong hw06/pool-a/05-testcases-final.md.

Nếu có báo cáo Newman JSON bổ sung, hãy dùng scripts/sync_excel.py với cả báo cáo cũ lẫn báo cáo mới để cập nhật Actual Result và Pass/Fail. Với ca data-driven, kiểm tra đủ số dòng đã định trước khi đánh dấu Pass. Giữ Not run nếu chưa có bằng chứng và Partial nếu mới chạy một phần.

Sau khi cập nhật, liệt kê các mã ca đổi trạng thái, tổng kết Pool A và báo cáo nguồn dùng để xác nhận. Không suy diễn kết quả từ mã nguồn hoặc từ Expected
```

- **AI output:**
  - Chạy `scripts/sync_excel.py` với 4 báo cáo trong `reports/`. Không ca nào đổi trạng thái: 12 ca Not run (A-AI-050 đến 057, A-HUM-002 đến 005) chưa có bằng chứng, A-AI-023 vẫn Partial vì mới có dòng `#2` trên 2 dòng định trước.
  - Tổng kết lúc đó: 51 Pass, 3 Fail, 1 Observation, 1 Partial, 12 Not run.
  - File: `HW06_TestCases.xlsx` (ghi lại, giá trị không đổi)

---

## #11 — Pool A — Chạy Newman cho 12 ca Not run và A-AI-023

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:42
- **Prompt:**

```
bạn chạy 12 ca not run đi
```

- **AI output:**
  - Khởi động `backend/server.js` sạch, chạy Newman `00-Setup-Auth` + `Pool-A-Products` (không `-d`) rồi `Pool-A-Data-Driven-Search` với `-d postman/data/pool-a-search.json`. Reset DB bằng `git checkout -- backend/database.sqlite` trước mỗi lượt và sau cùng. Lần chạy đầu áp `-d` lên toàn bộ folder làm nhiễu DB nên bị loại, chuyển vào `reports/discarded/`.
  - Đồng bộ qua `sync_excel.py` với 6 báo cáo trên bản sao, chỉ chép 13 dòng cần cập nhật sang workbook thật để tránh lặp Actual Result ở các dòng khác.
  - Kết quả: Pass A-AI-050, 051, 057, A-HUM-004, 005. Fail A-AI-023, 052, 053, 054, 055, 056, A-HUM-002. Blocked A-HUM-003 (setup checkout trả 401).
  - Tổng kết: 56 Pass, 10 Fail, 1 Observation, 1 Blocked.
  - File: `HW06_TestCases.xlsx`, `reports/newman-run-pool-a-rerun.json`, `reports/newman-run-pool-a-rerun-data.json`

---

## #12 — Pool A — Ghi bug report và nhật ký AI

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:46
- **Prompt:**

```
hãy ghi nào bug report và sau đó hãy ghi lại log của nảy giờ
```

- **AI output:**
  - Thêm vào `bug-report.md` hai nhóm lỗi: SQLi trên `search` (A-AI-052 đến 055, A-HUM-003) và lỗi cú pháp SQL trả HTTP 500 `text/html` phản chiếu input (A-AI-023, 056, A-HUM-002). Cập nhật mục "Phạm vi lần chạy" theo số liệu mới.
  - GitHub Issue chưa được tạo nên bug report ghi "chưa tạo", không điền số issue giả. Cần người dùng tạo issue kèm ảnh chụp rồi bổ sung link.
  - Ghi mục #10 đến #12 vào nhật ký này. Prompt được chép nguyên văn.
  - File: `bug-report.md`, `hw06/AILOG.md`

---

## #13 — Pool A — Sửa A-HUM-003 Blocked

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:48
- **Prompt:**

```
hãy fix A-HUM-003: ca này vẫn Blocked vì bước setup checkout trả 401.
```

- **AI output:**
  - Nguyên nhân: `Local.postman_environment.json` có `adminToken` và `userToken` rỗng, che biến collection do SETUP-01/02 ghi, nên header là `Bearer ` rỗng và checkout trả 401. Đã xoá hai biến này khỏi environment.
  - Chạy lại `00-Setup-Auth` + `Pool-A-Products` trên DB seed sạch (reset sau đó). Setup checkout trả 200. A-HUM-003 chuyển Blocked sang Fail: dòng (1) trả 6 phần tử, dòng (2) trả 9 phần tử và lộ mã giảm giá. Trạng thái các ca khác không đổi khi đồng bộ thử.
  - Chỉ dòng A-HUM-003 được cập nhật trong workbook. Tổng: 56 Pass, 11 Fail, 1 Observation.
  - Lưu ý: các báo cáo trước đó dùng token rỗng cho request cần xác thực. Server không kiểm tra token ở `/api/products`, nên kết quả không đổi, nhưng bằng chứng "token user" của A-AI-032 và A-AI-046 trong các báo cáo cũ chưa thật sự dùng token.
  - File: `postman/Local.postman_environment.json`, `HW06_TestCases.xlsx`, `bug-report.md`, `reports/newman-run-pool-a-fixed-token.json`, `hw06/AILOG.md`

---

## #14 — Pool A — Ghi nhật ký và commit trước khi chạy lại

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:51
- **Prompt:**

```
ghi log trước rồi chạy lại đi
```

```
ghi log rồi commit sau đó mới chạy lại
```

- **AI output:**
  - Thứ tự theo yêu cầu: ghi mục nhật ký này, commit kết quả hiện tại, sau đó mới chạy lại toàn bộ Pool A với token thật.
  - Commit gồm workbook, `bug-report.md`, `hw06/AILOG.md`, environment đã sửa và các báo cáo Newman của hai lượt chạy gần nhất.
  - File: `hw06/AILOG.md`

---

## #15 — Pool A — Chạy lại toàn bộ với token thật

- **AI tool:** Antigravity (Claude Sonnet 5.5)
- **Date & time:** 2026-12-04 08:52
- **Prompt:**

```
ghi log rồi commit sau đó mới chạy lại
```

- **AI output:**
  - Đã commit `5a7ff2d` trước khi chạy lại. Chạy `00-Setup-Auth` + `Pool-A-Products` (121 request, 294 assertion, 27 fail) và `Pool-A-Data-Driven-Search` với `pool-a-search.json` (10 iteration, 30 request, 79 assertion, 7 fail), mỗi lượt trên DB seed sạch, reset sau đó. Token user/admin lần này là token thật.
  - Đồng bộ workbook chỉ từ hai báo cáo mới, nên Actual Result không còn dòng lặp. Không ca nào đổi trạng thái so với lần trước: 56 Pass, 11 Fail, 1 Observation.
  - File: `HW06_TestCases.xlsx`, `reports/newman-run-pool-a-full-token.json`, `reports/newman-run-pool-a-full-token-data.json`, `hw06/AILOG.md`

---

## #16 — Pool B — Trích xuất yêu cầu GET /api/orders/:id

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 11:07
- **Prompt:**

```
Tôi làm HW06 API Testing cho GET /api/orders/:id của EShop.

Tự đọc đúng các mục sau:
- `2026.HW06.API Testing_En.md`: Mục 6, bước 1.
- `api_specification.md`: phần mở đầu, §1.1, §1.2, dòng đầu Mục 4, §4.3, §4.5, §4.6,
  dòng đầu Mục 6 và §6.2 (chỉ §4.5 là đối tượng test; các mục còn lại để tạo fixture).
- `README.md`: Mục 1 (tài khoản mặc định), FR-08, FR-10, FR-11, Mục 9 (SEC-01..SEC-07).
KHÔNG đọc thư mục backend/ và file HW06-KE-HOACH.md (SUT là black-box).

Quan sát thật: trong backend/ chạy `node server.js` (DB tự seed lại), rồi dùng curl -i gọi đúng các request sau, không gọi thêm:
1. POST /api/login bằng test@eshop.com để lấy token
2. POST /api/checkout bằng token đó, body {"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}
3. GET /api/orders/<orderId vừa tạo> bằng token đó
Xong thì dừng server và chạy `git checkout -- backend/database.sqlite`.

Lập bảng: Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu.
Tách phạm vi endpoint và UI. Tài liệu không nêu status code, field hoặc hành vi thì ghi "chưa quy định".
Cuối bảng liệt kê câu hỏi cần xác minh. Chưa lập ma trận.
Lưu vào hw06/pool-b/01-requirements.md, kèm phần "Quan sát thật" ghi lệnh và response (che token thành <token>).
```

- **AI output:**
  - Lập bảng yêu cầu endpoint, UI và fixture, đánh dấu các điểm chưa quy định và ghi tám câu hỏi cần xác minh. Chưa lập ma trận.
  - Gửi đúng ba request login, checkout và GET chi tiết đơn hàng. Cả ba trả `200 OK`. Checkout tạo đơn `1`. GET trả trạng thái `pending` và tổng tiền `200000`, trùng giá trị gửi lúc checkout. Lượt chạy chưa xác minh cách backend tính tổng từ giỏ hàng.
  - Lưu lệnh và phản hồi HTTP với JWT đã che thành `<token>`. Dừng server và khôi phục `backend/database.sqlite`.
  - File: `hw06/pool-b/01-requirements.md`

---

## #17 — Pool B — Lập ma trận kiểm thử GET /api/orders/:id

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 11:21
- **Prompt:**

```
Đọc hw06/pool-b/01-requirements.md (tôi đã duyệt, sửa và trả lời các câu hỏi xác minh ở cuối file)
và hw06/test-oracle-policy.md.

Lập ma trận kiểm thử cho GET /api/orders/:id, phủ 4 nhóm:
1. Domain partitions & giá trị biên cho mọi tham số (path/query/body/header).
2. State transitions (FR-10 nếu áp dụng; nếu endpoint không có state machine thì dùng Data State).
3. Security, đối chiếu từng mục SEC-01..SEC-07.
4. Schema validation theo test-oracle-policy.

Expected status chỉ lấy theo test-oracle-policy. FR/SEC không áp dụng thì ghi lý do;
điểm chưa rõ ghi "cần xác minh" hoặc "exploratory". Liệt kê fixture cần có. Chưa viết test case.
Lưu vào hw06/pool-b/02-matrix.md.
```

- **AI output:**
  - Lập ma trận cho bốn nhóm, gồm phân hoạch path/query/body/header, năm Data State, SEC-01 đến SEC-07 và schema thành công/lỗi. Liệt kê fixture và điều kiện Blocked. Chưa viết test case.
  - Ma trận dùng `400` theo policy cho input sai đã xác định, dù D1 chấp nhận thêm `404`. Status thành công của GET chi tiết cần xác minh vì policy hiện chỉ ghi `200` cho GET danh sách, còn D4–D5 chốt `200` cho GET chi tiết.
  - File: `hw06/pool-b/02-matrix.md`

---

## #18 — Pool B — Sinh test case GET /api/orders/:id

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 11:50
- **Prompt:**

```
Đọc hw06/pool-b/02-matrix.md (tôi đã duyệt và sửa) và hw06/test-oracle-policy.md.

Sinh ít nhất 35 test case khác nhau cho GET /api/orders/:id, ID B-AI-001, B-AI-002...,
chia 4 nhóm: Domain/BVA, State Transitions/Data State, Security, Schema.
Cột: ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body |
Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận.
Gộp ca trùng mục đích; giữ nhãn "chưa quy định"/"exploratory"; để trống Actual và Pass/Fail.
Cuối file thêm bảng traceability: hàng ma trận → các ID.
Lưu vào hw06/pool-b/03-testcases-ai.md.
```

- **AI output:**
  - Sinh 40 ca từ `B-AI-001` đến `B-AI-040`: 17 Domain/BVA, 6 State Transitions/Data State, 13 Security và 4 Schema. Đối chiếu 53 hàng ma trận trong bảng truy vết.
  - Dùng oracle Pool B theo ma trận đã duyệt và schema lỗi của policy. Giữ nhãn exploratory, quy tắc BLOCKED và dùng đầu vào sai định dạng vô hại cho kiểm phòng vệ SEC-05. Chưa thực thi, để trống Actual và Pass/Fail.
  - File: `hw06/pool-b/03-testcases-ai.md`

---

## #19 — Pool B — Rà soát test case GET /api/orders/:id

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 11:55
- **Prompt:**

```
Đọc lại các mục tài liệu ở Prompt 1 (vẫn không đọc backend/ và HW06-KE-HOACH.md),
hw06/test-oracle-policy.md, hw06/pool-b/02-matrix.md và hw06/pool-b/03-testcases-ai.md.

Với từng ID, chỉ ra: expected thiếu căn cứ hoặc bịa status code, thiếu fixture/setup,
ca trùng mục đích, assertion chưa đủ (nhất là schema và hậu điều kiện).
Đề xuất sửa kèm lý do và nguồn (file + mục). Giữ nguyên ID, không sửa file 03.
Không gắn nhãn VALID/INVALID/INCOMPLETE, tôi tự chốt.
Lưu vào hw06/pool-b/04-review-ai.md.
```

- **AI output:**
  - Rà soát đủ 40 ID, nêu căn cứ oracle, fixture cần xác nhận, mục tiêu trùng hoặc dùng chung bằng chứng và đề xuất bổ sung assertion kèm nguồn theo file và mục.
  - Chỉ ra khác biệt status giữa ma trận và policy, nguy cơ dùng chính GET đang chấm để xác nhận fixture, cùng các giới hạn phủ trong truy vết bảo mật. Giữ nguyên ID và file 03. Chưa phân loại hoặc chạy ca.
  - File: `hw06/pool-b/04-review-ai.md`

---

## #20 — Pool B — Chuyển bộ ca cuối sang Postman

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 13:17
- **Prompt:**

```
Đọc hw06/pool-b/05-testcases-final.md (bộ ca cuối đã audit, gồm B-AI đã sửa và B-HUM)
và hw06/test-oracle-policy.md.

Thêm folder "Pool-B-Order-Detail" vào postman/EShop-HW06.postman_collection.json:
- Mỗi ca một request, tên "<ID> — <mô tả ngắn>", giữ đúng expected cuối.
- Dùng {{baseUrl}} và token do folder 00-Setup-Auth lưu; không sửa pre-request script cấp collection.
- Test script: status code, business assertion, JSON Schema bằng Ajv theo test-oracle-policy.
- Ca lặp theo input: tạo postman/data/pool-b-order-ids.json (caseId, idValue, tokenVar, expectedCode, note).
Không chạy Newman, không điền Actual/Pass/Fail.
```

- **AI output:**
  - Thêm 43 request vào folder `Pool-B-Order-Detail` và 49 dòng dữ liệu cho các biến thể lặp. Thêm assertion status, nghiệp vụ, hậu điều kiện và JSON Schema bằng Ajv.
  - Dùng lại token User A và Admin từ `00-Setup-Auth`, thiết lập fixture User B trong Pool B và xóa cache đơn Pool B khi đăng nhập lại. Giữ nguyên pre-request script cấp collection.
  - Collection chưa tự động hóa `B-HUM-001`–`005`. `B-AI-033` dùng markup vô hại với cùng oracle HTTP/JSON.
  - Kiểm tra với response giả lập. Chưa chạy Newman hoặc điền Actual/Pass/Fail.
  - File: `postman/EShop-HW06.postman_collection.json`, `postman/data/pool-b-order-ids.json`

---

## #21 — Pool B — Chạy lại Newman đối chiếu kết quả của GPT

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-04 13:51
- **Prompt:**

```
hãy chạy lại tất cả các test case của pool b, gpt chạy rồi nhưng chưa tin tưởng
```

- **AI output:**
  - Khởi động `backend/server.js` sạch (reset DB trước và sau khi chạy), chạy lại `00-Setup-Auth` + `Pool-B-Order-Detail` bằng Newman và đối chiếu trực tiếp với `reports/newman-run-pool-b.json`.
  - Xác nhận kết quả khớp 100% với lượt chạy của GPT: 45 item, 166 request, 246 assertion, 33 assertion fail (trùng khớp từng lỗi).
  - Chỉ ra phần còn thiếu trong collection của GPT: 5 ca `Not run` (`B-HUM-001`–`005` chưa có request trong collection), 1 ca `Blocked` (`B-AI-029` thiếu `poolBExpiredJwt`) và 1 nhánh bị skip ở `B-AI-028` (thiếu `poolBInvalidSignatureJwt`).
  - File: không sửa file trong repo (chỉ chạy đối chiếu tạm).

---

## #22 — Pool B — Bổ sung B-HUM-001..005, fix JWT fixture và chạy full 48/48 ca

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-04 13:55
- **Prompt:**

```
tại sao chưa thêm test case đó vào
```

```
oke
```

```
ok
```

- **AI output:**
  - Bổ sung 5 request `B-HUM-001`–`005` (SQLi path param, UNION SELECT bảng `users`, đọc đơn A/B không token, giả mạo `user_id` trên `orderBId`, JWT `alg:none` và đổi payload giữ chữ ký A) vào `Pool-B-Order-Detail`; tự dựng `poolBInvalidSignatureJwt` (`B-AI-028`) và `poolBExpiredJwt` (`B-AI-029`) trong pre-request script của folder.
  - Chạy lại toàn bộ 48/48 ca Pool B bằng `npx newman` + `htmlextra` trên DB seed sạch (50 item gồm 2 setup + 48 ca, 208 request, 280 assertion, 49 fail, 0 skip); tắt server và reset `backend/database.sqlite`.
  - Kết quả mới: `B-HUM-001` và `B-HUM-002` **Pass** (truy vấn tham số hóa chặn SQLi, trả `404` JSON và 2 đơn giữ nguyên); `B-AI-028` đủ 2/2 nhánh **Fail**; `B-AI-029` (`Blocked` → **Fail**), `B-HUM-003`, `B-HUM-004`, `B-HUM-005` (`Not run` → **Fail**, đều trả `200` thay vì `401`/`403`/`404`).
  - Tổng kết Pool B trong Excel: **21 Pass, 13 Fail, 14 Observation, 0 Blocked, 0 Not run**. Cập nhật `bug-report.md` (gộp các ca thiếu auth/IDOR mới vào `#254`), xuất lại `newman-report-pool-b.html` & `newman-run-pool-b.json`, commit và push (`c86f611`).
  - File: `postman/EShop-HW06.postman_collection.json`, `HW06_TestCases.xlsx`, `bug-report.md`, `reports/newman-report-pool-b.html`, `reports/newman-run-pool-b.json`, `hw06/AILOG.md`

---

## #23 — Pool C — Trích xuất yêu cầu PUT /api/admin/orders/:id/status

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 14:22
- **Prompt:**

```
Tôi làm HW06 API Testing cho PUT /api/admin/orders/:id/status của EShop.

Tự đọc đúng các mục sau:
- `2026.HW06.API Testing_En.md`: Mục 6, bước 1.
- `api_specification.md`: phần mở đầu, §1.2, §4.3, §4.5, dòng đầu Mục 6, §6.2
  (đối tượng test là PUT .../status; các mục còn lại để tạo fixture và kiểm tra hậu điều kiện).
- `README.md`: Mục 1 (tài khoản mặc định), FR-10, FR-12, FR-18, Mục 9 (SEC-01..SEC-07).
KHÔNG đọc thư mục backend/ và file HW06-KE-HOACH.md (SUT là black-box).

Quan sát thật: trong backend/ chạy `node server.js` (DB tự seed lại), rồi dùng curl -i gọi đúng các request sau, không gọi thêm:
1. POST /api/login bằng admin@eshop.com và bằng test@eshop.com để lấy 2 token
2. POST /api/checkout bằng token user, body {"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}
3. GET /api/admin/orders bằng token admin
4. PUT /api/admin/orders/<orderId>/status bằng token admin, body {"status":"confirmed"}
5. GET /api/orders/<orderId> bằng token user
Xong thì dừng server và chạy `git checkout -- backend/database.sqlite`.

Lập bảng: Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu.
Tách phạm vi endpoint và UI. Tài liệu không nêu status code, field hoặc hành vi thì ghi "chưa quy định".
Cuối bảng liệt kê câu hỏi cần xác minh. Chưa lập ma trận.
Lưu vào hw06/pool-c/01-requirements.md, kèm phần "Quan sát thật" ghi lệnh và response (che token thành <token>).
```

- **AI output:**
  - Lập bảng yêu cầu endpoint, UI và fixture, đánh dấu các điểm chưa quy định và ghi bảy câu hỏi cần xác minh. Chưa lập ma trận.
  - Gửi đúng sáu request, gồm hai lần đăng nhập. Cả sáu trả `200 OK`. GET danh sách Admin cho thấy đơn `1` ở `pending`. PUT trả `{"message":"Order status updated"}`, và GET của User xác nhận cùng đơn ở `confirmed`.
  - Lưu lệnh và response HTTP với JWT và mật khẩu đã che. Dừng server và khôi phục `backend/database.sqlite`.
  - File: `hw06/pool-c/01-requirements.md`

---

## #24 — Pool C — Lập ma trận kiểm thử PUT /api/admin/orders/:id/status

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 14:31
- **Prompt:**

```
Đọc hw06/pool-c/01-requirements.md (tôi đã duyệt, sửa và trả lời các câu hỏi xác minh ở cuối file)
và hw06/test-oracle-policy.md.

Lập ma trận kiểm thử cho PUT /api/admin/orders/:id/status, phủ 4 nhóm:
1. Domain partitions & giá trị biên cho mọi tham số (path/query/body/header).
2. State transitions (FR-10 nếu áp dụng; nếu endpoint không có state machine thì dùng Data State).
3. Security, đối chiếu từng mục SEC-01..SEC-07.
4. Schema validation theo test-oracle-policy.

Expected status chỉ lấy theo test-oracle-policy. FR/SEC không áp dụng thì ghi lý do;
điểm chưa rõ ghi "cần xác minh" hoặc "exploratory". Liệt kê fixture cần có. Chưa viết test case.
Lưu vào hw06/pool-c/02-matrix.md.
```

- **AI output:**
  - Lập ma trận với 16 hàng phân hoạch và giá trị biên, 25 cặp trạng thái (5 hợp lệ, 14 không hợp lệ, 6 exploratory), SEC-01 đến SEC-07, schema và 6 fixture.
  - Dùng `400` theo policy cho ID sai định dạng và ghi rõ D1 chấp nhận thêm `404`. Giữ nhãn exploratory cho gửi lại trạng thái hiện tại và Admin hủy đơn ở `shipping`. Chưa viết test case.
  - File: `hw06/pool-c/02-matrix.md`

---

## #25 — Pool C — Chốt câu hỏi xác minh D1–D7 và đồng bộ quy ước ID sai định dạng

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-04 14:31
- **Prompt:**

```
trả lời các câu hỏi của pool c
Câu hỏi cần xác minh





:id chấp nhận cú pháp và miền giá trị nào? Status code và JSON lỗi là gì khi ID sai định dạng hoặc đơn không tồn tại?



status có bắt buộc là chuỗi enum khớp chính xác không? Endpoint xử lý ra sao với giá trị thiếu, null, sai kiểu, dư khoảng trắng, body sai cú pháp hoặc field thừa?



Hợp đồng thành công và lỗi của PUT là gì? Có chốt status code, media type, trường message hay error và cấu trúc phản hồi không?



Phản hồi khi thiếu JWT, JWT không hợp lệ và JWT của User khác nhau thế nào? Có xác nhận đơn không đổi sau khi từ chối không?



Admin có được hủy từ shipping không? Gửi cùng trạng thái hiện tại, kể cả delivered hoặc canceled, là thành công không đổi hay là chuyển đổi không hợp lệ?



Sau PUT thành công, các trường nào của đơn phải giữ nguyên ngoài status? Có trường thời điểm cập nhật được công bố không?



Bước setup chuẩn cần khẳng định những trường nào từ checkout, GET Admin và GET chi tiết để biết fixture đã được tạo và chuyển đúng trạng thái?
```

```
Với ID sai định dạng, cột expected dùng 400 theo policy. Ma trận ghi rõ D1 chấp nhận thêm 404 và đánh dấu điểm này cần xác minh.
```

- **AI output:**
  - Bổ sung mục `Quyết định xác minh (D1–D7)` vào cuối `hw06/pool-c/01-requirements.md` căn cứ `hw06/test-oracle-policy.md`, `api_specification.md` §6.2 và `README.md` FR-10/FR-12/FR-18/SEC-02..05.
  - Theo quyết định của người dùng, cập nhật đồng bộ D1 trong `01-requirements.md` và các dòng `DP-03`, `DP-04` trong `02-matrix.md`: cột expected dùng `400` theo policy, ghi rõ D1 chấp nhận thêm `404` và đánh dấu **cần xác minh** nếu thực tế trả `404`.
  - File: `hw06/pool-c/01-requirements.md`, `hw06/pool-c/02-matrix.md`, `hw06/AILOG.md`

---

## #26 — Pool C — Sinh test case PUT /api/admin/orders/:id/status

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 14:56
- **Prompt:**

```
Đọc hw06/pool-c/02-matrix.md (tôi đã duyệt và sửa) và hw06/test-oracle-policy.md.

Sinh ít nhất 35 test case khác nhau cho PUT /api/admin/orders/:id/status, ID C-AI-001, C-AI-002...,
chia 4 nhóm: Domain/BVA, State Transitions/Data State, Security, Schema.
Cột: ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body |
Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận.
Gộp ca trùng mục đích; giữ nhãn "chưa quy định"/"exploratory"; để trống Actual và Pass/Fail.
Cuối file thêm bảng traceability: hàng ma trận → các ID.
Lưu vào hw06/pool-c/03-testcases-ai.md.
```

- **AI output:**
  - Sinh 55 ca từ `C-AI-001` đến `C-AI-055`, gồm 20 Domain/BVA, 25 State Transitions/Data State, 8 Security và 2 Schema. Mỗi cặp trạng thái có một đơn riêng. Bảng truy vết đối chiếu 41 hàng ma trận.
  - Giữ nhãn exploratory và chưa quy định. Ghi giới hạn của SEC-05 với đầu vào sai vô hại và quy tắc dùng mẫu JWT kiểm thử đã cấp. Chưa chạy ca, để trống Actual và Pass/Fail.
  - File: `hw06/pool-c/03-testcases-ai.md`

---

## #27 — Pool C — Rà soát test case PUT /api/admin/orders/:id/status

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 15:01
- **Prompt:**

```
Đọc lại các mục tài liệu ở Prompt 1 (vẫn không đọc backend/ và HW06-KE-HOACH.md),
hw06/test-oracle-policy.md, hw06/pool-c/02-matrix.md và hw06/pool-c/03-testcases-ai.md.

Với từng ID, chỉ ra: expected thiếu căn cứ hoặc bịa status code, thiếu fixture/setup,
ca trùng mục đích, assertion chưa đủ (nhất là schema và hậu điều kiện).
Đề xuất sửa kèm lý do và nguồn (file + mục). Giữ nguyên ID, không sửa file 03.
Không gắn nhãn VALID/INVALID/INCOMPLETE, tôi tự chốt.
Lưu vào hw06/pool-c/04-review-ai.md.
```

- **AI output:**
  - Rà soát 55 ID theo căn cứ expected, fixture/setup, mục đích trùng và assertion còn thiếu. Mỗi đề xuất có nguồn theo file và mục.
  - Nêu chênh lệch `400/404` cho ID sai định dạng, fixture biên ID `1` và User B, cách dùng chung response để kiểm schema và hậu điều kiện. Giữ nguyên file 03 và không gắn nhãn.
  - File: `hw06/pool-c/04-review-ai.md`

---

## #28 — Pool C — Chuyển bộ ca cuối sang Postman

- **AI tool:** Codex (GPT-6)
- **Date & time:** 2026-12-04 15:15
- **Prompt:**

```
Đọc hw06/pool-c/05-testcases-final.md (bộ ca cuối đã audit, gồm C-AI đã sửa và C-HUM)
và hw06/test-oracle-policy.md.

Thêm folder "Pool-C-Admin-Order-Status" vào postman/EShop-HW06.postman_collection.json:
- Mỗi ca một request, tên "<ID> — <mô tả ngắn>", giữ đúng expected cuối.
- Dùng {{baseUrl}} và token do folder 00-Setup-Auth lưu; không sửa pre-request script cấp collection.
- Test script: status code, business assertion, JSON Schema bằng Ajv theo test-oracle-policy.
- Ca lặp theo input: tạo postman/data/pool-c-transitions.json (caseId, from, to, setupPath, expectedCode,
  expectedFinalStatus). Mỗi iteration: checkout đơn mới → đi theo setupPath về trạng thái from
  (assert từng bước) → PUT status = to → đọc lại đơn, assert status = expectedFinalStatus.
Không chạy Newman, không điền Actual/Pass/Fail.
```

- **AI output:**
  - Thêm 58 mục Postman và 25 dòng transition FR-10. Mỗi iteration checkout đơn mới, xác nhận từng bước setup, chấm PUT và đọc lại hậu điều kiện.
  - Dùng token từ `00-Setup-Auth`, giữ nguyên pre-request script cấp collection và dùng Ajv kiểm schema. `C-HUM-001`–`004` nằm ngoài phần tự động hóa. `C-AI-048/049` dùng fixture JWT đã cấp và đánh Blocked khi thiếu mẫu.
  - Kiểm tra bằng response giả lập. Chưa chạy Newman hoặc điền Actual/Pass/Fail.
  - File: `postman/EShop-HW06.postman_collection.json`, `postman/data/pool-c-transitions.json`

---

## #29 — Bước 8 — Chạy toàn bộ 3 Pool, hoàn tất Test Summary, Mock Server và Monitor

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-04 16:01
- **Prompt:**

```
làm bước 8
Bước 8. Chạy toàn bộ và hoàn thiện tính năng Postman





Khởi động lại server sạch, chạy cả collection một lượt và xuất reports/newman-report-all.html (host localhost:3000). Đây là Newman report chính để nộp.



Mock Server + Monitor: tạo Postman Mock Server từ các Saved Example, rồi cấu hình Postman Monitor chạy định kỳ trên Mock Server (Monitor trên cloud không gọi được localhost). Ghi rõ trong báo cáo: Monitor chỉ kiểm tra contract/schema của các example, không kiểm thử SUT thật, và không tính vào số ca pass/fail.



Lập danh sách tính năng Postman đã dùng cho báo cáo: Workspace, Collection + Folders, Environment & Variables, Pre-request Script cấp collection, Test Scripts + JSON Schema (Ajv), Request Chaining, Data-driven (Collection Runner + data file), Saved Examples, Mock Server, Monitor, Newman CLI + htmlextra.



Hoàn tất sheet Test Summary trong Excel.
```

```
bạn tạo mock sever trên postman giúp tôi đi
```

```
ok
```

- **AI output:**
  - Khởi động `backend/server.js` sạch, chạy toàn bộ 4 folder (`00-Setup-Auth`, `Pool-A-Products`, `Pool-B-Order-Detail`, `Pool-C-Admin-Order-Status`) trong một lượt và xuất `reports/newman-report-all.html` (4.8 MB): **231 items, 880 HTTP requests, 1,062 assertions** (137 fail), **100% host `localhost:3000`**; tắt server và reset `backend/database.sqlite`.
  - Tạo sheet `Test Summary` (tab đầu tiên) trong `HW06_TestCases.xlsx`: tổng **178 ca** (`156 AI` + `22 HUM`; Audit: 89 VALID, 51 INCOMPLETE, 16 INVALID; Thực thi: **105 Pass, 40 Fail, 30 Observation `[EXP]`, 3 Blocked, 0 Not run**; 12 GitHub Issues `#247`–`#258`).
  - Lập `hw06/postman-features.md` liệt kê đủ 11 tính năng Postman, 13 Saved Examples trên 3 Pool, và ghi rõ phạm vi: Monitor chỉ kiểm tra contract/schema của Saved Examples, không kiểm thử SUT thật và không tính vào Pass/Fail.
  - Dùng Computer Use tạo Postman Mock Server `EShop HW06 Mock Server` (`https://d3467df6-d321-4e63-919c-92661b32391c.mock.pstmn.io`, đã kiểm `GET /api/products` trả HTTP 200) và Postman Monitor trên `Toàn Huỳnh's Workspace`, lưu ảnh bằng chứng `reports/postman-mock-server.png` và `reports/postman-monitor.png`, commit và push (`3722d65`, `a3ff63a`).
  - File: `HW06_TestCases.xlsx`, `hw06/postman-features.md`, `reports/newman-report-all.html`, `reports/postman-mock-server.png`, `reports/postman-monitor.png`, `hw06/AILOG.md`

---

## #30 — Bước 9 — Tích hợp CI/CD (GitHub Actions) và lập báo cáo CI/CD

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-05 11:40
- **Prompt:**

```
hãy tạo cicd trong nhánh này như yêu cầu trong @"2026.HW06.API Testing_En.md"
```

```
log lại prompt này
```

```
bạn đã chụp màn hình lưu vào báo cáo chưa
```

- **AI output:**
  - Tạo workflow `.github/workflows/api-tests.yml` trên nhánh `hw06/toanhuynh`: cài đặt `backend` (`npm ci`), khởi động `node server.js`, đợi `http://localhost:3000/api/products`, chạy toàn bộ 3 Pool bằng Newman với `--env-var "studentId=23120175"`, và upload Newman HTML/JSON report làm artifact `newman-api-test-report` với `if: always()`.
  - Commit và push lên `hw06/toanhuynh` (`01928ac`, giữ nguyên 100% SUT gốc) để tạo lượt chạy Baseline trên GitHub Actions: Run `#47480052061` (`failure`, 880 requests, 1,062 assertions, 137 failed — khớp báo cáo local).
  - Tạo nhánh demo riêng `ci-demo` (không sửa SUT trên `hw06/toanhuynh` và không đổi bất kỳ assertion nào trong collection) với 2 commit mẫu:
    - **Commit 1 — All-Passing (`77e9610`)**: vá các bug thật của `backend/server.js` trên 3 API → GitHub Actions Run `#47480261045` đạt **`success`** (882 requests, **1,066 / 1,066 assertions PASS, 0 failed**).
    - **Commit 2 — Exactly 1 Failing (`674d809`)**: đưa vào đúng 1 regression ở `POST /api/checkout` (`shipping_address` trả `null`, tương ứng Issue `#253`) → GitHub Actions Run `#47480363045` **`failure`** với **đúng 1 ca fail (`B-HUM-007`)** (1,065 PASS / 1 failed).
  - Quay về nhánh `hw06/toanhuynh`, viết báo cáo `hw06/cicd-report.md`, chụp màn hình trực tiếp cả 3 trang GitHub Actions Run (`reports/ci-run-pass.png`, `reports/ci-run-fail.png`, `reports/ci-run-baseline.png`) và nhúng đầy đủ vào báo cáo, commit và push.
  - File: `.github/workflows/api-tests.yml`, `hw06/cicd-report.md`, `reports/ci-run-pass.png`, `reports/ci-run-fail.png`, `reports/ci-run-baseline.png`, `hw06/AILOG.md` (và `backend/server.js` chỉ trên nhánh `ci-demo`)

---

## #31 — Bước 11 — Rà soát hạng mục còn thiếu, viết Main Report và README nộp bài

- **AI tool:** Antigravity (Gemini 4 Neon)
- **Date & time:** 2026-12-05 14:35
- **Prompt:**

```
còn thiếu gì không
```

```
viết Main Report, README
```

```
log prompt này và commit
```

- **AI output:**
  - Rà soát tiến độ theo Mục 14 đề bài và kế hoạch Bước 9–12: xác nhận phần CI/CD (Bước 9) đã đủ 100%, liệt kê các hạng mục bắt buộc còn lại cho Bước 11–12.
  - Đối chiếu số liệu trực tiếp từ sheet `Test Summary` của `HW06_TestCases.xlsx` (178 ca = 156 AI + 22 HUM; Audit: 89 VALID, 51 INCOMPLETE, 16 INVALID; Thực thi: 105 Pass, 40 Fail, 30 Observation `[EXP]`, 3 Blocked, 0 Not run; 12 GitHub Issues `#247`–`#258`) và `hw06/test-generator/test-generator-pseudocode.md`.
  - Tạo `hw06/HW06_Report.md` (Main Report đầy đủ 9 mục: thông tin chung, quy trình 7 bước & Test Oracle Policy, bảng Test Summary, chi tiết 3 Pool, bằng chứng Anti-AI-Cheat & 11 tính năng Postman, CI/CD, 12 bug thật, thiết kế AI Test-Generator kèm sơ đồ tự vẽ Excalidraw, khai báo AI & liên kết phụ lục).
  - Tạo `hw06/README.md` (link repo Public `hw06/toanhuynh` & `ci-demo`, 3 link GitHub Actions runs, bảng tự chấm điểm 4 tiêu chí, bảng Test Summary, danh mục tài liệu nộp và lệnh chạy Newman).
  - File: `hw06/HW06_Report.md`, `hw06/README.md`, `hw06/AILOG.md`

---

<!--
MẪU MỤC MỚI (chèn ngay phía trên khối comment này, đánh số tăng dần)

## #NN — <Tên bước ngắn gọn, ví dụ: Pool A — Trích xuất đặc tả GET /api/products>

- **AI tool:** <Tên công cụ AI> (<Tên model>)
- **Date & time:** <YYYY-MM-DD HH:MM>   (lấy bằng: date "+%Y-%m-%d %H:%M")
- **Prompt:**

```
<nguyên văn tin nhắn, không sửa, không tóm tắt>
```

- **AI output:**
  - <đã làm gì, phát hiện gì; số liệu chính>
  - <quyết định giữ / sửa / loại của người dùng sau khi đối chiếu đặc tả>
  - <phát hiện ngoài phạm vi hoặc điều cần xác minh thêm, nếu có>
  - File: <đường dẫn tương đối các file đã tạo/sửa>

---
-->
