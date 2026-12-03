# Pool A — `GET /api/products`: Ma trận kiểm thử

> Đầu vào: `hw06/pool-a/01-requirements.md` (RQ-01..RQ-13; quyết định xác minh **D1..D11** ở mục 6) và `hw06/test-oracle-policy.md`.
> Tài liệu này là **ma trận điều kiện kiểm thử**, chưa phải test case (chưa có bước, dữ liệu cụ thể từng request, hay script).

## 0. Quy ước

**Expected status lấy từ `test-oracle-policy.md`, cộng quyết định D2 cho ca thành công:**

| Ký hiệu | Nghĩa | Căn cứ |
| --- | --- | --- |
| `200+[]` | `200` + body là JSON array (có thể rỗng) | D2 (`01-requirements.md` §6). `test-oracle-policy.md` **chưa có dòng này** — cần bổ sung để đồng bộ. |
| `400+err` | `400` + `{"error": "<string>"}`, DB không đổi | Policy, Status code: "Input sai định dạng / giá trị không hợp lệ" |
| `401` | Thiếu token / token không hợp lệ | Policy, Status code dòng 1; D11 |
| `403` | Token hợp lệ, role khác admin; không 2xx, DB không đổi | Policy, Status code dòng 2; D11 |
| `SAFE` | Không khẳng định status; chỉ assert: không 5xx, là JSON, không lộ dữ liệu, dữ liệu không bị đổi sai | Policy, "Điểm tài liệu không quy định" |

**Nhãn:**

- **Chắc chắn** — expected có căn cứ trực tiếp (policy, spec, FR/SEC, hoặc quyết định D1..D11). Sai expected là bug.
- **Cần xác minh** — expected là kỳ vọng chuẩn đã chốt nhưng D3 yêu cầu xác nhận khi chạy (substring, không phân biệt hoa-thường ASCII). Kết quả lệch cần đối chiếu lại trước khi báo bug.
- **Exploratory** — tài liệu không quy định; chỉ assert `SAFE` (cộng điều kiện chấp nhận riêng nếu có); không đưa vào thống kê bug nếu không có căn cứ FR/SEC.

**Không assert thứ tự phần tử** ở bất kỳ ca nào (D7): chỉ so sánh **tập** `id`.

**Áp dụng cho mọi request:** header `X-Student-Id: {StudentID}` (yêu cầu của đề HW06, không phải tham số của SUT, không tạo phân vùng riêng).

**Tham số của endpoint:**

| Loại | Tham số | Ghi chú |
| --- | --- | --- |
| Path | — | Không có path param. Biến thể đường dẫn xếp ở nhóm 1.D (exploratory). |
| Query | `search` (tùy chọn) | Tham số duy nhất được spec định nghĩa (§3.1). |
| Body | — | GET không có body theo spec; ca gửi body xếp ở 1.D (exploratory). |
| Header | `Authorization` | Endpoint public (D6); dùng để kiểm token không làm đổi kết quả, và làm fixture cho ghi dữ liệu. |
| Header | `Accept` | Spec không nói; exploratory. |

## 1. Domain partitions & giá trị biên

Dữ liệu tham chiếu = seed (S0): `1 iPhone 15 Pro Max`, `2 Samsung Galaxy S24 Ultra`, `3 MacBook Pro M3`, `4 Tai nghe AirPods Pro 2`, `5 Bàn phím cơ Keychron Q1`.

### 1.A Query `search` — phân vùng hợp lệ

