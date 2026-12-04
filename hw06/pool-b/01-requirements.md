# Phân tích yêu cầu cho `GET /api/orders/:id`

Đối tượng kiểm thử là API lấy chi tiết một đơn hàng tại `http://localhost:3000`. Tài liệu này ghi nhận yêu cầu, bằng chứng từ một lượt chạy black-box và các điểm cần xác minh trước khi thiết kế ca kiểm thử.

## Yêu cầu đối với endpoint

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Lấy chi tiết một đơn hàng theo `:id`. | `api_specification.md` phần mở đầu, §4.5 | `GET /api/orders/1`, với ID lấy từ checkout thành công. | `200 OK`, JSON gồm `id`, `user_id`, `total_amount`, `status`, `shipping_address`, `created_at`. | Chưa quy định status code thành công, schema, kiểu dữ liệu, trường bắt buộc, trường nullable, danh sách mặt hàng và định dạng hoặc múi giờ của `created_at`. |
| Gửi JWT hợp lệ theo dạng `Authorization: Bearer <token>`. | `api_specification.md` đầu Mục 4, §4.5. `README.md` Mục 9, SEC-02. | Bearer token vừa nhận từ đăng nhập tài khoản test. | GET trả `200 OK`. Chưa quan sát khi thiếu token hoặc token không hợp lệ. | Chưa quy định status code và JSON lỗi khi thiếu token, sai định dạng, sai chữ ký hoặc hết hạn. |
| Người dùng chỉ xem được đơn hàng của chính mình. | `README.md` FR-11. `api_specification.md` §4.5. | Token của tài khoản có `user.id = 2` và ID đơn vừa đặt bằng cùng token. | GET trả `user_id = 2`. Chưa quan sát khi người dùng yêu cầu đơn của người khác. | §4.5 chưa quy định phản hồi khi truy cập đơn của người khác và quyền của Admin trên endpoint này. |
| Phân biệt ID hợp lệ, ID sai định dạng và đơn hàng không tồn tại. | `api_specification.md` §4.5. `2026.HW06.API Testing_En.md` Mục 6, bước 1. | Đã dùng `1`, là ID checkout trả về. Các lớp đầu vào khác đang chờ xác định từ đặc tả. | Chỉ quan sát ID `1` trả `200 OK`. | Chưa quy định miền và cú pháp của `:id`, cũng như status code và JSON lỗi cho ID sai định dạng hoặc ID hợp lệ nhưng không tồn tại. |
| Đơn hàng có các trạng thái `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. | `README.md` FR-10. `api_specification.md` §4.5, §6.2 (fixture). | Đơn vừa tạo, sau checkout và trước mọi thao tác đổi trạng thái. | GET trả `status = "pending"`. | §4.5 chưa quy định trường biểu diễn trạng thái và khả năng xem đơn ở từng trạng thái, gồm `delivered` và `canceled`. |
| Các truy vấn CSDL phải dùng tham số theo yêu cầu bảo mật tham khảo. | `README.md` Mục 9, SEC-05. `2026.HW06.API Testing_En.md` Mục 6, bước 1. | Chỉ dùng ID do checkout tạo. | Phản hồi GET với ID hợp lệ không cho biết cách tham số hóa truy vấn. | Chưa quy định phản hồi HTTP/JSON khi `:id` có ký tự ngoài định dạng hợp lệ. Phản hồi black-box không xác nhận được cách triển khai truy vấn. |

## Yêu cầu thuộc giao diện (UI)

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Lịch sử đơn hàng hiển thị mã đơn, ngày đặt, tổng tiền và trạng thái hiện tại. | `README.md` FR-11. | Một đơn hàng của người dùng. | GET chi tiết trả `id`, `created_at`, `total_amount`, `status`. Chưa quan sát UI lịch sử. | Chưa quy định định dạng hiển thị mã đơn, ngày và tiền. §4.5 chưa quy định các trường JSON tương ứng. |
| Trạng thái hiển thị bằng tiếng Việt và phân biệt bằng màu. | `README.md` FR-11. | Đơn có một trong năm trạng thái ở FR-10. | GET trả giá trị `"pending"`. Chưa quan sát nhãn và màu UI. | Chưa quy định ánh xạ cụ thể từ trạng thái sang nhãn tiếng Việt và màu. |
| UI checkout hiển thị danh sách sản phẩm và không cho chỉnh trực tiếp tổng thanh toán. | `README.md` FR-08. | Giao diện thanh toán và giỏ hàng. | Hai API liên quan đến đơn trả `orderId = 1` và `total_amount = 200000`. Chưa quan sát UI checkout. | Chưa quy định định dạng hiển thị danh sách mặt hàng và tổng tiền trên UI. |
| Escape dữ liệu người dùng khi hiển thị và không dùng `innerHTML` trực tiếp. | `README.md` Mục 9, SEC-04. | Dữ liệu do người dùng cung cấp, chẳng hạn địa chỉ giao hàng. | GET trả `shipping_address = "123 Le Loi, TP.HCM"`. Chưa quan sát cách UI hiển thị dữ liệu. | Chưa quy định UI nào hiển thị địa chỉ trong luồng này. Việc escape cần xác minh tại nơi dữ liệu được hiển thị. |

## Tạo fixture và phân loại yêu cầu bảo mật

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Đăng nhập tài khoản mặc định để lấy JWT. Đăng ký là cách chuẩn bị thêm tài khoản cho các lượt sau. | `README.md` Mục 1, tài khoản mặc định. `api_specification.md` §1.1, §1.2. | Đã dùng `test@eshop.com`. Tài khoản đăng ký mới và tài khoản Admin có thể dùng cho fixture sau. | Login trả `200 OK`, `token`, `user.id = 2`, `user.role = "user"`. Chưa gọi register hoặc đăng nhập Admin. | §1.2 chưa quy định danh sách trường trong `user`. |
| Tạo đơn qua checkout. FR-08 yêu cầu đăng nhập, tính lại tổng từ giỏ hàng, không chấp nhận `total_amount` do client gửi và xóa giỏ sau thành công. | `api_specification.md` đầu Mục 4, §4.3. `README.md` FR-08. | Token của tài khoản test, JSON gửi `total_amount = 200000` và địa chỉ như ví dụ §4.3. | Checkout trả `200 OK`, `orderId = 1`. GET trả `total_amount = 200000`, trùng số đã gửi. Chưa xác minh tổng giỏ trước checkout hoặc việc xóa giỏ. | Chưa quy định status code và schema phản hồi checkout, tiền điều kiện về giỏ hàng và cách xử lý cụ thể khi client gửi `total_amount`. §4.3 có trường này trong ví dụ còn FR-08 yêu cầu backend tự tính. |
| Dùng thao tác hủy và cập nhật trạng thái Admin để chuẩn bị đơn ở các trạng thái khác nhau. | `api_specification.md` §4.6, đầu Mục 6, §6.2. `README.md` FR-10, Mục 9 SEC-03. | Chuỗi `pending → confirmed → shipping → delivered`. Sơ đồ cho User/Admin hủy khi `pending` hoặc `confirmed`. `delivered` và `canceled` là trạng thái kết thúc. API Admin yêu cầu JWT có `role = "admin"`. | Chỉ quan sát đơn mới ở `pending`. Chưa gọi API hủy hoặc API Admin. | Chưa quy định status code và schema lỗi của thao tác tạo fixture. §4.6 nói “chưa giao”. FR-10 cấm User tự hủy ở `shipping` nhưng chưa quy định rõ Admin có được chuyển từ `shipping` sang `canceled` hay không. |
| Không lưu mật khẩu dạng plaintext (SEC-01). Không cho client đổi `role` qua cập nhật hồ sơ (SEC-06). OTP phải có tối thiểu 6 chữ số, có thời hạn và vô hiệu sau khi dùng (SEC-07). | `README.md` Mục 9, SEC-01, SEC-06, SEC-07. | Lượt chạy chỉ có đăng nhập, checkout và GET chi tiết. | JSON đăng nhập trả `user.password` chứa mật khẩu tài khoản test dưới dạng rõ. Quan sát HTTP này không xác nhận cách lưu mật khẩu. Chưa quan sát API hồ sơ hoặc OTP. | §1.2 chưa quy định việc loại bỏ `password` khỏi JSON đăng nhập. SEC-06 và SEC-07 không quy định hành vi cho GET chi tiết đơn hàng. |

## Câu hỏi cần xác minh

1. `:id` chấp nhận những kiểu và giá trị nào? Status code và JSON lỗi là gì khi ID sai định dạng hoặc đơn không tồn tại?
2. Khi thiếu JWT, JWT hết hạn, sai định dạng hoặc không hợp lệ, API trả status code và JSON nào?
3. Khi User truy cập đơn của User khác, API trả lỗi quyền hay trả cùng phản hồi với ID không tồn tại? Admin có được xem đơn của người khác qua §4.5 không?
4. Status code thành công và schema chính thức của GET là gì? Trường nào bắt buộc hoặc nullable? Có trả danh sách mặt hàng, `user_id` và địa chỉ giao hàng không? `created_at` dùng định dạng và múi giờ nào?
5. Chủ đơn có xem được chi tiết ở cả năm trạng thái không? Để dựng fixture, Admin có được hủy đơn đang `shipping` không?
6. Checkout cần giỏ hàng ở trạng thái nào? Khi gửi `total_amount` như §4.3, backend phải bỏ qua giá trị đó hay từ chối request? Status code và schema dùng để lấy ID đơn mới là gì?
7. UI lịch sử dùng định dạng mã đơn, ngày và tổng tiền nào? Nhãn và màu ứng với từng trạng thái là gì?
8. Hợp đồng JSON của §1.2 quy định những trường nào trong `user`, đặc biệt đối với `password` vừa quan sát được?

## Quan sát thật

Chạy từ thư mục gốc repo. Server được chạy trong `backend/` bằng `node server.js`. Ba lệnh curl dưới đây tương ứng ba request đã gửi. Lệnh GET sử dụng `orderId = 1` do checkout trả về. Sau GET, server được dừng rồi tệp SQLite được khôi phục bằng lệnh Git bên dưới.

```sh
(cd backend && exec node server.js) &
server_pid=$!
# Đợi tiến trình lắng nghe cổng 3000 trước khi gửi request.

