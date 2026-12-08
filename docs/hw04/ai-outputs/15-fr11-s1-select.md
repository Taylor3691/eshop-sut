Mình ưu tiên 15 test case tự động hóa cho FR-11 theo rủi ro lộ dữ liệu, hành vi chính của lịch sử đơn hàng và các lỗi giao diện dễ tái phát. Cột **Loại** ghi nơi thực hiện kiểm thử. [Tài liệu test case FR-11](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/04-test-cases.md)

| ID | Loại | Lý do chọn |
| --- | --- | --- |
| **TC-04** | UI · Phân quyền | Khi có cả đơn của mình và đơn của người dùng khác, chỉ đơn của mình được hiển thị. Bắt lỗi lộ dữ liệu giữa các tài khoản. |
| **TC-25** | API · Xác thực | Gọi `GET /api/orders/my-orders` thiếu header `Authorization` phải bị từ chối và không trả đơn hàng đã tạo. |
| TC-26 | API · Xác thực | JWT sai định dạng phải bị từ chối. Bắt lỗi chỉ kiểm tra có header mà bỏ qua xác thực token. |
| TC-27 | API · Phân quyền | Thêm `user_id` của người khác vào query phải cho cùng danh sách như khi bỏ query, với cùng token hợp lệ và không gây lỗi HTTP. |
| TC-24 | UI · Xác thực | Khách chưa đăng nhập mở `/profile` không được thấy mã và tổng tiền của đơn đã tạo. |
| TC-01 | UI · Luồng chính | Kiểm tra trường hợp một đơn với đủ mã, ngày, tổng tiền và nhãn trạng thái `pending` bằng tiếng Việt. |
| TC-02 | UI · Trạng thái rỗng | Kiểm tra khi không có đơn, trang hiện biểu tượng và thông báo thân thiện, đồng thời ẩn bảng đơn. |
| TC-03 | UI · Nhiều đơn | Kiểm tra cả hai đơn và các trường tương ứng đều xuất hiện. Bắt lỗi chỉ hiển thị một đơn hoặc lặp dữ liệu giữa hai dòng. |
| TC-08 | UI · Trạng thái | Kiểm tra `confirmed` có nhãn tiếng Việt và màu riêng, đồng thời vẫn hiển thị đủ thông tin đơn. |
| TC-09 | UI · Trạng thái | Kiểm tra `shipping` có nhãn tiếng Việt và màu phân biệt với các trạng thái còn lại. |
| TC-10 | UI · Trạng thái | Xác nhận đơn `delivered` vẫn có trong lịch sử với nhãn tiếng Việt và màu đúng theo quy tắc phân biệt trạng thái. |
| TC-11 | UI · Trạng thái | Xác nhận đơn `canceled` vẫn có trong lịch sử với nhãn tiếng Việt và màu phân biệt. |
| TC-15 | UI · Biên định dạng tiền | Kiểm tra `999 ₫`, giá trị ngay dưới ngưỡng cần dấu phân cách hàng nghìn. |
| TC-16 | UI · Biên định dạng tiền | Kiểm tra `1.000 ₫`, giá trị đầu tiên cần dấu phân cách hàng nghìn. Cùng TC-15 kiểm tra hai phía của ngưỡng. |
| TC-28 | UI · Điều hướng bàn phím | Kiểm tra thứ tự Tab từ trên xuống dưới và từ trái sang phải để bắt lỗi nhảy focus đã ghi nhận ở BUG-24. |