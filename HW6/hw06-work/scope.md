# HW06-AI · Phạm vi kiểm thử API

Sinh viên đã chọn bộ ba bên dưới ngày 04/12/2026. Đợt rà soát ngày 05/12/2026 xác nhận cả ba method/path có trong đặc tả và phần khai báo route của backend. Bộ ba đã được đối chiếu với các lựa chọn hiện có.

## Ba API được chọn

| ID · Pool | Method và path | FR và đối tượng | Hợp đồng API và oracle |
| --- | --- | --- | --- |
| API-A · A | `POST /api/login` | FR-02 · Người dùng và admin đăng nhập | API spec §1.2 quy định JSON gồm `email`, `password` và phản hồi `200` gồm JWT `token` và thông tin `user`. README FR-02 quy định ngưỡng khóa và cách phản hồi lỗi đăng nhập. |
| API-B · B | `POST /api/checkout` | FR-08 · Khách hàng đã đăng nhập. FR-10 áp dụng cho trạng thái đơn hàng. | API spec §4, §4.3 quy định Bearer JWT và JSON minh họa `total_amount`, `shipping_address`. README FR-08 là oracle cho tổng tiền tính ở backend và giỏ hàng sau checkout. README FR-10 là oracle cho trạng thái đơn. |
| API-C · C | `POST /api/admin/import-products` | FR-16 · Quản trị viên. FR-12 áp dụng cho quyền truy cập. | API spec §6, §6.3 quy định Bearer JWT, quyền admin và JSON có mảng `products` gồm `name`, `price`, `description`, `imageUrl`, `category_id`. README FR-16 quy định validation, rollback toàn bộ và nội dung báo cáo. |

Pool dựa trên [đề HW06, §4–5](<../2026.HW06.API Testing_En.pdf>). [API specification](../../api_specification.md) là nguồn cho method, path và hợp đồng HTTP được mô tả. [README](../../README.md) là oracle cho hành vi nghiệp vụ và bảo mật. [Mã backend](../../backend/server.js) hỗ trợ xác định hành vi cần kiểm chứng khi chạy. [Hướng dẫn của SUT](../../AGENTS.md).

## Đối chiếu lựa chọn API

| Pool | Lựa chọn đã có để đối chiếu | Kết quả |
| --- | --- | --- |
| A | FR-01 đăng ký và FR-05 `GET /api/products` | FR-02 `POST /api/login` khác cả hai mục. |
| B | FR-07 giỏ hàng và FR-11 `GET /api/orders/:id` | FR-08 `POST /api/checkout` khác cả hai mục. |
| C | FR-17 quản lý coupon và FR-18/FR-10 `PUT /api/admin/orders/:id/status` | FR-16 `POST /api/admin/import-products` khác cả hai mục. Việc đổi trạng thái đơn hàng chỉ bổ trợ kiểm thử checkout. |

Ba endpoint của bộ thứ hai cũng khớp tiêu đề tài liệu phạm vi tại ref Git cục bộ `origin/hw06/toanhuynh`, commit `b2eb445`. Chưa có danh sách đầy đủ các bộ ba của cả nhóm để xác nhận toàn bộ.

## Coverage dự kiến

| API | Lý do chọn và phạm vi |
| --- | --- |
| API-A | Có chuyển trạng thái khóa tài khoản và biên thời gian. Phân lớp `email` và `password` theo kiểu dữ liệu, thiếu/rỗng và thông tin hợp lệ hoặc không hợp lệ. Dùng tài khoản thử riêng để kiểm tra 2 lần sai, lần sai thứ 3, đăng nhập đúng trong khi khóa và sau 30 giây. Đối chiếu thông báo lỗi theo FR-02 và cấu trúc `token`/`user` theo §1.2. HTML5 `type="email"` là kiểm tra giao diện. |
| API-B | Có hậu điều kiện kiểm chứng được ở đơn hàng và giỏ hàng. Kiểm tra trạng thái xác thực, các phân lớp cho `shipping_address` và `total_amount`, giỏ hàng có dữ liệu hoặc trống và tổng dự kiến từ sản phẩm có giá/số lượng đã biết. Đối chiếu đơn mới thuộc về khách hàng hiện tại, tổng tiền lưu đúng, trạng thái khởi tạo `pending` và giỏ trống sau khi thành công. Dùng giỏ riêng cho mỗi kịch bản. |
| API-C | Có hai yêu cầu kiểm chứng được độc lập là kiểm soát quyền và tính nguyên tử khi import. Phân lớp cấu trúc và kích thước mảng, từng trường của phần tử, tên rỗng và biên giá quanh 0. Có lô toàn hợp lệ và lô có dòng sai ở các vị trí khác nhau. Đối chiếu số sản phẩm lưu thực tế, thông tin số dòng thành công/lỗi và lý do. Dùng tên riêng theo lần chạy để đối chiếu các bản ghi của mỗi lô. |

