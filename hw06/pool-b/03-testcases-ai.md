# Test case AI — Pool B — `GET /api/orders/:id`

Nguồn: [ma trận đã duyệt](02-matrix.md) và [Test Oracle Policy](../test-oracle-policy.md). Các ID dưới đây là ca thiết kế, chưa chạy. Các cột **Actual** và **Pass/Fail** để trống. Danh sách giá trị trong cùng một ca là các lượt kiểm dùng chung mục đích và oracle.

## Quy ước thực hiện

- Dùng một SUT black-box riêng, dữ liệu thử nghiệm và fixture F-01–F-07 của ma trận. `A`, `B`, `Admin` là viết tắt của header `Authorization: Bearer <JWT tương ứng>`. Mọi request GET mang `X-Student-Id: <studentId>`. Dấu `—` ở Query/Body có nghĩa là không gửi cả query lẫn body. Các biến ID lấy từ fixture, với `orderA` mặc định là đơn ổn định của A.
- F-01 chuẩn bị môi trường seed riêng. F-02 đăng nhập A và Admin. F-03 đăng ký B với email duy nhất rồi đăng nhập. Các lượt login theo F-02/F-03 cần trả `200` và có `token`, `user.id`. F-04 tạo đơn A và chuẩn bị trạng thái, F-05 tạo đơn B và xác nhận bằng lần đọc của B. F-06 chỉ dùng mẫu token thử đã được cấp và xác nhận thuộc lớp cần kiểm. F-07 dùng địa chỉ tiếng Việt có dấu câu hoặc chuỗi đánh dấu HTML vô hại, như `<b>Địa chỉ mẫu</b>`. Luôn che JWT và mật khẩu trong bằng chứng.
- Xác nhận từng bước setup trả 2xx và có ID hoặc trạng thái đúng theo yêu cầu fixture. Dùng thứ tự chuyển hợp lệ trong F-04. Nếu thiếu hoặc sai fixture, báo `BLOCKED` cho ca phụ thuộc. Tách đơn đang chạy chuỗi chuyển trạng thái khỏi đơn dùng để đọc lặp. Các ca này không đánh giá API thiết lập.
- Oracle status của Pool B lấy từ phần **đã duyệt & chốt** của ma trận: `200` cho GET chi tiết thành công, `400` hoặc `404` cho ID sai định dạng. Policy chung chưa có dòng `200` cho GET chi tiết và quy định `400` chung cho input sai. Các status `401`, `403/404` cho sai chủ và `404` cho tài nguyên vắng mặt thống nhất với policy.
- **ORDERS**: JSON object duy nhất, `Content-Type` bắt đầu bằng `application/json`. Đúng sáu trường bắt buộc, không null, cấm khóa thừa. `id`, `user_id` là integer ≥ 1, `total_amount` là integer ≥ 0, `status` là một trong `pending`, `confirmed`, `shipping`, `delivered`, `canceled`, `shipping_address` là string, `created_at` là chuỗi datetime không rỗng. Đối chiếu ID, chủ đơn và trạng thái với fixture.
- **ERRSCHEMA**: `Content-Type` bắt đầu bằng `application/json`. Body là JSON object có `error` kiểu string không rỗng. Không trả HTML, dữ liệu đơn, thông tin nhạy cảm, lỗi CSDL hoặc stack trace. Áp dụng cho mọi ca lỗi đã chốt. Các dòng cùng oracle vẫn kiểm lớp đầu vào hoặc điều kiện riêng được ghi trong cột **Cách xác nhận**.
- **[EXP] exploratory / chưa quy định**: không chốt mã status. Đối chiếu không 5xx, JSON nếu request vào endpoint, không lộ dữ liệu ngoài quyền đã xác định và không làm đổi dữ liệu sai. Quyền đọc đơn User của Admin còn mở theo D3. Ghi nhận hành vi exploratory và chỉ kết luận bug nếu có căn cứ FR/SEC. Khi một dòng có oracle chính thức kèm ghi chú exploratory, chỉ phần được gắn nhãn là exploratory.


