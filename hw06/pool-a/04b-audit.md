# Pool A — `GET /api/products`: Audit test case AI (bước 2)

> **Người thực hiện: sinh viên** (có tham khảo gợi ý từ AI và tự rà soát chốt kết luận cuối cùng).
> Đối tượng audit: `hw06/pool-a/03-testcases-ai.md` (A-AI-001..065, bản AI gốc — không sửa).
> Căn cứ đối chiếu: `hw06/test-oracle-policy.md`, `hw06/pool-a/01-requirements.md` §6 (D1..D11), `hw06/pool-a/02-matrix.md`, `hw06/pool-a/04-review-ai.md` (§1–§4).

## 0. Quy ước nhãn

| Nhãn | Khi nào dùng | Cột "Sửa đổi" |
| --- | --- | --- |
| **VALID** | Ca đúng căn cứ, đủ fixture và assertion; giữ nguyên | `—` |
| **INCOMPLETE** | Đúng hướng nhưng thiếu assertion / fixture / hậu điều kiện / quy tắc Blocked-N/A | Ghi phần bổ sung (bản cuối sẽ đưa vào `05-testcases-final.md`) |
| **INVALID** | Expected sai hoặc thiếu căn cứ, nhãn sai, ca không phát hiện được lỗi nó nhắm tới, hoặc trùng mục đích cần gộp | Ghi bản sửa, hoặc `Gộp vào A-AI-0xx` / `Loại` kèm lý do |

Quy ước chung áp dụng ở bước chuyển sang `05-testcases-final.md` và Postman:
- **G-08:** Mọi ca mang nhãn `Exploratory` được đặt tiền tố `[EXP]` trong tên test Postman để tách biệt hoàn toàn khỏi thống kê bug. Các ca Exploratory không có lỗi riêng của bản thân vẫn được gắn nhãn `VALID`.
- **G-09 (`04` §4):** Gộp nhóm trùng lặp thuần Schema trên `S0` (`A-AI-060`, `061`, `062`, `065`) vào `A-AI-059`; giữ tách các ca khác nhóm coverage (`001`, `040`, `049`, `058`).

Cột **Nhãn AI** và **Review AI** chép từ file 03 và file 04 để tiện đối chiếu.

