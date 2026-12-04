# API-A · Đăng nhập

Lượt 01 · Contract · 04/12/2026. Đầu ra AI ban đầu, chờ sinh viên duyệt trước lượt Domain. [Nhật ký lượt Contract](../audit/interactions/2026-12-04-step-02-api-a-contract.md) · [Coverage API-A](AI-A-coverage.md)

## Hợp đồng HTTP

| Thành phần | Nội dung |
| --- | --- |
| Endpoint | `POST /api/login` trên base URL của môi trường thử nghiệm. |
| Path và query | §1.2 không mô tả tham số path hoặc query. |
| Body | JSON gồm `email` và `password`. Cả hai là chuỗi trong ví dụ hợp đồng và là dữ liệu người dùng nhập theo FR-02. |
| Header | Dùng `Content-Type: application/json` cho request JSON. Đây là endpoint cấp JWT và §1.2 không đặt JWT làm tiền điều kiện cho đăng nhập. `X-Student-Id` là yêu cầu khi chạy bài kiểm thử theo đề §6.4. |
| Tiền điều kiện luồng thành công | Có tài khoản thử với email đã đăng ký, mật khẩu hợp lệ và tài khoản không trong thời gian khóa. Giữ giá trị fixture ngoài tài liệu nộp. |
| Response thành công | HTTP `200 OK` có `token` là chuỗi JWT và có thông tin `user`. JWT được dùng qua `Authorization: Bearer <token>` ở request cần xác thực. |
| Response lỗi | FR-02 yêu cầu thông báo lỗi phù hợp và hạn chế tiết lộ chi tiết nguyên nhân. §1.2 chưa mô tả status, schema hay chuỗi thông báo cho từng trường hợp lỗi. |

[API specification §1.2 và §2.1](../../../api_specification.md) · [README FR-02](../../../README.md) · [Đề §6.4 và §11](<../../2026.HW06.API Testing_En.pdf>) · [Phạm vi đã chốt](../scope.md)

## Quy tắc làm oracle

| Thao tác hoặc điều kiện | Kết quả cần đối chiếu |
| --- | --- |
| Đăng nhập đúng khi tài khoản chưa bị khóa | Thành công, trả JWT và thông tin người dùng. Có thể dùng `GET /api/users/me` làm request phụ để xác nhận JWT thuộc về tài khoản thử. |
| Một lần đăng nhập sai với tài khoản thử | Bộ đếm sai tăng đúng một đơn vị theo FR-02. Nếu bộ đếm không được trả qua API, bằng chứng hộp đen chỉ cho thấy hành vi tại các mốc khóa quan sát được. |
| Ba lần đăng nhập sai liên tiếp | Tài khoản bị khóa tạm thời trong 30 giây ở môi trường demo. Trong thời gian khóa, đăng nhập với thông tin đúng vẫn bị từ chối. |
| Thời gian khóa đã hết | Với thông tin đúng và không có thay đổi khác trên tài khoản, đăng nhập lại được. Đây là hệ quả của yêu cầu khóa tạm thời. |

Các lượt sau dùng API spec §1.2 cho hợp đồng HTTP và README FR-02 cho nghiệp vụ. SEC-01 liên quan đến lưu trữ mật khẩu và SEC-05 liên quan đến cách truy vấn dữ liệu, nên lưu nguồn kiểm chứng ở đúng tầng. SEC-02 làm căn cứ cho việc dùng JWT ở request phụ cần xác thực. Chi tiết `type="email"` của FR-02 thuộc giao diện. [API specification](../../../api_specification.md) · [README FR-02 và SEC-01–07](../../../README.md)

## Điểm cần duyệt trước khi sinh case Domain

| Chủ đề | Chi tiết cần xác nhận |
| --- | --- |
| Phân hoạch đầu vào | Chưa có hợp đồng đầy đủ về email/mật khẩu thiếu hoặc rỗng, giới hạn độ dài, cách xử lý chữ hoa/thường, khoảng trắng hay trường JSON dư. Quy tắc độ mạnh ở FR-01 áp dụng khi đăng ký. |
| Mã lỗi và schema | Chưa có mã HTTP, shape response hoặc nội dung cụ thể cho body sai, email không tồn tại, mật khẩu sai và tài khoản khóa. Chưa có danh sách trường, kiểu con hay quy tắc trường dư của `user`. |
| Vòng đời khóa | FR-02 cho biết ngưỡng và thời gian khóa. Cần ghi giả định cho trường hợp request sai trong lúc bị khóa, thời điểm làm mới bộ đếm sau khi hết khóa và dung sai đo ở mốc 30 giây. |
| JWT | §1.2 yêu cầu JWT. Claims bắt buộc, thời hạn và quy tắc chi tiết của payload chưa được mô tả ở mục này. |

## Test case

Lượt Contract hoàn thành phần trích hợp đồng. Danh sách case còn trống ở mốc này. Khi sinh case, mỗi dòng sẽ có ID, kỹ thuật, FR/SEC, tiền điều kiện, dữ liệu, thao tác, expected và nguồn oracle.
