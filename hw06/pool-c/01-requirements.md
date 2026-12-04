# Pool C — Phân tích yêu cầu `PUT /api/admin/orders/:id/status`

Đối tượng kiểm thử là API Admin cập nhật trạng thái một đơn hàng tại `http://localhost:3000`. Đăng nhập và checkout chuẩn bị fixture. GET danh sách đơn Admin cung cấp trạng thái trước khi cập nhật và GET chi tiết của chủ đơn xác nhận hậu điều kiện qua HTTP. Mục 6, bước 1 của `2026.HW06.API Testing_En.md` yêu cầu bao phủ phân hoạch đầu vào, chuyển trạng thái, bảo mật và schema. Tài liệu này dừng ở phân tích yêu cầu.

## Phạm vi endpoint

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Cập nhật trạng thái theo ID đơn và giá trị `status` trong JSON. | `api_specification.md` phần mở đầu và §6.2. `README.md` FR-18. | `PUT /api/admin/orders/1/status`, JWT Admin, body `{"status":"confirmed"}`. | PUT trả `200 OK`, `Content-Type: application/json; charset=utf-8` và `{"message":"Order status updated"}`. | Chưa quy định status code thành công, schema phản hồi và trường `message`. Miền, định dạng và giới hạn của `:id` chưa quy định. |
| Giới hạn trạng thái theo năm giá trị `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. | `api_specification.md` §6.2. `README.md` FR-10. | Giá trị thực gửi là `confirmed`. | PUT thành công và GET sau đó trả `status = "confirmed"`. | Chưa quy định cách xử lý body thiếu hoặc sai media type, thiếu `status`, giá trị `null`, sai kiểu, sai chữ hoa/thường, có khoảng trắng hoặc có field thừa. Status code và schema lỗi chưa quy định. |
| API Admin yêu cầu JWT hợp lệ và kiểm tra `role = "admin"` trong token. | `api_specification.md` đầu Mục 6. `README.md` FR-12, Mục 9 SEC-02 và SEC-03. | PUT bằng JWT của tài khoản Admin. JWT User chỉ dùng cho checkout và GET chi tiết. | Login Admin trả `user.role = "admin"`; PUT dùng JWT Admin rồi nhận `200 OK`. Chưa quan sát PUT bằng JWT User hoặc request thiếu hay sai JWT. | Chưa quy định status code, JSON lỗi và hậu điều kiện cụ thể khi JWT thiếu, không hợp lệ, hết hạn hoặc thuộc vai trò khác Admin. |
| Admin thực hiện các bước `pending → confirmed → shipping → delivered` theo FR-10. | `README.md` FR-10, FR-18. `api_specification.md` §6.2. | Đơn `1` do User tạo, đang `pending` trước PUT. | GET danh sách Admin trả đơn `1` ở `pending`; GET chi tiết sau PUT trả cùng ID ở `confirmed`. Chưa thực hiện hai bước còn lại. | Chưa quy định status code và response riêng cho từng bước thành công. Chưa quy định hành vi khi gửi lại đúng trạng thái hiện tại hoặc lặp request sau lần cập nhật đầu. |
| FR-10 cho phép User/Admin hủy từ `pending` hoặc `confirmed` theo sơ đồ. | `README.md` FR-10, FR-18. `api_specification.md` §6.2. | Fixture mới ở `pending`, nhưng PUT thực tế chỉ yêu cầu `confirmed`. | Chưa quan sát nhánh hủy. | Sơ đồ không có nhánh `shipping → canceled`. Phần mô tả cấm User tự hủy ở `shipping` và nêu chỉ Admin mới có thể thao tác, nhưng quyền Admin chuyển sang `canceled` từ `shipping` chưa quy định rõ. |
| Trạng thái kết thúc `delivered` và `canceled` không chuyển sang trạng thái khác. Chuyển đổi không hợp lệ phải trả lỗi với thông báo phù hợp. | `README.md` FR-10, FR-18. `api_specification.md` §6.2. | Chỉ gửi chuyển đổi hợp lệ `pending → confirmed`. | Chưa quan sát chuyển ngược, bỏ bước hoặc cập nhật đơn ở trạng thái kết thúc. | Chưa quy định status code, schema và nội dung lỗi cụ thể, cũng như hành vi khi gửi trạng thái hiện tại của đơn đã kết thúc. |
| Cập nhật đúng đơn mục tiêu và đọc lại để xác nhận trạng thái. | `api_specification.md` §4.5, §6.2. `README.md` FR-10, FR-18. | Dùng `orderId` từ checkout cho GET trước, PUT và GET chi tiết sau. | Hai lần đọc đều nhận `id = 1`, `user_id = 2`. Trạng thái đổi từ `pending` sang `confirmed`. Tổng tiền, địa chỉ và `created_at` trùng ở hai phản hồi. | Chưa quy định hợp đồng về tính bất biến của các trường còn lại, trường thời điểm cập nhật hoặc cách xử lý khi ID sai định dạng hay không tồn tại. |
| Dùng truy vấn CSDL có tham số theo yêu cầu bảo mật. | `README.md` Mục 9 SEC-05. | Chỉ dùng ID từ checkout và một trạng thái hợp lệ. | HTTP/JSON của lượt chạy hợp lệ không cho biết cách truy vấn được xây dựng. | Chưa quy định status code/schema khi path hoặc body không hợp lệ. Việc tham số hóa truy vấn chưa thể xác nhận qua quan sát black-box này. |

## Phạm vi UI

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Phân hệ Admin chỉ dành cho Admin, cho phép xem đơn toàn hệ thống và cập nhật theo FR-10. | `README.md` FR-12, FR-18, FR-10. `api_specification.md` §6.2. | Admin đọc danh sách và cập nhật một đơn do User tạo. | GET danh sách trả đơn của User và PUT trả thành công. Chưa quan sát UI hoặc danh sách có nhiều chủ đơn. | Chưa quy định cách UI ẩn hoặc vô hiệu hóa lựa chọn chuyển trạng thái và cách hiển thị lỗi từ PUT. |
| Hiển thị địa chỉ giao hàng an toàn, escape dữ liệu người dùng và không render HTML. | `README.md` FR-18 và Mục 9 SEC-04. | Địa chỉ văn bản `123 Le Loi, TP.HCM`. | GET Admin và GET chi tiết trả địa chỉ dưới dạng string trong JSON. Chưa quan sát trình duyệt render địa chỉ. | Chưa quy định định dạng JSON đặc biệt cho địa chỉ. Việc escape/render thuộc UI. |

## Fixture, hậu điều kiện và các mục bảo mật khác

| Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| Lấy JWT của hai vai trò từ tài khoản mặc định. | `README.md` Mục 1, tài khoản mặc định. `api_specification.md` §1.2. | Đăng nhập `admin@eshop.com` và `test@eshop.com`. | Cả hai login trả `200 OK`, có `token` và `user`. Admin có `id = 1`, User có `id = 2`. | §1.2 chưa quy định schema đầy đủ của `user`. |
| Checkout bằng User để có ID đơn, rồi dùng danh sách Admin xác nhận trạng thái trước khi cập nhật. | `api_specification.md` §4.3, đầu Mục 6, §6.2. `README.md` FR-10, FR-18. | Body checkout dùng tổng tiền và địa chỉ theo ví dụ §4.3. GET danh sách dùng JWT Admin. | Checkout trả `200 OK` và `orderId = 1`. GET Admin trả `200 OK` với mảng có một đơn đang `pending`, kèm `user_name`. | Chưa quy định status code và schema của checkout hoặc GET Admin. Phạm vi “toàn bộ đơn” chưa thể kiểm chứng với một đơn trong lượt này. |
| Đọc chi tiết sau PUT để xác nhận trạng thái đã đổi. | `api_specification.md` §4.5, §6.2. `README.md` FR-10, FR-18. | GET chi tiết cùng ID bằng JWT của User đã checkout. | GET trả `200 OK`, JSON có `id`, `user_id`, `total_amount`, `status`, `shipping_address`, `created_at`. | §4.5 chưa quy định status code hoặc schema chi tiết. |
| SEC-01 quy định mật khẩu không được lưu dưới dạng plaintext. | `README.md` Mục 9 SEC-01. `api_specification.md` §1.2. | Login chỉ dùng để chuẩn bị JWT. | Hai response login có trường `user.password`, đã che trong bằng chứng. HTTP/JSON này không xác nhận cách lưu mật khẩu. | §1.2 chưa quy định việc loại trường `password` khỏi JSON. Quy tắc lưu mật khẩu không áp dụng trực tiếp cho PUT trạng thái. |
| SEC-06 cấm đổi vai trò qua cập nhật hồ sơ. SEC-07 đặt yêu cầu entropy, thời hạn và vô hiệu hóa OTP. | `README.md` Mục 9 SEC-06 và SEC-07. | PUT chỉ có body `{"status":"confirmed"}`. | Không gọi API cập nhật hồ sơ hoặc OTP. | Không áp dụng trực tiếp cho PUT trạng thái. |

## Câu hỏi cần xác minh

1. `:id` chấp nhận cú pháp và miền giá trị nào? Status code và JSON lỗi là gì khi ID sai định dạng hoặc đơn không tồn tại?
2. `status` có bắt buộc là chuỗi enum khớp chính xác không? Endpoint xử lý ra sao với giá trị thiếu, `null`, sai kiểu, dư khoảng trắng, body sai cú pháp hoặc field thừa?
3. Hợp đồng thành công và lỗi của PUT là gì? Có chốt status code, media type, trường `message` hay `error` và cấu trúc phản hồi không?
4. Phản hồi khi thiếu JWT, JWT không hợp lệ và JWT của User khác nhau thế nào? Có xác nhận đơn không đổi sau khi từ chối không?
5. Admin có được hủy từ `shipping` không? Gửi cùng trạng thái hiện tại, kể cả `delivered` hoặc `canceled`, là thành công không đổi hay là chuyển đổi không hợp lệ?
6. Sau PUT thành công, các trường nào của đơn phải giữ nguyên ngoài `status`? Có trường thời điểm cập nhật được công bố không?
7. Bước setup chuẩn cần khẳng định những trường nào từ checkout, GET Admin và GET chi tiết để biết fixture đã được tạo và chuyển đúng trạng thái?

## Quan sát thật

Server chạy trong `backend/` bằng `node server.js`. Có sáu HTTP request, do bước 1 có hai lần đăng nhập. Các lệnh sau thể hiện đúng thứ tự và payload đã gửi. Lệnh đọc JSON từ response lưu trong biến chạy cục bộ. Lần chạy này checkout cấp `orderId = 1`.

```sh
(cd backend && exec node server.js) &
server_pid=$!
# Đợi tiến trình lắng nghe cổng 3000.

