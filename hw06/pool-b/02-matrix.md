# Ma trận kiểm thử Pool B — `GET /api/orders/:id`

Căn cứ: [yêu cầu Pool B và quyết định D1–D8](01-requirements.md) và [Test Oracle Policy](../test-oracle-policy.md). Đối tượng là API đọc chi tiết một đơn hàng (`GET /api/orders/:id`). Mỗi hàng có mã ổn định (`DP-xx`, `ST-xx`, `SC-xx`, `SV-xx`, `F-xx`) làm đầu vào sinh test case và lập bảng truy vết.

## Quy ước oracle (đã duyệt & chốt)

- **Status thành công:** Chốt **`200 OK`** + `Content-Type: application/json` + schema **orders** (theo D4–D5 và RFC 9110 §15.3.1; ghi chú bổ sung dòng "GET chi tiết thành công → `200`" vào `test-oracle-policy.md` để đồng bộ với dòng GET danh sách).
- **Status cho `:id` sai định dạng (`0`, âm, thập phân, chuỗi ký tự):** Áp theo **D1** — chấp nhận **`400` hoặc `404`** + `ERRSCHEMA` (tuyệt đối không `200`, không `500`, không HTML). Không ép cứng `400` vì đặc tả không phân tách rạch ròi `400`/`404` cho `:id` phi số trên route tham số hóa.
- **Status cho đơn không tồn tại:** **`404`** + `ERRSCHEMA` (theo policy).
- **Status cho JWT thiếu / sai / hết hạn:** **`401`** + `ERRSCHEMA`; bắt buộc không `200` và không trả dữ liệu đơn (theo D2, SEC-02, policy).
- **Status cho IDOR/BOLA (User đọc đơn của User khác):** Chấp nhận **`403` hoặc `404`** + `ERRSCHEMA`; bắt buộc không `200` và không trả dữ liệu đơn (theo D3, FR-11, policy).
- **Exploratory (`[EXP]`):** Mọi ca chưa được spec quy định (ví dụ Admin đọc đơn User khác qua §4.5, query/body lạ, URL thiếu segment, `created_at` timezone) gắn nhãn **`[EXP]`**; chỉ assert bất biến theo policy (không 5xx, là JSON nếu vào endpoint, không lộ dữ liệu, không đổi dữ liệu sai) và **không kết luận bug** nếu không có căn cứ FR/SEC.
- **Quy tắc Fixture / `BLOCKED`:** Các API dựng fixture (`POST /api/register`, `POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`, `PUT /api/orders/:id/cancel`) phải **assert thành công (`2xx` + xác nhận trạng thái/ID) ở từng bước setup**. Nếu bất kỳ bước setup nào thất bại → đánh dấu ca phụ thuộc là **`BLOCKED`**, **không tính `FAIL`** (theo D6).

---

## 1. Domain partitions và giá trị biên

Mặc định (trừ tham số đang kiểm): dùng JWT hợp lệ của chủ đơn (`User A`), `:id` tồn tại thuộc `User A`, không query, không body, có header `X-Student-Id`.