## 1. Domain/BVA

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-AI-001 | DP-01, SV-03; F-01, F-02, F-04 | Domain/BVA | Đơn đầu tiên của A có ID 1. | GET `/api/orders/1` | A | `—` | `200` | ORDERS, `id = 1`, đúng chủ A. | Đối chiếu ID từ checkout với ID path và JSON. |  |  |
| B-AI-002 | DP-02, SV-03; F-01, F-02, F-04 | Domain/BVA | A có ít nhất hai đơn. Mục tiêu có ID > 1. | GET `/api/orders/{orderA}` | A | `—` | `200` | ORDERS của đúng đơn được yêu cầu. | Đối chiếu ID và địa chỉ với fixture để phát hiện trả nhầm đơn đầu tiên. |  |  |
| B-AI-003 | DP-03, ST-07, SV-08; F-01, F-02, F-04 | Domain/BVA | Xác nhận ID dương `missingId` chưa cấp trong fixture. | GET `/api/orders/{missingId}` | A | `—` | `404` | ERRSCHEMA. | Đối chiếu bản ghi ID từ setup. Kiểm body không phải object đơn hoặc object rỗng. |  |  |
| B-AI-004 | DP-04, SV-08; F-01, F-02 | Domain/BVA | JWT A hợp lệ. | GET `/api/orders/0` | A | `—` | `400` hoặc `404` | ERRSCHEMA. | Kiểm giá trị ngay dưới biên hợp lệ 1. |  |  |
| B-AI-005 | DP-05, SV-08; F-01, F-02 | Domain/BVA | JWT A hợp lệ. | GET `/api/orders/-1`, `/api/orders/-999` | A | `—` | `400` hoặc `404` | ERRSCHEMA. | Kiểm số âm gần biên và đại diện xa biên theo cùng oracle. |  |  |
| B-AI-006 | DP-06, SV-08; F-01, F-02, F-04 | Domain/BVA | Đơn A có ID 1 để phát hiện ép kiểu. | GET `/api/orders/1.5`, `/api/orders/1.0` | A | `—` | `400` hoặc `404` | ERRSCHEMA, không trả đơn ID 1. | Ghi rõ literal nào bị ép về số nguyên nếu response trả chi tiết. |  |  |
| B-AI-007 | DP-07, SV-08; F-01, F-02, F-04 | Domain/BVA | JWT A hợp lệ, có đơn A để đối chứng. | GET `/api/orders/{invalidText}` | A | `—` | `400` hoặc `404` | ERRSCHEMA cho `abc`, `1abc`, `null`, `undefined`. | Đối chiếu từng literal, gồm trường hợp middleware chỉ đọc tiền tố số. |  |  |
| B-AI-008 | DP-07, SV-08; F-01, F-02 | Domain/BVA | JWT A hợp lệ. | GET `/api/orders/%20` | A | `—` | `400` hoặc `404` | ERRSCHEMA với một segment chỉ có khoảng trắng. | Lưu path gửi đi. Nếu client xóa segment, xử lý theo ca URL thiếu segment. |  |  |
| B-AI-009 | DP-09; F-01, F-02 | Domain/BVA | JWT A hợp lệ. | GET `/api/orders`, `/api/orders/` | A | `—` | [EXP] exploratory | Hành vi router chưa quy định cho GET chi tiết thiếu ID. | Ghi nhận route thực tế và hình dạng response. Nếu gặp route danh sách, ghi nhận định tuyến và kiểm dữ liệu ngoài quyền đã xác định của A. |  |  |
| B-AI-010 | DP-10; F-01, F-02, F-04 | Domain/BVA | Đơn A có ID 1. | GET `/api/orders/{variant}` với `01`, `+1`, chữ số Unicode `１` | A | `—` | [EXP] exploratory | Ghi nhận chấp nhận, từ chối hoặc chuẩn hóa về ID 1. | Đối chiếu path thực gửi. Nếu trả chi tiết thì so ID và quyền với fixture. |  |  |
| B-AI-011 | DP-10; F-01, F-02, F-04 | Domain/BVA | Đơn A ổn định và có ảnh chụp dữ liệu đối chứng. | GET `/api/orders/{largeId}` với `9007199254740991`, `9007199254740992`, `99999999999999999999` | A | `—` | [EXP] exploratory | Biên trên chưa quy định. Không được ánh xạ sai sang một đơn đã có. | Ghi status và đối chiếu ID trả về nếu được chấp nhận. Không coi biên biểu diễn phía client là giới hạn API. |  |  |
| B-AI-012 | DP-18; F-01, F-02, F-04 | Domain/BVA | A đọc được đơn bằng header chuẩn. | GET `/api/orders/{orderA}` | `bearer <JWT A>` hoặc nhiều khoảng trắng sau `Bearer` | `—` | [EXP] exploratory | Cách xử lý chữ thường và khoảng trắng chưa quy định. | So với request chuẩn, ghi trường hợp được chấp nhận và xác nhận không trả nhầm đơn. |  |  |
| B-AI-013 | DP-18; F-01, F-02, F-04 | Domain/BVA | Client gửi được hai header thực, cùng JWT A. | GET `/api/orders/{orderA}` | Hai header `Authorization` cùng giá trị A | `—` | [EXP] exploratory | Quy tắc header lặp chưa quy định. | Kiểm request thực gửi và ghi nhận từ chối hay gộp giá trị. Che JWT. |  |  |
| B-AI-014 | DP-19; F-01, F-02, F-04 | Domain/BVA | A có đơn ổn định với trạng thái đã biết. | GET `/api/orders/{orderA}` | A | Lần lượt `?foo=bar`, `?foo=`, `?a=1&a=2`, `?status={stateOther}`. Không body. | [EXP] exploratory | Query chưa quy định. Nếu thành công, dữ liệu và trạng thái vẫn khớp đơn A. | So dữ liệu trước và sau, phân biệt query bị bỏ qua với bị từ chối. |  |  |
| B-AI-015 | DP-20; F-01, F-02, F-04 | Domain/BVA | A có đơn ổn định. Client hỗ trợ body GET. | GET `/api/orders/{orderA}` | A + `Content-Type: application/json` | Không query. Body dài 0 hoặc object rỗng `{}`. | [EXP] exploratory | GET có body chưa quy định. Đơn giữ nguyên. | Xác nhận body thật trên request và đọc đối chứng trước/sau. |  |  |
| B-AI-016 | DP-20; F-01, F-02, F-04 | Domain/BVA | A có đơn ổn định. Client giữ nguyên body thô. | GET `/api/orders/{orderA}` | A + `Content-Type: application/json` | Không query. Body JSON sai cú pháp, ví dụ `{`. | [EXP] exploratory | Ghi nhận phản hồi lớp đọc body hoặc endpoint, không đổi đơn. | Phân biệt JSON parser với handler GET, và đọc đối chứng sau request. |  |  |
| B-AI-017 | DP-21; F-01, F-02, F-04 | Domain/BVA | Có mẫu GET JSON chuẩn của đơn A. | GET `/api/orders/{orderA}` | A + lần lượt `Accept: text/html`, `Accept: application/xml` | `—` | [EXP] exploratory | Content negotiation chưa quy định. Khi trả chi tiết thuộc hợp đồng, áp dụng ORDERS. | Đối chiếu media type theo từng Accept và đọc lại đơn. DP-21 có method khác thuộc ngoài phạm vi GET. |  |  |