## 1. Domain/BVA

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-001 | Domain/BVA | Chắc chắn | `FX` · Thấp | §2; G-09 | **VALID** | Đúng căn cứ (D2, D6, D7; §3.1), đủ fixture S0 và assertion `200` + `idSet = SEED`. Giữ tách theo G-09 vì là ca chức năng nền; phụ thuộc của 032/033/057 xử lý tại các ca đó. | `—` |
| A-AI-002 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 | **VALID** | Đúng căn cứ (§3.1, FR-05); nguyên tên khớp `id=1` độc lập với kiểu so khớp. | `—` |
| A-AI-003 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — tiền tố) và đủ assertion `idSet = [1]`. | `—` |
| A-AI-004 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — substring giữa tên); đối chiếu seed chỉ `id` 1, 3, 4 chứa `"Pro"`. | `—` |
| A-AI-005 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — hậu tố `"Q1"`) và đủ assertion. | `—` |
| A-AI-006 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — không phân biệt hoa-thường ASCII); gộp data-driven 2 dòng hợp lý. | `—` |
| A-AI-007 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 | **VALID** | Đúng căn cứ (§3.1, FR-05, D3): `"Apple"` chỉ có ở `description` của `id=1`; đủ assertion `body.length === 0`. | `—` |
| A-AI-008 | Domain/BVA | Cần xác minh | `NH` · TB | §2 | **INVALID** | Sai nhãn so với D3 (`01` §6 chốt tiếng Việt có dấu/không dấu thuộc `Exploratory`); ngoài ra chưa chuẩn hóa Unicode NFC cho từ khóa gửi lên. | Đổi nhãn thành `Exploratory` (tiền tố `[EXP]`); ghi rõ gửi chuỗi UTF-8 dạng chuẩn hóa NFC và ghi nhận `idSet`. |
| A-AI-009 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D3 — tiếng Việt không dấu), assertion `SAFE` và ghi nhận `idSet` (áp `[EXP]` theo G-08). | `—` |
| A-AI-010 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — chuỗi con nhiều từ `"Pro Max"`), đủ assertion. | `—` |
| A-AI-011 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (chưa quy định đảo thứ tự từ), assertion `SAFE`. | `—` |
| A-AI-012 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — chữ số `"2"`); chỉ `id` 2 và 4 khớp, đủ assertion. | `—` |
| A-AI-013 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 | **VALID** | Đúng căn cứ (D2, SV-07): tìm không thấy trả `200 []` (không phải `404`), đủ assertion. | `—` |
| A-AI-014 | Domain/BVA | Chắc chắn | `NH`, `CC` · Cao | §2 | **INVALID** | Sai nhãn và thiếu căn cứ: `"iPhone 15"` chỉ là tiền tố nên phụ thuộc D3 (`Cần xác minh`); cách decode `+` thành khoảng trắng đến từ `application/x-www-form-urlencoded` (WHATWG), không có trong đặc tả EShop. | Đổi nhãn dòng `%20` thành `Cần xác minh (D3)`; tách dòng `+` thành `Exploratory` (ghi nguồn WHATWG URL Standard, chỉ ghi nhận so sánh với `%20`). |
| A-AI-015 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D4 — `search=` rỗng), assertion `SAFE`. | `—` |
| A-AI-016 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D3 — chỉ khoảng trắng), assertion `SAFE`. | `—` |
| A-AI-017 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D3 — khoảng trắng đầu/cuối), assertion `SAFE`. | `—` |
| A-AI-018 | Domain/BVA | Cần xác minh | Không phát hiện vấn đề | §2 | **VALID** | Đúng nhãn Cần xác minh (D3 — biên dưới 1 ký tự `"Q"`), chỉ `id=5` chứa q/Q, đủ assertion. | `—` |
| A-AI-019 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (chưa quy định độ dài 255 ký tự), assertion `SAFE`. | `—` |
| A-AI-020 | Domain/BVA | Exploratory | `CC` · TB | §2; G-08 | **INVALID** | Expected thiếu căn cứ: tự đặt ngưỡng cứng `pm.response.responseTime < 5000` không có trong đặc tả hay policy (ca Exploratory chỉ assert `SAFE`). | Bỏ assertion `responseTime < 5000`; giữ `SAFE` và chỉ ghi nhận thời gian phản hồi vào cột Actual. |
| A-AI-021 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D5 — wildcard `%`, `_` trên S0), assertion `SAFE`. | `—` |
| A-AI-022 | Domain/BVA | Exploratory | `FX` · TB | §2; G-04, G-08 | **INCOMPLETE** | Thiếu quy tắc xử lý khi setup F-08 thất bại (G-04) và đặt teardown trong cùng ca nên có nguy cơ rò rỉ dữ liệu nếu script dừng sớm. | Thêm quy tắc setup không 2xx → `Blocked`; tách bước admin `DELETE` 2 sản phẩm F-08 thành request teardown riêng chạy sau ca. |
| A-AI-023 | Domain/BVA | Chắc chắn | Không phát hiện vấn đề | §2 | **VALID** | Đúng căn cứ (D5, SEC-05, policy schema lỗi); đủ assertion cho cả 2 nhánh `200 []` và `400 ERRSCHEMA`. | `—` |
| A-AI-024 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (emoji chưa quy định), assertion `SAFE`. | `—` |
| A-AI-025 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (ký tự điều khiển `%00`, `%0A`), assertion `SAFE`. | `—` |
| A-AI-026 | Domain/BVA | Exploratory | `CC` · TB | §2; G-08; §4 (quyết định) | **INVALID** | Mâu thuẫn oracle: ca gắn nhãn Exploratory nhưng lại ép `ERRSCHEMA` ở nhánh `400`, xung đột giữa quy tắc schema lỗi và quy tắc không tính bug cho ca exploratory. | Theo quyết định §4 (`04-review-ai.md`): giữ nhãn `Exploratory` (`[EXP]`), bỏ điều kiện bắt buộc `ERRSCHEMA`; assertion cứng chỉ còn `không 5xx`, nếu SUT trả `400` dạng HTML thì chỉ ghi nhận Observation, không tính bug. |
| A-AI-027 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D4 — lặp tham số `search`), assertion `SAFE`. | `—` |
| A-AI-028 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D4 — cú pháp mảng/object query), assertion `SAFE`. | `—` |
| A-AI-029 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D4 — tham số lạ `foo=bar`), assertion `SAFE`. | `—` |
| A-AI-030 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D4 — sai hoa-thường tên tham số), assertion `SAFE`. | `—` |
| A-AI-031 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D7 — `page/limit/sort` chưa quy định), assertion `SAFE`. | `—` |
| A-AI-032 | Domain/BVA | Chắc chắn | `FX` · TB | §2 | **INCOMPLETE** | Phụ thuộc kết quả runtime của A-AI-001 (không tự chủ khi chạy độc lập) và chưa nêu rõ cách trích `userToken` từ field `token` của `POST /api/login`. | So đủ 6 field chuẩn theo `id` với bảng seed tĩnh (`01` §4.2); ghi rõ precondition lấy `userToken` từ field `token` của `POST /api/login`. |
| A-AI-033 | Domain/BVA | Chắc chắn | `AS` · TB | §2 | **INCOMPLETE** | Expected yêu cầu "cùng nội dung như A-AI-001" nhưng Cách xác nhận chỉ kiểm `idSet = SEED`, chưa kiểm nội dung từng field. | Bổ sung assertion so đủ 6 field chuẩn theo `id` với bảng seed tĩnh (`01` §4.2); field thừa chỉ ghi nhận (field nhạy cảm đã có A-AI-049). |
| A-AI-034 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D6 — token hỏng trên endpoint public), chấp nhận `200` hoặc `401`. | `—` |
| A-AI-035 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (D6 — sai định dạng header `Authorization`), assertion `SAFE`. | `—` |
| A-AI-036 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (chưa quy định `Accept`), assertion `SAFE` và ghi nhận `Content-Type`. | `—` |
| A-AI-037 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (GET kèm body JSON), assertion `SAFE`. | `—` |
| A-AI-038 | Domain/BVA | Exploratory | Không phát hiện vấn đề | §2; G-08 | **VALID** | Đúng nhãn Exploratory (trailing slash và hoa-thường path), assertion `SAFE`. | `—` |
| A-AI-039 | Domain/BVA | Exploratory | `AS`, `CC` · TB | §2; G-02, G-03, G-08 | **INVALID** | Assertion sai ngữ nghĩa HTTP cho `HEAD`/`OPTIONS`: bắt áp `SAFE` yêu cầu parse JSON body dù `HEAD` (RFC 9110 §9.3.2) không có body → gây fail giả; ngoài ra hậu điều kiện so `SEED` cứng (G-02). | Miễn kiểm tra JSON body cho `HEAD`/`OPTIONS` (chỉ kiểm không 5xx; `HEAD` không body; `OPTIONS` ghi header CORS); so hậu điều kiện của `PATCH` với snapshot chụp ngay trước request (ghi rõ chỉ kiểm exploratory method, không tính vào D11). |