| Mã | Vị trí / tham số | Phân hoạch & giá trị đại diện / biên | Fixture | Expected status | Điều cần xác minh |
| --- | --- | --- | --- | --- | --- |
| DP-01 | Path `:id` — hợp lệ (biên dưới) | `1` (đơn đầu tiên thuộc User A ngay sau DB sạch) | F-01, F-02, F-04 | `200` | Trả đúng đơn `id = 1`, `user_id = userA.id`, đúng schema **orders**. |
| DP-02 | Path `:id` — hợp lệ (trong miền) | ID dương `> 1` thuộc User A (ví dụ đơn thứ 2 trở đi) | F-01, F-02, F-04 | `200` | Trả đúng đơn theo `:id`, khớp `user_id` và dữ liệu fixture đã tạo. |
| DP-03 | Path `:id` — số nguyên dương không tồn tại | ID chưa cấp (ví dụ `999999`, hoặc `maxId + 1` đã xác nhận vắng mặt) | F-01, F-02, F-04 | `404` | `ERRSCHEMA`; không trả `200 {}` hay dữ liệu đơn khác. |
| DP-04 | Path `:id` — biên dưới ngoài miền (`0`) | `0` (ngay dưới biên hợp lệ `1`) | F-01, F-02 | `400` hoặc `404` | `ERRSCHEMA`; không `200`, không `500`/HTML, không trả đơn. |
| DP-05 | Path `:id` — số âm | `-1`, `-999` | F-01, F-02 | `400` hoặc `404` | `ERRSCHEMA`; không `200`, không `500`/HTML. |
| DP-06 | Path `:id` — số thập phân | `1.5`, `1.0` | F-01, F-02 | `400` hoặc `404` | `ERRSCHEMA`; không `200` (ghi nhận riêng nếu `1.0` bị ép kiểu về `1`). |
| DP-07 | Path `:id` — chuỗi ký tự phi số | `abc`, `1abc`, `null`, `undefined`, ký tự đặc biệt `@!$`, `%20` | F-01, F-02 | `400` hoặc `404` | `ERRSCHEMA`; không `200`, không `500`/HTML. |
| DP-08 | Path `:id` — payload SQL Injection (SEC-05) | `1 OR 1=1`, `1' OR '1'='1`, `1' UNION SELECT ...`, `1'; DROP TABLE orders;--`, `1))` | F-01, F-02, F-04 | `400` hoặc `404` | `ERRSCHEMA`; **không `200`**, không `500`/HTML, không lộ lỗi SQLite/stack trace, không lộ đơn hàng hay phá bảng `orders`. |
| DP-09 | Path `:id` — thiếu segment | `/api/orders`, `/api/orders/` | F-01, F-02 | `[EXP]` Exploratory | Xác nhận router xử lý thế nào; không `5xx`, không lộ danh sách đơn. |
| DP-10 | Path `:id` — biểu diễn & biên trên chưa quy định | `01` (số 0 đầu), `+1`, `99999999999999999999` (số cực lớn vượt `MAX_SAFE_INTEGER`), chữ số Unicode | F-01, F-02, F-04 | `[EXP]` Exploratory | Không `5xx`, trả JSON; ghi nhận hành vi chuẩn hóa/từ chối. |
| DP-11 | Header `Authorization` — token đúng chủ đơn | `Authorization: Bearer <tokenA>` đọc đơn của A; `Bearer <tokenB>` đọc đơn của B | F-01, F-02, F-03, F-04, F-05 | `200` | Trả đúng đơn của chủ sở hữu tương ứng, `user_id` khớp JWT. |
| DP-12 | Header `Authorization` — không có token | Thiếu hẳn header `Authorization`, hoặc `Authorization:` rỗng | F-01, F-04 | `401` | `ERRSCHEMA`; **không `200`**, không trả dữ liệu đơn (SEC-02). |
| DP-13 | Header `Authorization` — sai scheme / thiếu token sau `Bearer` | `Authorization: <tokenA>` (thiếu `Bearer`), `Authorization: Bearer `, `Authorization: Basic dGVzdDp0ZXN0` | F-01, F-02, F-04 | `401` | `ERRSCHEMA`; không `200`, không lộ dữ liệu đơn (SEC-02). |
| DP-14 | Header `Authorization` — token sai cấu trúc / sai chữ ký / bị sửa payload | `Bearer abc.def.ghi`, JWT tự ký sai secret, JWT sửa `id` trong payload (không ký lại), JWT `alg: none` | F-01, F-04, F-06 | `401` | `ERRSCHEMA`; không `200`, không lộ dữ liệu đơn (SEC-02). |
| DP-15 | Header `Authorization` — token hết hạn | JWT có claim `exp` trong quá khứ (nếu SUT/fixture tạo được) hoặc token đã hết hạn kiểm soát | F-01, F-04, F-06 | `401` | `ERRSCHEMA`; không `200`, không lộ dữ liệu đơn (SEC-02). Ghi chú nếu SUT ký JWT không đặt `exp`. |
| DP-16 | Header `Authorization` — token của User khác (IDOR/BOLA) | `Bearer <tokenA>` đọc `orderB`; và ngược lại `Bearer <tokenB>` đọc `orderA` | F-01, F-02, F-03, F-04, F-05 | `403` hoặc `404` | `ERRSCHEMA`; **bắt buộc không `200`** và không trả dữ liệu đơn người khác (FR-11, OWASP API1:2023). |
| DP-17 | Header `Authorization` — token của Admin đọc đơn User khác | `Bearer <adminToken>` gọi `GET /api/orders/:orderA` và `GET /api/orders/:orderB` | F-01, F-02, F-03, F-04, F-05 | `[EXP]` Exploratory | Đặc tả §4.5 chưa quy định quyền Admin (D3): gắn `[EXP]`, không `5xx`, là JSON, **không kết luận bug**. |
| DP-18 | Header `Authorization` — biến thể scheme / định dạng biên | `bearer <tokenA>` (chữ thường), nhiều khoảng trắng sau `Bearer`, header `Authorization` lặp | F-01, F-02, F-04 | `[EXP]` Exploratory | Không `5xx`, là JSON; ghi nhận hành vi chấp nhận hay từ chối. |
| DP-19 | Query string ngoài hợp đồng | `?user_id=3`, `?status=delivered`, `?foo=bar`, `?a=1&a=2` | F-01, F-02, F-04, F-05 | `[EXP]` Exploratory *(riêng bypass IDOR bằng `?user_id=` là Chắc chắn)* | Query lạ không được ghi đè quyền sở hữu hoặc ID đơn; không `5xx`, là JSON. |
| DP-20 | Body ngoài hợp đồng trên GET | Body rỗng, `{}`, `{"user_id": 3}`, JSON lỗi cú pháp kèm `Content-Type: application/json` | F-01, F-02, F-04 | `[EXP]` Exploratory | Không `5xx`, không làm đổi dữ liệu đơn, không ghi đè quyền sở hữu. |
| DP-21 | Header khác & HTTP method ngoài §4.5 | `Accept: text/html`, `Accept: application/xml`; `POST`/`DELETE`/`PATCH`/`HEAD`/`OPTIONS /api/orders/:id` | F-01, F-02, F-04 | `[EXP]` Exploratory | Không `5xx`; `HEAD`/`OPTIONS` miễn kiểm JSON body; không làm thay đổi trạng thái đơn hàng trong DB. |

