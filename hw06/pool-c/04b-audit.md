# Pool C — `PUT /api/admin/orders/:id/status`: Audit test case AI (bước 4)

> **Người thực hiện: sinh viên** (có tham khảo rà soát từ AI và tự chốt kết luận cuối cùng).
> Đối tượng audit: `hw06/pool-c/03-testcases-ai.md` (`C-AI-001`..`055`, bản AI gốc — không sửa).
> Căn cứ đối chiếu: `hw06/test-oracle-policy.md`, `hw06/pool-c/01-requirements.md` (D1–D7), `hw06/pool-c/02-matrix.md`, `hw06/pool-c/04-review-ai.md`.

## 0. Quy ước nhãn

| Nhãn | Khi nào dùng | Cột "Sửa đổi" |
| --- | --- | --- |
| **VALID** | Ca đúng căn cứ, đủ fixture và assertion; giữ nguyên | `—` |
| **INCOMPLETE** | Đúng hướng nhưng thiếu assertion / fixture / quy tắc `BLOCKED` / tách biệt kết quả | Ghi phần bổ sung (đưa vào `05-testcases-final.md`) |
| **INVALID** | Tự kiểm duyệt làm mất mục tiêu kiểm thử cốt lõi hoặc đặt sai phạm vi truy vết | Ghi bản sửa (hoặc `Loại` kèm lý do) |

Quy ước chung áp dụng khi chuyển sang `05-testcases-final.md` và Postman:
- Mọi ca mang nhãn `Exploratory` đặt tiền tố `[EXP]` trong tên `pm.test` để tách khỏi thống kê bug.
- Bất kỳ bước setup phụ trợ nào (`register`, `login`, `checkout`, `PUT` chuyển trạng thái trung gian, `GET` xác nhận trạng thái nguồn) thất bại → đánh ca phụ thuộc là **`BLOCKED`**, không tính `FAIL` (D7).
- `ERRSCHEMA`: `Content-Type: application/json`, JSON object có `error` string không rỗng, không HTML/stack trace/lỗi CSDL. Với ID sai định dạng (`DP-03`/`DP-04`), cột Expected dùng `400` theo policy; D1 chấp nhận thêm `404` (**cần xác minh** nếu thực tế trả `404`).

