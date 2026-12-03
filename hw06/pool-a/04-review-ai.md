# Pool A — `GET /api/products`: AI tự review test case

> Đối tượng review: `hw06/pool-a/03-testcases-ai.md` (A-AI-001..065, commit `6b1a960`). **Không sửa file 03**, giữ nguyên ID.
> Căn cứ đối chiếu: `2026.HW06.API Testing_En.md` Mục 6 bước 1; `api_specification.md` phần mở đầu, §3.1, §3.3; `README.md` Mục 1, FR-05, FR-12, Mục 9; `hw06/test-oracle-policy.md`; `hw06/pool-a/01-requirements.md` §6 (D1..D11); `hw06/pool-a/02-matrix.md`.
> Không đọc `backend/` và `HW06-KE-HOACH.md`. **Không gắn nhãn VALID / INVALID / INCOMPLETE** — người dùng tự chốt.

## 0. Cách đọc

**Loại vấn đề:**

| Mã | Nghĩa |
| --- | --- |
| `CC` | Expected thiếu căn cứ, hoặc status code / ngưỡng không có trong tài liệu |
| `FX` | Thiếu fixture / setup / teardown, hoặc phụ thuộc thứ tự chạy |
| `TR` | Trùng mục đích với ca khác |
| `AS` | Assertion chưa đủ (đặc biệt schema và hậu điều kiện), hoặc không phát hiện được lỗi mà ca nhắm tới |
| `NH` | Nhãn (Chắc chắn / Cần xác minh / Exploratory) không khớp căn cứ |

**Mức:** **Cao** — expected sai hoặc ca không phát hiện được lỗi nó nhắm tới. **TB** — ca chạy được nhưng dễ cho kết quả sai (false pass/fail) hoặc thiếu căn cứ. **Thấp** — cải thiện, không đổi kết luận.

## 1. Vấn đề chung (áp cho nhiều ID)

