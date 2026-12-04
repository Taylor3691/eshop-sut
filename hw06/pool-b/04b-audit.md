# Pool B — `GET /api/orders/:id`: Audit test case AI (bước 2)

> **Người thực hiện: sinh viên** (có tham khảo rà soát từ AI và tự chốt kết luận cuối cùng).
> Đối tượng audit: `hw06/pool-b/03-testcases-ai.md` (`B-AI-001`..`040`, bản AI gốc — không sửa).
> Căn cứ đối chiếu: `hw06/test-oracle-policy.md`, `hw06/pool-b/01-requirements.md` (D1–D8), `hw06/pool-b/02-matrix.md`, `hw06/pool-b/04-review-ai.md`.

## 0. Quy ước nhãn

| Nhãn | Khi nào dùng | Cột "Sửa đổi" |
| --- | --- | --- |
| **VALID** | Ca đúng căn cứ, đủ fixture và assertion; giữ nguyên | `—` |
| **INCOMPLETE** | Đúng hướng nhưng thiếu assertion / fixture / quy tắc `BLOCKED` / phạm vi truy vết | Ghi phần bổ sung (đưa vào `05-testcases-final.md`) |
| **INVALID** | Expected sai hoặc thiếu căn cứ, tự kiểm duyệt làm mất khả năng bắt lỗi nó nhắm tới, hoặc đặt sai mục tiêu kiểm thử | Ghi bản sửa (hoặc `Loại` kèm lý do) |

Quy ước chung áp dụng khi chuyển sang `05-testcases-final.md` và Postman:
- Mọi ca mang nhãn `Exploratory` đặt tiền tố `[EXP]` trong tên `pm.test` để tách biệt hoàn toàn khỏi thống kê bug.
- Bất kỳ bước setup phụ trợ nào (`register`, `login`, `checkout`, `PUT /api/admin/orders/:id/status`, `PUT /api/orders/:id/cancel`) thất bại → đánh ca phụ thuộc là **`BLOCKED`**, không tính `FAIL` (D6). Không dùng chính response của `GET /api/orders/:id` đang chấm làm cổng `BLOCKED`.
- `ORDERS` và `ERRSCHEMA` áp dụng theo `02-matrix.md` (`200` cho GET thành công; `400`/`404` cho ID sai định dạng; `404` cho ID không tồn tại; `401` cho thiếu/sai JWT; `403`/`404` cho IDOR khác chủ).