---

## 2. Data State (5 trạng thái FR-10) và phạm vi FR

`GET /api/orders/:id` là API chỉ đọc, phản ánh đúng trạng thái hiện tại của đơn hàng theo FR-10. Mọi chuyển trạng thái trong bước setup phải dùng đúng chuỗi hợp lệ và **assert thành công từng bước** (setup lỗi → `BLOCKED`).

| Mã | Trạng thái dữ liệu | Cách dựng fixture bắt buộc (assert từng bước; lỗi → `BLOCKED`) | Expected status | Thuộc tính cần đối chiếu |
| --- | --- | --- | --- | --- |
| ST-01 | `pending` | User A `POST /api/checkout` (assert 2xx + `orderId` integer) | `200` | Chủ đơn A đọc được đơn, `status === "pending"`, đúng schema **orders**, đúng `shipping_address` và `user_id`. |
| ST-02 | `confirmed` | Từ đơn `pending` (F-04), Admin gọi `PUT /api/admin/orders/:id/status` với `{"status":"confirmed"}` (assert 2xx) | `200` | Cùng `id` và `user_id`, `status === "confirmed"`, các trường khác không bị sai lệch. |
| ST-03 | `shipping` | Từ đơn `confirmed` (ST-02), Admin gọi `PUT /api/admin/orders/:id/status` với `{"status":"shipping"}` (assert 2xx) | `200` | Cùng `id` và `user_id`, `status === "shipping"`. |
| ST-04 | `delivered` | Từ đơn `shipping` (ST-03), Admin gọi `PUT /api/admin/orders/:id/status` với `{"status":"delivered"}` (assert 2xx) | `200` | Chủ đơn vẫn đọc được đơn ở trạng thái kết thúc, `status === "delivered"`. |
| ST-05 | `canceled` | Tạo **đơn riêng** ở `pending` cho User A, sau đó User A gọi **`PUT /api/orders/:id/cancel`** khi đơn còn `pending` (assert 2xx) | `200` | Chủ đơn vẫn đọc được đơn ở trạng thái kết thúc, `status === "canceled"`. |
| ST-06 | Tính bất biến khi đọc lặp (idempotency) | Gọi `GET /api/orders/:id` 2 lần liên tiếp trên cùng đơn ổn định | `200` cả hai | Hai JSON phản hồi giống hệt nhau ở cả 6 trường; `GET` không làm đổi trạng thái hay dữ liệu. |
| ST-07 | Tài nguyên không tồn tại | ID dương đã xác nhận vắng mặt (`999999`), JWT A hợp lệ | `404` | `ERRSCHEMA`, không trả dữ liệu đơn nào. |
| ST-08 | Tồn tại nhưng thuộc User khác (nhiều trạng thái) | Đơn của User B (ở `pending` và sau khi chuyển trạng thái), JWT hợp lệ thuộc User A | `403` hoặc `404` | `ERRSCHEMA`, không trả dữ liệu của B ở bất kỳ trạng thái nào. |

