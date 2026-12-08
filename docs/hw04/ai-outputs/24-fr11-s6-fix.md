Đã cập nhật FR-11 lên **20 test case** và xác nhận expected của cả 15 case cũ giữ nguyên.

- **TC-27** chèn thêm đơn của user 1 và xác nhận API vẫn chỉ trả đơn của user 2, dù có gửi `user_id=1` hay không.
- **TC-02** chỉ tìm biểu tượng trong thông báo rỗng hoặc phần tử bao trực tiếp của thông báo, loại trừ biểu tượng trang trí ở tiêu đề.
- Đã thêm **TC-05, TC-12, TC-13, TC-21 và TC-22** theo tài liệu. Hai case `NULL` chèn giá trị `NULL` thật vào SQLite.
- Spec dùng fixture reset DB chung. Locale `vi-VN` được đặt trong cấu hình Playwright cho mọi project. `ProfilePage` chỉ trả ô trạng thái, còn nhãn mong đợi lấy từ JSON.

Cả ba test API đều pass. FR-11 và cấu hình Playwright qua kiểm tra TypeScript. Chưa chạy lại các test UI. Khi kiểm tra TypeScript cả FR-05, compiler báo lỗi có sẵn ở trường `price` trong spec FR-05.