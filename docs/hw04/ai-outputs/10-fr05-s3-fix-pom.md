Đã bổ sung vào [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts):

- `productCards`, `productCard(name)`, `productPrice(name)` và `productImage(name)` để kiểm tra từng card theo tên chính xác.
- `searchResultLine` để kiểm tra dòng “Kết quả tìm kiếm cho:”.
- `emptyState(regex)` trả về vùng thông báo, nội dung và hình hoặc icon hiển thị.
- `h1Headings` và `getH1Count()` để kiểm tra số heading cấp 1 trên toàn trang.

Đã kiểm tra cách ghép locator bằng mô phỏng. `Home.jsx` hiện chưa dựng empty state, nên các assertion cho thông báo và hình minh họa sẽ thất bại trên giao diện hiện tại.