| Mã | Vấn đề | Đề xuất sửa | Lý do & nguồn | ID bị ảnh hưởng |
| --- | --- | --- | --- | --- |
| G-01 (`FX`, Cao) | Body dùng `{{$timestamp}}` trực tiếp. Trong Postman, biến động sinh giá trị mới **mỗi lần** được tham chiếu, nên tên gửi trong `POST`/`PUT` và tên dùng để `search` / so sánh ở bước sau sẽ không khớp. | Sinh tên một lần trong pre-request script (`pm.collectionVariables.set('productName', 'HW06 Fixture ' + Date.now())`), body và các bước sau dùng `{{productName}}`. | Hành vi biến động của Postman (công cụ chạy theo Mục 6 bước 4 của đề). Ca hậu điều kiện cần cùng một tên: D10 (`01` §6). | 041, 043, 045, 046, 064 |
| G-02 (`AS`, TB) | Hậu điều kiện ghi cứng `idSet = SEED`. Nếu một fixture ở ca trước không được dọn (teardown lỗi), các ca này fail dù SUT đúng. | Chụp `idSet` (và nội dung) **ngay trước** hành động, so "không đổi" với snapshot đó thay vì với `SEED`. | D11 viết "danh sách `GET /api/products` không đổi"; policy, "Điểm tài liệu không quy định": "dữ liệu không bị đổi sai" — cả hai nói về **không đổi**, không nói về bằng seed. | 039, 045, 046, 055 |
| G-03 (`AS`, TB) | `SAFE` và kiểm tra chung cấp collection yêu cầu "body parse được JSON", nhưng `HEAD` (và thường cả `OPTIONS`) không có body → fail chắc chắn, không phải lỗi SUT. | Miễn kiểm tra body/JSON cho `HEAD`, `OPTIONS`; chỉ giữ "không 5xx". | Policy, "Điểm tài liệu không quy định" định nghĩa SAFE cho response có body; RFC 9110 §9.3.2 (HEAD không có content). | 039, kiểm tra chung |
| G-04 (`CC`, Thấp) | Bước setup ghi `2xx` cho `POST/PUT/DELETE /api/products` (admin). Policy không có dòng cho ghi thành công của products; §3.3 không nêu status. | Ghi rõ đây là **điều kiện tiên quyết**, không phải assertion của ca: setup không 2xx → ca **Blocked**, không tính Fail. | Policy, bảng Status code (không có dòng tương ứng); D11: ghi dữ liệu chỉ là phụ trợ. | 041, 043, 044, 047, 022, 051, 064 |
| G-05 (`FX`, TB) | F-01 (DB sạch) cần dừng / khởi động lại server và `git checkout -- backend/database.sqlite`; Newman không làm được việc này. | Đưa F-01 thành bước ngoài collection (script trước/sau khi chạy Newman, hoặc step trong CI). Ghi rõ ở 047 và §5 của file 03. | `02-matrix.md` §5 F-01; `01-requirements.md` §4.4. | 047, 048, toàn bộ |
| G-06 (`AS`, Cao) | Hậu điều kiện "không tạo được sản phẩm" kiểm bằng `search=<tiền tố>` (`HW06 Unauth`, `HW06 User`). Nếu SUT so khớp chính xác (exact match), kết quả luôn `[]` → ca pass dù sản phẩm đã bị tạo. Phụ thuộc D3 chưa xác nhận. | `search` bằng **nguyên tên** đã lưu (G-01), và/hoặc dựa vào so sánh danh sách đầy đủ với snapshot (G-02). | D3: substring chỉ là "kỳ vọng chuẩn cần xác nhận khi chạy". | 045, 046 |
| G-07 (`AS`, TB) | Schema chỉ được kiểm trên dữ liệu seed (059–061) và kết quả tìm kiếm (063). Phần tử **mới tạo** qua §3.3 không được kiểm kiểu (trừ 064 kiểm `null`). | Thêm kiểm tra SV-03/SV-04 (đủ 6 field, đúng kiểu, `price` integer > 0) cho phần tử `productId` trong 041 và 043. | D1 (schema áp cho "mỗi phần tử"); D8; HW06 Mục 6 bước 1: "response shape exactly matches the spec". | 041, 043 |
| G-08 (`CC`, TB) | Ca exploratory dùng chung kiểm tra cấp collection (`ERRSCHEMA`, "là JSON"). Khi fail, Newman report không phân biệt với ca chắc chắn → dễ tính nhầm vào thống kê bug. | Đặt tiền tố tên test (ví dụ `[EXP]`, `[D3]`) để lọc khi tổng hợp. | Policy, "Điểm tài liệu không quy định": không đưa ca exploratory vào thống kê bug nếu không có căn cứ FR/SEC. | Mọi ca Exploratory |
| G-09 (`TR`, Thấp) | Nhiều ca dùng cùng một request `GET /api/products` không tham số, chỉ khác assertion (001, 040 lần 1, 049 dòng 1, 058, 059, 060, 061, 062, 065). Không trùng mục đích, nhưng người chấm có thể coi là chia nhỏ để đủ số lượng. | Hoặc giữ tách (mỗi ca một mục đích kiểm), hoặc gộp thành một request nhiều `pm.test` và đếm theo assertion. Ghi rõ lựa chọn trong báo cáo. | HW06 Mục 6 bước 1: "≥ 35" test case; yêu cầu prompt: "Gộp ca trùng mục đích". | Như cột trái |

## 2. Review từng ID