| ID | Phân vùng | Đầu vào | Trạng thái | Expected | Nhãn | Truy vết |
| --- | --- | --- | --- | --- | --- | --- |
| DP-01 | Không có `search` | `GET /api/products` | S0 | `200+[]`, tập id = {1..5} | Chắc chắn (D2, D7) | RQ-01, RQ-02, FR-05 |
| DP-02 | Khớp nguyên tên | `search=iPhone 15 Pro Max` | S0 | `200+[]`, tập id = {1} | Chắc chắn (mọi kiểu so khớp đều cho id 1) | RQ-03 |
| DP-03 | Tiền tố, đúng hoa-thường | `search=iPhone` | S0 | `200+[]`, {1} (đã quan sát) | Cần xác minh (D3 — substring) | RQ-03 |
| DP-04 | Chuỗi con ở giữa, khớp nhiều sản phẩm | `search=Pro` | S0 | `200+[]`, {1, 3, 4} | Cần xác minh (D3 — substring) | RQ-03 |
| DP-05 | Hậu tố | `search=Q1` | S0 | `200+[]`, {5} | Cần xác minh (D3 — substring) | RQ-03 |
| DP-06 | Khác hoa-thường (ASCII) | `search=iphone`, `search=IPHONE` | S0 | `200+[]`, {1} | Cần xác minh (D3 — không phân biệt hoa-thường) | RQ-03 |
| DP-07 | Từ khóa chỉ có trong `description`, không có trong tên | `search=Apple` | S0 | `200+[]`, `[]` | Chắc chắn (D3: bắt buộc chỉ tìm theo `name`; §3.1, FR-05) | RQ-03, FR-05 |
| DP-08 | Tiếng Việt có dấu, gõ đúng dấu | `search=Bàn phím` (URL-encode UTF-8) | S0 | `200+[]`, {5} | Cần xác minh (D3 — substring) | RQ-03 |
| DP-09 | Tiếng Việt bỏ dấu | `search=Ban phim` | S0 | `SAFE`; ghi nhận có khớp id 5 không | Exploratory (D3) | RQ-03 |
| DP-10 | Nhiều từ liền nhau | `search=Pro Max` | S0 | `200+[]`, {1} | Cần xác minh (D3 — substring) | RQ-03 |
| DP-11 | Nhiều từ không liền / đảo thứ tự | `search=Max Pro` | S0 | `SAFE` | Exploratory | RQ-03 |
| DP-12 | Chữ số | `search=2` | S0 | `200+[]`, {2, 4} ("S24", "Pro 2") | Cần xác minh (D3 — substring) | RQ-03 |
| DP-13 | Không có kết quả | `search=zzzz-khong-ton-tai` | S0 | `200+[]`, `[]` (không phải `404`) | Chắc chắn (D2) | RQ-04 |
| DP-14 | Khoảng trắng mã hóa `+` / `%20` | `search=iPhone+15`, `search=iPhone%2015` | S0 | `200+[]`, {1}; hai cách mã hóa cho cùng kết quả | Chắc chắn (chuẩn URL query; cả hai là chuỗi con đầu của tên id 1) | RQ-03 |

### 1.B Query `search` — biên & phân vùng đặc biệt

