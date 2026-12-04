# Ma trận kiểm thử Pool C — `PUT /api/admin/orders/:id/status`

Căn cứ: [yêu cầu Pool C và quyết định D1–D7](01-requirements.md), [Test Oracle Policy](../test-oracle-policy.md), `api_specification.md` §6.2 và `README.md` FR-10, FR-12, FR-18, Mục 9. Phạm vi là thao tác cập nhật trạng thái qua API. Các API đăng nhập, checkout và đọc đơn cung cấp fixture và bằng chứng trước/sau.

## Quy ước oracle và hậu điều kiện

- **Expected status của PUT** lấy từ policy. Thành công dùng `2xx` cùng JSON và trạng thái mới khi đọc lại. Lỗi dùng `400` cho input hoặc transition đã xác định sai, `401` cho JWT thiếu hoặc không hợp lệ, `403` cho JWT hợp lệ của vai trò khác Admin, `404` cho ID hợp lệ đã xác nhận không tồn tại. Không suy `200` bắt buộc từ lượt quan sát.
- **ID sai và tài nguyên vắng mặt.** D1 chấp nhận thêm `404` cho ID sai định dạng, còn policy quy định `400` cho input sai. Cột expected dùng `400` theo yêu cầu ưu tiên policy. Cần xác minh lại nếu kết quả thực tế là `404` ở lớp này. ID hợp lệ được xác nhận vắng mặt có oracle `404`.
- **Đối chiếu trước/sau.** Lấy snapshot đơn bằng GET trước khi PUT. Với cập nhật hợp lệ, so đúng ID và trạng thái mới, đồng thời đối chiếu năm trường `id`, `user_id`, `total_amount`, `shipping_address`, `created_at` giữ nguyên theo D6. Với PUT bị từ chối, đọc lại và so đủ sáu trường. Với ID vắng mặt, kiểm ID vẫn vắng và đơn đối chứng không đổi. Các kết luận về dữ liệu dựa trên các bản ghi quan sát qua API.
- **Exploratory.** Ghi nhận mã thực tế. Nếu request vào endpoint, kiểm không 5xx, phản hồi là JSON, không lộ dữ liệu và không đổi dữ liệu ngoài hành vi được chấp nhận theo D2/D5. Với lỗi do router hoặc lớp phân tích request, ghi rõ nơi phản hồi được quan sát nếu xác định được. Chỉ tính bug khi có căn cứ FR/SEC.
- Mặc định dùng JWT Admin hợp lệ, ID tồn tại thuộc fixture, `Content-Type: application/json`, body chỉ có `status` hợp lệ cho trạng thái hiện tại và không query. Mỗi hàng thay một nhóm điều kiện để xác định nguyên nhân của kết quả. Nếu setup không đạt D7, các phần kiểm phụ thuộc là **Blocked**.

## 1. Domain partitions và giá trị biên

