# Ma trận kiểm thử Pool B — `GET /api/orders/:id`

Căn cứ: [yêu cầu Pool B và quyết định D1–D8](01-requirements.md) và [Test Oracle Policy](../test-oracle-policy.md). Đối tượng là API đọc chi tiết một đơn hàng. Mỗi dòng mô tả lớp cần phủ hoặc thuộc tính cần xác minh, ở mức thiết kế ma trận.

## Quy ước oracle

- **Expected status** chỉ lấy từ mục **Status code** của policy. Với input đã xác định là sai, dùng `400`. Với ID hợp lệ đã xác nhận không tồn tại, dùng `404`. D1 chấp nhận thêm `404` cho ID sai, còn policy chỉ nêu `400` cho lớp đó. Cần xác minh sự khác biệt này trước khi chấm những kết quả như vậy.
- Policy có schema **orders** cho GET chi tiết nhưng dòng thành công `200` chỉ nêu GET danh sách. D4–D5 chốt `200` cho GET chi tiết. Theo yêu cầu dùng policy làm nguồn status, ma trận ghi **cần xác minh** cho status thành công và dùng schema **orders** để mô tả phản hồi thành công. Cần bổ sung dòng GET chi tiết vào policy trước khi chấm status thành công.
- Với **exploratory**, ghi nhận status và dữ liệu trả về. Tại endpoint, kiểm các bất biến có căn cứ theo policy: không 5xx, phản hồi là JSON, không lộ dữ liệu hoặc làm đổi dữ liệu sai. Với URL thiếu segment, trước hết xác định request có vào endpoint đang xét hay được router xử lý. Chỉ tính bug khi có căn cứ FR/SEC.
- Với từng lớp độc lập, dùng JWT hợp lệ của chủ đơn, ID tồn tại và không gửi query hoặc body, trừ thành phần đang được xét. Các bảng dùng fixture ở cuối tài liệu. Schema lỗi áp dụng theo nhóm 4.

## 1. Domain partitions và giá trị biên

| Vị trí / tham số | Phân hoạch và giá trị biên | Expected status theo policy | Điều cần xác minh |
| --- | --- | --- | --- |
| Path `:id` — số nguyên dương có đơn | Biên dưới `1` nếu là đơn của A. Một ID tồn tại lớn hơn `1` làm đại diện trong miền. | Cần xác minh status thành công. | Trả đúng một đơn với ID từ path, khớp chủ đơn và schema **orders**. |
| Path `:id` — số nguyên dương không có đơn | `1` nếu không được cấp trong fixture riêng. Hoặc ID dương đã xác nhận chưa cấp, ví dụ `999999` nếu fixture chứng minh không tồn tại. | `404` | JSON lỗi. Chỉ dùng ID đã xác nhận vắng mặt trong dữ liệu fixture. |
| Path `:id` — số ngoài miền | `0` ngay dưới biên hợp lệ, số âm gần biên như `-1`, số thập phân như `1.5`. | `400` | JSON lỗi, không trả đơn. Áp dụng ghi chú đối chiếu D1 với policy. |
| Path `:id` — dữ liệu phi số | Chữ, chuỗi chữ và số, ký tự đặc biệt vô hại và giá trị chỉ có khoảng trắng khi đến được endpoint. | `400` cho input sai định dạng. | JSON lỗi, không trả đơn. Ghi nhận riêng trường hợp client hoặc router chuẩn hóa URL trước khi tới endpoint. |
| Path `:id` — thiếu segment | `/api/orders` hoặc `/api/orders/`. | Exploratory. | Cần xác minh router xử lý các URL này ở đâu. Chỉ áp dụng oracle §4.5 cho request thực sự vào GET chi tiết. |
| Path `:id` — biểu diễn và biên trên chưa quy định | Số có số 0 đầu, tiền tố dấu cộng, chữ số Unicode, chuỗi số rất dài. Khi miền trên được xác minh, xét ngay dưới, đúng và ngay trên biên. | Exploratory. | Cần xác minh cú pháp chuẩn và giới hạn độ dài hoặc miền số. Ghi nhận việc chuẩn hóa, từ chối hoặc ánh xạ sang ID khác. |
| Query — không có tham số được công bố | Không query là lớp cơ sở. Với query ngoài hợp đồng, xét giá trị rỗng, một khóa, khóa lặp và giá trị dài. | Cần xác minh status thành công ở lớp cơ sở. Exploratory cho query ngoài hợp đồng. | Cần xác minh query lạ bị bỏ qua hay bị từ chối. Nếu trả chi tiết thì đơn và quyền truy cập phải theo path và JWT. Chưa có biên độ dài được quy định. |
| Body — không có trường được công bố | Không body là lớp cơ sở. Ngoài hợp đồng gồm body độ dài 0, object JSON rỗng, JSON có trường dư, JSON sai cú pháp và media type chưa quy định. | Cần xác minh status thành công ở lớp cơ sở. Exploratory cho body ngoài hợp đồng. | Cần xác minh hành vi của server hoặc lớp phân tích body. Nếu trả chi tiết thì body không quyết định ID hoặc quyền và GET không đổi dữ liệu. |
| Header `Authorization` — hợp lệ | Một header `Bearer` với JWT còn hạn của chủ đơn. | Cần xác minh status thành công. | JWT xác thực được, chủ đơn và ID được đối chiếu. |
| Header `Authorization` — thiếu hoặc không hợp lệ | Thiếu header, header rỗng, thiếu hoặc sai scheme, `Bearer` không có token, token hỏng cấu trúc, chữ ký không hợp lệ, token hết hạn. | `401` | JSON lỗi và không lộ dữ liệu đơn hàng. |
| Header `Authorization` — biên tuổi token và biểu diễn | Trước, đúng và sau thời điểm hết hạn, với đồng hồ và sai số được kiểm soát nếu fixture hỗ trợ. Biến thể viết hoa/thường của scheme, khoảng trắng, header lặp và kích thước lớn. | `401` khi token đã được xác định là hết hạn hoặc không hợp lệ. Exploratory nếu quy tắc xử lý chưa rõ. | Cần xác minh sai số đồng hồ, quy tắc khoảng trắng, xử lý nhiều giá trị và giới hạn kích thước header trước khi chốt phân hoạch. |
| Header khác — không có header nghiệp vụ được công bố | Thiếu `Accept`, chấp nhận JSON, yêu cầu media type khác, header tùy ý. Khi có body ngoài hợp đồng, xét `Content-Type` có hoặc thiếu. | Exploratory cho các biến thể chưa quy định. | Cần xác minh content negotiation. Với phản hồi thuộc hợp đồng, đối chiếu `Content-Type` với nhóm 4. |

