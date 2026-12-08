Đã tạo [automation/data/fr11-orders.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr11-orders.json) cho đủ 15 test case đã chọn. Mỗi mục trong `ordersToInsert` chỉ ghi các trường khác `baseOrder`. `[{}]` chèn một đơn chuẩn, còn `[]` dùng cho trường hợp không có đơn.

Fixture có kết quả mong đợi cho từng case, gồm **TC-04** ẩn đơn của người dùng khác và **TC-25** từ chối API khi thiếu token.

Đã xác thực JSON và thử chèn trực tiếp dữ liệu của cả 15 case vào SQLite trong bộ nhớ. Thay đổi chỉ gồm file fixture.