base=http://localhost:3000
json_field() {
  python3 -c 'import json, sys; print(json.loads(sys.stdin.read().splitlines()[-1])[sys.argv[1]])' "$1"
}
# Đặt ADMIN_PASSWORD và USER_PASSWORD từ hai tài khoản mặc định ở README.md Mục 1.
admin_body=$(python3 -c 'import json, sys; print(json.dumps({"email":"admin@eshop.com","password":sys.argv[1]}, separators=(",",":")))' "$ADMIN_PASSWORD")
user_body=$(python3 -c 'import json, sys; print(json.dumps({"email":"test@eshop.com","password":sys.argv[1]}, separators=(",",":")))' "$USER_PASSWORD")

admin_response=$(curl -sS -i --noproxy '*' --max-time 10 -X POST "$base/api/login" \
  -H 'Content-Type: application/json' --data "$admin_body")
admin_token=$(printf '%s\n' "$admin_response" | json_field token)

user_response=$(curl -sS -i --noproxy '*' --max-time 10 -X POST "$base/api/login" \
  -H 'Content-Type: application/json' --data "$user_body")
user_token=$(printf '%s\n' "$user_response" | json_field token)

checkout_response=$(curl -sS -i --noproxy '*' --max-time 10 -X POST "$base/api/checkout" \
  -H "Authorization: Bearer $user_token" -H 'Content-Type: application/json' \
  --data '{"total_amount":200000,"shipping_address":"123 Le Loi, TP.HCM"}')