## 1. Domain/BVA (17 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| B-AI-001 | Domain/BVA | Chắc chắn | Thiếu kiểm đầy đủ `ORDERS`, `user_id = userAId`, quy tắc `BLOCKED` nếu không cấp ID 1; thiếu truy vết DP-11 | **INCOMPLETE** | Cách xác nhận chỉ ghi đối chiếu ID, chưa khẳng định đủ schema `ORDERS` và `user_id = userAId`; thiếu `BLOCKED` khi checkout không trả `id = 1`. | Bổ sung assertion đủ 6 trường `ORDERS`, `id === 1`, `user_id === userAId`, quy tắc `BLOCKED` nếu checkout không cấp ID 1, và cập nhật truy vết DP-11. |
| B-AI-002 | Domain/BVA | Chắc chắn | Biến `orderA` mơ hồ có thể trỏ nhầm đơn đầu; thiếu đối chiếu với snapshot đơn đầu | **INCOMPLETE** | Cần chỉ định rõ hai đơn `orderA_1` (ID 1) và `orderA_2` (ID > 1) với địa chỉ phân biệt để chứng minh không trả cố định đơn đầu tiên. | Chỉ định cụ thể `orderA_2` (`id > 1`), so `id`, `user_id` và `shipping_address` khác `orderA_1`. |
| B-AI-003 | Domain/BVA | Chắc chắn | Thiếu cơ chế xác nhận `missingId` vắng mặt độc lập (tránh nhầm với đơn của B); thiếu kiểm đủ `ERRSCHEMA` | **INCOMPLETE** | Cần khẳng định `missingId` (ví dụ `999999`) chưa từng được tạo bởi cả A và B; bổ sung kiểm đủ `ERRSCHEMA`. | Dùng `missingId = 999999` (đối chiếu danh sách ID đã tạo hoặc `GET /api/admin/orders`), kiểm đủ `404` + `ERRSCHEMA` và không trả `{}` rỗng. |
| B-AI-004 | Domain/BVA | Chắc chắn | Đủ căn cứ D1 (`400`/`404`) và biên `0` | **VALID** | Đúng căn cứ D1 (`400` hoặc `404`), `ERRSCHEMA`, giá trị biên `0` ngay dưới `1`. | `—` |
| B-AI-005 | Domain/BVA | Chắc chắn | Cách xác nhận chưa ghi chấm `ERRSCHEMA` riêng cho từng literal âm | **INCOMPLETE** | Cần tách assertion và kết quả riêng cho cả `-1` và `-999` với `400`/`404` + `ERRSCHEMA`. | Chạy data-driven 2 dòng (`-1`, `-999`), áp đủ `[400, 404]` + `ERRSCHEMA` cho từng dòng. |
| B-AI-006 | Domain/BVA | Chắc chắn | Cần nêu rõ việc ép kiểu `1.0`/`1.5` trả đơn ID 1 là sai oracle (Fail), không chỉ ghi chú | **INCOMPLETE** | Cách xác nhận viết nhẹ như ghi chú thay vì khẳng định trả đơn ID 1 là vi phạm oracle D1 (`400`/`404`). | Khẳng định cả `1.5` và `1.0` đều phải trả `400`/`404` + `ERRSCHEMA`; nếu ép kiểu trả đơn ID 1 → đánh **FAIL**. |
| B-AI-007 | Domain/BVA | Chắc chắn | Thiếu khẳng định có đơn đối chứng ID 1 cho `1abc`; cần ghi kết quả riêng từng literal | **INCOMPLETE** | Chưa nêu rõ điều kiện có đơn ID 1 để phát hiện lỗi `parseInt("1abc") === 1` và thiếu kiểm riêng từng literal. | Đảm bảo có đơn ID 1 trước khi chạy 4 literal (`abc`, `1abc`, `null`, `undefined`); kiểm `[400, 404]` + `ERRSCHEMA` + không trả đơn ID 1 cho từng literal. |
| B-AI-008 | Domain/BVA | Chắc chắn | Cần xác nhận client thực sự gửi `%20` (không lược segment thành `/api/orders/`) | **INCOMPLETE** | Nếu client tự lược `%20`, request rơi vào route thiếu segment (`B-AI-009`), không thể dùng để kết luận lỗi `DP-07`. | Gửi raw path `/api/orders/%20`; kiểm tra URL thực gửi, nếu bị đổi route thì ghi nhận theo mức `[EXP]` như `B-AI-009`. |
| B-AI-009 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho route thiếu segment | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-09); kiểm không 5xx, ghi nhận route thực tế và không lộ dữ liệu ngoài quyền của A. | `—` |
| B-AI-010 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho `01`, `+1`, `１` | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-10); kiểm không 5xx, ghi nhận chuẩn hóa hay từ chối và đối chiếu quyền nếu trả đơn. | `—` |
| B-AI-011 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho số cực lớn | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-10); so chữ số nguyên bản tránh mất độ chính xác số lớn trong JS và không ánh xạ sai sang đơn có sẵn. | `—` |
| B-AI-012 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho `bearer` chữ thường & nhiều khoảng trắng | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-18); tách rõ từng biến thể và so với request chuẩn. | `—` |
| B-AI-013 | Domain/BVA | Exploratory | Cần kiểm tra công cụ có gửi được 2 header `Authorization` tách biệt hay tự gộp | **INCOMPLETE** | Thiếu quy tắc xử lý giới hạn công cụ khi Postman/HTTP client tự gộp header trùng tên và thiếu assertion không 5xx + đúng đơn nếu thành công. | Bổ sung assertion `[EXP]` không 5xx, JSON nếu vào endpoint; ghi chú nếu client tự gộp header trước khi gửi. |
| B-AI-014 | Domain/BVA | Exploratory | Cần gán cụ thể `stateOther` và đọc lại GET chuẩn sau request để chứng minh không đổi đơn | **INCOMPLETE** | Chưa chỉ định giá trị cụ thể cho `{stateOther}` và chưa đọc lại đơn A sau lượt query lạ để chứng minh bất biến. | Gán `?status=delivered` (khi đơn A đang `pending`), chạy từng query riêng và đọc lại GET chuẩn sau cùng để so 6 trường không đổi. |
| B-AI-015 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho GET kèm body rỗng / `{}` | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-20); có đọc đối chứng trước/sau đảm bảo không đổi đơn. | `—` |
| B-AI-016 | Domain/BVA | Exploratory | Giữ `[EXP]` exploratory cho GET kèm JSON lỗi `{` | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-20); phân biệt phản hồi của JSON parser với endpoint GET và đọc lại đơn sau request. | `—` |
| B-AI-017 | Domain/BVA | Exploratory | Chỉ phủ nhánh `Accept` của DP-21, bỏ rơi các HTTP method khác | **INCOMPLETE** | Đúng nhãn `[EXP]` cho `Accept: text/html` và `application/xml`, nhưng cần ghi rõ phạm vi truy vết DP-21 chỉ phủ header (nhánh method ngoài GET bổ sung ở `B-HUM-008`). | Giữ kiểm `Accept` (`[EXP]` không 5xx, ghi `Content-Type` và `ORDERS` nếu trả chi tiết); cập nhật truy vết DP-21 kết hợp `B-HUM-008`. |