## 2. Data State và phạm vi FR

GET đọc trạng thái hiện tại. Chuyển trạng thái bằng API fixture tạo tiền điều kiện để kiểm FR-10 qua dữ liệu trả về. Đọc lặp lại khi fixture ổn định để đối chiếu ID, chủ đơn, tình trạng và các trường dữ liệu. Bài kiểm transition và quyền gọi API thay đổi trạng thái thuộc endpoint cập nhật.

| Trạng thái dữ liệu | Cách có fixture | Expected status theo policy | Thuộc tính cần đối chiếu |
| --- | --- | --- | --- |
| `pending` | Đơn mới của A sau checkout. | Cần xác minh status thành công. | Chủ đơn đọc được chi tiết, `status = "pending"`. |
| `confirmed` | Admin xác nhận đơn đang `pending`. | Cần xác minh status thành công. | Cùng ID và chủ đơn, `status = "confirmed"`. |
| `shipping` | Admin chuyển đơn `confirmed` sang `shipping`. | Cần xác minh status thành công. | Cùng ID và chủ đơn, `status = "shipping"`. |
| `delivered` | Admin hoàn tất đơn `shipping`. | Cần xác minh status thành công. | Chủ đơn vẫn đọc được đơn ở trạng thái kết thúc, `status = "delivered"`. |
| `canceled` | Hủy fixture riêng từ `pending` hoặc `confirmed` theo D5. | Cần xác minh status thành công. | Chủ đơn vẫn đọc được đơn ở trạng thái kết thúc, `status = "canceled"`. |
| Không tồn tại | ID số nguyên dương vắng trong fixture, JWT của A hợp lệ. | `404` | JSON lỗi, không trả chi tiết đơn nào. |
| Tồn tại, thuộc User khác | Đơn có chủ B, JWT hợp lệ thuộc A. | `403` hoặc `404` | JSON lỗi, không lộ dữ liệu đơn. Có thể dùng các trạng thái fixture khác để kiểm quy tắc sở hữu. |