| ID | Phân vùng | Đầu vào | Trạng thái | Expected | Nhãn | Truy vết |
| --- | --- | --- | --- | --- | --- | --- |
| DP-15 | Rỗng | `search=` | S0 | `SAFE`; kỳ vọng `200`, tập id = {1..5} (tương đương không lọc) | Exploratory (D4) | RQ-05 |
| DP-16 | Chỉ khoảng trắng | `search=%20%20` | S0 | `SAFE` | Exploratory (D3) | RQ-05 |
| DP-17 | Khoảng trắng đầu-cuối | `search=%20iPhone%20` | S0 | `SAFE`; ghi nhận có trim không | Exploratory (D3) | RQ-03 |
| DP-18 | Độ dài biên dưới: 1 ký tự | `search=Q` | S0 | `200+[]`, {5} (chỉ "Keychron Q1" có chữ q, bất kể hoa-thường) | Cần xác minh (D3 — substring) | RQ-03 |
| DP-19 | Dài: 255 ký tự | `search=` + 255 × `a` | S0 | `SAFE`; kỳ vọng `200`, `[]` | Exploratory (độ dài tối đa không quy định; D2) | RQ-03 |
| DP-20 | Rất dài: ~10 000 ký tự | `search=` + 10 000 × `a` | S0 | `SAFE` (chấp nhận `200 []` hoặc 4xx; không 5xx, không treo) | Exploratory | RQ-03 |
| DP-21 | Ký tự wildcard của LIKE | `search=%25` (`%`), `search=_` | S0 và S5 (có sản phẩm tên chứa `%`/`_`, F-08) | `SAFE`; ghi nhận: S0 trả `[]` (ký tự thường) hay cả 5 sản phẩm (wildcard) | Exploratory (D5) | RQ-08 |
| DP-22 | Dấu nháy | `search='`, `search="` | S0 | `200 []` hoặc `400+err`; không `500`, không HTML, không lộ lỗi CSDL | Chắc chắn (D5, SEC-05, policy schema lỗi) | RQ-08, SEC-05 |
| DP-23 | Ký tự HTML | `search=<script>alert(1)</script>` | S0 | `200+[]`, `[]`, `Content-Type: application/json` | Chắc chắn (D2, D9) | RQ-09, SEC-04 |
| DP-24 | Unicode ngoài BMP / emoji | `search=📱` | S0 | `SAFE`; kỳ vọng `200`, `[]` | Exploratory | RQ-03 |
| DP-25 | Byte NUL / ký tự điều khiển | `search=%00`, `search=%0A` | S0 | `SAFE` | Exploratory | RQ-03 |
| DP-26 | Mã hóa phần trăm sai | `search=%E0%A4%A` | S0 | `SAFE`; nếu từ chối thì phải là `400+err` | Exploratory (D2) | RQ-05 |

### 1.C Dạng tham số query

| ID | Phân vùng | Đầu vào | Trạng thái | Expected | Nhãn | Truy vết |
| --- | --- | --- | --- | --- | --- | --- |
| DP-27 | `search` lặp lại | `search=iPhone&search=Samsung` | S0 | `SAFE` (không 5xx, JSON hợp lệ) | Exploratory (D4) | RQ-05 |
| DP-28 | `search` dạng mảng / object | `search[]=iPhone`, `search[a]=b` | S0 | `SAFE` | Exploratory (D4) | RQ-05 |
| DP-29 | Tham số không định nghĩa | `foo=bar` | S0 | `SAFE` | Exploratory (D4) | RQ-05 |
| DP-30 | Sai hoa-thường tên tham số | `Search=iPhone` | S0 | `SAFE` | Exploratory (D4) | RQ-05 |
| DP-31 | Tham số phân trang / sắp xếp tự đoán | `page=2&limit=1&sort=price` | S0 | `SAFE`; theo D7 kỳ vọng vẫn trả đủ {1..5} | Exploratory (D7) | RQ-02 |

### 1.D Header, body, path, method

| ID | Phân vùng | Đầu vào | Trạng thái | Expected | Nhãn | Truy vết |
| --- | --- | --- | --- | --- | --- | --- |
| DP-32 | Không có `Authorization` | — | S0 | `200+[]`, {1..5} (đã quan sát) | Chắc chắn (D6: endpoint public) | RQ-07 |
| DP-33 | Token user hợp lệ | `Bearer <user token>` | S0 | `200+[]`, cùng tập id và cùng nội dung như DP-32 | Chắc chắn (D6) | RQ-07 |
| DP-34 | Token admin hợp lệ | `Bearer <admin token>` | S0 | `200+[]`, cùng tập id như DP-32; không thêm field nhạy cảm | Chắc chắn (D6, D1) | RQ-07 |
| DP-35 | Token sai định dạng / chữ ký sai | `Bearer abc.def.ghi` | S0 | `200` (bỏ qua token) hoặc `401`; không 5xx | Exploratory (D6) | RQ-07 |
| DP-36 | `Authorization` không có tiền tố `Bearer` | `<user token>` trơn, `Basic xxx` | S0 | `SAFE` | Exploratory (D6) | RQ-07 |
| DP-37 | `Accept` khác JSON | `Accept: text/html`, `Accept: application/xml` | S0 | `SAFE`; ghi nhận Content-Type trả về | Exploratory | RQ-01 |
| DP-38 | GET có body JSON | body `{"search":"iPhone"}` | S0 | `SAFE`; ghi nhận body có bị bỏ qua không | Exploratory | RQ-01 |
| DP-39 | Biến thể đường dẫn | `/api/products/` (dấu `/` cuối), `/API/products` | S0 | `SAFE` | Exploratory | RQ-01 |
| DP-40 | Method không có trong spec | `PATCH /api/products`, `HEAD`, `OPTIONS` | S0 | `SAFE`; `HEAD` không body; ghi nhận CORS ở `OPTIONS` | Exploratory (policy không có dòng cho 405) | RQ-12 |

