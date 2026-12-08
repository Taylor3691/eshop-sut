Đã chuyển [thư mục fixture](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-csv) và [fr16-cases.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-cases.json) vào `automation/data/`, rồi xóa `data/` ở gốc repo. SHA-256 của cả 13 file đầu vào khớp trước và sau khi chuyển. TC-27 vẫn dùng `\r\n` ở cả hai dòng.

Cả 16 ca đã có `title` tiếng Việt. Các thông báo lỗi dùng `errorPattern`, còn lỗi từng dòng dùng `reasonPattern`, đều với cờ `i`. TC-10, TC-11 và TC-12 dùng `apiStatusIn: [401, 403]`. Mỗi lỗi theo dòng có cả `dataRow` và `fileLine`. Riêng TC-23 ghi `dataRow: 2`, `fileLine: 3` và kỳ vọng dòng dữ liệu đầu tiên cũng không được thêm.

Đã kiểm tra JSON, đường dẫn và regex. Chưa viết hoặc chạy test Playwright.