| Mã | Vị trí và tham số | Phân hoạch, giá trị biên hoặc dữ liệu đại diện | Expected status theo policy | Kiểm tra qua HTTP/JSON |
| --- | --- | --- | --- | --- |
| DP-01 | Path `:id`, hợp lệ và tồn tại | `1` tại biên dưới nếu seed/checkout thực sự cấp, và một ID khác lớn hơn `1`. Mỗi đơn ở `pending`, đích `confirmed`. | `2xx` | JSON, đúng đơn đổi trạng thái, các trường còn lại và đơn đối chứng giữ nguyên. |
| DP-02 | Path `:id`, hợp lệ nhưng vắng mặt | ID nguyên dương đã xác nhận không được cấp, ví dụ `999999` nếu vắng trong fixture. | `404` | Schema lỗi. ID vẫn vắng và các đơn đối chứng không đổi. |
| DP-03 | Path `:id`, giá trị sai miền | `0` ngay dưới biên `1`, số âm `-1`, literal thập phân `1.5`, `1.0` theo D1. | `400` | Schema lỗi và đơn hiện có giữ nguyên. D1 chấp nhận thêm `404` — **cần xác minh** nếu thực tế trả `404`. |
| DP-04 | Path `:id`, sai định dạng | Chữ, chữ trộn số, ký tự đặc biệt vô hại và segment chỉ chứa khoảng trắng nếu tới handler. | `400` | Schema lỗi, không ánh xạ sai sang ID hợp lệ. Đối chiếu path thực gửi và snapshot. D1 chấp nhận thêm `404` — **cần xác minh** nếu thực tế trả `404`. |
| DP-05 | Path `:id`, biểu diễn khác và biên trên | Số 0 đầu, dấu cộng, chữ số Unicode, chuỗi số rất dài. Giá trị sát biên trên chỉ chọn sau khi miền được xác minh. | Exploratory. | Cần xác minh cú pháp và giới hạn. Ghi nhận chuẩn hóa hoặc từ chối, kiểm không cập nhật nhầm đơn. |
| DP-06 | Path `:id`, thiếu segment | URL thiếu ID hoặc đường dẫn có segment rỗng. | Exploratory. | Cần xác minh định tuyến. Kiểm không đổi các đơn đối chứng. Áp dụng oracle JSON của endpoint khi request thực sự vào §6.2. |
| DP-07 | Query | Không query là lớp cơ sở. Query ngoài hợp đồng gồm khóa lạ, rỗng, lặp, dài hoặc khóa trùng tên trường đã có ở path/body. | `2xx` khi lớp cơ sở hợp lệ. Exploratory với query ngoài hợp đồng. | Nếu cập nhật thành công, ID và đích khớp path/body, không đổi trường ngoài `status`. Nếu từ chối, đơn giữ nguyên. |
| DP-08 | Body `status`, enum hợp lệ | Năm giá trị chữ thường khớp chính xác. Tính hợp lệ của từng giá trị phụ thuộc trạng thái nguồn. | Theo ô tương ứng trong nhóm 2. | Đánh giá cả kiểu dữ liệu và transition. Thuộc enum chưa đủ để cập nhật hợp lệ. |
| DP-09 | Body `status`, thiếu hoặc kiểu sai | Object thiếu `status`, giá trị `null`, số, boolean, array hoặc object. | `400` | Schema lỗi, đơn giữ nguyên. |
| DP-10 | Body `status`, chuỗi ngoài enum | Chuỗi rỗng, chuỗi chỉ có khoảng trắng, chữ hoa, khoảng trắng đầu/cuối, giá trị tùy ý. | `400` | Schema lỗi. D2 yêu cầu khớp chính xác, không tự trim hoặc đổi hoa/thường để chấp nhận. Đơn giữ nguyên. |
| DP-11 | Body, cấu trúc và cú pháp JSON | Không body khi yêu cầu JSON, JSON root kiểu array/scalar hoặc JSON lỗi cú pháp. | `400` khi xác định payload thiếu hoặc không đúng hợp đồng theo D2. | Schema lỗi, đơn giữ nguyên. Ghi nhận nếu parser trả lỗi trước handler. |
| DP-12 | Body, trường thừa | `status` hợp lệ kèm trường ngoài hợp đồng, ví dụ metadata vô hại hoặc `total_amount` trên fixture riêng. | Exploratory. | Cần xác minh bỏ qua hay từ chối. Nếu thành công chỉ đổi `status`; nếu từ chối so đủ sáu trường. |
| DP-13 | Header `Content-Type` | JSON chuẩn là lớp cơ sở, dạng có tham số charset, thiếu header hoặc media type khác. | `2xx` cho lớp cơ sở hợp lệ. Exploratory với biến thể chưa quy định. | Cần xác minh parser chấp nhận media type nào. Khi thành công đọc lại đúng trạng thái và chỉ đổi `status`. Khi từ chối, đơn giữ nguyên. |
| DP-14 | Header `Authorization` | Admin hợp lệ, User hợp lệ, thiếu header, giá trị rỗng, thiếu/sai scheme, Bearer thiếu token, JWT hỏng hoặc mẫu đã hết hạn. | `2xx` cho Admin với đầu vào và transition hợp lệ. `403` cho User hợp lệ. `401` cho thiếu/sai JWT. | Đọc lại cả khi bị từ chối. Dùng token chính chủ trên GET kiểm chứng để tách kết quả PUT khỏi quyền đọc. |
| DP-15 | Header `Authorization`, cách biểu diễn và biên thời gian | Viết hoa/thường scheme, khoảng trắng, header lặp. Biên hết hạn ngay trước, tại và sau `exp` nếu có fixture và đồng hồ kiểm soát. | `401` khi đã xác định JWT hết hạn hoặc không hợp lệ. Exploratory nếu cách biểu diễn hoặc sai số thời gian chưa quy định. | Cần xác minh cách xử lý nhiều giá trị và sai số đồng hồ. Nếu cập nhật được thì phải có quyền Admin và transition hợp lệ. |
| DP-16 | Header phản hồi và header ngoài hợp đồng | `Accept` thiếu, chấp nhận JSON, yêu cầu kiểu khác. Giữ các header ngoài hợp đồng như `X-Student-Id` ổn định nếu dùng trong bộ HW06. | Exploratory cho content negotiation và hành vi header ngoài hợp đồng. | Cần xác minh negotiation. Với phản hồi thuộc hợp đồng PUT, đối chiếu schema nhóm 4. |
| DP-17 | HTTP method ngoài `PUT` trên `/api/admin/orders/:id/status` | `GET`, `POST`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` với JWT Admin trên đơn `pending` riêng. | Exploratory (không `5xx`). | `HEAD`/`OPTIONS` miễn kiểm JSON body (`OPTIONS` ghi header CORS); các method còn lại kiểm không `5xx` và đọc lại đơn xác nhận trạng thái cùng 6 trường không bị sửa/xóa. |

## 2. State transitions — FR-10

Mỗi ô là **trạng thái trước PUT** × **trạng thái gửi trong body**. Dùng JWT Admin và fixture đã xác nhận đúng trạng thái nguồn theo D7. **Mỗi ca chuyển trạng thái bắt buộc dùng một đơn hàng riêng, tạo mới qua `POST /api/checkout` trong bước setup của chính ca đó** (rồi chuyển từng bước hợp lệ tới trạng thái nguồn nếu khác `pending`), tuyệt đối không dùng chung hay tái sử dụng đơn giữa các ca để không làm hỏng trạng thái của các ca sau.

| Mã | Nguồn → Đích | `pending` | `confirmed` | `shipping` | `delivered` | `canceled` |
| --- | --- | --- | --- | --- | --- | --- |
| ST-01 | `pending` | Exploratory, cùng trạng thái | `2xx` | `400` | `400` | `2xx` |
| ST-02 | `confirmed` | `400` | Exploratory, cùng trạng thái | `2xx` | `400` | `2xx` |
| ST-03 | `shipping` | `400` | `400` | Exploratory, cùng trạng thái | `2xx` | Exploratory, quyền Admin hủy cần xác minh |
| ST-04 | `delivered` | `400` | `400` | `400` | Exploratory, cùng trạng thái | `400` |
| ST-05 | `canceled` | `400` | `400` | `400` | `400` | Exploratory, cùng trạng thái |

| Phân loại theo FR-10/D5 | Hậu điều kiện |
| --- | --- |
| Năm ô hợp lệ | Phản hồi PUT `2xx` với JSON. GET trả đúng trạng thái đích và năm trường đối chiếu giữ nguyên. |
| Mười bốn ô không hợp lệ | Phản hồi PUT `400` với schema lỗi. GET trả đầy đủ snapshot cũ. Bao phủ nhảy cóc, đi ngược và rời trạng thái kết thúc. |
| Năm ô cùng trạng thái | Exploratory. Ghi nhận chấp nhận không đổi hoặc từ chối. GET giữ nguyên trạng thái và các trường khác. |
| `shipping → canceled` bởi Admin | Exploratory theo D5. Nếu thực tế nhận `2xx`, kiểm đích `canceled`; nếu thực tế nhận lỗi `400`, kiểm schema lỗi và giữ `shipping`. Hai mã này là nhánh đối chiếu theo kết quả quan sát, không phải status chốt trước. Nếu có kết quả ngoài các nhánh đã mô tả, ghi nhận và kiểm các bất biến của policy. |

| Yêu cầu FR | Phạm vi |
| --- | --- |
| FR-10 | Áp dụng trực tiếp với năm trạng thái và 25 cặp nguồn/đích. Quy tắc User tự hủy ngoài PUT Admin. |
| FR-12 | Áp dụng trực tiếp với JWT và vai trò Admin. Việc UI chặn truy cập thuộc phân hệ giao diện. |
| FR-18 | Áp dụng cho quyền Admin chuyển trạng thái đơn theo FR-10. Danh sách toàn hệ thống dùng làm fixture và kiểm chứng. Hiển thị địa chỉ an toàn thuộc UI. |
| FR-08 | Checkout dùng để tạo đơn. Tính tiền và xóa giỏ thuộc API checkout. |

## 3. Security — SEC-01 đến SEC-07

| Mã | Yêu cầu | Áp dụng cho endpoint | Expected status theo policy | Bằng chứng cần đối chiếu |
| --- | --- | --- | --- | --- |
| SC-01 | SEC-01, lưu mật khẩu | Không áp dụng trực tiếp. PUT thao tác trạng thái đơn và HTTP không xác minh kiểu lưu mật khẩu. | Không áp dụng. | Login chỉ tạo fixture. Không đưa JWT, mật khẩu hoặc field nhạy cảm vào bằng chứng công bố. |
| SC-02 | SEC-02, JWT hợp lệ | Áp dụng trực tiếp. Phủ lớp thiếu, rỗng, scheme sai, JWT không hợp lệ, mẫu hết hạn có sẵn như DP-14/15. | `401` khi JWT thiếu hoặc không hợp lệ. | Schema lỗi. Dùng GET được phép đọc để xác nhận đủ sáu trường còn nguyên sau lượt từ chối. |
| SC-03 | SEC-03, kiểm vai trò trong JWT | Áp dụng trực tiếp. Dùng Admin và User thường của fixture, bao phủ cả **User A (chủ đơn)** lẫn **User B (user thường khác chủ)** gọi `PUT /api/admin/orders/:id/status`, cùng đối chứng Admin thao tác hợp lệ trên đơn đó. | User thường (cả chủ đơn lẫn user khác) `403`. Admin có transition hợp lệ `2xx`. | Quyền sở hữu không thay thế vai trò Admin. Lượt bị từ chối không đổi đơn (so đủ 6 trường). Áp quy tắc API Admin của policy. |
| SC-04 | SEC-04, escape khi hiển thị | Không áp dụng trực tiếp. Escape dữ liệu là trách nhiệm UI theo FR-18. | Không áp dụng. | Địa chỉ trong GET chỉ là dữ liệu đối chiếu bất biến. Kiểm render thuộc giao diện. |
| SC-05 | SEC-05, truy vấn tham số hóa | Áp dụng trực tiếp cho cả `:id` (`1 OR 1=1`, `1' OR '1'='1`, `1))`, `1'; DROP TABLE orders;--`) và `status` (`' OR '1'='1`, `confirmed'; DROP TABLE orders;--`, `'<script>alert(1)</script>`). | `400` cho input sai theo policy (D1 chấp nhận thêm `404` cho `:id` — cần xác minh). | JSON lỗi (`ERRSCHEMA`), không `2xx`, không `500`/HTML, không chi tiết SQLite/stack trace hoặc dữ liệu đơn. Đọc lại đơn mục tiêu và đơn đối chứng xác nhận dữ liệu toàn vẹn. |
| SC-06 | SEC-06, cập nhật vai trò qua hồ sơ | Không áp dụng. Quy tắc này thuộc endpoint cập nhật hồ sơ. | Không áp dụng. | Quyền gọi PUT vẫn dựa vào JWT Admin hợp lệ theo FR-12/SEC-03. |
| SC-07 | SEC-07, OTP đặt lại mật khẩu | Không áp dụng. PUT trạng thái không xử lý OTP. | Không áp dụng. | Entropy, thời hạn, vô hiệu hóa OTP thuộc luồng đặt lại mật khẩu. |