| SEC | API áp dụng và cách kiểm chứng |
| --- | --- |
| SEC-01 | API-A có liên quan đến dữ liệu tài khoản. Kiểm tra response không chứa mật khẩu. Yêu cầu lưu mật khẩu không dưới dạng plaintext cần kiểm tra riêng ở lớp lưu trữ hoặc mã nguồn. |
| SEC-02 | Trực tiếp ở API-B và API-C. Kiểm tra với JWT hợp lệ, thiếu, hết hạn hoặc không hợp lệ bằng fixture thử nghiệm. API-A cấp token. Dùng API hồ sơ với token vừa cấp để xác nhận token dùng được. |
| SEC-03 | Trực tiếp ở API-C. So sánh tài khoản user thường và admin, kiểm tra quyền từ token hợp lệ và đối chiếu dữ liệu trước/sau yêu cầu bị từ chối. |
| SEC-04 | Liên quan đến việc hiển thị địa chỉ giao hàng và dữ liệu sản phẩm. Việc escape được kiểm chứng ở giao diện hiển thị tương ứng. |
| SEC-05 | Đối chiếu cách tham số hóa truy vấn ở các đường dẫn backend liên quan. Phản hồi HTTP chỉ chứng minh hành vi của từng request đã chạy. |
| SEC-06 và SEC-07 | Thuộc cập nhật hồ sơ và đặt lại mật khẩu, nằm ngoài phạm vi ba API. |

Đề §6 đặt mục tiêu từ 35 case AI cho mỗi API và ít nhất 5 case sinh viên tự bổ sung sau audit. Ở bước này mới chốt hướng coverage.

## Endpoint phụ và FR-10

| Endpoint phụ | Mục đích |
| --- | --- |
| `POST /api/register` và `GET /api/users/me` | Tạo tài khoản thử riêng cho API-A khi cần. Xác nhận JWT đăng nhập gắn với đúng tài khoản. |
| `POST /api/login` | Lấy token user và admin cho API-B, API-C hoặc luồng đơn hàng. Lời gọi để chuẩn bị token có vai trò setup trong các luồng đó. |
| `GET /api/products` và `GET /api/categories` | Lấy mã danh mục và dữ liệu sản phẩm hợp lệ. Đối chiếu danh sách sản phẩm trước/sau import để kiểm tra kết quả và rollback. |
| `POST /api/cart` và `GET /api/cart` | Tạo giỏ cho API-B, kiểm tra giỏ trước checkout và giỏ trống sau thành công. |
| `GET /api/orders/my-orders` | Kiểm tra đơn theo ID của lần checkout, chủ đơn, tổng tiền và trạng thái bằng token của chủ đơn. Có thể dùng tài khoản thử thứ hai để xác nhận đơn chỉ xuất hiện trong lịch sử của chủ đơn. |
| `PUT /api/admin/orders/:id/status` và `PUT /api/orders/:id/cancel` | Bổ trợ luồng FR-10 trên đơn tạo bởi API-B. Lệnh đổi trạng thái dùng token admin. Lệnh hủy của khách dùng token chủ đơn. |

Kiểm tra FR-10 trực tiếp ở hậu điều kiện tạo đơn `pending` của API-B. Trong kịch bản bổ trợ, xác nhận luồng admin `pending → confirmed → shipping → delivered`. Dùng đơn riêng cho từng nhánh hủy từ `pending` và `confirmed` bằng chủ đơn hoặc admin, rồi xác nhận `canceled`. User phải bị từ chối khi hủy ở `shipping`. Từ `delivered` và `canceled`, yêu cầu đổi trạng thái phải bị từ chối và giữ trạng thái ban đầu. Kiểm tra hậu điều kiện sau mỗi chuyển đổi và xác nhận trạng thái trước khi thử nhánh tiếp theo.

Sơ đồ README FR-10 cho phép user hoặc admin hủy ở `pending` và `confirmed`. Phần văn bản cấm user tự hủy ở `shipping` và nói chỉ admin có thể thao tác ở trạng thái đó. Chờ làm rõ riêng chuyển đổi `shipping → canceled` của admin trước khi đặt kết quả mong đợi cho nhánh này. Các lệnh chuyển và hủy hỗ trợ luồng đơn hàng ngoài bộ ba đăng ký nên dùng mã kịch bản luồng riêng khi lập suite.