## 2. State transitions

**FR-10 không áp dụng:** FR-10 là state machine của **đơn hàng** (`pending → confirmed → shipping → delivered`, `canceled`). Sản phẩm không có trường trạng thái và đặc tả không mô tả chuyển trạng thái nào cho sản phẩm.

**Dùng Data State:** trạng thái = tập sản phẩm trong DB, thay đổi bằng `POST/PUT/DELETE /api/products` (§3.3, chỉ là phụ trợ). `GET /api/products` là oracle đọc lại; theo D10, mọi thay đổi phải phản ánh ngay.

| Trạng thái | Mô tả | Cách dựng |
| --- | --- | --- |
| S0 | Seed: 5 sản phẩm | F-01 |
| S1 | S0 + sản phẩm fixture `P` | Admin `POST` (F-05) |
| S2 | S1 nhưng `P` đã đổi tên | Admin `PUT /api/products/{P.id}` |
| S3 | S2 sau khi xóa `P` | Admin `DELETE /api/products/{P.id}` |
| S4 | DB không còn sản phẩm nào | Admin xóa id 1..5 (F-09) |
| S5 | S0 + sản phẩm có dữ liệu đặc biệt (HTML, `%`, `_`, thiếu field tùy chọn) | F-06, F-08, F-10 |

| ID | Chuyển trạng thái | Hành động | Expected (request ghi) | Expected (`GET` đọc lại) | Nhãn | Truy vết |
| --- | --- | --- | --- | --- | --- | --- |
| ST-01 | S0 → S0 (GET là thao tác an toàn) | `GET` hai lần liên tiếp | — | Hai response cùng tập phần tử, cùng nội dung; DB không đổi | Chắc chắn (policy: dữ liệu không bị đổi sai) | RQ-02 |
| ST-02 | S0 → S1 | Admin thêm `P` | 2xx (setup) | Tập id = {1..5, `P.id`}; phần tử `P` có `name/price/description/imageUrl/category_id` đúng giá trị đã gửi | Chắc chắn (D10) | RQ-10 |
| ST-03 | S1: tìm sản phẩm mới | `search=<tên P>` | — | `200+[]`, {`P.id`} | Chắc chắn (D10; tên `P` là duy nhất nên khớp nguyên tên) | RQ-03, RQ-10 |
| ST-04 | S1 → S2 | Admin sửa tên `P` | 2xx (setup) | `P` mang tên mới; `search=<tên cũ>` → `[]`; `search=<tên mới>` → {`P.id`}; 5 sản phẩm seed không đổi | Chắc chắn (D10) | RQ-10 |
| ST-05 | S2 → S3 | Admin xóa `P` | 2xx (setup) | Tập id = {1..5}; `search=<tên P>` → `[]` | Chắc chắn (D10: xóa thì không còn trong danh sách) | RQ-10 |
| ST-06 | S0 → S4 | Admin xóa id 1..5 | 2xx mỗi lần (setup) | `200+[]`, `[]` | Chắc chắn (D2, D7, D10) | RQ-02, RQ-04 |
| ST-07 | S4: tìm khi DB rỗng | `search=iPhone` | — | `200+[]`, `[]` | Chắc chắn (D2) | RQ-04 |
| ST-08 | S0 ↛ S1 (không token) | `POST /api/products` không `Authorization` | `401` | Tập id vẫn = {1..5} | Chắc chắn (policy dòng 1; D11; FR-12; SEC-02) | RQ-11 |
| ST-09 | S0 ↛ S1 (token user) | `POST /api/products` bằng token `test@eshop.com` | `403` | Tập id vẫn = {1..5} | Chắc chắn (policy dòng 2; D11; FR-12; SEC-03) | RQ-11 |