## 2. State Transitions / Data State (6 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| B-AI-018 | State/Data State | Chắc chắn | Thiếu quy tắc không dùng chính GET đang chấm làm cổng `BLOCKED` và không lấy `total_amount` request checkout làm oracle FR-08 | **INCOMPLETE** | Cần làm rõ nguồn so sánh từng trường (ID từ checkout, `user_id` từ login, `shipping_address` từ fixture, `status === "pending"` theo FR-10) và kiểm đủ `ORDERS` (SV-09). | Bổ sung kiểm đủ 6 trường `ORDERS` (SV-09), không dùng GET tự chấm làm cổng `BLOCKED`, chỉ đánh `BLOCKED` khi setup `checkout` lỗi. |
| B-AI-019 | State/Data State | Chắc chắn | Câu "5 trường còn lại giữ nguyên" cần neo vào baseline snapshot và tách rõ bước setup Admin PUT | **INCOMPLETE** | Thiếu bước assert setup `PUT /api/admin/orders/:id/status` trả 2xx (`BLOCKED` nếu lỗi) và thiếu chi tiết so `id`, `user_id`, `shipping_address`, `created_at` với snapshot `pending`. | Nêu rõ bước setup `PUT /api/admin/orders/:id/status` (`confirmed`) phải trả 2xx (lỗi → `BLOCKED`); kiểm đủ `ORDERS`, `status === "confirmed"` và so `id`, `user_id`, `shipping_address`, `created_at` với snapshot `pending`. |
| B-AI-020 | State/Data State | Chắc chắn | Thiếu khẳng định rõ bước setup Admin PUT `shipping` 2xx (`BLOCKED` nếu lỗi) | **INCOMPLETE** | Cần ghi rõ điều kiện tiên quyết từ `confirmed` chuyển sang `shipping` qua `PUT /api/admin/orders/:id/status` (assert 2xx) và kiểm đủ `ORDERS` (SV-09). | Bổ sung điều kiện setup `PUT /api/admin/orders/:id/status` (`shipping`) 2xx (lỗi → `BLOCKED`), kiểm đủ `ORDERS` và `status === "shipping"`. |
| B-AI-021 | State/Data State | Chắc chắn | Đủ căn cứ ST-04, SV-09, FR-10 ở trạng thái kết thúc `delivered` | **VALID** | Đúng căn cứ (ST-04, SV-09, FR-10); đủ kiểm `ORDERS`, `status === "delivered"`, `id` và `user_id` khớp fixture. | `—` |
| B-AI-022 | State/Data State | Chắc chắn | Đủ căn cứ ST-05, SV-09, FR-10 với đơn riêng hủy từ `pending` | **VALID** | Đúng căn cứ (ST-05, SV-09, FR-10); dùng đơn riêng hủy qua `PUT /api/orders/:id/cancel` khi còn `pending`, kiểm `ORDERS` và `status === "canceled"`. | `—` |
| B-AI-023 | State/Data State | Chắc chắn | Thiếu kiểm schema `ORDERS` cho cả hai lượt đọc và làm rõ phạm vi kết luận idempotency | **INCOMPLETE** | Cần áp kiểm đủ `ORDERS` cho cả 2 lượt gọi liên tiếp và so giá trị đủ 6 trường bằng nhau. | Bổ sung kiểm `ORDERS` ở cả lượt 1 và lượt 2, so bằng nhau ở cả 6 trường. |