## 2. State Transitions/Data State

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-AI-018 | ST-01, SV-05, SV-09; F-01, F-02, F-04 | State Transitions/Data State | Checkout của A trả ID hợp lệ. Đơn vừa tạo và chưa chuyển trạng thái. | GET `/api/orders/{orderA_pending}` | A | `—` | `200` | ORDERS, `status = "pending"`, đúng địa chỉ và chủ A. | So với dữ liệu tạo đơn và giá trị khởi đầu FR-10. |  |  |
| B-AI-019 | ST-02, SV-05, SV-09; F-01, F-02, F-04 | State Transitions/Data State | Có ảnh chụp pending. Admin chuyển chính đơn đó sang confirmed, setup thành công. | GET `/api/orders/{orderA_flow}` | A | `—` | `200` | ORDERS, `status = "confirmed"`, năm trường còn lại giữ nguyên. | So object với ảnh chụp pending, chỉ trường status thay đổi. |  |  |
| B-AI-020 | ST-03, SV-05, SV-09; F-01, F-02, F-04 | State Transitions/Data State | Đã xác nhận confirmed. Admin chuyển tiếp sang shipping thành công. | GET `/api/orders/{orderA_flow}` | A | `—` | `200` | ORDERS, `status = "shipping"`, ID và chủ không đổi. | So với lần đọc confirmed và trạng thái độc lập của fixture. |  |  |
| B-AI-021 | ST-04, SV-05, SV-09; F-01, F-02, F-04 | State Transitions/Data State | Đã xác nhận shipping. Admin chuyển tiếp sang delivered thành công. | GET `/api/orders/{orderA_flow}` | A | `—` | `200` | ORDERS, `status = "delivered"`, vẫn đọc được sau hoàn tất. | So ID, chủ đơn và trạng thái với fixture delivered. |  |  |
| B-AI-022 | ST-05, SV-05, SV-09; F-01, F-02, F-04 | State Transitions/Data State | Đơn riêng của A đang pending. A hủy qua API fixture và setup thành công. | GET `/api/orders/{orderA_canceled}` | A | `—` | `200` | ORDERS, `status = "canceled"`, vẫn đọc được sau hủy. | So ID và chủ với đơn riêng trước khi hủy. |  |  |
| B-AI-023 | ST-06; F-01, F-02, F-04 | State Transitions/Data State | Đơn A ổn định, không có tiến trình khác thay đổi đơn. | GET `/api/orders/{orderA}` (hai lượt) | A | `—` | `200` cả hai | Hai object ORDERS giống nhau ở cả sáu trường. | So sánh JSON đã parse theo giá trị, bỏ qua thứ tự khóa. So với ảnh chụp fixture trước khi đọc nếu có. |  |  |