## 2. State/Data State

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-040 | State/Data State | Chắc chắn | Không phát hiện vấn đề | §2; G-09 | **VALID** | Đúng căn cứ (policy: dữ liệu không bị đổi sai), đủ assertion so từng phần tử theo `id` giữa 2 lần gọi; giữ tách theo G-09 vì thuộc nhóm State/Idempotency. | `—` |
| A-AI-041 | State/Data State | Chắc chắn | `FX`, `AS` · Cao | §2; G-01, G-04, G-07 | **INCOMPLETE** | Đúng mục tiêu (D10) nhưng thiếu bước sinh `productName` một lần ở pre-request script (G-01 làm tên lệch giữa `POST` và `GET`), chưa đặt tìm theo tên làm cách chính lấy `productId`, thiếu kiểm schema 6 field + kiểu cho phần tử mới (G-07), và chưa ghi nguồn `category_id: 1` / quy tắc `Blocked` (G-04). | Sinh `productName` một lần trong pre-request script (`HW06 Fixture <ts>`); lấy `productId` bằng cách tìm nguyên tên trong `GET`; thêm kiểm schema 6 field + `price` integer >= 1 cho phần tử mới; ghi rõ `POST` lỗi → `Blocked` và nguồn `category_id: 1` (`01` §4.2). |
| A-AI-042 | State/Data State | Chắc chắn | `FX` · Thấp | §2 | **INCOMPLETE** | Đúng mục tiêu (D10) nhưng thiếu quy tắc `Blocked` khi ca tiền đề A-AI-041 thất bại/Blocked. | Bổ sung điều kiện: nếu A-AI-041 `Blocked` hoặc không có `productId`/`productName` hợp lệ thì A-AI-042 → `Blocked`. |
| A-AI-043 | State/Data State | Chắc chắn | `FX`, `AS` · TB | §2; G-01, G-04, G-07 | **INCOMPLETE** | Đúng mục tiêu (D10) nhưng dùng `{{$timestamp}}` trực tiếp (G-01), chưa lưu `oldName` trước `PUT`, chưa chỉ rõ mốc so 5 sản phẩm seed, thiếu kiểm schema phần tử sau sửa (G-07) và quy tắc `Blocked` (G-04). | Lưu `oldName` trước `PUT` và sinh `newName` ở pre-request script; so 5 sản phẩm seed với bảng tĩnh `01` §4.2; thêm kiểm schema 6 field + kiểu cho phần tử `productId`; `PUT` lỗi → `Blocked`. |
| A-AI-044 | State/Data State | Chắc chắn | `FX` · TB | §2; G-04 | **INCOMPLETE** | Đúng mục tiêu (D10) nhưng thiếu cơ chế dọn dẹp an toàn khi chuỗi 041→044 đứt giữa chừng và chưa ghi rõ `DELETE` lỗi → `Blocked` (G-04). | Thêm request dọn dẹp an toàn cuối folder (xóa mọi sản phẩm có tiền tố `HW06 `) hoặc áp snapshot (G-02); `DELETE` lỗi → `Blocked`. |
| A-AI-045 | State/Data State | Chắc chắn | `AS`, `FX` · Cao | §2; G-01, G-02, G-06 | **INVALID** | Ca có nguy cơ **pass giả** (không phát hiện được lỗi ghi trái phép): bước kiểm hậu điều kiện dùng `search=HW06 Unauth` (tiền tố, phụ thuộc D3 chưa xác nhận — G-06), dùng `{{$timestamp}}` trực tiếp trong body (G-01) và so cứng `SEED` (G-02). | Sinh và lưu nguyên tên `unauthName` ở pre-request script; tìm hậu điều kiện bằng nguyên tên `search={{unauthName}}`; chụp snapshot `idSet` ngay trước `POST` và so không đổi thay vì so `SEED` cứng. |
| A-AI-046 | State/Data State | Chắc chắn | `AS`, `FX` · Cao | §2; G-01, G-02, G-06 | **INVALID** | Cùng lỗi nghiêm trọng như A-AI-045: kiểm hậu điều kiện bằng tiền tố `HW06 User` gây nguy cơ pass giả (G-06), lệch tên do `{{$timestamp}}` (G-01) và so cứng `SEED` (G-02). | Sinh và lưu nguyên tên `userWriteName` ở pre-request script; tìm hậu điều kiện bằng nguyên tên `search={{userWriteName}}`; so danh sách sau `POST` với snapshot chụp ngay trước `POST`. |
| A-AI-047 | State/Data State | Chắc chắn | `FX` · TB | §2; G-04, G-05 | **INCOMPLETE** | Thiếu 3 điểm fixture/teardown: chỉ xóa cố định `id` 1..5 (dễ fail nếu còn fixture sót), chưa có quy tắc `Blocked` khi `DELETE` bị từ chối (G-04), và bước khôi phục F-01 không thể chạy bên trong Newman (G-05). | Xóa toàn bộ `id` lấy động từ `GET` hiện tại; `DELETE` không 2xx → `Blocked`; tách F-01 (restart server + `git checkout -- backend/database.sqlite`) thành bước ngoài collection. |
| A-AI-048 | State/Data State | Chắc chắn | `FX` · Thấp | §2; G-05 | **INCOMPLETE** | Phụ thuộc trực tiếp A-AI-047 nhưng chưa ghi điều kiện `Blocked`. | Bổ sung quy tắc: nếu A-AI-047 `Blocked` hoặc DB chưa rỗng thì A-AI-048 → `Blocked`. |

