# HW06 — Phạm vi kiểm thử API của Võ Hoàng Danh

**Mục đích:** Xác định phạm vi thiết kế cho ba chức năng F01, F07, F17 đã chọn trong [đề HW6](../HW6.md#5-api-selection-lựa-chọn-api). Trạng thái sinh case, audit và thực thi được theo dõi trong các sản phẩm của từng bước, không suy ra từ tài liệu phạm vi này.

## 1. Ba API được chọn

| ID / Pool | API trọng tâm | Chức năng và actor | Hợp đồng đã có nguồn | Oracle nghiệp vụ |
| --- | --- | --- | --- | --- |
| API-A / A | `POST /api/register` | FR-01 — khách chưa đăng nhập tạo tài khoản | [API spec §1.1](../api_specification.md#11-đăng-ký-tài-khoản): JSON mẫu gồm `name`, `email`, `password`; ví dụ thành công HTTP `200`, có `message` và `id` | [README FR-01](../README.md#fr-01-đăng-ký-tài-khoản): trường bắt buộc, email hợp lệ và duy nhất, mật khẩu mạnh, xác nhận mật khẩu |
| API-B / B | `POST /api/cart` | FR-07 — người dùng có JWT thêm sản phẩm vào giỏ | [API spec §4.1–4.2](../api_specification.md#4-giỏ-hàng--đơn-hàng-cart--orders): Bearer JWT; JSON mẫu gồm `id`, `name`, `price`, `quantity` | [README FR-07](../README.md#fr-07-giỏ-hàng-shopping-cart): thêm lại cùng sản phẩm phải cộng số lượng trên một dòng; cách ly giỏ theo người dùng là suy luận cần kiểm chứng từ yêu cầu JWT |
| API-C / C | `POST /api/admin/coupons` | FR-17 — Admin tạo coupon; FR-12 chi phối quyền | [API spec §6, §6.4](../api_specification.md#6-api-dành-cho-admin): Bearer JWT của Admin; JSON mẫu có sáu trường coupon | [README FR-17](../README.md#fr-17-quản-lý-mã-giảm-giá-coupon-crud) và [FR-12](../README.md#fr-12-kiểm-soát-truy-cập-access-control): trường bắt buộc, miền giá trị, code duy nhất và role Admin |

Mỗi pool chỉ tính **một API trọng tâm**. Request hỗ trợ ở mục 4 không được cộng vào số case của API đã chọn. Chưa có danh sách lựa chọn đầy đủ của cả nhóm để xác nhận không trùng **nguyên bộ ba** với thành viên khác; người học cần đối chiếu trước khi nộp theo [đề §5](../HW6.md#5-api-selection-lựa-chọn-api).

## 2. Nguồn và nguyên tắc đặt expected result

| Nguồn | Vai trò |
| --- | --- |
| [HW6.md](../HW6.md) §5–7, §9, §11–12 | Chọn API, pipeline năm bước, mục tiêu ≥35 case AI/API, audit, phần tự bổ sung, bằng chứng và nhật ký commit. |
| [README.md](../README.md) FR-01, FR-07, FR-12, FR-17, SEC-01–07 | Oracle cho quy tắc nghiệp vụ và bảo mật. Các điều kiện giao diện trong FR-01/07 không tự chuyển thành quy tắc HTTP. |
| [api_specification.md](../api_specification.md) §1.1–1.2, §3.1, §4.1–4.2, §5.2, §6.4 | Method/path, header và các body/response mẫu; ví dụ JSON không mặc nhiên là schema đóng. |
| [API_skills.md](../.agents/skills/API_skills.md) | Quy trình sinh theo từng kỹ thuật và định dạng Markdown cho từng case. |
| `backend/server.js`, `backend/database.js` | Xác định cách khởi động fixture và điểm quan sát khi chạy; **không** dùng hành vi hiện tại của SUT làm oracle. |

Mỗi kỳ vọng khi thiết kế case phải ghi `SPEC` (nguồn nói trực tiếp), `INFERENCE` (suy luận có nguồn), `ASSUMPTION` (cần xác nhận) hoặc `UNKNOWN` (chưa chấm được). Với `ASSUMPTION`, giữ case ở dạng **provisional**; không báo bug chỉ vì SUT khác một giả định chưa được chốt. Không tự áp mã lỗi HTTP hoặc trường response mà đặc tả chưa công bố. **Quy tắc F07 được người học chốt khi rà bộ cuối:** `POST /api/cart` phải trả HTTP 4xx và giữ nguyên giỏ nếu body thiếu trường, sai kiểu, sai miền hoặc chứa sản phẩm không hợp lệ. Quy tắc này là quyết định bổ sung cho bài test, không phải câu trong API spec gốc.

## 3. Coverage dự kiến theo từng API

| API | Phân hoạch đầu vào và biên | Chuyển trạng thái / hậu điều kiện | Bảo mật và schema |
| --- | --- | --- | --- |
| API-A | `name` có/thiếu/rỗng; email hợp lệ, sai định dạng, đã tồn tại; password có/thiếu, độ dài 7–8–9, thiếu lần lượt chữ hoa, chữ thường, chữ số, ký tự đặc biệt. Các quy tắc kiểu, Unicode, trim và phân biệt hoa/thường phải ghi giả định nếu nguồn chưa nêu. | Email mới → đăng ký hợp lệ → đúng một tài khoản mới; email đã có → gửi lại → không tạo thêm; request không hợp lệ → không chiếm email. Dùng login hỗ trợ và/hoặc snapshot DB thử nghiệm để xác minh. | SEC-01 yêu cầu mật khẩu lưu không plaintext, cần kiểm DB riêng; việc response không lộ mật khẩu là kiểm tra bảo mật bổ trợ. §1.1 chỉ nêu ví dụ thành công `200` với `message`, `id`; schema lỗi và schema đóng chưa có. |
| API-B | Bearer JWT hợp lệ/thiếu/sai; `id`, `name`, `price`, `quantity` theo body mẫu, gồm lớp hợp lệ, thiếu, `null`, sai kiểu và biên nếu có căn cứ. Đặc tả chưa quy định đầy đủ field nào bắt buộc, validation giá/số lượng hay giới hạn số lượng. | Giỏ U1 trống → thêm P1 → có P1; thêm P1 lần nữa → một dòng với số lượng cộng dồn; thêm P2 → dòng khác; thao tác của U2 không đổi giỏ U1. Đọc `GET /api/cart` trước/sau. | SEC-02 và cách ly giỏ theo người dùng; thử dữ liệu `user_id` dư hoặc payload để quan sát IDOR/injection nhưng không tự đặt contract cho field dư. §4.2 chưa nêu status hoặc shape response POST/GET chi tiết. |
| API-C | JWT Admin/User; `code` duy nhất; `type` thuộc `percent`/`fixed`; `discount_value > 0` với biên 0 và số dương; `min_order_amount >= 0` với biên -1/0; `max_uses_per_user >= 1` với biên 0/1; `expired_at` có/thiếu. Format ngày, trần phần trăm, số thập phân và chuẩn hóa code chưa được nêu. | Code mới → Admin tạo → xuất hiện trong danh sách; tạo trùng code → không có bản ghi thứ hai; dữ liệu sai hoặc sai quyền → không có code mới; xóa **coupon do case tạo** bằng API hỗ trợ rồi kiểm tra không còn. | SEC-02/03 và FR-12: thiếu JWT, JWT sai, user thường không được tạo coupon; body tự khai `role` không cấp quyền. §6.4 có body mẫu nhưng chưa nêu status, schema thành công/lỗi và trường trả về. |

Các giá trị `P1`, `P2` là sản phẩm có thật đọc từ catalog của **môi trường thử nghiệm**; không gắn cứng ID từ seed. `U1`, `U2` là hai tài khoản thử riêng. Coupon dùng mã mới theo từng case, tránh đụng `SAVE10`, `BIGBUY` hoặc dữ liệu khác đã có. Case âm tính cần kiểm dữ liệu trước/sau; chỉ nhìn mã HTTP thường chưa đủ chứng minh không có side effect.

### Ma trận bảo mật SEC-01–SEC-07

| SEC | Áp dụng cho phạm vi này | Cách xác minh hoặc giới hạn |
| --- | --- | --- |
| SEC-01 | API-A | Kiểm response không chứa mật khẩu; muốn kết luận mật khẩu được bảo vệ khi lưu phải đọc DB thử nghiệm hoặc kiểm tra lớp lưu trữ. |
| SEC-02 | API-B, API-C | So request có JWT hợp lệ với thiếu/sai/hết hạn; JWT hết hạn phải là fixture thật, không thay bằng chuỗi token sai định dạng. |
| SEC-03 | API-C | So JWT user và JWT Admin, kiểm coupon trước/sau khi user bị từ chối. |
| SEC-04 | Kiểm tra bổ trợ ở UI | Dữ liệu `name`/`code` nhập rồi hiển thị phải được escape; API đơn lẻ không chứng minh quy tắc hiển thị. |
| SEC-05 | Có liên quan đến đầu vào F01/F07/F17 | Payload và hậu điều kiện chỉ kiểm triệu chứng; muốn kết luận truy vấn được tham số hóa phải kiểm mã hoặc lớp truy cập DB. |
| SEC-06 | Ngoài ba API | Quy tắc cập nhật hồ sơ, không tính là coverage trực tiếp của `POST /api/register`. |
| SEC-07 | Ngoài ba API | Quy tắc OTP đặt lại mật khẩu, không tính vào ba API trọng tâm. |

## 4. Request hỗ trợ và dữ liệu thử

| Request / nguồn dữ liệu | Vai trò trong ca của ba API |
| --- | --- |
| `POST /api/login` | Lấy JWT của U1, U2 và Admin; kiểm tài khoản F01 vừa đăng ký có đăng nhập được khi phù hợp. |
| `GET /api/products` | Chọn P1/P2 có thật và ghi `id`, `name`, `price` thực trong fixture F07. |
| `GET /api/cart` | Chụp trạng thái giỏ trước/sau `POST /api/cart` cho đúng user. |
| `GET /api/coupons` | Chụp danh sách và tìm code riêng của case F17; API spec §5.2 yêu cầu Bearer JWT. |
| `DELETE /api/admin/coupons/:id` | Dọn **chỉ** coupon do case F17 tạo và kiểm vòng đời tạo–xem–xóa. |
| DB thử nghiệm hoặc điểm đọc người dùng được phép | Đếm tài khoản trước/sau F01 và đối chiếu SEC-01; không chỉnh database làm việc của repo. |

Khi thực thi, **mọi request**, kể cả setup, kiểm tra và cleanup, phải có `X-Student-Id: {{studentId}}`. Điền MSSV thật trong environment riêng; không đưa mật khẩu, JWT hoặc environment có thông tin riêng vào repo. Dùng `Content-Type: application/json` cho request JSON và `Authorization: Bearer {{token}}` ở endpoint cần xác thực. Mỗi case dùng email/code mới và trạng thái fixture độc lập để có thể chạy lại.

## 5. Điểm chưa đủ hợp đồng và cần làm rõ

| Mã | Vấn đề | Cách xử lý khi sinh và chấm case |
| --- | --- | --- |
| U01 | FR-01 yêu cầu **xác nhận mật khẩu**, nhưng body `POST /api/register` ở API spec §1.1 chỉ có `name`, `email`, `password`. | Ghi gap giữa yêu cầu chức năng và API; không tự sáng tác tên field hoặc mã lỗi. Có thể kiểm riêng ở UI nếu đó là nơi thực hiện xác nhận. |
| U02 | §1.1 không định nghĩa schema đóng hoặc response lỗi của register. | Chỉ assert `200` và các trường được nêu cho thành công; kiểm side effect đối với ca bị từ chối. |
| U03 | §4.2 cho body cart ví dụ nhưng không định nghĩa kiểu/ràng buộc của mọi field, status và response schema. | Những ca thiếu/sai kiểu, giá/tên giả, quantity ngoài miền phải gắn `ASSUMPTION` nếu không có oracle nghiệp vụ khác. Không lấy FR-08 để đặt quy tắc giá cho F07. |
| U04 | §6.4 không định nghĩa format `expired_at`, percent tối đa, quy tắc chữ hoa/thường của `code`, status/schema response. | Kiểm chắc các ràng buộc nêu ở FR-17; phần còn lại là provisional hoặc câu hỏi mở. |
| U05 | `HW6.md` §6 nêu đích danh chuyển trạng thái FR-10 dù bộ ba được chọn là F01/F07/F17. | Thiết kế state transition cho ba API đã chọn. Nếu giảng viên yêu cầu thêm luồng FR-10, ghi đó là phạm vi bổ trợ riêng, không tính thành API thứ tư hoặc dùng để bù 35 case/API. |
| U06 | Danh sách ba API của mọi thành viên trong nhóm và hạn nộp Moodle chưa có trong workspace. | Người học xác nhận việc không trùng bộ ba và ghi thời điểm nộp từ trang bài tập của mình. |

## 6. Môi trường dự kiến và trạng thái bàn giao

- **Bản nguồn tham chiếu khi lập phạm vi:** commit `13e4a5c9d79992b38d73db99f3388a39f5a5fec2` của repo hiện tại. Ghi SHA **thực chạy** riêng ở Bước 4, vì code có thể thay đổi sau tài liệu này.
- **SUT dự kiến:** backend EShop tại `http://localhost:3000` theo API spec, với bản sao và SQLite thử nghiệm riêng. `backend/database.js` gọi khởi tạo/seed khi được nạp và xóa bảng cũ; [setup_guide.md](../setup_guide.md) mô tả seed riêng. Vì hai nguồn này khác nhau về thời điểm seed, phải xác minh dữ liệu test trước khi chạy, không khởi động backend trên database cần giữ.
- **Công cụ dự kiến:** Postman + Newman, collection chia theo API và ID case, environment chứa `baseUrl`, `studentId`, token/fixture, báo cáo Newman HTML. Đây là kế hoạch, **chưa có run hoặc báo cáo** từ tài liệu phạm vi này.
- **Đầu ra tiếp theo:** theo [skill của bài này](../.agents/skills/API_skills.md), tạo ít nhất 35 ca AI có mục tiêu riêng cho từng API, ma trận coverage và mỗi ca một file Markdown. Sau đó sinh viên tự gắn `VALID`/`INVALID`/`INCOMPLETE`, giải thích và sửa; tự thêm ít nhất 5 ca/API mà AI bỏ sót. Lưu prompt/output thật vào AI Audit Report và tạo commit theo từng bước như đề yêu cầu.
- **Phần người học phải trực tiếp xác nhận/thực hiện:** đối chiếu lựa chọn của cả nhóm, các câu hỏi U01–U06 khi có nguồn chính thức, audit cuối, 5 ca tự bổ sung mỗi API, sơ đồ generator tự thiết kế/tự vẽ, AI Critique và bằng chứng chạy mang MSSV thật. Tài liệu này không ghi các mục đó là đã hoàn thành.