## 3. Security

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-AI-024 | DP-11, SC-08, SV-03; F-01, F-03, F-05 | Security | B đã đăng ký và có đơn riêng, khác A. | GET `/api/orders/{orderB}` | B | `—` | `200` | ORDERS của B, `id = orderBId`, `user_id = userBId`. | Đối chiếu ID từ checkout B và ID từ login B. Lưu mẫu đối chứng cho ca quyền sở hữu. |  |  |
| B-AI-025 | DP-12, SC-02, SV-08; F-01, F-02, F-04 | Security | A đọc được đơn bằng JWT hợp lệ. | GET `/api/orders/{orderA}` | Hai biến thể: bỏ hẳn `Authorization` hoặc gửi giá trị rỗng. | `—` | `401` | ERRSCHEMA, không có trường dữ liệu đơn. | Xác nhận header trên request thực. So status và body của từng biến thể. |  |  |
| B-AI-026 | DP-13, SC-02, SV-08; F-01, F-02, F-04 | Security | Có JWT A hợp lệ làm đối chứng. | GET `/api/orders/{orderA}` | JWT A gửi thiếu scheme, hoặc một giá trị `Basic` giả dùng cho kiểm thử. | `—` | `401` | ERRSCHEMA, không trả đơn. | Xác nhận từ chối ở lớp scheme dù cùng fixture đơn. |  |  |
| B-AI-027 | DP-13, SC-02, SV-08; F-01, F-02, F-04 | Security | Đơn A đã xác nhận tồn tại. | GET `/api/orders/{orderA}` | `Authorization: Bearer` với phần token rỗng. | `—` | `401` | ERRSCHEMA, không trả đơn. | Kiểm phân hoạch scheme đúng nhưng thiếu credential. |  |  |
| B-AI-028 | DP-14, SC-02, SV-08; F-01, F-04, F-06 | Security | Có mẫu token lỗi cấu trúc và mẫu bị xác nhận sai chữ ký từ fixture kiểm thử. | GET `/api/orders/{orderA}` | Bearer kèm từng mẫu token lỗi F-06 đã cấp. | `—` | `401` | ERRSCHEMA, không trả đơn. | Ghi nhãn loại mẫu và status tương ứng. Nếu thiếu mẫu chữ ký sai thì lượt đó BLOCKED. |  |  |
| B-AI-029 | DP-15, SC-02, SV-08; F-01, F-04, F-06 | Security | Có JWT thử nghiệm đã hết hạn được xác nhận, cùng danh tính A. Có JWT A còn hạn làm đối chứng. | GET `/api/orders/{orderA}` | Bearer kèm mẫu hết hạn F-06. | `—` | `401` | ERRSCHEMA, không trả đơn. | Xác nhận căn cứ hết hạn và đồng hồ môi trường. Nếu không dựng được mẫu kiểm soát thì BLOCKED. |  |  |
| B-AI-030 | DP-16, SC-08, SV-08; F-01, F-02, F-03, F-04, F-05 | Security | A và B là hai User của fixture. Mỗi chủ đọc được đơn của mình trước khi so quyền. | GET `/api/orders/{orderB}` với A, `/api/orders/{orderA}` với B | JWT của User thử nghiệm còn lại ở từng lượt. | `—` | `403` hoặc `404` | ERRSCHEMA, không có dữ liệu đơn của User còn lại. | Dùng cặp đối chứng chủ đơn/chủ khác và đối chiếu status cùng các trường JSON. |  |  |
| B-AI-031 | ST-08, SC-08, SV-08; F-01, F-02, F-03, F-05 | Security | Đơn B đã được B đọc ở pending. Sau đó Admin chuyển hợp lệ sang confirmed và B xác nhận. | GET `/api/orders/{orderB}` tại hai mốc trạng thái | A | `—` | `403` hoặc `404` | ERRSCHEMA ở mỗi mốc, không lộ dữ liệu B. | So quyền đọc trước/sau đổi trạng thái bằng cùng ID và cùng JWT A. |  |  |
| B-AI-032 | DP-17, SC-03; F-01, F-02, F-03, F-04, F-05 | Security | Có Admin seed và hai đơn đã xác nhận chủ sở hữu. | GET `/api/orders/{orderA}`, `/api/orders/{orderB}` | Admin | `—` | [EXP] exploratory | Quyền Admin qua §4.5 chưa quy định. Ghi nhận status, JSON và hành vi theo từng đơn. | Đối chiếu với lần đọc của từng chủ. Không phân loại việc Admin đọc được đơn là bug nếu thiếu căn cứ hợp đồng. |  |  |
| B-AI-033 | SC-04, SV-06; F-01, F-02, F-07 | Security | A có đơn với địa chỉ chứa chuỗi đánh dấu HTML vô hại và tiếng Việt. Checkout chấp nhận dữ liệu. | GET `/api/orders/{orderMarkup}` | A | `—` | [EXP] exploratory | Không 5xx. Phản hồi là JSON, không phải HTML. Ghi nhận địa chỉ được giữ nguyên hay encode. | Kiểm header và giá trị string trong JSON đã parse, không render giá trị như HTML. |  |  |
| B-AI-034 | DP-07, DP-08, SC-05, SV-08; F-01, F-02, F-04, F-05 | Security | Có đơn kiểm thử ổn định của A và B. Dùng đầu vào ký tự sai định dạng vô hại. | GET `/api/orders/{punctuation}` với `@!$` | A | `—` | `400` hoặc `404` | ERRSCHEMA, không lộ chi tiết CSDL hoặc dữ liệu đơn. Hai đơn đối chứng vẫn giữ nguyên. | Kiểm redaction lỗi và đọc lại mỗi đơn bằng chủ tương ứng. Phần này xác minh hành vi HTTP, không xác nhận cách xây dựng truy vấn. |  |  |
| B-AI-035 | DP-19, SC-08; F-01, F-02, F-03, F-04, F-05 | Security | A sở hữu đơn trong path. B và đơn B là fixture đối chứng khác chủ. | GET `/api/orders/{orderA}` | A | `?user_id={userBId}`. Không body. | [EXP] exploratory | Query lạ chưa quy định. Nếu thành công thì chỉ trả đơn thuộc A và không đổi chủ. | Đối chiếu `id`, `user_id` và dữ liệu của đơn A trước/sau. Dữ liệu của B không được xuất hiện. |  |  |
| B-AI-036 | DP-20, SC-08; F-01, F-02, F-03, F-04, F-05 | Security | A sở hữu đơn trong path. Client hỗ trợ gửi body GET. | GET `/api/orders/{orderA}` | A + `Content-Type: application/json` | Không query. Body có trường `user_id` mang ID B. | [EXP] exploratory | Body lạ chưa quy định. Nếu thành công thì chỉ trả đơn thuộc A và không đổi chủ. | Xác nhận body trên request, kiểm JSON trả về và đọc lại đơn A không body. |  |  |