## 4. Schema validation theo policy

| Mã | Phản hồi | Oracle schema và dữ liệu |
| --- | --- | --- |
| SV-01 | PUT thành công | HTTP `2xx`, media type `application/json`, body parse được thành JSON. Kiểm schema ở mức tài liệu chốt. Policy không chốt shape object, trường `message`, nội dung thông báo hay khóa bổ sung. Nếu nhận `2xx` nhưng thiếu JSON, điều kiện schema vẫn không đạt. |
| SV-02 | PUT lỗi đã chốt | Media type `application/json`, JSON object có `error` kiểu string. D3 bổ sung kiểm chuỗi không rỗng. Không trả HTML, stack trace, chi tiết truy vấn/CSDL hoặc dữ liệu nhạy cảm. Policy không chốt thông báo cụ thể hoặc danh sách khóa lỗi duy nhất. |
| SV-03 | GET chi tiết để kiểm hậu điều kiện | JSON object có đúng sáu trường của schema `orders`: `id`, `user_id`, `total_amount` kiểu integer; `status` kiểu string thuộc enum FR-10; `shipping_address` kiểu string; `created_at` kiểu string datetime. Không có khóa thừa. Không áp schema này cho body PUT hoặc toàn mảng GET Admin. |
| SV-04 | Hậu điều kiện nghiệp vụ | Đối chiếu `id`, `user_id` và trạng thái trước/sau. Thành công chỉ đổi `status` theo D6. Lỗi giữ nguyên đủ sáu trường. Chưa quy định trường `updated_at`, nên không đòi trường này. |
| SV-05 | GET Admin dùng làm nguồn đối chiếu | Tìm đúng bản ghi bằng ID, chủ đơn và trạng thái theo D7. Schema chi tiết của GET Admin chưa quy định. Dùng GET chi tiết của chủ đơn khi cần so đủ sáu trường theo D6. |
| SV-06 | Nhánh exploratory | Kiểm JSON nếu vào endpoint, không 5xx, không lộ dữ liệu, dữ liệu không đổi sai. Chỉ áp oracle shape của nhánh thành công/lỗi khi có căn cứ, theo D2, D5 và policy. |