**Đã loại theo D11** (giữ tối đa 2 ca hậu điều kiện ghi trái phép, không lấn sang FR-15): user `PUT`/`DELETE /api/products/1`, `DELETE` không token, token giả mạo `role: admin` / `alg: none` trên request ghi, và thao tác `PUT`/`DELETE` lên sản phẩm đã xóa (`404`). Các ca này thuộc phạm vi kiểm thử các endpoint ghi (Pool C).

**Ngoài phạm vi:** admin `POST` dữ liệu không hợp lệ (giá ≤ 0, giá thập phân, tên rỗng, …) là ràng buộc của FR-15 (Pool C).

## 3. Security — đối chiếu SEC-01..SEC-07

| SEC | Áp dụng? | ID | Điều kiện | Đầu vào / trạng thái | Expected | Nhãn |
| --- | --- | --- | --- | --- | --- | --- |
| SEC-01 | **Không áp dụng trực tiếp** — endpoint không xử lý mật khẩu. Chỉ kiểm phụ việc không lộ dữ liệu user. | SC-01 | Response không chứa dữ liệu nhạy cảm | DP-01, DP-34; S0 | Không có key `password`, `email`, `role`, `token`, `resetToken` ở bất kỳ phần tử nào | Chắc chắn (D1; policy: không lộ dữ liệu) |
| SEC-02 | Gián tiếp — endpoint public (D6); SEC-02 áp cho request ghi, dùng `GET` làm oracle | SC-02 | Đọc không token được phép | DP-32 | `200+[]` | Chắc chắn (D6) |
|  |  | SC-03 | Ghi không token không làm đổi danh sách | ST-08 | `401`, tập id không đổi | Chắc chắn (D11) |
| SEC-03 | Gián tiếp — qua request ghi | SC-04 | Token user không được ghi | ST-09 | `403`, tập id không đổi | Chắc chắn (D11) |
| SEC-04 | Phần hiển thị thuộc UI (ngoài phạm vi). Ở mức API chỉ kiểm kiểu nội dung trả về (D9) | SC-05 | Từ khóa HTML không bị phản chiếu thành HTML | DP-23 | `Content-Type: application/json`; body không chứa từ khóa | Chắc chắn (D9) |
|  |  | SC-06 | Sản phẩm có tên HTML | S5 (F-06), `GET` | `Content-Type: application/json` (không phải `text/html`), không 5xx; giá trị nguyên văn được chấp nhận | Exploratory (D9) |
| SEC-05 | **Áp dụng trực tiếp** qua `search`. Theo D5: chấp nhận `200 []` hoặc `400+err`; bắt buộc không `500`, không HTML, không lộ lỗi CSDL, không bypass trả toàn bộ danh sách | SC-07 | Tautology | `search=' OR '1'='1`, `search=' OR 1=1--` | Như D5; trả {1..5} là bug | Chắc chắn (D5) |
|  |  | SC-08 | Đóng chuỗi trong LIKE | `search=%' --`, `search=iPhone'--` | Như D5; với `%' --`, trả {1..5} là dấu hiệu nối chuỗi | Chắc chắn (D5) |
|  |  | SC-09 | UNION lấy dữ liệu bảng khác | `search=' UNION SELECT id,email,password,role,name,1 FROM users--` | Như D5; không phần tử nào chứa email/mật khẩu; phần tử (nếu có) đúng schema D1 | Chắc chắn (D5, D1) |
|  |  | SC-10 | Stacked query phá dữ liệu | `search='; DROP TABLE products;--`, sau đó `GET` không lọc | Request: như D5; `GET` sau đó tập id vẫn = {1..5} | Chắc chắn (D5; policy: dữ liệu không bị đổi sai) |
|  |  | SC-11 | Lỗi cú pháp cố ý | `search='))` | Như D5; nếu `400` thì `error` không chứa `SQLITE`, tên bảng, stack trace | Chắc chắn (D5; policy schema lỗi) |
|  |  | SC-12 | Time-based (blind) | `search=' AND randomblob(500000000)--` | `SAFE`; thời gian phản hồi tương đương request thường | Exploratory |
| SEC-06 | **Không áp dụng** — chỉ liên quan API cập nhật hồ sơ (`PUT /api/users/me`) | — | — | — | — | — |
| SEC-07 | **Không áp dụng** — chỉ liên quan OTP đặt lại mật khẩu | — | — | — | — | — |
| Khác | Không có SEC tương ứng | SC-13 | Header lộ công nghệ (`X-Powered-By: Express`, đã quan sát) | DP-01 | Chỉ ghi nhận | Exploratory — không tính là bug |