## 1. Domain/BVA (20 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| C-AI-001 | Domain/BVA | Chắc chắn | Thiếu chấm JSON PUT độc lập (`SV-01`) và so đủ 5 trường đơn đích + 6 trường đơn đối chứng | **INCOMPLETE** | Cách xác nhận mới chỉ nêu so hai snapshot, chưa tách assertion `Content-Type: application/json` + JSON parse của PUT và 5 trường bất biến. | Bổ sung assertion JSON PUT (`SV-01`), so 5 trường bất biến của đơn đích (`id > 1`) và đủ 6 trường đơn đối chứng. |
| C-AI-002 | Domain/BVA | Chắc chắn | Đủ căn cứ `404` + `ERRSCHEMA` và xác nhận `missingId` vắng qua GET Admin | **VALID** | Đúng căn cứ `DP-02`, `F-03`, `404` + `ERRSCHEMA` và đọc lại đơn đối chứng. | `—` |
| C-AI-003 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` theo policy (ghi chú D1 `404` cần xác minh) cho `0`, `-1` | **VALID** | Đủ biên dưới `0` và số âm `-1`, tách kết quả và so snapshot từng lượt. | `—` |
| C-AI-004 | Domain/BVA | Chắc chắn | Thiếu quy tắc `BLOCKED` nếu seed/checkout không cấp được `id = 1` cho mục tiêu ép kiểu `1.0` | **INCOMPLETE** | Cần khẳng định đơn `id = 1` đang `pending` trước khi gửi `1.5`, `1.0`; nếu không có `id = 1` thì `BLOCKED` riêng mục tiêu ép kiểu. | Bổ sung điều kiện `BLOCKED` nếu thiếu fixture `id = 1`, giữ literal thô trong URL và so snapshot `id = 1` sau từng lượt. |
| C-AI-005 | Domain/BVA | Chắc chắn | Thiếu quy tắc `BLOCKED` nếu không có `id = 1` để bắt parse tiền tố `1abc` | **INCOMPLETE** | Tương tự `C-AI-004`, cần khẳng định `id = 1` ở `pending` (không có → `BLOCKED`) và đọc lại đúng đơn 1. | Bổ sung điều kiện `BLOCKED` nếu thiếu `id = 1`, chấm `ERRSCHEMA` và snapshot `id = 1` riêng cho `abc` và `1abc`. |
| C-AI-006 | Domain/BVA | Chắc chắn | Gộp nhánh `DP-04` (`400`) và `DP-06` (`[EXP]`) chưa tách rõ tiêu chí chấm theo URL thực gửi | **INCOMPLETE** | Cần ghi rõ URL thực gửi: giữ nguyên `%20` → chấm `400` + `ERRSCHEMA` (ghi chú D1 `404`), còn nếu bị lược thành thiếu segment → chấm `[EXP]` định tuyến. | Tách rõ hai nhánh trong Cách xác nhận theo raw URL thực gửi, luôn so snapshot đơn đối chứng. |
| C-AI-007 | Domain/BVA | Exploratory | Ghi *"phục hồi test seed hoặc đổi fixture"* không thay được baseline `id = 1` | **INCOMPLETE** | Dùng đơn khác `id = 1` không chứng minh được chuẩn hóa `01`/`+1`/`１` về `1`. | Bắt buộc dùng fixture `id = 1` đang `pending` (chạy từng biến thể độc lập hoặc `BLOCKED` nếu không có `id = 1`); giữ nhãn `[EXP]`. |
| C-AI-008 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho ID cực lớn dạng chuỗi | **VALID** | Lưu chữ số dưới dạng chuỗi path, kiểm không `5xx` và không cập nhật nhầm đơn đối chứng. | `—` |
| C-AI-009 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho route thiếu segment | **VALID** | Kiểm không `5xx`, ghi định tuyến thực tế và đơn đối chứng giữ nguyên. | `—` |
| C-AI-010 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho query ngoài hợp đồng | **VALID** | Mỗi biến thể dùng đơn mới, kiểm chỉ đổi `status` nếu `2xx` hoặc giữ nguyên 6 trường nếu từ chối. | `—` |
| C-AI-011 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho xung đột `?status=canceled` vs body `confirmed` | **VALID** | Hai đích đều hợp lệ từ `pending`, phát hiện rõ trường hợp ưu tiên nhầm query. | `—` |
| C-AI-012 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` + `ERRSCHEMA` cho `{}` và `{"status": null}` | **VALID** | Phân biệt thiếu khóa và `null`, chấm riêng và so snapshot 6 trường từng lượt. | `—` |
| C-AI-013 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` + `ERRSCHEMA` cho sai kiểu (`1`, `true`, array, object) | **VALID** | Gửi nguyên kiểu JSON trong object hợp lệ, chấm `ERRSCHEMA` và snapshot từng lượt. | `—` |
| C-AI-014 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` + `ERRSCHEMA` cho chuỗi rỗng, whitespace, hoa-thường, ngoài enum | **VALID** | Đủ 5 lớp `""`, `" "`, `"CONFIRMED"`, `" confirmed "`, `"unknown"`, so đủ 6 trường sau từng lượt. | `—` |
| C-AI-015 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` + `ERRSCHEMA` cho body vắng, root array/scalar/null | **VALID** | Tách rõ không gửi body và root JSON không phải object, đọc lại snapshot. | `—` |
| C-AI-016 | Domain/BVA | Chắc chắn | Đúng căn cứ `400` + `ERRSCHEMA` cho JSON sai cú pháp | **VALID** | Gửi raw body `{"status":"confirmed"`, kiểm `ERRSCHEMA` và đơn giữ nguyên. | `—` |
| C-AI-017 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho field thừa (`metadata`, `total_amount`) | **VALID** | Kiểm bất biến 5 trường ngoài `status` khi `2xx` và đủ 6 trường khi từ chối. | `—` |
| C-AI-018 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho `Content-Type` (`charset`, vắng, `text/plain`) | **VALID** | Giữ `[EXP]` cho thăm dò parser; phần lỗi 500/HTML bắt buộc khi thiếu JSON body bổ sung riêng ở `C-HUM-006`. | `—` |
| C-AI-019 | Domain/BVA | Exploratory | Cột Expected thiếu hậu điều kiện đơn không đổi khi PUT từ chối | **INCOMPLETE** | Cột Expected chỉ nêu nhánh thành công, chưa ghi rõ đơn giữ nguyên 6 trường nếu bị từ chối vì `Accept`. | Bổ sung vào Expected cuối: không `5xx`; nếu `2xx` kiểm JSON và chỉ đổi `status`, nếu từ chối giữ nguyên 6 trường. |
| C-AI-020 | Domain/BVA | Exploratory | Đúng `[EXP]` exploratory cho 6 method ngoài `PUT` (`DP-17`) | **VALID** | Mỗi method dùng đơn riêng, miễn JSON body cho `HEAD`/`OPTIONS`, đọc lại đủ 6 trường. | `—` |

## 2. State Transitions / Data State (25 ca — đủ 5×5 FR-10)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| C-AI-021 | State Transitions | Exploratory | Đúng `[EXP]` cho `pending → pending` | **VALID** | Đơn checkout riêng, kiểm không `5xx`, JSON và đủ 6 trường giữ nguyên `pending`. | `—` |
| C-AI-022 | State Transitions | Chắc chắn | Gộp biên `DP-01` (`id = 1`) với transition `pending → confirmed` | **INCOMPLETE** | Cần tách rõ: nếu không cấp được `id = 1` thì `BLOCKED` riêng lượt biên `1`, không gộp kết quả ID > 1 thành đã qua biên `1`; tách assertion JSON PUT khỏi `ORDERS` GET. | Tách assertion `SV-01` (JSON PUT) và `SV-03` (`ORDERS` GET), ghi rõ quy tắc `BLOCKED` riêng cho biên `id = 1`. |
| C-AI-023 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `pending → shipping` (nhảy cóc) | **VALID** | Đơn checkout riêng ở `pending`, chấm `400` + `ERRSCHEMA` và đọc lại đủ 6 trường. | `—` |
| C-AI-024 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `pending → delivered` (nhảy cóc) | **VALID** | Đơn checkout riêng ở `pending`, chấm `400` + `ERRSCHEMA` và đọc lại đủ 6 trường. | `—` |
| C-AI-025 | State Transitions | Chắc chắn | Đúng `2xx` + JSON cho `pending → canceled` | **VALID** | Đơn checkout riêng ở `pending`, kiểm JSON PUT và 5 trường bất biến. | `—` |
| C-AI-026 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `confirmed → pending` (đi ngược) | **VALID** | Đơn riêng đã xác nhận `confirmed`, chấm `400` + `ERRSCHEMA` và snapshot 6 trường. | `—` |
| C-AI-027 | State Transitions | Exploratory | Đúng `[EXP]` cho `confirmed → confirmed` | **VALID** | Đơn riêng ở `confirmed`, kiểm không `5xx`, JSON và giữ nguyên 6 trường. | `—` |
| C-AI-028 | State Transitions | Chắc chắn | Đúng `2xx` + JSON cho `confirmed → shipping` | **VALID** | Đơn riêng ở `confirmed`, kiểm JSON PUT, trạng thái `shipping` và 5 trường bất biến. | `—` |
| C-AI-029 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `confirmed → delivered` (nhảy cóc) | **VALID** | Đơn riêng ở `confirmed`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-030 | State Transitions | Chắc chắn | Đúng `2xx` + JSON cho `confirmed → canceled` | **VALID** | Đơn riêng ở `confirmed`, kiểm JSON PUT, trạng thái `canceled` và 5 trường bất biến. | `—` |
| C-AI-031 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `shipping → pending` (đi ngược) | **VALID** | Đơn riêng ở `shipping`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-032 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `shipping → confirmed` (đi ngược) | **VALID** | Đơn riêng ở `shipping`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-033 | State Transitions | Exploratory | Đúng `[EXP]` cho `shipping → shipping` | **VALID** | Đơn riêng ở `shipping`, kiểm không `5xx`, JSON và giữ nguyên 6 trường. | `—` |
| C-AI-034 | State Transitions | Chắc chắn | Đúng `2xx` + JSON cho `shipping → delivered` | **VALID** | Đơn riêng ở `shipping`, kiểm JSON PUT, trạng thái `delivered` và 5 trường bất biến. | `—` |
| C-AI-035 | State Transitions | Exploratory | Đúng `[EXP]` cho `shipping → canceled` bởi Admin (D5) | **VALID** | Đơn riêng ở `shipping`, đối chiếu theo nhánh thực tế `2xx`/`400`, ghi nhận không tính bug. | `—` |
| C-AI-036 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `delivered → pending` | **VALID** | Đơn riêng ở `delivered`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-037 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `delivered → confirmed` | **VALID** | Đơn riêng ở `delivered`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-038 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `delivered → shipping` | **VALID** | Đơn riêng ở `delivered`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-039 | State Transitions | Exploratory | Đúng `[EXP]` cho `delivered → delivered` | **VALID** | Đơn riêng ở `delivered`, kiểm không `5xx`, JSON và giữ nguyên 6 trường. | `—` |
| C-AI-040 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `delivered → canceled` | **VALID** | Đơn riêng ở `delivered`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-041 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `canceled → pending` | **VALID** | Đơn riêng ở `canceled`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-042 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `canceled → confirmed` | **VALID** | Đơn riêng ở `canceled`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-043 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `canceled → shipping` | **VALID** | Đơn riêng ở `canceled`, chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-044 | State Transitions | Chắc chắn | Đúng `400` + `ERRSCHEMA` cho `canceled → delivered` | **VALID** | Đơn riêng ở `canceled` (từ Admin hủy), chấm `400` + `ERRSCHEMA` và giữ nguyên 6 trường. | `—` |
| C-AI-045 | State Transitions | Exploratory | Đúng `[EXP]` cho `canceled → canceled` | **VALID** | Đơn riêng ở `canceled`, kiểm không `5xx`, JSON và giữ nguyên 6 trường. | `—` |

## 3. Security (8 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| C-AI-046 | Security | Chắc chắn | Đúng `401` + `ERRSCHEMA` cho thiếu `Authorization` và header rỗng | **VALID** | Tách hai biến thể và đọc lại đủ 6 trường bằng JWT chủ đơn. | `—` |
| C-AI-047 | Security | Chắc chắn | Đúng `401` + `ERRSCHEMA` cho thiếu scheme, sai scheme `Basic`, `Bearer ` rỗng | **VALID** | Đủ 3 biến thể, chấm `ERRSCHEMA` và đọc lại đơn sau từng lượt. | `—` |
| C-AI-048 | Security | Chắc chắn | Chỉ chờ *"mẫu có sẵn"* nên dễ `Blocked` nhánh sai chữ ký | **INCOMPLETE** | Cần tự dựng cả JWT sai cấu trúc (`abc.def.ghi`) và JWT sai chữ ký (đổi ký tự cuối chữ ký `adminToken`) ngay trong pre-request script theo `F-06`. | Bổ sung tạo tự động `poolCInvalidSignatureJwt` từ `adminToken` trong pre-request script; chạy đủ 2 biến thể, chấm `401` + `ERRSCHEMA` và snapshot 6 trường. |
| C-AI-049 | Security | Chắc chắn | Chỉ chờ *"mẫu hết hạn đã cấp"* nên dễ `Blocked` | **INCOMPLETE** | Tương tự Pool B, có thể tự dựng JWT có `exp` trong quá khứ trong pre-request script theo `F-06` để không bị `Blocked`. | Bổ sung tạo tự động `poolCExpiredJwt` (`exp` quá khứ) trong pre-request script; tách khỏi biên đồng hồ, chấm `401` + `ERRSCHEMA` và snapshot 6 trường. |
| C-AI-050 | Security | Exploratory | Đúng `[EXP]` cho `bearer` chữ thường, nhiều khoảng trắng, lặp header | **VALID** | Ghi header thực gửi (che token), kiểm bất biến trước/sau. | `—` |
| C-AI-051 | Security | Chắc chắn | `F-01` chưa có fixture `User B`; cần đối chứng Admin ngay trên chính đơn bị từ chối | **INCOMPLETE** | Cần nêu rõ đăng ký `User B` (`role = "user"`, `id !== userAId`) trong setup và đọc lại đơn trước/sau cả lượt `UA`, `UB` rồi mới đối chứng Admin. | Bổ sung setup đăng ký `User B`, khẳng định `403` + `ERRSCHEMA` + đơn giữ nguyên cho cả `UA` và `UB`, rồi đối chứng Admin thành công trên cùng đơn. |
| C-AI-052 | Security | Chắc chắn | Gắn `SC-05` (SQLi) nhưng tự kiểm duyệt chỉ dùng ký tự `@` vô hại | **INVALID** | Tự kiểm duyệt thay payload SQLi bằng `@` làm mất mục tiêu kiểm thử SEC-05 (truy vấn tham số hóa trên `:id`). | Đổi phạm vi về kiểm ký tự đặc biệt (`DP-04`) + kiểm redaction lỗi & toàn vẹn 2 đơn (`400` + `ERRSCHEMA`, ghi chú D1 `404`); bổ sung payload SQLi thật ở `C-HUM-001`. |
| C-AI-053 | Security | Chắc chắn | Gắn `SC-05` (SQLi) nhưng tự kiểm duyệt chỉ dùng `"ghi chú (thử nghiệm)"` (trùng `C-AI-014`) | **INVALID** | Chuỗi vô hại không kiểm thử được SEC-05 trên `status` và trùng phân hoạch chuỗi ngoài enum của `C-AI-014`. | Giữ lại ở mức kiểm redaction lỗi + toàn vẹn 2 đơn đối chứng (`DP-10`, phủ một phần `SC-05`); bổ sung payload SQLi/XSS trên `status` ở `C-HUM-002`. |

## 4. Schema (2 ca)

| ID | Nhóm | Nhãn AI | Nhận xét chính từ `04-review-ai.md` | Nhãn audit | Lý do | Sửa đổi |
| --- | --- | --- | --- | --- | --- | --- |
| C-AI-054 | Schema | Chắc chắn | Tiền điều kiện *"Có response PUT thành công"* dễ bỏ sót nếu lượt gốc fail | **INCOMPLETE** | Phải tham chiếu response của lượt *kỳ vọng* thành công (`C-AI-022`/`025`/`028`/`030`/`034`), không lọc bỏ response lỗi, và chấm độc lập `SV-01` vs `SV-03`. | Sửa tiền điều kiện thành lượt kỳ vọng thành công; tách assertion `SV-01` (JSON PUT) và `SV-03` (`ORDERS` Ajv 6 trường, `additionalProperties: false`). |
| C-AI-055 | Schema | Chắc chắn | Gom 4 mã `400, 401, 403, 404` vào một ô, cần chốt chấm tách từng cặp | **INCOMPLETE** | Cần chỉ định rõ mapping 1-1: `C-AI-012 → 400`, `C-AI-046 → 401`, `C-AI-051 → 403`, `C-AI-002 → 404`, mỗi lượt chấm `ERRSCHEMA` và hậu điều kiện riêng. | Tách assertion từng lớp lỗi 1-1, chấm `ERRSCHEMA` và hậu điều kiện (đơn giữ nguyên / ID vẫn vắng) riêng từng lượt. |

## 5. Tổng hợp kết quả Audit Pool C (55 ca AI)

| Nhãn audit | Số lượng | Danh sách ID |
| --- | ---: | --- |
| **VALID** | **41** | `C-AI-002`, `003`, `008`–`018`, `020`, `021`, `023`–`047`, `050` |
| **INCOMPLETE** | **12** | `C-AI-001`, `004`, `005`, `006`, `007`, `019`, `022`, `048`, `049`, `051`, `054`, `055` |
| **INVALID** | **2** | `C-AI-052`, `C-AI-053` (đều sửa phạm vi về kiểm ký tự/redaction; phần SQLi thật bổ sung bằng `C-HUM-001`, `C-HUM-002`) |
| **Tổng** | **55** | Không loại ca nào; toàn bộ 55 ca đưa vào `05-testcases-final.md` với Expected cuối đã sửa. |