order_id=$(printf '%s\n' "$checkout_response" | json_field orderId)

curl -sS -i --noproxy '*' --max-time 10 -X GET "$base/api/admin/orders" \
  -H "Authorization: Bearer $admin_token"

curl -sS -i --noproxy '*' --max-time 10 -X PUT "$base/api/admin/orders/$order_id/status" \
  -H "Authorization: Bearer $admin_token" -H 'Content-Type: application/json' \
  --data '{"status":"confirmed"}'

curl -sS -i --noproxy '*' --max-time 10 -X GET "$base/api/orders/$order_id" \
  -H "Authorization: Bearer $user_token"

kill "$server_pid"
wait "$server_pid" 2>/dev/null
git checkout -- backend/database.sqlite
```

Giá trị JWT trong response đã được che thành `<token>` và giá trị trường mật khẩu thành `<password>`. Các header bên dưới, gồm `Content-Length`, giữ giá trị server gửi trong lượt chạy thật.

### 1a. POST /api/login — Admin

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 371
ETag: W/"173-oq6TEs6Ybk+P7MyvnlV6Sc+Oo+k"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Login successful","token":"<token>","user":{"id":1,"name":"Admin User","email":"admin@eshop.com","password":"<password>","role":"admin","login_attempts":0,"locked_until":null,"reset_token":null,"shipping_address":null,"phone":null}}
```