| ID | Loại · Mức | Vấn đề | Đề xuất sửa | Lý do & nguồn |
| --- | --- | --- | --- | --- |
| A-AI-001 | `FX` · Thấp | Là baseline cho 032, 033 (so nội dung) và 057 (so thời gian) → các ca đó phụ thuộc thứ tự chạy và kết quả của 001. Bản thân căn cứ và assertion của 001 đủ. | Xem đề xuất ở 032, 033, 057. | D2, D6, D7; policy dòng GET danh sách. |
| A-AI-002 | — | Không phát hiện vấn đề. Nguyên tên khớp id 1 với mọi kiểu so khớp. | — | §3.1; FR-05. |
| A-AI-003 | — | Không phát hiện vấn đề. Nhãn D3 đúng (exact match sẽ cho `[]`). | — | D3; quan sát `01` §4.3. |
| A-AI-004 | — | Không phát hiện vấn đề. Đã đối chiếu tên seed: chỉ id 1, 3, 4 chứa "Pro" (kể cả không phân biệt hoa-thường). | — | D3; seed `01` §4.2. |
| A-AI-005 | — | Không phát hiện vấn đề. | — | D3. |
| A-AI-006 | — | Không phát hiện vấn đề. | — | D3 (không phân biệt hoa-thường ASCII). |
| A-AI-007 | — | Không phát hiện vấn đề. "Apple" không có trong tên nào (kể cả không phân biệt hoa-thường); kết quả `[]` đúng với mọi kiểu so khớp. Ứng viên bug mạnh. | — | §3.1 ("theo tên"); FR-05; D3. |
| A-AI-008 | `NH` · TB | Nhãn "Cần xác minh (D3 — substring)" nhưng D3 ghi rõ "Tiếng Việt có dấu/không dấu … chưa quy định → exploratory". Ngoài ra chuỗi có dấu có thể khác dạng chuẩn hóa Unicode (NFC/NFD) giữa request và dữ liệu lưu → không khớp dù SUT so khớp chuỗi con đúng. | Đổi nhãn thành **Exploratory**, hoặc ghi rõ lý do giữ "Cần xác minh" (từ khóa trùng nguyên văn với tên đã lưu, không phải xử lý dấu). Ghi chú gửi từ khóa dạng NFC. | D3 (`01` §6). |
| A-AI-009 | — | Không phát hiện vấn đề. | — | D3. |
| A-AI-010 | — | Không phát hiện vấn đề. | — | D3. |
| A-AI-011 | — | Không phát hiện vấn đề. | — | Không có nguồn quy định → exploratory đúng. |
| A-AI-012 | — | Không phát hiện vấn đề. Đã đối chiếu: chỉ "S24" (id 2) và "Pro 2" (id 4) chứa "2". | — | D3; seed `01` §4.2. |
| A-AI-013 | — | Không phát hiện vấn đề. | — | D2; policy dòng GET danh sách. |
| A-AI-014 | `NH`, `CC` · Cao | (1) Nhãn "Chắc chắn (chuẩn URL query)" nhưng "iPhone 15" chỉ là **tiền tố** của tên id 1 → kết quả `{1}` phụ thuộc D3 (substring), giống A-AI-003. (2) "Chuẩn URL query" không có trong tài liệu dự án; `+` = khoảng trắng đến từ định dạng `application/x-www-form-urlencoded`, RFC 3986 không quy định vậy. | Đổi nhãn thành **Cần xác minh (D3)**. Ghi nguồn cho `+`: WHATWG URL Standard (`application/x-www-form-urlencoded` parser). Nếu không muốn dựa nguồn ngoài, tách dòng `+` thành exploratory, giữ dòng `%20`. | D3; tài liệu dự án không quy định cách mã hóa query. |
| A-AI-015 | — | Không phát hiện vấn đề. | — | D4. |
| A-AI-016 | — | Không phát hiện vấn đề. | — | D3. |
| A-AI-017 | — | Không phát hiện vấn đề. | — | D3. |
| A-AI-018 | — | Không phát hiện vấn đề. Chỉ "Keychron Q1" chứa q/Q. | — | D3; seed `01` §4.2. |
| A-AI-019 | — | Không phát hiện vấn đề. | — | Không có nguồn về độ dài → exploratory đúng. |
| A-AI-020 | `CC` · TB | Ngưỡng `responseTime < 5000` không có trong tài liệu nào. | Chỉ ghi nhận thời gian; hoặc ghi rõ ngưỡng là do người kiểm chọn (kèm lý do) và không dùng làm căn cứ bug. | Policy, "Điểm tài liệu không quy định": ca exploratory chỉ assert SAFE. |
| A-AI-021 | — | Không phát hiện vấn đề. Trả `SEED` khi `search=%` là quan sát, không phải bug (D5 gắn exploratory). | — | D5. |
| A-AI-022 | `FX` · TB | Không nêu điều kiện khi tạo fixture F-08 thất bại; teardown đặt trong cùng ca nên sẽ không chạy nếu assertion trước đó dừng script. | Tách teardown thành request riêng chạy sau; setup không 2xx → Blocked (G-04). | `02-matrix.md` §5 F-08. |
| A-AI-023 | — | Không phát hiện vấn đề. `'` có trong D5; `"` cùng loại ký tự đóng chuỗi. | — | D5; SEC-05; policy schema lỗi. |
| A-AI-024 | — | Không phát hiện vấn đề (giá trị thấp, có thể cân nhắc bỏ khi audit). | — | Không có nguồn → exploratory đúng. |
| A-AI-025 | — | Không phát hiện vấn đề. | — | Như trên. |
| A-AI-026 | `CC` · TB | Nếu SUT trả `400` dạng **HTML** (trang lỗi mặc định), ca fail ở `ERRSCHEMA`. Policy coi phản hồi lỗi HTML là "không đạt" (quy tắc cứng), trong khi nhãn exploratory nói không tính bug → hai quy tắc mâu thuẫn, chưa rõ kết luận. | Ghi rõ cách xử lý: hoặc coi vi phạm schema lỗi là bug (căn cứ policy), hoặc chỉ ghi nhận. Cần người dùng chốt. | Policy, "Schema phản hồi lỗi" và "Điểm tài liệu không quy định". |
| A-AI-027 | — | Không phát hiện vấn đề. | — | D4. |
| A-AI-028 | — | Không phát hiện vấn đề. | — | D4. |
| A-AI-029 | — | Không phát hiện vấn đề. | — | D4. |
| A-AI-030 | — | Không phát hiện vấn đề. | — | D4. |
| A-AI-031 | — | Không phát hiện vấn đề. | — | D7. |
| A-AI-032 | `FX` · TB | So với body **lưu lúc chạy** của A-AI-001: nếu 001 fail, chạy sau, hoặc chạy riêng lẻ, ca 032 không có baseline đúng. Precondition không nói lấy token từ field nào. | So với bảng seed tĩnh (`01` §4.2) theo `id` (6 field). Ghi rõ token lấy từ field `token` của response `POST /api/login`. | D6; D11 (cho phép dùng §1.2 làm setup; §1.2 mô tả response gồm `token` và `user`). |
| A-AI-033 | `AS` · TB | Expected "cùng nội dung như A-AI-001" nhưng Cách xác nhận chỉ so `idSet` → không bắt được sai lệch nội dung. Nếu sửa thành so toàn bộ object, lại có thể fail khi admin nhận thêm field không nhạy cảm, trong khi D1 nói field thừa không phải bug. | So **6 field chuẩn** theo `id` với bảng seed tĩnh; field thừa chỉ ghi nhận (field nhạy cảm đã có 049). | D1; D6. |
| A-AI-034 | — | Không phát hiện vấn đề. | — | D6 (chấp nhận `200` hoặc `401`). |
| A-AI-035 | — | Không phát hiện vấn đề. | — | D6. |
| A-AI-036 | — | Không phát hiện vấn đề. | — | Không có nguồn → exploratory đúng. |
| A-AI-037 | — | Không phát hiện vấn đề. | — | Như trên. |
| A-AI-038 | — | Không phát hiện vấn đề. | — | Như trên. |
| A-AI-039 | `AS`, `CC` · TB | (1) `HEAD`/`OPTIONS` không có body → fail kiểm tra "là JSON" (G-03). (2) `PATCH` không token là một lần thử ghi, thêm vào ngoài 2 ca hậu điều kiện D11 cho phép. (3) Hậu điều kiện so `SEED` cứng (G-02). | Miễn kiểm tra body cho `HEAD`/`OPTIONS`; dùng snapshot cho hậu điều kiện; cân nhắc bỏ hậu điều kiện của `PATCH` hoặc ghi rõ lý do giữ. | G-02, G-03; D11. |
| A-AI-040 | — | Không phát hiện vấn đề. | — | Policy: dữ liệu không bị đổi sai. |
| A-AI-041 | `FX`, `AS` · Cao | (1) G-01: tên có `{{$timestamp}}` không khớp giữa các bước. (2) §3.3 không nêu response của `POST` → cách lấy `productId` từ body chưa có căn cứ (đã có phương án dự phòng tìm theo tên — nên đưa thành cách chính). (3) Không kiểm schema của phần tử mới (G-07). (4) `category_id: 1` dựa trên dữ liệu seed quan sát được, chưa ghi nguồn. | Sửa theo G-01; lấy `productId` bằng cách tìm theo nguyên tên trong `GET`; thêm kiểm tra 6 field + kiểu cho phần tử mới; ghi nguồn `category_id` (`01` §4.2). Setup không 2xx → Blocked (G-04). | D10; D1; D8; §3.3 (body mẫu có `category_id: 1`). |
| A-AI-042 | `FX` · Thấp | Phụ thuộc 041; nếu 041 Blocked thì 042 cũng phải Blocked, chưa ghi. | Ghi điều kiện Blocked. | D10. |
| A-AI-043 | `FX`, `AS` · TB | (1) G-01 cho tên mới. (2) Tên cũ phải được lưu trước khi `PUT`. (3) "5 sản phẩm seed giữ nguyên mọi field" chưa nói so với cái gì. (4) Không kiểm schema phần tử sau sửa (G-07). | Lưu `oldName` trước `PUT`; so 5 phần tử seed với bảng tĩnh `01` §4.2; thêm kiểm tra 6 field + kiểu cho phần tử `productId`. | D10; D1. |
| A-AI-044 | `FX` · TB | Nếu chuỗi 041→044 đứt giữa chừng, sản phẩm `P` còn trong DB và làm hỏng các ca sau dùng `SEED`. | Thêm request dọn dẹp "an toàn" ở cuối folder (xóa mọi sản phẩm có tên bắt đầu `HW06 `), hoặc áp dụng G-02. | D10; `02-matrix.md` §5 F-05. |
| A-AI-045 | `AS`, `FX` · Cao | G-06: kiểm bằng `search=HW06 Unauth` (tiền tố) → phụ thuộc D3, có thể pass sai. G-01: tên trong body và tên dùng để tìm không khớp. G-02: so `SEED` cứng. Status `401` có căn cứ. | `search` bằng nguyên tên đã lưu; so danh sách với snapshot trước `POST`. | Policy dòng 401; FR-12; SEC-02; D11; D3. |
| A-AI-046 | `AS`, `FX` · Cao | Giống 045 (G-06, G-01, G-02). Status `403` có căn cứ. | Như 045. | Policy dòng 403; FR-12; SEC-03; D11; D3. |
| A-AI-047 | `FX` · TB | (1) Chỉ xóa id 1..5: nếu còn fixture sót lại, `GET` không ra `[]`. (2) `DELETE` sản phẩm seed có thể bị SUT từ chối (ràng buộc dữ liệu không biết được ở black-box) → chưa có quy tắc Blocked. (3) Khôi phục F-01 không làm được trong Newman (G-05). | Xóa **mọi** `id` lấy từ `GET` hiện tại; `DELETE` không 2xx → Blocked; F-01 chạy ngoài collection. | D10; `02-matrix.md` §5 F-09, F-01. |
| A-AI-048 | `FX` · Thấp | Phụ thuộc 047; chưa ghi điều kiện Blocked. | Ghi điều kiện Blocked. | D2. |
| A-AI-049 | `CC`, `AS` · TB | (1) Danh sách `SENSITIVE` (`email`, `role`, `token`, `resetToken`) là AI tự thêm; D1 chỉ nêu "field nhạy cảm (như `password`)". (2) Chỉ kiểm **key**, không kiểm **giá trị** (dữ liệu user có thể lọt vào field hợp lệ như `name`, xem 054). | Ghi rõ danh sách là mở rộng của người kiểm, căn cứ D1 + các field user mà §1.2 trả về (`token`, `user`); thêm kiểm giá trị không chứa `@eshop.com`. | D1; policy: "không lộ dữ liệu". |
| A-AI-050 | `AS` · TB | Expected là `[]` nhưng Cách xác nhận không kiểm `body.length === 0`. | Thêm `body.length === 0`. | D2; D9. |
| A-AI-051 | `FX` · TB | Không nêu xử lý khi `POST` từ chối tên chứa HTML (ca phải N/A); teardown nằm trong ca (như 022). | Thêm quy tắc N/A; tách teardown. | D9; `02-matrix.md` §5 F-06. |
| A-AI-052 | — | Không phát hiện vấn đề. Nhánh `200` đã yêu cầu `[]`. | — | D5; SEC-05. |
| A-AI-053 | `AS` · Cao | (1) Dòng 2 `iPhone'--` **không phân biệt** được SUT an toàn với SUT nối chuỗi: nếu nối chuỗi thành `LIKE '%iPhone'--%'`, không tên nào kết thúc bằng "iPhone" → cũng `[]`. Ca không phát hiện được lỗi nó nhắm tới. (2) Dòng 1 chỉ kiểm `idSet ≠ SEED`, yếu hơn D5 (`200` thì phải `[]`). | Thay dòng 2 bằng `search=iPhone%' --` (nối chuỗi → `{1}`; an toàn → `[]`). Dòng 1 kiểm `body.length === 0` ở nhánh `200`. | D5 ("chấp nhận `200 []`", "không bị bypass"); SEC-05. |
| A-AI-054 | `AS` · TB | Nhánh `200` chỉ kiểm không có `@eshop.com`, chưa kiểm `[]` như D5 yêu cầu. | Thêm `body.length === 0` ở nhánh `200`. | D5. |
| A-AI-055 | `AS` · Thấp | Nhánh `200` của request (1) chưa kiểm `[]`. Hậu điều kiện so `SEED` cứng (G-02) — chấp nhận được nếu chạy đúng thứ tự §5. | Thêm `body.length === 0`; cân nhắc snapshot. | D5; G-02. |
| A-AI-056 | `CC`, `AS` · TB | Mẫu tìm lỗi `products` và `at ` không có nguồn và dễ báo nhầm (thông báo lỗi bình thường có thể chứa "products" hoặc "at"). Nhánh `200` chưa kiểm `[]`. | Dùng mẫu cụ thể hơn: `/SQLITE_|syntax error|near "/i` cho lỗi CSDL, `/\n\s+at\s/` cho stack trace. Thêm `body.length === 0` ở nhánh `200`. | Policy, "Schema phản hồi lỗi" ("chi tiết lỗi CSDL / stack trace"); D5. |
| A-AI-057 | `CC` · Thấp | "Tương đương A-AI-001" không định nghĩa; baseline cần lưu `responseTime` của 001. | Chỉ ghi nhận hai thời gian; không dùng làm căn cứ pass/fail. | Policy, "Điểm tài liệu không quy định". |
| A-AI-058 | — | Không phát hiện vấn đề. | — | Không có SEC tương ứng → exploratory đúng. |
| A-AI-059 | `TR` · Thấp | Trùng một phần kiểm tra chung cấp collection (body là array). Kiểm tra chung lại không nhắc `Content-Type`. | Thêm `Content-Type` vào kiểm tra chung; giữ 059 làm ca đại diện có ID cho SV-01/SV-02 (hoặc bỏ, tùy cách đếm — G-09). | D1; `02-matrix.md` SV-01, SV-02. |
| A-AI-060 | `TR` · Thấp | Cùng request và cùng JSON Schema với 061; chỉ khác phần `required` và phần `type`. | Gộp 060 + 061 thành một ca schema, hoặc giữ tách để báo cáo riêng "thiếu field" và "sai kiểu" (G-09). | D1. |
| A-AI-061 | `CC` · Thấp | (1) Ràng buộc `price > 0` đến từ D8, D8 trích FR-15 — nằm ngoài các mục của Prompt 1 (quyết định của người dùng, chỉ ghi chú). (2) `exclusiveMinimum: 0` dạng số chỉ đúng với JSON Schema draft-06 trở lên; draft-04 dùng dạng boolean. | Dùng `minimum: 1` (tương đương với số nguyên, không phụ thuộc phiên bản schema). Ghi nguồn D8. | D8; policy schema products. |
| A-AI-062 | — | Không phát hiện vấn đề. | — | D1. |
| A-AI-063 | `AS` · TB | `search=Pro` phụ thuộc D3; nếu SUT trả `[]`, kiểm tra schema trên mảng rỗng **luôn pass** (không có phần tử nào để kiểm). | Thêm `body.length > 0`, hoặc dùng từ khóa chắc chắn có kết quả (nguyên tên như A-AI-002). | D1; D3. |
| A-AI-064 | `FX` · TB | G-01 cho tên fixture. Quy tắc N/A đã có. | Sửa theo G-01. | D1; G-01. |
| A-AI-065 | — | Không phát hiện vấn đề. | — | Exploratory đúng. |