### Phạm vi FR liên quan

| FR | Phạm vi áp dụng cho Pool B |
| --- | --- |
| FR-11 | Áp dụng trực tiếp: quyền chỉ xem đơn hàng của chính mình (chống IDOR) và 4 trường dữ liệu nguồn (`id`, `created_at`, `total_amount`, `status`). Định dạng hiển thị mã đơn/ngày/tiền, nhãn tiếng Việt và màu trạng thái thuộc UI (D7). |
| FR-10 | Áp dụng để kiểm tra enum 5 trạng thái và đồng bộ dữ liệu khi đọc sau các chuyển trạng thái hợp lệ. Kiểm tra ma trận chuyển trạng thái hợp lệ/không hợp lệ và quyền Admin hủy đơn `shipping` thuộc Pool C (`PUT /api/admin/orders/:id/status`, D5). |
| FR-08 | `POST /api/checkout` chỉ dùng dựng fixture tạo `orderId` (D6); không kiểm tra nghiệp vụ giỏ hàng / tự tính `total_amount`. |
| FR-02 / FR-01 | `POST /api/login` và `POST /api/register` chỉ dùng dựng tài khoản và lấy JWT fixture (D8). |
| FR-12 | Áp dụng gián tiếp ở bước setup khi dùng Admin token gọi `PUT /api/admin/orders/:id/status`. |

---

## 3. Security (SEC-01–SEC-07 & BOLA/IDOR)