### 1b. POST /api/login — User

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 366
ETag: W/"16e-z+R8K9KqbFgeVHfzNyDVHsfbdQk"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Login successful","token":"<token>","user":{"id":2,"name":"Test User","email":"test@eshop.com","password":"<password>","role":"user","login_attempts":0,"locked_until":null,"reset_token":null,"shipping_address":null,"phone":null}}
```

### 2. POST /api/checkout — User

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 45
ETag: W/"2d-Zy4U9oAklfO2psNH2K5YlJmZMug"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Checkout successful","orderId":1}
```

### 3. GET /api/admin/orders — Admin

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 162
ETag: W/"a2-LLhlxUTqClsujnr6ysuOKLUmxvE"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"user_id":2,"total_amount":200000,"status":"pending","shipping_address":"123 Le Loi, TP.HCM","created_at":"2026-12-04 07:22:08","user_name":"Test User"}]
```

### 4. PUT /api/admin/orders/1/status — Admin

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 34
ETag: W/"22-51mpS3VNAfERw0NLwrzGnxUOWZo"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Order status updated"}
```

### 5. GET /api/orders/1 — User

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 138
ETag: W/"8a-nbcXNWOoyx6eCc8tFBFtcck0/cQ"
Date: Fri, 04 Dec 2026 07:22:08 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"user_id":2,"total_amount":200000,"status":"confirmed","shipping_address":"123 Le Loi, TP.HCM","created_at":"2026-12-04 07:22:08"}
```

## Quyết định xác minh (D1–D7, đầu vào cho bước lập ma trận)

Các quyết định dưới đây được chốt theo `hw06/test-oracle-policy.md`, `api_specification.md` và `README.md` trước khi lập ma trận kiểm thử cho `PUT /api/admin/orders/:id/status`:

1. **D1 — Cú pháp, miền `:id` và lỗi khi ID sai định dạng / không tồn tại:** `:id` hợp lệ là số nguyên dương (`integer >= 1`) ứng với đơn hàng tồn tại. Đơn không tồn tại (vd `999999`) chốt theo `test-oracle-policy.md` → **`404`** + `ERRSCHEMA` (`{"error": "<string>"}`, `Content-Type: application/json`), không tạo/sửa dữ liệu. Với ID sai định dạng / sai miền (`0`, âm `-1`, thập phân `1.5`/`1.0`, phi số `abc`, khoảng trắng `%20`, ký tự đặc biệt) và payload SQL Injection trên `:id` (SEC-05): cột expected dùng **`400`** + `ERRSCHEMA` theo `test-oracle-policy.md`; D1 chấp nhận thêm **`404`** (đánh dấu **cần xác minh** nếu thực tế trả `404`), tuyệt đối không `2xx`, không `500`/HTML và các đơn fixture giữ nguyên.
2. **D2 — Ràng buộc `status`, dữ liệu bất thường, body lỗi và field thừa:** `status` bắt buộc là chuỗi khớp chính xác một trong 5 giá trị enum chữ thường `{"pending", "confirmed", "shipping", "delivered", "canceled"}` (§6.2, FR-10). Thiếu `status`, `null`, chuỗi rỗng `""`, sai kiểu (số/boolean/array/object), sai chữ hoa/thường (`"CONFIRMED"`), dư khoảng trắng (`" confirmed "`), hoặc giá trị ngoài enum / payload SQLi → **`400`** + `ERRSCHEMA` và trạng thái đơn không đổi. Body JSON sai cú pháp → **`400`** + `ERRSCHEMA`; `Content-Type` sai ngoài `application/json` (chưa quy định `400` hay `415`) và field thừa trong body (vd gửi kèm `total_amount`/`user_id`) → gắn nhãn **`Exploratory`** (`[EXP]`): không `5xx`, là JSON, và bắt buộc không làm thay đổi các trường ngoài `status`.
3. **D3 — Hợp đồng thành công và lỗi của PUT:** Theo `test-oracle-policy.md`, khi thành công chỉ chốt status **`2xx`** (quan sát thật `200 OK`), `Content-Type: application/json`, body parse được JSON (quan sát có `{"message":"Order status updated"}`, không ép cứng nội dung `message`), và **bắt buộc xác nhận hậu điều kiện** `status` mới qua `GET /api/orders/:id` hoặc `GET /api/admin/orders`. Khi lỗi, chốt status `400`/`401`/`403`/`404` tùy tình huống, `Content-Type: application/json`, JSON khớp `ERRSCHEMA` (`{"error": "<string không rỗng>"}`), không HTML/stack trace/lỗi CSDL và dữ liệu đơn không đổi.
4. **D4 — Phân biệt thiếu JWT, JWT không hợp lệ và JWT User; hậu điều kiện bất biến:** Thiếu `Authorization`, header rỗng, thiếu/sai scheme `Bearer`, JWT hỏng cấu trúc/sai chữ ký/hết hạn (SEC-02, `test-oracle-policy.md`) → **`401`** + `ERRSCHEMA`. JWT hợp lệ nhưng thuộc tài khoản `role = "user"` (FR-12, SEC-03, `test-oracle-policy.md`) → **`403`** + `ERRSCHEMA` (bắt buộc không `2xx`). Sau mọi request bị từ chối (`401`/`403`), **bắt buộc đọc lại** đơn qua `GET /api/orders/:id` (hoặc `GET /api/admin/orders`) để xác nhận đơn không bị đổi trạng thái (trả `2xx` hoặc đổi trạng thái → bug SEC-02/SEC-03).
5. **D5 — Admin hủy từ `shipping` và gửi lại trạng thái hiện tại (self-transition):**
   - Chuyển đổi hợp lệ chắc chắn (FR-10): `pending → confirmed`, `confirmed → shipping`, `shipping → delivered`, `pending → canceled`, `confirmed → canceled` → `2xx` + JSON + hậu điều kiện `status` mới.
   - Chuyển đổi không hợp lệ chắc chắn (FR-10): nhảy cóc (`pending → shipping`, `pending → delivered`, `confirmed → delivered`), đi ngược (`confirmed → pending`, `shipping → confirmed`, `shipping → pending`), và mọi chuyển đổi rời khỏi trạng thái kết thúc (`delivered → *`, `canceled → *` sang trạng thái khác) → **`400`** + `ERRSCHEMA` + đơn giữ nguyên trạng thái cũ.
   - `shipping → canceled` bởi Admin: sơ đồ FR-10 không có mũi tên này nhưng văn bản mô tả còn mơ hồ ("ở `shipping` chỉ Admin mới có thể thao tác") → gắn nhãn **`Exploratory`** (`[EXP]`): không `5xx`, là JSON; nếu `2xx` thì đơn đổi sang `canceled`, nếu `400` thì đơn giữ nguyên `shipping` và khớp `ERRSCHEMA` (ghi nhận hành vi, không tính bug).
   - Gửi lại đúng trạng thái hiện tại (`pending → pending`, ..., `delivered → delivered`, `canceled → canceled`): spec không quy định idempotent `200` hay từ chối `400` → gắn nhãn **`Exploratory`** (`[EXP]`): không `5xx`, là JSON, và hậu điều kiện đơn giữ nguyên đúng trạng thái hiện tại.
6. **D6 — Tính bất biến của các trường còn lại và thời điểm cập nhật:** Sau mỗi lần PUT thành công, khi đọc lại qua `GET /api/orders/:id`, 5 trường `id`, `user_id`, `total_amount`, `shipping_address`, `created_at` **phải giữ nguyên tuyệt đối** so với snapshot trước PUT (chỉ `status` thay đổi). Spec và quan sát thật không công bố trường `updated_at`; không assert tồn tại `updated_at` và giữ nguyên schema 6 trường của `orders` theo `test-oracle-policy.md`.
7. **D7 — Khẳng định chuẩn cho bước setup fixture:**
   - `POST /api/login` (Admin, User): HTTP `200`, `token` là string không rỗng, `user.role === "admin"` (Admin) và `user.id` nguyên `>= 1` (User).
   - `POST /api/checkout` (User): HTTP `2xx` và `orderId` nguyên `>= 1`.
   - `GET /api/admin/orders` (Admin) / `GET /api/orders/:id` (User): HTTP `200`, tìm thấy đơn khớp `id === orderId`, `user_id === userId`, và `status` khớp đúng trạng thái đầu kỳ vọng (`pending` sau checkout, hoặc trạng thái đích sau từng bước setup trung gian `confirmed`/`shipping`/`delivered`/`canceled`).
   - Nếu bất kỳ bước setup nào không thỏa các điều kiện trên → đánh dấu ca phụ thuộc là **`Blocked`** (không tính Fail cho đối tượng test).