## 3. Tổng hợp

| Mức | Số ID | ID |
| --- | --- | --- |
| Cao | 5 | 014, 041, 045, 046, 053 |
| TB | 17 | 008, 020, 022, 026, 032, 033, 039, 043, 044, 047, 049, 050, 051, 054, 056, 063, 064 |
| Thấp | 8 | 001, 042, 048, 055, 057, 059, 060, 061 |
| Không phát hiện vấn đề | 35 | 002–007, 009–013, 015–019, 021, 023–025, 027–031, 034–038, 040, 052, 058, 062, 065 |

Vấn đề chung: G-01, G-06 mức Cao; G-02, G-03, G-05, G-07, G-08 mức TB; G-04, G-09 mức Thấp.

Theo loại: `CC` — 014, 020, 026, 039, 049, 056, 057, 061, G-04, G-08; `FX` — 001, 022, 032, 041–048, 051, 064, G-01, G-05; `TR` — 059, 060, G-09; `AS` — 033, 039, 041, 043, 045, 046, 049, 050, 053–056, 063, G-02, G-03, G-06, G-07; `NH` — 008, 014.

**Không phát hiện status code bịa:** mọi expected status đều truy được về policy (`200` GET danh sách, `401`, `403`, `400`) hoặc D2/D5/D6. Riêng `2xx` của bước setup ghi dữ liệu không có dòng policy (G-04) và ngưỡng thời gian ở 020 không có nguồn.