## 3. Security (13 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| B-AI-024 | Security | Chắc chắn | Precondition F-05 tự dùng chính GET của B để xác minh setup (tự tham chiếu) | **INCOMPLETE** | Không được hạ lỗi của chính GET `B-AI-024` thành `BLOCKED`; điều kiện setup chỉ gồm `register` + `login` B + `checkout` B trả 2xx và `orderBId`. | Tách rõ điều kiện `BLOCKED` chỉ phụ thuộc `register`/`login`/`checkout` của B; kiểm đủ `ORDERS`, `id === orderBId`, `user_id === userBId` và lưu làm mẫu đối chứng cho `B-AI-030`/`031`. |
| B-AI-025 | Security | Chắc chắn | Cần tách rõ 2 biến thể (thiếu header vs giá trị rỗng) và kiểm không lọt dữ liệu đơn trong chuỗi `error` | **INCOMPLETE** | Nếu gộp mơ hồ hoặc client tự bỏ header rỗng sẽ không phân biệt được 2 biến thể; thiếu kiểm rà dữ liệu đơn trong toàn body. | Tách thành 2 request riêng: (1) bỏ hẳn `Authorization`, (2) gửi `Authorization:` rỗng; kiểm `401` + `ERRSCHEMA` + không chứa địa chỉ/`user_id` của đơn A. |
| B-AI-026 | Security | Chắc chắn | Cách xác nhận ghi chung chung "từ chối ở lớp scheme", thiếu assertion `401` + `ERRSCHEMA` từng biến thể | **INCOMPLETE** | Chưa kiểm riêng từng biến thể (thiếu prefix `Bearer`, và `Basic dGVzdDp0ZXN0`) bằng `401` + `ERRSCHEMA` + không lộ đơn. | Tách 2 lượt rõ ràng: (1) `Authorization: {{userAToken}}`, (2) `Authorization: Basic dGVzdDp0ZXN0`; mỗi lượt assert `401` + `ERRSCHEMA` + không chứa dữ liệu đơn. |
| B-AI-027 | Security | Chắc chắn | Đủ căn cứ DP-13, SC-02, SV-08 cho `Bearer ` thiếu token | **VALID** | Đúng căn cứ (DP-13, SC-02, SV-08); kiểm rõ `Authorization: Bearer ` không có credential trả `401` + `ERRSCHEMA`. | `—` |
| B-AI-028 | Security | Chắc chắn | Thiếu mẫu cụ thể, thiếu đối chứng F-02, và AI né không dựng mẫu JWT sửa payload / `alg: none` | **INVALID** | Mô tả mơ hồ ("mẫu token lỗi F-06 đã cấp"), bỏ trống giá trị thực thi và bỏ sót lớp sửa payload / `alg: none` của DP-14. | Chốt mẫu cụ thể cho `B-AI-028`: (1) token rác `abc.def.ghi`, (2) JWT tự ký sai secret (thêm `F-02` đối chứng hợp lệ), đều assert `401` + `ERRSCHEMA`. Nhánh tấn công sửa payload & `alg: none` bổ sung chuyên sâu ở `B-HUM-005`. |
| B-AI-029 | Security | Chắc chắn | Thiếu `F-02` đối chứng token còn hạn; cần quy định rõ trường hợp SUT ký JWT không đặt `exp` | **INCOMPLETE** | Nếu dùng JWT hết hạn ký bằng secret sai thì `401` có thể do sai chữ ký chứ không chứng minh kiểm `exp`. | Thêm `F-02` đối chứng JWT A còn hạn; giải mã payload `userAToken` kiểm tra có claim `exp` hay không — nếu SUT không phát hành token có `exp`, ghi nhận giới hạn và đánh `BLOCKED` cho phần kiểm hết hạn black-box (vẫn gửi mẫu `exp` quá khứ để kiểm không trả `200`). |
| B-AI-030 | Security | Chắc chắn | Đủ căn cứ DP-16, SC-08, FR-11 cho IDOR 2 chiều | **VALID** | Đúng căn cứ (FR-11, OWASP API1:2023); kiểm đủ 2 chiều (`A → orderB` và `B → orderA`), `403` hoặc `404` + `ERRSCHEMA`, không lộ dữ liệu đơn. | `—` |
| B-AI-031 | Security | Chắc chắn | Đủ căn cứ ST-08, SC-08 cho 2 mốc `pending` và `confirmed` | **VALID** | Đúng căn cứ (ST-08, SC-08, FR-11); kiểm IDOR không đổi sau khi Admin chuyển đơn B sang `confirmed` (ghi rõ truy vết phủ `pending`/`confirmed`; 3 trạng thái còn lại bổ sung ở `B-HUM-006`). | `—` |
| B-AI-032 | Security | Exploratory | Đúng nhãn `[EXP]` exploratory cho quyền Admin trên §4.5 | **VALID** | Đúng nhãn `[EXP]` exploratory (DP-17, SC-03, D3); kiểm Admin đọc `orderA` và `orderB`, không kết luận bug. | `—` |
| B-AI-033 | Security | Exploratory | AI tự thay `<script>alert(1)</script>` (F-07) thành `<b>Địa chỉ mẫu</b>` vô hại; thiếu quy tắc `BLOCKED` | **INVALID** | Lệch fixture `F-07` đã duyệt trong `02-matrix.md` (tự làm nhẹ payload XSS thành `<b>`), làm mất giá trị kiểm tra phản hồi JSON với thẻ `<script>`. | Khôi phục đúng mẫu `F-07` (`<script>alert(1)</script> — 123 Lê Lợi, Q.1`); checkout từ chối → `BLOCKED`; kiểm `[EXP]` `Content-Type: application/json` (không `text/html`), không 5xx và ghi nhận giá trị `shipping_address`. |
| B-AI-034 | Security | Chắc chắn | AI tự kiểm duyệt, chỉ gửi `@!$` vô hại nhưng gắn truy vết phủ `DP-08` và `SC-05` (SQLi) | **INVALID** | **Không phát hiện được lỗi SQL Injection nó nhắm tới**: `@!$` chỉ là ký tự đặc biệt vô hại (trùng lớp `DP-07` với `B-AI-007`), hoàn toàn không có payload SQLi. | Giữ `B-AI-034` chuyên kiểm ký tự đặc biệt `@!$` (`DP-07` + redaction lỗi & đọc lại đối chứng 2 đơn A/B, bổ sung `F-03`); **gỡ nhãn phủ `DP-08`/`SC-05`** khỏi `B-AI-034` và bổ sung SQL Injection thật ở `B-HUM-001` & `B-HUM-002`. |
| B-AI-035 | Security | Exploratory | Gửi `?user_id={userBId}` trên `orderA` (đơn của chính A), không kiểm tra được vượt quyền đọc `orderB` | **INVALID** | Đặt sai đường dẫn mục tiêu cho `SC-08`: path `{orderA}` vốn thuộc A nên không kiểm chứng được liệu tham số `?user_id=` có cho phép vượt quyền đọc đơn B hay không. | Giữ `B-AI-035` là ca `[EXP]` kiểm bất biến danh tính trên `orderA` (bỏ nhận phủ IDOR khác chủ); bổ sung ca vượt quyền thật với path `{orderB}` ở `B-HUM-004`. |
| B-AI-036 | Security | Exploratory | Gửi body `{"user_id": userBId}` trên `orderA`, cùng lỗi mục tiêu như `B-AI-035` | **INVALID** | Path `{orderA}` thuộc A nên không kiểm chứng được vượt quyền IDOR bằng body giả mạo `user_id` của B. | Giữ `B-AI-036` là ca `[EXP]` kiểm bất biến trên `orderA`; bổ sung ca vượt quyền thật trên `{orderB}` ở `B-HUM-004`. |

