**Cả 8 ca fail đều do lỗi ứng dụng. Không phát hiện ca nào fail do script, nên không cần sửa test hay expected.**

| Test | Nguyên nhân |
|---|---|
| **TC-03, TC-15** | Frontend dùng `split(",")` để tách cột. TC-03 bị lệch dữ liệu dù mô tả đã bọc nháy kép. TC-15 vẫn được import dù dấu phẩy nằm ngoài nháy kép. [App.jsx](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/frontend-admin/src/App.jsx:371) |
| **TC-12** | API xác thực JWT nhưng thiếu kiểm tra quyền admin. Token của user thường nhận HTTP `200` và DB tăng từ 5 lên 6 sản phẩm. `[401, 403]` là danh sách mã được phép trong assertion. [server.js](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/backend/server.js:199) |
| **TC-13, TC-14** | Frontend đọc file `.txt` mà không kiểm tra đuôi file và chấp nhận các tiêu đề cột thay thế như `ten`, `gia`. Cả hai ca đều thêm sản phẩm. [App.jsx](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/frontend-admin/src/App.jsx:357) |
| **TC-18, TC-20** | Backend kiểm tra tên rỗng rồi ghi `row.price` trực tiếp. Giá `0` và `100@` đều tạo thêm bản ghi, nên UI không có lỗi giá để assertion tìm thấy. [server.js](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/backend/server.js:213) |
| **TC-23** | Backend bỏ qua dòng 2 lỗi và vẫn lưu dòng 1. Báo cáo `1/2` và bản ghi `SP Import` trong DB xác nhận rollback toàn bộ file không xảy ra. [server.js](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/backend/server.js:209) |