## 3. Security

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-049 | Security | Chắc chắn | `CC`, `AS` · TB | §2; G-09 | **INCOMPLETE** | Đúng mục tiêu (SEC-01 phụ, D1; giữ tách theo G-09), nhưng danh sách `SENSITIVE` mở rộng chưa ghi rõ căn cứ và chỉ kiểm tên key mà chưa kiểm giá trị dữ liệu user lọt vào field hợp lệ. | Ghi rõ căn cứ mở rộng `SENSITIVE` từ D1 + response user ở §1.2; bổ sung kiểm tra giá trị mọi field không chứa `@eshop.com`. |
| A-AI-050 | Security | Chắc chắn | `AS` · TB | §2 | **INCOMPLETE** | Expected yêu cầu trả `[]` nhưng cột Cách xác nhận thiếu assertion `body.length === 0`. | Bổ sung assertion `body.length === 0`. |
| A-AI-051 | Security | Exploratory | `FX` · TB | §2; G-04, G-08 | **INCOMPLETE** | Chưa nêu quy tắc `N/A` nếu `POST` từ chối tên chứa HTML và đặt teardown trong cùng ca (dễ rò rỉ fixture F-06). | Thêm quy tắc `POST` bị từ chối → `N/A`; tách `DELETE` sản phẩm F-06 thành request teardown riêng (áp `[EXP]` theo G-08). |
| A-AI-052 | Security | Chắc chắn | Không phát hiện vấn đề | §2 | **VALID** | Đúng căn cứ (D5, SEC-05), đủ 2 dòng payload tautology và đủ assertion cho cả hai nhánh `200 []` và `400 ERRSCHEMA`. | `—` |
| A-AI-053 | Security | Chắc chắn | `AS` · Cao | §2 | **INVALID** | **Không phát hiện được lỗi nó nhắm tới**: dòng 2 `search=iPhone'--` tạo chuỗi `LIKE '%iPhone'--%'` (chỉ khớp tên kết thúc bằng `"iPhone"` → cũng trả `[]` trên SUT lỗi nối chuỗi); dòng 1 chỉ kiểm `idSet ≠ SEED`, yếu hơn D5. | Đổi dòng 2 thành `search=iPhone%' --` (SUT nối chuỗi trả `{1}`, SUT an toàn trả `[]`); nhánh `200` của cả hai dòng kiểm chặt `body.length === 0`. |
| A-AI-054 | Security | Chắc chắn | `AS` · TB | §2 | **INCOMPLETE** | Đúng mục tiêu (SEC-05 UNION SELECT) nhưng nhánh `200` chỉ kiểm `!includes('@eshop.com')`, thiếu assertion `body.length === 0` theo D5. | Bổ sung `body.length === 0` cho nhánh `200` (giữ kiểm không lộ email/dữ liệu user). |
| A-AI-055 | Security | Chắc chắn | `AS` · Thấp | §2; G-02 | **INCOMPLETE** | Nhánh `200` của request (1) thiếu `body.length === 0` theo D5 và hậu điều kiện (2) so cứng `SEED` (G-02). | Bổ sung `body.length === 0` cho nhánh `200` của (1); so (2) với snapshot chụp ngay trước (1). |
| A-AI-056 | Security | Chắc chắn | `CC`, `AS` · TB | §2 | **INCOMPLETE** | Mẫu cấm chuỗi `products` và `at ` quá rộng (không có nguồn, dễ báo fail nhầm trên lỗi hợp lệ) và nhánh `200` thiếu `body.length === 0`. | Dùng regex cụ thể hơn: `/SQLITE_|syntax error|near "/i` (lỗi CSDL) và `/\n\s+at\s/` (stack trace); thêm `body.length === 0` ở nhánh `200`. |
| A-AI-057 | Security | Exploratory | `CC` · Thấp | §2; G-08 | **INVALID** | Expected thiếu căn cứ: nêu "thời gian phản hồi tương đương A-AI-001" nhưng không có định nghĩa/ngưỡng và phụ thuộc biến thời gian chạy của A-AI-001. | Bỏ tiêu chí so sánh thời gian làm điều kiện Pass/Fail; chỉ giữ `SAFE` và ghi nhận `responseTime` của hai request vào Actual để quan sát. |
| A-AI-058 | Security | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08 | **VALID** | Đúng nhãn Exploratory (không có SEC tương ứng, không tính bug), giữ tách theo G-09 vì thuộc nhóm Security Headers. | `—` |