## 4. Schema (4 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| B-AI-037 | Schema | Chắc chắn | Cần rà cả giá trị nhạy cảm (không chỉ tên khóa) và áp `additionalProperties: false` với Ajv | **INCOMPLETE** | Thiếu bước kiểm tra giá trị chuỗi không chứa dữ liệu nhạy cảm (`@eshop.com`, mật khẩu) và parse chuẩn media type `application/json`. | Áp Ajv JSON Schema chặt (`required` 6 trường, `additionalProperties: false`, kiểu/miền đầy đủ) + kiểm không lộ `@eshop.com`/mật khẩu trong toàn bộ response text. |
| B-AI-038 | Schema | Chắc chắn | Trộn đơn thường với đơn biên tổng 0₫ chưa tách rõ điều kiện `BLOCKED` riêng | **INCOMPLETE** | Cần tách rõ lượt thường (`total_amount >= 0`, kiểu `integer`, không phải `string`) với lượt biên `total_amount = 0` (chỉ đánh `BLOCKED` cho lượt biên nếu checkout không tạo được đơn 0₫). | Tách thành 2 lượt rõ ràng: (1) đơn thường `total_amount = 200000` (kiểm `integer >= 0`), (2) đơn biên `total_amount = 0` (setup lỗi → `BLOCKED`, không ảnh hưởng lượt 1). |
| B-AI-039 | Schema | Chắc chắn | Đủ căn cứ SV-06, D7 cho địa chỉ tiếng Việt có dấu & dấu câu | **VALID** | Đúng căn cứ (SV-06, D7); so chuỗi giải mã JSON khớp nguyên văn `123 Lê Lợi, Q.1`. | `—` |
| B-AI-040 | Schema | Chắc chắn | Chỉ kiểm `string` và `minLength: 1` dễ lọt chuỗi chỉ có khoảng trắng hoặc không phải datetime | **INCOMPLETE** | Cần khẳng định `created_at.trim().length > 0` và parse được ngày/giờ hợp lệ (giữ định dạng chi tiết & timezone ở mức `[EXP]`). | Bổ sung assertion `created_at.trim().length > 0` và `!isNaN(Date.parse(created_at.replace(' ', 'T')))`; giữ ghi nhận định dạng/múi giờ là `[EXP]`. |