## Khác biệt tài liệu và điểm cần làm rõ

| Chủ đề | Cách xử lý trong test design |
| --- | --- |
| Tổng tiền checkout | §4.3 có `total_amount` trong ví dụ. FR-08 yêu cầu backend tự tính từ giỏ. Đặt tổng trong đơn theo giỏ đã biết, kể cả khi request có số khác. Đặc tả chưa quy định rõ mã lỗi khi trường này bị bỏ trống hoặc sai kiểu. |
| Quy tắc hủy | §4.6 tóm tắt là đơn chưa giao. Dùng các trạng thái và quyền cụ thể trong FR-10 khi xác định kết quả mong đợi. |
| Ràng buộc dữ liệu | §4.3 chưa quy định rõ độ dài/định dạng địa chỉ và hành vi khi giỏ trống. §6.3 chưa quy định đủ tính bắt buộc và giới hạn của từng trường JSON. Tra FR-15 để đối chiếu ràng buộc chung của sản phẩm. Xác nhận trước khi áp riêng giới hạn tên 255 ký tự và quy tắc danh mục vào import. |
| CSV và JSON | Đuôi tệp, header và đọc trường CSV chứa dấu phẩy thuộc khâu đọc tệp trên frontend Admin. Backend nhận JSON đã được phân tích. Kiểm tra giá trị JSON và tính nguyên tử ở API-C. |
| Schema và mã HTTP | §1.2 mô tả phản hồi đăng nhập thành công, chưa liệt kê đầy đủ trường của `user` hoặc schema lỗi. §4.3 và §6.3 chưa mô tả chính xác status code và schema response. Ghi rõ phần nào lấy từ đặc tả, phần nào chỉ quan sát từ SUT. |
| Seed và tài khoản mẫu | Setup guide đưa bước chạy seed riêng và thông tin tài khoản admin khác README/AGENTS. `server.js` nạp `database.js`, module này tự khởi tạo và seed lại. Khi chạy thử, dùng bản SQLite dành cho test và kiểm tra dữ liệu seed của bản local. Thông tin xác thực lưu riêng khỏi log nộp. |

## Môi trường và trạng thái bàn giao

- SUT dự kiến là EShop cục bộ tại gốc repo `eshop-sut`. Bản tham chiếu cho kế hoạch là `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`, commit nền `main` của `hw6/phuc`. Đã đối chiếu tài liệu và mã SUT đang dùng với commit này. Tài liệu yêu cầu phiên bản 2.0, ngày 14/05/2026. Ghi SHA thực chạy riêng ở Step 04.
- Deployment dự kiến là backend local `http://localhost:3000` với SQLite thử nghiệm riêng. Đã kiểm tra máy có Node.js `22.20.0` và npm `11.7.0`. Công cụ dự kiến là Postman + Newman với báo cáo Newman HTML. Dùng environment chứa `baseUrl` và `studentId`. Khi chạy, mọi request, kể cả setup, mang header `X-Student-Id: {{studentId}}` với MSSV thật từ cấu hình được phép. [Setup guide](../../setup_guide.md) · [Đề §6, §8, §11](<../2026.HW06.API Testing_En.pdf>).
- Hồ sơ Step 01 nằm tại `HW6/hw06-work/` trên nhánh `hw6/phuc`. Commit thiết lập là `9484b2f`. [Đề §12](<../2026.HW06.API Testing_En.pdf>).
- Agent đã rà đề và tài liệu GitHub hiện có về quản lý test case và bug. Chưa có xác nhận sinh viên đã đọc lại bài giảng API testing. Bài làm cá nhân, dùng prompt riêng và nộp đúng hạn. [Đề §1–2, §6, §9, §17](<../2026.HW06.API Testing_En.pdf>).
- Hạn nộp chưa xác minh. Trang Moodle FIT-HCMUS yêu cầu đăng nhập và workspace chưa có link hoạt động nộp HW06 của lớp. [Moodle FIT-HCMUS](https://courses.fit.hcmus.edu.vn/login/index.php).
- [Nhật ký AI thiết lập](audit/interactions/2026-12-04-step-01-codex.md) · [Nhật ký AI rà lại Prompt 01](audit/interactions/2026-12-05-step-01-scope-review.md) · [Checklist hiện tại](checklist.md).