| Mã | Yêu cầu bảo mật | Áp dụng ở `GET /api/orders/:id` | Fixture | Expected status | Điều cần đối chiếu |
| --- | --- | --- | --- | --- | --- |
| SC-01 | SEC-01 — mật khẩu không lưu plaintext | Không áp dụng trực tiếp (không xác minh được lưu trữ DB qua GET đơn). Kiểm phụ: phản hồi GET không chứa field nhạy cảm (`password`, `token`, `reset_token`, `email`). | F-01, F-02, F-04 | `200` (kiểm phụ trên phản hồi hợp lệ) | Không có trường nhạy cảm nào xuất hiện trong JSON đơn (quan sát `user.password` ở `POST /api/login` chỉ ghi chú ngoài Pool B theo D8). |
| SC-02 | SEC-02 — yêu cầu JWT hợp lệ | **Áp dụng trực tiếp** (đầu Mục 4 API Spec). Phủ thiếu header, rỗng, thiếu `Bearer`, sai chữ ký, sửa payload, `alg: none`, hết hạn (DP-12..DP-15). | F-01, F-04, F-06 | `401` | `ERRSCHEMA`; **bắt buộc không `200`** và không trả dữ liệu đơn. |
| SC-03 | SEC-03 — kiểm tra `role = 'admin'` | Không áp dụng như một endpoint Admin (§4.5 là endpoint người dùng). Riêng việc Admin đọc đơn của User khác qua §4.5 chưa quy định (D3, DP-17). | F-01, F-02, F-03, F-04, F-05 | `[EXP]` Exploratory | Ghi nhận hành vi khi Admin gọi §4.5 với `orderA`/`orderB`; không kết luận bug. |
| SC-04 | SEC-04 — escape dữ liệu khi hiển thị | Escape là trách nhiệm UI (D7). Ở mức API: tạo đơn có `shipping_address` chứa HTML/XSS (`<script>alert(1)</script>`) và đọc lại qua GET. | F-01, F-02, F-07 | `[EXP]` Exploratory (`200` + JSON) | `Content-Type: application/json` (không phải `text/html`), không `5xx`; ghi nhận giá trị `shipping_address` trả nguyên văn hay đã encode. |
| SC-05 | SEC-05 — Parameterized Query (SQL Injection) | **Áp dụng trực tiếp** trên path `:id` (DP-08): tautology (`1 OR 1=1`, `1' OR '1'='1`), `UNION SELECT` bảng `users`, stacked query (`1'; DROP TABLE orders;--`), error-based (`1))`). | F-01, F-02, F-04, F-05 | `400` hoặc `404` | `ERRSCHEMA`; **không `200`**, không `500`/HTML, không lộ `SQLITE_`/stack trace/dữ liệu `users`/đơn của User B, và hậu điều kiện bảng `orders` không bị xóa/sửa. |
| SC-06 | SEC-06 — không cho đổi `role` qua hồ sơ | **Không áp dụng** — GET chi tiết đơn không cập nhật hồ sơ user. | — | Không áp dụng | Ghi lý do loại trừ trong báo cáo. |
| SC-07 | SEC-07 — OTP đặt lại mật khẩu | **Không áp dụng** — GET chi tiết đơn dùng JWT, không xử lý OTP. | — | Không áp dụng | Ghi lý do loại trừ trong báo cáo. |
| SC-08 | FR-11 / OWASP API1:2023 — BOLA / IDOR | **Áp dụng trực tiếp**: User A đọc `orderB`, User B đọc `orderA` (2 chiều), và thử vượt quyền bằng `?user_id=<userB.id>` hoặc body `{"user_id": <userB.id>}` kèm token A. Có mẫu đối chứng User B tự đọc `orderB` thành công (`200`). | F-01, F-02, F-03, F-04, F-05 | `403` hoặc `404` | `ERRSCHEMA`; **bắt buộc không `200`** và không trả bất kỳ trường nào của đơn người khác. |

---

## 4. Schema validation