## Fixture cần có

| Mã | Fixture | Chuẩn bị và xác nhận |
| --- | --- | --- |
| F-01 | Môi trường seed và tài khoản | Dùng hai tài khoản mặc định Admin và User. Theo D7, login thành công, JWT không rỗng, xác nhận `user.role = "admin"` cho Admin và ID nguyên dương của User. Che JWT và mật khẩu trong bằng chứng. |
| F-02 | Đơn mục tiêu và đơn đối chứng | Checkout bằng User, xác nhận `2xx` và `orderId` nguyên dương theo D7. Chuẩn bị ít nhất hai đơn khác nhau, xác nhận chủ và `pending`. Nếu có ID `1`, lưu để phủ biên dưới. Cần xác minh nếu seed không cấp được ID `1`. |
| F-03 | ID hợp lệ không tồn tại | Xác minh ID dương vắng mặt từ dữ liệu fixture hoặc GET Admin. Đọc lại sau PUT và so đơn đối chứng. |
| F-04 | Đơn riêng cho từng ca chuyển trạng thái (per-case isolation) | **Mỗi ca trong 25 ca chuyển trạng thái tạo mới 1 đơn riêng qua `POST /api/checkout` ngay trong bước setup của ca đó.** Đơn `pending` dùng trực tiếp sau checkout; đơn `confirmed`, `shipping`, `delivered`, `canceled` được đưa về trạng thái nguồn theo chuỗi hợp lệ (`pending → confirmed → shipping → delivered`, hoặc `pending → canceled`). Sau mỗi bước setup, đọc lại khẳng định đúng `id`, `user_id` và `status` theo D7. Không tái sử dụng đơn giữa các ca. |
| F-05 | Snapshot và đối chiếu hậu điều kiện | Lưu đủ sáu trường của GET chi tiết trước PUT. Lưu ID đơn đối chứng và trạng thái. Đọc bằng JWT của chủ hoặc JWT Admin ở API GET tương ứng. Nếu xác nhận setup phụ thuộc vào thao tác đang chấm, tách kết quả fixture khỏi kết quả PUT cần đánh giá. |
| F-06 | Mẫu xác thực âm | Header thiếu/rỗng, thiếu/sai scheme, Bearer rỗng, JWT sai cấu trúc (`abc.def.ghi`), JWT sai chữ ký (đổi ký tự cuối chữ ký của `adminToken`), JWT hết hạn (`exp` trong quá khứ tự dựng trong pre-request script) và JWT `alg:none` / đổi payload `role: "admin"` từ `userToken`. |

