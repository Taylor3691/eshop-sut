Đã cập nhật [fr05-search.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts). TC-08 xác nhận danh sách rỗng trước khi xóa từ khóa. TC-52, TC-53 và TC-54 xác nhận danh sách ban đầu có nhiều sản phẩm hơn trước khi thu hẹp danh mục và gửi lượt tìm mới. Nếu API trả sai HTTP status, test dừng trước các assertion UI.

Đã thêm **TC-11, TC-12, TC-48, TC-49 và TC-54** vào [fr05-search.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr05-search.json). Chuỗi 254 ký tự lưu dạng `{"char": "a", "times": 254}`. Expected của cả 15 ca cũ giữ nguyên.

Playwright nhận đủ 20 ca trên mỗi trình duyệt. Mô phỏng xác nhận danh sách cũ làm test fail và lỗi HTTP dừng test. Chưa chạy lại E2E trên trình duyệt.