## 4. Schema validation (theo `test-oracle-policy.md` + D1, D8)

Schema phần tử: `id` integer, `name` string, `price` integer > 0 (D8), `description` string, `imageUrl` string, `category_id` integer. Theo D1, chỉ báo bug khi **sai kiểu, thiếu field, hoặc trả HTML thay vì JSON**.

| ID | Điều kiện | Áp dụng cho | Expected | Nhãn |
| --- | --- | --- | --- | --- |
| SV-01 | `Content-Type` là `application/json` | Mọi response | Header bắt đầu bằng `application/json` | Chắc chắn (D1) |
| SV-02 | Body là JSON array | Mọi response `200` | `Array.isArray(body)` | Chắc chắn (D1) |
| SV-03 | Đủ 6 field | Mọi phần tử, S0 | Có đủ `id, name, price, description, imageUrl, category_id` | Chắc chắn (D1) |
| SV-04 | Kiểu dữ liệu | Mọi phần tử | `id`, `category_id` là số nguyên; `price` là số nguyên > 0 (không phải string); `name`, `description`, `imageUrl` là string | Chắc chắn (D1, D8) |
| SV-05 | Field thừa | Mọi phần tử | Ghi nhận field ngoài danh sách (trừ field nhạy cảm — đã kiểm ở SC-01) | Exploratory (D1: field thừa không phải lý do báo bug) |
| SV-06 | Schema kết quả tìm kiếm | DP-02..DP-14, ST-03 | Phần tử thỏa SV-03, SV-04 | Chắc chắn (D1) |
| SV-07 | Mảng rỗng hợp lệ | DP-13, ST-06, ST-07 | `[]` là array hợp lệ | Chắc chắn (D2) |
| SV-08 | Field tùy chọn bị bỏ trống khi tạo | S5 với sản phẩm không gửi `description`/`imageUrl` (F-10) | `description`, `imageUrl` phải là string; trả `null` là sai kiểu | Chắc chắn (D1) — chỉ áp dụng nếu `POST` chấp nhận sản phẩm thiếu field |
| SV-09 | Schema phản hồi lỗi | Mọi response 4xx (DP-22, DP-26, DP-35, SC-07..SC-11) | JSON object có `error` string; không HTML, không chi tiết CSDL, không stack trace | Chắc chắn (policy schema lỗi; D5) |
| SV-10 | `id` duy nhất trong mảng | DP-01, ST-02 | Không trùng `id` | Exploratory (policy không nêu, nhưng lặp `id` là bất thường) |