| Yêu cầu | Phạm vi áp dụng |
| --- | --- |
| FR-08 | Checkout chỉ dùng để dựng fixture theo D6. Nghiệp vụ giỏ hàng, tính và xóa giỏ thuộc checkout. Trường `total_amount` của GET được đối chiếu theo schema và dữ liệu fixture có căn cứ. |
| FR-10 | Áp dụng cho enum và đồng bộ trạng thái hiện tại khi đọc. Quy tắc xác nhận, giao hàng, hoàn tất, hủy và từ chối transition sai thuộc API đổi trạng thái. Quyền Admin hủy khi `shipping` thuộc Pool C theo D5. |
| FR-11 | Áp dụng quyền sở hữu và bốn trường nguồn `id`, `created_at`, `total_amount`, `status`. Định dạng ngày/tiền, nhãn tiếng Việt và màu trạng thái thuộc UI theo D7. |
| FR-02 | Login chỉ lấy danh tính và JWT theo D8. Hợp đồng phản hồi login và khóa tài khoản thuộc phạm vi login. |

## 3. Security (SEC-01–SEC-07)

| Yêu cầu | Phạm vi kiểm ở GET chi tiết | Expected status theo policy | Điều cần đối chiếu |
| --- | --- | --- | --- |
| SEC-01 — lưu mật khẩu | Không áp dụng trực tiếp. Lưu trữ mật khẩu không thể xác nhận qua GET chi tiết black-box. | Không áp dụng. | Quan sát trường `user.password` từ login là ghi chú ngoài Pool B theo D8. Phản hồi GET được kiểm cấm field thừa và không lộ thông tin nhạy cảm. |
| SEC-02 — JWT hợp lệ | Áp dụng trực tiếp. Phủ JWT hợp lệ của chủ đơn và các lớp thiếu, sai hoặc hết hạn trong nhóm 1. | `401` cho JWT thiếu hoặc không hợp lệ. Cần xác minh status thành công. | JSON lỗi và không lộ đơn hàng với JWT thiếu hoặc không hợp lệ. |
| SEC-03 — quyền Admin | Kiểm `role = "admin"` áp dụng cho API Admin dùng chuẩn bị fixture. GET §4.5 là endpoint người dùng. Quyền Admin đọc đơn của User khác qua §4.5 cần xác minh (D3). | Exploratory cho Admin đọc đơn của User khác. | Ghi nhận hành vi với Admin thật và dữ liệu kiểm thử. Áp dụng các bất biến theo policy trong phạm vi quyền đã được xác định. |
| SEC-04 — escape khi hiển thị | Escape thuộc UI. Kiểm tại API địa chỉ được trả dưới dạng chuỗi trong JSON. | Cần xác minh status thành công. | Kiểm kiểu và giá trị địa chỉ bằng fixture văn bản thông thường có dấu tiếng Việt hoặc dấu câu. |
| SEC-05 — truy vấn tham số hóa | Áp dụng kiểm hành vi phòng vệ black-box cho ID sai miền và sai định dạng. Cách xây dựng truy vấn cần bằng chứng ngoài HTTP để xác nhận. | `400` cho input đã xác định là sai theo policy. | JSON lỗi. Không lộ chi tiết CSDL, stack trace hoặc dữ liệu đơn. Không ghi nhận đổi dữ liệu sai. |
| SEC-06 — cập nhật hồ sơ và `role` | Không áp dụng trực tiếp. GET đọc đơn, còn quy tắc cấm đổi `role` thuộc API cập nhật hồ sơ. | Không áp dụng. | Fixture quyền dựa trên vai trò đã biết của các tài khoản hợp lệ. |
| SEC-07 — OTP | Không áp dụng. GET chi tiết dùng JWT và không xử lý OTP. | Không áp dụng. | Entropy, thời hạn và vô hiệu hóa OTP thuộc luồng đặt lại mật khẩu. |
| FR-11 — quyền sở hữu (BOLA/IDOR) | Áp dụng trực tiếp. Dùng hai tài khoản User kiểm thử riêng biệt và đơn đã xác nhận tồn tại của B. | `403` hoặc `404` khi A đọc đơn của B. | JSON lỗi, không trả dữ liệu của B. Đối chiếu chủ B có thể đọc chính đơn đó làm mẫu thành công. |

## 4. Schema validation