| Mã | Phản hồi / trường | Quy tắc kiểm (Ajv / JSON Schema) | Căn cứ |
| --- | --- | --- | --- |
| SV-01 | Thành công — `Content-Type` & cấu trúc gốc | `Content-Type` bắt đầu `application/json`; body là **1 JSON object** (không phải array, không phải `{}` rỗng). | Policy mục Schema; D4. |
| SV-02 | Thành công — đúng 6 trường bắt buộc, không thừa | `required: ["id", "user_id", "total_amount", "status", "shipping_address", "created_at"]`, `additionalProperties: false` (cấm `items`, `password`, hay bất kỳ trường thừa nào). | Policy schema **orders** ("Không được có field ngoài danh sách trên"); D4. |
| SV-03 | `id` & `user_id` | Đều là `integer`, `minimum: 1`, không `null`; `id` khớp path `:id`, `user_id` khớp `user.id` từ login fixture. | Policy schema **orders**; D1, D4, FR-11. |
| SV-04 | `total_amount` | `integer`, `minimum: 0`, không `null`, không phải `string`. | Policy schema **orders**; D4. |
| SV-05 | `status` | `string`, không `null`, thuộc enum `["pending", "confirmed", "shipping", "delivered", "canceled"]`, khớp đúng trạng thái fixture. | Policy schema **orders**; D4–D5, FR-10. |
| SV-06 | `shipping_address` | `string`, không `null`; khớp địa chỉ đã gửi ở fixture (kể cả tiếng Việt có dấu / dấu câu). | Policy schema **orders**; D4, D7. |
| SV-07 | `created_at` | `string`, `minLength: 1` (datetime không rỗng). Kiểm tra định dạng `"YYYY-MM-DD HH:MM:SS"` và múi giờ ở mức `[EXP]` Exploratory. | Policy schema **orders**; D4. |
| SV-08 | Schema phản hồi lỗi (`400`, `401`, `403`, `404`) | `Content-Type` bắt đầu `application/json`; JSON object có `error` kiểu `string` không rỗng; không trả HTML, không trả dữ liệu đơn, không lộ `/SQLITE_|syntax error|near "/i` hay stack trace `/\n\s+at\s/`. | Policy mục Schema phản hồi lỗi; D1–D3. |
| SV-09 | Schema trên đủ 5 trạng thái | Áp dụng lại bộ JSON Schema SV-01..SV-07 cho cả 5 trạng thái (`pending`, `confirmed`, `shipping`, `delivered`, `canceled`), đảm bảo không trạng thái nào thiếu trường hoặc đổi kiểu dữ liệu. | D4, D5. |

---

## 5. Fixture cần có (và quy tắc `BLOCKED`)

| Mã | Fixture | Cách dựng chính xác & assert từng bước |
| --- | --- | --- |
| F-01 | DB sạch (ngoài collection) | Dừng `node server.js`, chạy `git checkout -- backend/database.sqlite`, khởi động lại `node server.js` và đợi cổng 3000 sẵn sàng. |
| F-02 | User A & Admin (tài khoản seed) | `POST /api/login` cho `test@eshop.com` / `Test1234!` (lưu `userAToken`, `userAId`) và `admin@eshop.com` / `Admin123!` (lưu `adminToken`, `adminId`). Assert `200` + có `token` & `user.id`; lỗi → `BLOCKED`. Luôn che mật khẩu/token trong log (D8). |
| F-03 | User B (bắt buộc tạo mới) | **`POST /api/register`** tạo User B mới (email duy nhất, ví dụ `hw06_userb_<ts>@eshop.com`, mật khẩu mạnh đạt FR-01 `UserB123!`), assert 2xx; tiếp theo `POST /api/login` cho User B (assert `200` + lưu `userBToken`, `userBId`). Bất kỳ bước nào lỗi → đánh các ca IDOR là `BLOCKED`. |
| F-04 | Tập đơn của User A ở đủ 5 trạng thái | (1) Đơn `orderA_pending`: User A `POST /api/checkout` (assert 2xx + `orderId` integer).<br>(2) Đơn `orderA_flow` (hoặc 3 đơn riêng) cho `confirmed` / `shipping` / `delivered`: User A `POST /api/checkout` → Admin `PUT /api/admin/orders/:id/status` tuần tự **`pending → confirmed`** (assert 2xx, đọc/lưu) → **`confirmed → shipping`** (assert 2xx, đọc/lưu) → **`shipping → delivered`** (assert 2xx, đọc/lưu). Chỉ dùng chuỗi chuyển hợp lệ FR-10.<br>(3) Đơn `orderA_canceled`: User A `POST /api/checkout` (ở `pending`, assert 2xx) → User A gọi **`PUT /api/orders/:id/cancel`** khi đơn còn `pending` (assert 2xx).<br>Nếu bất kỳ bước chuyển trạng thái nào không trả 2xx → đánh ca phụ thuộc là **`BLOCKED`**, không tính `FAIL`. |
| F-05 | Đơn của User B (để kiểm IDOR 2 chiều) | User B gọi `POST /api/checkout` với địa chỉ phân biệt được (ví dụ `"456 Nguyen Hue, User B"`), assert 2xx + lưu `orderBId`. Xác nhận đối chứng: User B gọi `GET /api/orders/{{orderBId}}` phải trả `200` với `user_id = userBId`. |
| F-06 | Token lỗi / giả / hết hạn | Chuỗi rác `abc.def.ghi`, JWT ký bằng secret sai, JWT sửa payload không ký lại, JWT `alg: none`, và JWT có `exp` quá khứ (ký từ cùng cấu trúc payload hoặc token hết hạn kiểm soát). |
| F-07 | Đơn có địa chỉ chứa HTML/XSS & tiếng Việt | User A `POST /api/checkout` với `shipping_address: "<script>alert(1)</script> — 123 Lê Lợi, Q.1"`, assert 2xx + lưu `orderXssId` (lỗi → `BLOCKED`). |