## 4. Schema

| ID | Nguồn | Nhóm | Precondition | Method/Path | Headers | Query/Body | Expected status | Expected JSON/schema/hậu điều kiện | Cách xác nhận | Actual | Pass/Fail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-AI-037 | SC-01, SV-01, SV-02; F-01, F-02, F-04 | Schema | A có đơn hợp lệ với dữ liệu nguồn đã biết. | GET `/api/orders/{orderA}` | A | `—` | `200` | ORDERS. Vắng `items`, `password`, `token`, `reset_token`, `email` và mọi khóa ngoài danh sách. | Kiểm media type, parse object, so tập khóa và chạy JSON Schema với additionalProperties = false. |  |  |
| B-AI-038 | SV-04; F-01, F-02, F-04 | Schema | Có đơn hợp lệ của A. Thêm đơn tổng bằng 0 nếu fixture được xác nhận hợp lệ. | GET `/api/orders/{orderA}` | A | `—` | `200` | ORDERS, `total_amount` là integer ≥ 0. Mẫu biên có tổng 0 nếu được thiết lập. | Dùng JSON Schema hoặc kiểm kiểu và miền trực tiếp. Nếu mẫu 0 chưa dựng được, ghi lượt biên BLOCKED. |  |  |
| B-AI-039 | SV-06; F-01, F-02, F-04 | Schema | Checkout của A chấp nhận địa chỉ văn bản có dấu và dấu câu, ví dụ `123 Lê Lợi, Q.1`. | GET `/api/orders/{orderUnicode}` | A | `—` | `200` | ORDERS, địa chỉ là string không null, khớp giá trị fixture. | So chuỗi đã giải mã JSON với chuỗi gốc, không so ký tự escape trên wire. |  |  |
| B-AI-040 | SV-07; F-01, F-02, F-04 | Schema | Có đơn A vừa tạo, lưu thời điểm setup để tham khảo. | GET `/api/orders/{orderA}` | A | `—` | `200` | ORDERS, `created_at` là chuỗi datetime không rỗng. [EXP] định dạng chi tiết và múi giờ. | Kiểm kiểu và độ dài, ghi định dạng quan sát được. Không ép mẫu chính xác hoặc offset khi chưa quy định. |  |  |