| Phản hồi / trường | Quy tắc kiểm | Căn cứ |
| --- | --- | --- |
| Thành công — kiểu nội dung và hình dạng | `Content-Type: application/json`. Body parse được thành một JSON object có đúng sáu khóa bên dưới. Tất cả bắt buộc, không nullable, `additionalProperties: false`. `items` và các trường ngoài danh sách bị loại. | Policy mục **Schema phản hồi thành công**, schema **orders**. D4 chốt media type, tính bắt buộc và nullability. |
| `id` | Integer `>= 1`, bằng ID được yêu cầu và thuộc fixture. | Policy schema **orders**, D1 và D4. |
| `user_id` | Integer `>= 1`, bằng ID chủ đơn. Với lượt đọc của chủ đơn, bằng user ID lấy từ login fixture. | Policy schema **orders**, D4, FR-11. |
| `total_amount` | Integer `>= 0`. Nếu có fixture đã xác minh tổng tiền bằng 0, dùng để phủ biên dưới. | Policy schema **orders**, D4. Việc tạo hợp lệ một đơn tổng 0 cần xác minh. |
| `status` | String thuộc enum `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. Giá trị khớp trạng thái fixture. | Policy schema **orders**, D4–D5, FR-10. |
| `shipping_address` | String, không null. Dùng địa chỉ fixture đã biết để đối chiếu. | Policy schema **orders**, D4, D7. Ràng buộc độ dài và cho phép chuỗi rỗng chưa quy định. |
| `created_at` | String datetime không rỗng. Ghi nhận định dạng chi tiết và múi giờ ở mức exploratory. | Policy schema **orders**, D4. |
| Lỗi — kiểu nội dung và hình dạng | `Content-Type: application/json`. JSON object có trường `error` kiểu string, không trả dữ liệu đơn, HTML, lỗi CSDL hoặc stack trace. | Policy mục **Schema phản hồi lỗi**, các dòng status áp dụng và D1–D3. Policy chưa quy định câu chữ lỗi hoặc whitelist khóa lỗi. |
| Exploratory — hình dạng khi chưa có hợp đồng | Kiểm JSON và không lộ dữ liệu theo policy khi request vào endpoint. Ghi nhận cấu trúc trả về cùng status quan sát được. | Policy mục **Điểm tài liệu không quy định**. |

## Fixture cần có

| Fixture | Chuẩn bị và dữ liệu cần lưu |
| --- | --- |
| User A, User B và Admin | Dùng tài khoản test mặc định cho A, đăng ký User B nếu cần và dùng tài khoản Admin mặc định. Qua login, lưu ID, vai trò đã biết và tham chiếu JWT của từng tài khoản. Che cả mật khẩu và token trong bằng chứng theo D8. |
| JWT thiếu hoặc không hợp lệ | Mẫu request thiếu header, giá trị scheme/token không hợp lệ, JWT hết hạn từ tài khoản kiểm thử nếu môi trường cho phép kiểm soát thời gian. Ghi lại điều kiện hết hạn và sai số đồng hồ nếu xác minh được. |
| Đơn của A theo 5 Data State | Checkout theo body mẫu §4.3 và lưu `orderId`, chủ đơn, địa chỉ. Giữ một đơn ở `pending`, chuẩn bị các trạng thái còn lại bằng API fixture đúng FR-10. Có thể dùng fixture riêng từng trạng thái hoặc lưu bằng chứng theo từng lần đọc của cùng đơn trên chuỗi hợp lệ. Dùng đơn riêng cho nhánh hủy. |
| Đơn của B và mẫu đối chứng | Tạo đơn bằng JWT B. Lưu ID thực, trạng thái và dữ liệu chuẩn để đối chiếu khi B đọc. Dùng cùng ID ở nhóm quyền sở hữu với JWT A và ở lượt exploratory với JWT Admin. |
| ID biên và ID vắng | Nếu seed/checkout cho phép, chuẩn bị đơn thuộc A có ID `1` và thêm ID tồn tại lớn hơn `1`. Ghi nhận ID dương chưa cấp trong trạng thái fixture đã biết. Cần xác minh nếu không thể tái lập biên `1` hoặc biên trên. |
| Dữ liệu schema | Địa chỉ có dấu và dấu câu, trạng thái đã biết, các ID và giá trị đơn đã biết. Fixture tổng tiền bằng 0 dùng khi xác nhận có thể dựng hợp lệ qua luồng công bố. Tổng tiền từ payload checkout chỉ là đầu vào cho fixture theo D6. |

Theo D6, nếu checkout không trả 2xx hoặc thiếu `orderId` kiểu integer, đánh phần kiểm phụ thuộc là **Blocked**. Cũng đánh **Blocked** nếu không thiết lập hoặc xác nhận được trạng thái, danh tính hay quyền sở hữu mà phần kiểm yêu cầu. Status setup được ghi riêng khỏi expected status của GET.
