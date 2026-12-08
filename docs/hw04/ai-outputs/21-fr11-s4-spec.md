Đã viết [fr11-order-history.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr11-order-history.spec.ts). Mỗi mục trong `fr11-orders.json` tạo một test, với dữ liệu đơn hàng được chèn trực tiếp vào SQLite.

TC-04 xác nhận đơn `#1` của tài khoản đang đăng nhập hiển thị và kiểm tra riêng rằng đơn `#2` của người dùng khác không hiển thị. Spec dùng `toHaveText`, kiểm tra mã HTTP và `expect.soft`.

TypeScript kiểm tra thành công và cả ba test API TC-25–TC-27 đều pass. Chưa xác minh các test UI vì trình duyệt không khởi chạy được trong sandbox và yêu cầu chạy ngoài sandbox không được duyệt.