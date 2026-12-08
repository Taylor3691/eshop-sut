Đã viết [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts). Playwright tạo một test cho mỗi mục trong `fr16-cases.json`.

- **UI** kiểm tra thông báo, số dòng thành công và lỗi, cùng lý do theo dòng.
- **API** kiểm tra mã HTTP, gồm `401` hoặc `403` khi dùng token của người dùng thường.
- **SQLite** kiểm tra tổng số sản phẩm, dữ liệu được nhập và dữ liệu seed. TC-23 kiểm tra riêng rằng dòng dữ liệu đầu tiên cũng không được lưu khi dòng thứ hai lỗi.

Playwright đã nhận đủ **16 ca** trên Chromium ở chế độ `--list`. Kiểm tra đọc SQLite đã chạy thành công. Chưa chạy bộ FR-16 end-to-end.