login_response=$(curl -sS -i --noproxy '*' --max-time 10 -X POST http://localhost:3000/api/login \
  -H 'Content-Type: application/json' \
  --data '{"email":"test@eshop.com","password":"Test1234!"}')
token=$(printf '%s\n' "$login_response" | python3 -c 'import json, sys; print(json.loads(sys.stdin.read().splitlines()[-1])["token"])')

curl -sS -i --noproxy '*' --max-time 10 -X POST http://localhost:3000/api/checkout \
  -H "Authorization: Bearer $token" \
  -H 'Content-Type: application/json' \
  --data '{"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}'

curl -sS -i --noproxy '*' --max-time 10 -X GET http://localhost:3000/api/orders/1 \
  -H "Authorization: Bearer $token"

kill "$server_pid"
wait "$server_pid" 2>/dev/null
git checkout -- backend/database.sqlite
```

Các response dưới đây giữ header và JSON quan sát được. Giá trị JWT đã được che thành `<token>`, còn `Content-Length` là giá trị server gửi ban đầu.

### `POST /api/login`

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 366
ETag: W/"16e-dGChlb1fiKGybbhBiefk74oB02E"
Date: Fri, 04 Dec 2026 04:07:36 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Login successful","token":"<token>","user":{"id":2,"name":"Test User","email":"test@eshop.com","password":"Test1234!","role":"user","login_attempts":0,"locked_until":null,"reset_token":null,"shipping_address":null,"phone":null}}
```

### `POST /api/checkout`

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 45
ETag: W/"2d-Zy4U9oAklfO2psNH2K5YlJmZMug"
Date: Fri, 04 Dec 2026 04:07:36 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Checkout successful","orderId":1}
```

### `GET /api/orders/1`

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 136
ETag: W/"88-EXBExCNKX4d4j8QCwu5KpH70Fbk"
Date: Fri, 04 Dec 2026 04:07:36 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"user_id":2,"total_amount":200000,"status":"pending","shipping_address":"123 Le Loi, TP.HCM","created_at":"2026-12-04 04:07:36"}
```