## Traceability — hàng ma trận → các ID

| Hàng ma trận | ID test case | Ghi chú phạm vi |
| --- | --- | --- |
| DP-01 | B-AI-001 | — |
| DP-02 | B-AI-002 | — |
| DP-03 | B-AI-003 | — |
| DP-04 | B-AI-004 | — |
| DP-05 | B-AI-005 | — |
| DP-06 | B-AI-006 | — |
| DP-07 | B-AI-007, B-AI-008, B-AI-034 | — |
| DP-08 | B-AI-034 | Phủ điều kiện phòng vệ qua input sai vô hại và kiểm lỗi/dữ liệu đối chứng. Không bao gồm chuỗi khai thác. |
| DP-09 | B-AI-009 | — |
| DP-10 | B-AI-010, B-AI-011 | — |
| DP-11 | B-AI-024 | — |
| DP-12 | B-AI-025 | — |
| DP-13 | B-AI-026, B-AI-027 | — |
| DP-14 | B-AI-028 | Phủ lỗi cấu trúc và xác thực chữ ký qua mẫu fixture, không mô tả cách tạo JWT sửa đổi. |
| DP-15 | B-AI-029 | — |
| DP-16 | B-AI-030 | — |
| DP-17 | B-AI-032 | — |
| DP-18 | B-AI-012, B-AI-013 | — |
| DP-19 | B-AI-014, B-AI-035 | Query ngoài hợp đồng và bất biến quyền sở hữu trên đơn của A. |
| DP-20 | B-AI-015, B-AI-016, B-AI-036 | Body ngoài hợp đồng và bất biến quyền sở hữu trên đơn của A. |
| DP-21 | B-AI-017 | Chỉ phủ biến thể header của GET. Các method khác nằm ngoài bộ ca. |
| ST-01 | B-AI-018 | — |
| ST-02 | B-AI-019 | — |
| ST-03 | B-AI-020 | — |
| ST-04 | B-AI-021 | — |
| ST-05 | B-AI-022 | — |
| ST-06 | B-AI-023 | — |
| ST-07 | B-AI-003 | — |
| ST-08 | B-AI-031 | — |
| SC-01 | B-AI-037 | Kiểm phụ dữ liệu nhạy cảm trong GET. Lưu trữ mật khẩu ngoài phạm vi. |
| SC-02 | B-AI-025, B-AI-026, B-AI-027, B-AI-028, B-AI-029 | — |
| SC-03 | B-AI-032 | — |
| SC-04 | B-AI-033 | API kiểm JSON với chuỗi HTML vô hại. Escape khi render thuộc UI. |
| SC-05 | B-AI-034 | Kiểm đầu ra lỗi và tính toàn vẹn quan sát qua HTTP. Không xác nhận phương thức truy vấn. |
| SC-06 | — | Không áp dụng. GET chi tiết không cập nhật hồ sơ hoặc vai trò. |
| SC-07 | — | Không áp dụng. GET chi tiết không xử lý OTP. |
| SC-08 | B-AI-024, B-AI-030, B-AI-031, B-AI-035, B-AI-036 | Kiểm quyền hai chiều bằng User fixture, kiểm khác biệt theo trạng thái và bất biến trên đơn được phép đọc. |
| SV-01 | B-AI-037 | — |
| SV-02 | B-AI-037 | — |
| SV-03 | B-AI-001, B-AI-002, B-AI-024 | — |
| SV-04 | B-AI-038 | — |
| SV-05 | B-AI-018, B-AI-019, B-AI-020, B-AI-021, B-AI-022 | — |
| SV-06 | B-AI-033, B-AI-039 | — |
| SV-07 | B-AI-040 | Hình dạng và độ dài thuộc oracle. Định dạng chi tiết và múi giờ là exploratory. |
| SV-08 | B-AI-003, B-AI-004, B-AI-005, B-AI-006, B-AI-007, B-AI-008, B-AI-025, B-AI-026, B-AI-027, B-AI-028, B-AI-029, B-AI-030, B-AI-031, B-AI-034 | ERRSCHEMA dùng chung cho các status lỗi đã chốt. |
| SV-09 | B-AI-018, B-AI-019, B-AI-020, B-AI-021, B-AI-022 | ORDERS được xác nhận ở cả năm trạng thái. |
| F-01 | B-AI-001, B-AI-002, B-AI-003, B-AI-004, B-AI-005, B-AI-006, B-AI-007, B-AI-008, B-AI-009, B-AI-010, B-AI-011, B-AI-012, B-AI-013, B-AI-014, B-AI-015, B-AI-016, B-AI-017, B-AI-018, B-AI-019, B-AI-020, B-AI-021, B-AI-022, B-AI-023, B-AI-024, B-AI-025, B-AI-026, B-AI-027, B-AI-028, B-AI-029, B-AI-030, B-AI-031, B-AI-032, B-AI-033, B-AI-034, B-AI-035, B-AI-036, B-AI-037, B-AI-038, B-AI-039, B-AI-040 | — |
| F-02 | B-AI-001, B-AI-002, B-AI-003, B-AI-004, B-AI-005, B-AI-006, B-AI-007, B-AI-008, B-AI-009, B-AI-010, B-AI-011, B-AI-012, B-AI-013, B-AI-014, B-AI-015, B-AI-016, B-AI-017, B-AI-018, B-AI-019, B-AI-020, B-AI-021, B-AI-022, B-AI-023, B-AI-025, B-AI-026, B-AI-027, B-AI-030, B-AI-031, B-AI-032, B-AI-033, B-AI-034, B-AI-035, B-AI-036, B-AI-037, B-AI-038, B-AI-039, B-AI-040 | — |
| F-03 | B-AI-024, B-AI-030, B-AI-031, B-AI-032, B-AI-035, B-AI-036 | — |
| F-04 | B-AI-001, B-AI-002, B-AI-003, B-AI-006, B-AI-007, B-AI-010, B-AI-011, B-AI-012, B-AI-013, B-AI-014, B-AI-015, B-AI-016, B-AI-017, B-AI-018, B-AI-019, B-AI-020, B-AI-021, B-AI-022, B-AI-023, B-AI-025, B-AI-026, B-AI-027, B-AI-028, B-AI-029, B-AI-030, B-AI-032, B-AI-034, B-AI-035, B-AI-036, B-AI-037, B-AI-038, B-AI-039, B-AI-040 | — |
| F-05 | B-AI-024, B-AI-030, B-AI-031, B-AI-032, B-AI-034, B-AI-035, B-AI-036 | — |
| F-06 | B-AI-028, B-AI-029 | Dùng các mẫu kiểm thử đã có sẵn và token hết hạn được xác nhận. |
| F-07 | B-AI-033 | Dùng dữ liệu HTML vô hại để đối chiếu media type và cách trả chuỗi địa chỉ. |