Theo D7, lỗi setup, thiếu ID/token hoặc không xác nhận được đúng trạng thái nguồn dẫn đến **Blocked** cho phần kiểm phụ thuộc. Quy ước này áp cho bước fixture, còn phản hồi và hậu điều kiện của chính PUT đang đánh giá được ghi nhận theo oracle tương ứng.

## Ghi chú rà soát thủ công (các điểm AI bỏ sót đã sửa)

1. **Cô lập đơn hàng cho từng ca chuyển trạng thái (nhóm 2 & `F-04`):** Bản AI viết lỏng *"dùng bản ghi riêng hoặc phục hồi trạng thái qua luồng setup hợp lệ"* — điều này bất khả thi với trạng thái không đi ngược được (`confirmed`, `shipping`, `delivered`, `canceled`) và dễ gây nhiễu dây chuyền. Đã sửa bắt buộc **mỗi ca trong 25 ca chuyển trạng thái phải tạo mới 1 đơn riêng qua `POST /api/checkout` trong setup của chính ca đó**.
2. **Thiếu nhánh HTTP method ngoài `PUT` (`DP-17`):** AI bỏ sót toàn bộ kiểm tra method ngoài `PUT` (`GET`, `POST`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) trên `/api/admin/orders/:id/status`. Đã bổ sung `DP-17`.
3. **Payload SQL Injection ở `SC-05` bị làm mờ:** AI viết chung chung *"đầu vào sai không phá hủy dữ liệu"* thay vì nêu rõ lớp payload SQLi trên cả `:id` và `status` cùng hậu điều kiện kiểm tra toàn vẹn đơn. Đã bổ sung cụ thể vào `SC-05`.
4. **Phủ vai trò ở `SC-03` và mẫu JWT ở `F-06`:** Bổ sung nhánh `User B` (user thường không phải chủ đơn) gọi PUT Admin trong `SC-03`, và quy định rõ cách dựng JWT sai chữ ký / hết hạn / `alg:none` ngay trong pre-request script ở `F-06` để tránh bị `Blocked` khi thực thi.