## 4. Schema

| ID | Nhóm | Nhãn AI | Review AI (loại · mức) | Tham chiếu `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-AI-059 | Schema | Chắc chắn | `TR` · Thấp | §2; G-09; §4 (gộp Schema) | **INCOMPLETE** | Được chọn làm ca Schema hợp nhất trên `S0` theo quyết định G-09 (`04` §4), nhưng bản gốc mới chỉ kiểm `Content-Type` + `Array.isArray(body)` (SV-01, SV-02), chưa gom đủ kiểm tra required/type/quan sát. | Mở rộng thành ca Schema tổng hợp trên `S0` (phủ SV-01..SV-05, SV-10): kiểm `Content-Type: application/json`, `Array.isArray(body)`, JSON Schema `required` 6 field, đúng kiểu với `minimum: 1` cho `price` (D8), và thêm 2 `pm.test` tiền tố `[EXP]` ghi nhận field thừa (SV-05) và `id` trùng (SV-10). |
| A-AI-060 | Schema | Chắc chắn | `TR` · Thấp | §2; G-09; §4 (gộp Schema) | **INVALID** | Trùng hoàn toàn request (`GET /api/products` trên `S0`) và cùng mục tiêu JSON Schema với A-AI-059 (vi phạm yêu cầu gộp ca trùng mục đích — G-09). | Gộp vào A-AI-059 (chuyển kiểm tra `required` 6 field — SV-03 sang A-AI-059). |
| A-AI-061 | Schema | Chắc chắn | `CC` · Thấp | §2; G-09; §4 (gộp Schema) | **INVALID** | Trùng request và mục tiêu JSON Schema với A-AI-059 (G-09); đồng thời `exclusiveMinimum: 0` dạng số không tương thích JSON Schema draft-04 và chưa ghi nguồn D8 cho `price > 0`. | Gộp vào A-AI-059 (chuyển kiểm tra kiểu dữ liệu — SV-04 sang A-AI-059, đổi thành `minimum: 1` và ghi nguồn D8). |
| A-AI-062 | Schema | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08; §4 (gộp Schema) | **INVALID** | Trùng hoàn toàn request trên `S0` và cùng phạm vi Schema với A-AI-059 (G-09). | Gộp vào A-AI-059 (đưa thành `pm.test` mang tiền tố `[EXP]` ghi nhận field thừa — SV-05, không làm Fail ca chính). |
| A-AI-063 | Schema | Chắc chắn | `AS` · TB | §2 | **INCOMPLETE** | Đúng mục tiêu (SV-06 kiểm schema trên kết quả tìm kiếm), nhưng `search=Pro` phụ thuộc D3 và thiếu `body.length > 0` → nếu SUT trả `[]` thì schema luôn pass giả. | Bổ sung assertion `body.length > 0` (hoặc dùng từ khóa nguyên tên chắc chắn khớp như `iPhone 15 Pro Max`) và dùng chung JSON Schema đã sửa của A-AI-059 (`minimum: 1`). |
| A-AI-064 | Schema | Chắc chắn | `FX` · TB | §2; G-01, G-04 | **INCOMPLETE** | Đúng mục tiêu (SV-08), đã có quy tắc `N/A`, nhưng dùng `{{$timestamp}}` trực tiếp trong body (G-01) và chưa tách bước teardown / quy tắc `Blocked` (G-04). | Sinh tên fixture cố định ở pre-request script (G-01); tách `DELETE` thành request teardown riêng; giữ quy tắc `POST` bị từ chối → `N/A`. |
| A-AI-065 | Schema | Exploratory | Không phát hiện vấn đề | §2; G-09, G-08; §4 (gộp Schema) | **INVALID** | Trùng hoàn toàn request trên `S0` và cùng phạm vi Schema với A-AI-059 (G-09). | Gộp vào A-AI-059 (đưa thành `pm.test` mang tiền tố `[EXP]` kiểm không trùng `id` — SV-10, chỉ ghi nhận). |

## 5. Tổng hợp (điền sau khi audit)

| Nhóm | Số ca | VALID | INCOMPLETE | INVALID | Loại / gộp |
| --- | ---: | ---: | ---: | ---: | ---: |
| Domain/BVA | 39 | 31 | 3 | 5 | 0 |
| State/Data State | 9 | 1 | 6 | 2 | 0 |
| Security | 10 | 2 | 6 | 2 | 0 |
| Schema | 7 | 0 | 3 | 4 | 4 (gộp vào A-AI-059) |
| **Tổng** | **65** | **34** | **18** | **13** | **4** |

- **Số ca giữ lại sau audit & gộp (cho `05-testcases-final.md`):** `65 - 4 = 61` ca AI (vượt yêu cầu `≥ 35` ca/API; trong đó 34 ca giữ nguyên, 18 ca bổ sung hoàn thiện, 9 ca `INVALID` được sửa lại expected/payload/nhãn và 4 ca `INVALID` trùng schema được gộp vào `A-AI-059`).

## 6. Điểm AI làm sai / bỏ sót (ghi chú cho AI Critique)

- **Thiết kế payload bảo mật thiếu sắc bén (false pass):** Ở `A-AI-053`, AI viết payload `iPhone'--` mà không phân tích ngữ nghĩa SQL `LIKE '%...%'`, khiến ca không phân biệt được SUT bị SQLi với SUT an toàn; tương tự ở `A-AI-045`/`046`, AI dùng tìm kiếm tiền tố (`HW06 Unauth`) có nguy cơ pass giả nếu SUT so khớp chính xác.
- **Nhầm lẫn cơ chế thực thi thực tế của Postman & HTTP:** AI dùng trực tiếp `{{$timestamp}}` trong body rồi kỳ vọng bước sau so khớp lại cùng tên (`A-AI-041`, `043`, `045`, `046`, `064`), áp kiểm tra parse JSON body cho cả `HEAD`/`OPTIONS` (`A-AI-039`), và dùng `exclusiveMinimum: 0` dạng số phụ thuộc phiên bản JSON Schema (`A-AI-061`).
- **Tự đặt ngưỡng/nguồn không có trong đặc tả & sai nhãn:** AI tự bịa ngưỡng `responseTime < 5000` (`A-AI-020`), so sánh thời gian mơ hồ (`A-AI-057`), viện dẫn nguồn ngoài ("chuẩn URL query") và gắn nhầm nhãn `Chắc chắn`/`Cần xác minh` (`A-AI-008`, `014`), gây mâu thuẫn giữa `ERRSCHEMA` và `Exploratory` (`A-AI-026`).
- **Tách nhỏ nhiều test case trên cùng một request:** AI chia 5 kiểm tra schema trên cùng một `GET /api/products` (`S0`) thành 5 ca rời rạc (`A-AI-059`..`062`, `065`) thay vì gộp theo yêu cầu prompt.
- **Assertion và kiểm soát trạng thái chưa khép kín:** Nhiều ca SQLi bỏ sót `body.length === 0` ở nhánh `200` (`A-AI-050`, `053`–`056`), ca schema trên search không chặn mảng rỗng (`A-AI-063`), các ca hậu điều kiện so cứng với `SEED` thay vì snapshot (`G-02`), và thiếu quy tắc `Blocked`/`N/A` + tách teardown để tránh làm bẩn DB giữa các lượt chạy.