**Ưu tiên sửa trước khi chạy:** 053 (đổi payload dòng 2), 045/046 (G-06), G-01 (041, 043, 045, 046, 064), 014 và 008 (nhãn), 063 (schema pass trên mảng rỗng).

**Cần người dùng chốt:** cách xử lý A-AI-026 (lỗi `400` dạng HTML: bug theo policy hay chỉ ghi nhận); cách đếm các ca dùng chung request (G-09). → Đã chốt ở mục 4.

## 4. Quyết định của người dùng (2026-12-03 22:47)

| Điểm | Quyết định | Hệ quả khi sửa test case |
| --- | --- | --- |
| A-AI-026 (`search=%E0%A4%A`, percent-encoding hỏng) | **Chỉ ghi nhận (Observation), không tính là bug.** | Giữ nhãn Exploratory. Assertion cứng chỉ còn "không 5xx"; nếu SUT trả 4xx dạng HTML hoặc không có `{"error": ...}` thì ghi vào Actual như quan sát, không đánh Fail, không đưa vào thống kê bug. Áp dụng tiền tố `[EXP]` theo G-08 để Newman report tách riêng. Quyết định này là ngoại lệ có chủ đích với quy tắc "phản hồi lỗi HTML là không đạt" của policy; nên ghi chú lại ở phần Audit để giải thích. |
| G-09 (các ca cùng gọi `GET /api/products` không tham số) | **Gộp nhóm trùng lặp thuần Schema: 059, 060, 061, 062 (và có thể cả 065). Giữ tách các ca khác nhóm coverage: 001 (Domain), 040 (State), 049 (Security), 058 (Security).** | Một ca Schema duy nhất kiểm: `Content-Type` JSON + array (SV-01, SV-02), đủ 6 field (SV-03), đúng kiểu và `price` integer > 0 (SV-04). 062 (field thừa, SV-05) và 065 (`id` trùng, SV-10) là Exploratory: nếu gộp vào thì đặt thành `pm.test` riêng có tiền tố `[EXP]`, chỉ ghi nhận, không làm ca Chắc chắn bị Fail. Bảng traceability: SV-01..SV-05, SV-10 trỏ về ca gộp. Tổng số ca giảm từ 65 xuống 62 (gộp 4 ca) hoặc 61 (gộp cả 065), vẫn ≥ 35 theo Mục 6 bước 1. Các ca Schema khác giữ nguyên vì khác request hoặc khác trạng thái: 063 (kết quả tìm kiếm), 064 (S5, sản phẩm thiếu field). |