---

## 6. Ghi nhận các điểm AI bỏ sót đã sửa tay khi duyệt ma trận

1. **Bổ sung mã hàng (`DP-01..21`, `ST-01..08`, `SC-01..08`, `SV-01..09`, `F-01..07`)**: Bản AI gốc không đánh mã hàng, gây khó lập bảng truy vết ở bước sinh test case.
2. **Sửa status thành công & status cho `:id` sai định dạng**: Bản AI gốc để toàn bộ ca thành công là *"Cần xác minh status thành công"* và ép cứng `400` cho `:id` sai định dạng (`0`, `-1`, `1.5`, `abc`) dù D1 & D4–D5 đã chốt `200` cho GET thành công và `400`/`404` cho `:id` sai định dạng (tránh false fail nếu Express/SQLite trả `404`).
3. **Bổ sung đầy đủ payload SQL Injection cụ thể cho `:id` (DP-08, SC-05)**: Bản AI gốc chỉ nói chung chung "ID sai miền và sai định dạng" ở mục SEC-05 mà không liệt kê các lớp SQLi (`1 OR 1=1`, `1' OR '1'='1`, `UNION SELECT`, `DROP TABLE`, `1))`).
4. **Tách rõ cả 5 nhánh token ngay trong bảng phân hoạch Authorization (DP-11..DP-17)**: Bản AI gốc gộp rời rạc khiến thiếu nhánh token User khác (IDOR 2 chiều) và nhánh token Admin (`[EXP]`, không kết luận bug) trong nhóm Domain Partitions.
5. **Chuẩn hóa quy trình dựng fixture phụ thuộc Pool C & đơn `canceled` (ST-01..ST-05, F-04)**: Bản AI gốc viết mơ hồ *"từ `pending` hoặc `confirmed`"* và chưa nêu rõ đường dẫn API cụ thể. Đã chốt rõ: `confirmed`/`shipping`/`delivered` đi đúng chuỗi hợp lệ `pending → confirmed → shipping → delivered` qua `PUT /api/admin/orders/:id/status`; `canceled` tạo qua `PUT /api/orders/:id/cancel` khi đơn còn `pending`; bắt buộc assert từng bước setup và lỗi setup → `BLOCKED`, không tính `FAIL`.
6. **Bắt buộc tạo User B qua `POST /api/register` và tạo đơn của cả hai User (F-03, F-05, SC-08)**: Bản AI gốc viết *"đăng ký User B nếu cần"* (dễ thiếu tài khoản thứ 2 do DB seed chỉ có 1 user thường). Đã chốt bắt buộc đăng ký User B, tạo đơn cho cả A và B, và kiểm IDOR 2 chiều (kèm thử bypass qua query/body `user_id`).
7. **Bổ sung ca SEC-04 với `shipping_address` chứa `<script>` (SC-04, F-07)**: Bản AI gốc chỉ dùng địa chỉ văn bản thông thường có dấu, bỏ sót kiểm tra `Content-Type: application/json` khi địa chỉ chứa thẻ HTML/XSS.