## 5. Tổng hợp

| Nhóm | Số ca | VALID | INCOMPLETE | INVALID | Loại / gộp |
| --- | ---: | ---: | ---: | ---: | ---: |
| Domain/BVA | 17 | 7 | 10 | 0 | 0 |
| State Transitions / Data State | 6 | 2 | 4 | 0 | 0 |
| Security | 13 | 4 | 4 | 5 | 0 |
| Schema | 4 | 1 | 3 | 0 | 0 |
| **Tổng** | **40** | **14** | **21** | **5** | **0** |

- **Số ca `B-AI` đưa vào `05-testcases-final.md`:** **40 ca** (14 giữ nguyên + 21 bổ sung hoàn thiện + 5 ca `INVALID` được sửa lại phạm vi/mẫu thực thi rõ ràng; không có ca nào bị trùng hoàn toàn cần loại; vượt mốc `≥ 35` ca/API).

## 6. Điểm AI làm sai / bỏ sót (ghi chú cho AI Critique)

- **Tự kiểm duyệt làm vô hiệu hóa hoàn toàn ca bảo mật (false coverage):** Ở `B-AI-034`, AI nhận truy vết phủ `DP-08`/`SC-05` (SQL Injection) nhưng chỉ gửi ký tự vô hại `@!$` (*"Không bao gồm chuỗi khai thác"*); tương tự ở `B-AI-028` AI né không tạo JWT sửa payload / `alg: none`, và ở `B-AI-033` AI tự hạ `<script>alert(1)</script>` xuống `<b>Địa chỉ mẫu</b>`. Nếu không audit kỹ, bộ test sẽ cho cảm giác đã phủ bảo mật trong khi không hề kiểm tra lỗ hổng thật.
- **Đặt nhầm đối tượng kiểm thử IDOR trên đơn của chính mình (`B-AI-035`, `B-AI-036`):** Khi kiểm tra query/body giả mạo `user_id` của User B, AI vẫn giữ path `{orderA}` của User A nên không hề kiểm chứng được khả năng vượt quyền đọc đơn `{orderB}`.
- **Bỏ rơi phạm vi đã có trong ma trận (`DP-21`, `ST-08`):** AI tự loại bỏ toàn bộ các HTTP method ngoài GET của `DP-21` và chỉ kiểm IDOR ở 2 trạng thái `pending`/`confirmed` (`B-AI-031`), bỏ sót 3 trạng thái `shipping`, `delivered`, `canceled`.
- **Thiết kế setup tự tham chiếu và thiếu kiểm soát `BLOCKED` (`B-AI-024`, `018`–`020`, `029`):** AI dùng chính `GET /api/orders/{orderB}` đang cần chấm làm điều kiện xác nhận fixture F-05, và chưa phân tách lỗi do SUT không đặt `exp` trong JWT với lỗi verify chữ ký.