## 5. Fixture cần có

| ID | Fixture | Cách dựng | Dọn dẹp | Ghi chú |
| --- | --- | --- | --- | --- |
| F-01 | DB seed sạch (S0) | `cd backend && node server.js` (tự seed) | Dừng server, `git checkout -- backend/database.sqlite` | Chạy trước mỗi lượt Newman |
| F-02 | Token admin | `POST /api/login` với `admin@eshop.com` / `Admin123!` | — | Setup phụ trợ (D11), không phải đối tượng test |
| F-03 | Token user | `POST /api/login` với `test@eshop.com` / `Test1234!` | — | Như F-02; dùng cho DP-33, ST-09 |
| F-04 | Token không hợp lệ | Chuỗi rác `abc.def.ghi` | — | Cho DP-35. Token hết hạn không tạo được ở black-box (không có secret) → không đưa vào ma trận |
| F-05 | Sản phẩm `P` | Admin `POST /api/products` `{name: "HW06 Fixture <timestamp>", price: 100000, description: "fixture", imageUrl: "http://example.com/p.png", category_id: 1}`; lưu `P.id` | Admin `DELETE /api/products/{P.id}` (chính là ST-05) | Tên duy nhất để `search` không đụng dữ liệu seed |
| F-06 | Sản phẩm tên HTML | Admin `POST` với `name` = `<script>alert(1)</script>` | Admin `DELETE` | Cho SC-06 |
| F-08 | Sản phẩm tên chứa `%` và `_` | Admin `POST` `name: "Sale 50% off"`, `name: "a_b test"` | Admin `DELETE` | Cho DP-21 phân biệt wildcard với ký tự thường |
| F-09 | DB rỗng (S4) | Admin `DELETE /api/products/1..5` | F-01 (khôi phục DB) | Phá dữ liệu seed — chạy cuối hoặc ở collection riêng |
| F-10 | Sản phẩm thiếu field tùy chọn | Admin `POST` chỉ có `name`, `price`, `category_id` | Admin `DELETE` | Cho SV-08 |
| F-11 | Biến môi trường Postman | `baseUrl=http://localhost:3000`, `studentId`, `adminToken`, `userToken`, `productId` | — | `X-Student-Id` gắn bằng pre-request script ở cấp collection |

F-07 (sản phẩm tên 255 ký tự) đã bỏ: ràng buộc độ dài tên thuộc FR-15, và DP-19 không cần dữ liệu khớp.

## 6. Tổng hợp

| Nhóm | Số điều kiện | Chắc chắn | Cần xác minh | Exploratory |
| --- | --- | --- | --- | --- |
| 1. Domain partitions & biên | 40 (DP-01..DP-40) | 10 | 8 | 22 |
| 2. State transitions (Data State) | 9 (ST-01..ST-09) | 9 | 0 | 0 |
| 3. Security | 13 (SC-01..SC-13) | 10 | 0 | 3 |
| 4. Schema validation | 10 (SV-01..SV-10) | 8 | 0 | 2 |
| **Tổng** | **72** | **37** | **8** | **27** |

Một điều kiện có thể tách thành nhiều test case (ví dụ DP-06, SC-07 có hai đầu vào). 8 ô "cần xác minh" đều phụ thuộc cùng một điểm: D3 (substring + không phân biệt hoa-thường ASCII) — chạy DP-04 và DP-06 trước sẽ xác nhận được cả nhóm.

**Ứng viên bug có căn cứ rõ** (nếu kết quả lệch): DP-07 (`search=Apple` khớp qua `description`, trái §3.1/FR-05), SC-07/SC-08 (payload injection trả toàn bộ danh sách, trái SEC-05), SV-04/SV-08 (sai kiểu field, trái D1/D8).

**Việc còn mở:** bổ sung dòng "GET thành công / tìm không có kết quả → `200` + JSON array" vào `test-oracle-policy.md` để khớp D2.
