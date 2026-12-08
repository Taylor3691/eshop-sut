### Selector dễ vỡ

- **Vùng lịch sử phụ thuộc vào cấu trúc HTML.** Locator tìm đúng tiêu đề `h2` rồi đi lên cha trực tiếp bằng `locator('..')`. Chỉ cần bọc tiêu đề trong một `<header>`, locator có thể mất cả bảng và trạng thái rỗng. [ProfilePage.ts:25](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/ProfilePage.ts:25)
- **Ngày, tiền và trạng thái được chọn theo vị trí cột.** Các locator `nth(1–3)` sẽ trỏ sai nếu thêm hoặc đổi thứ tự cột, dù dữ liệu vẫn hiển thị đúng. [ProfilePage.ts:78](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/ProfilePage.ts:78)
- **TC-04 và TC-24 tìm chuỗi chính xác trên toàn trang.** Assertion ẩn `#2` có thể bỏ lọt đơn nếu UI đổi cách hiển thị thành `Đơn #2`. Một chuỗi trùng ở vùng khác cũng có thể gây fail. [fr11-order-history.spec.ts:166](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr11-order-history.spec.ts:166)

### Assertion yếu

- **TC-27 thiếu dữ liệu để kiểm chứng việc lọc theo chủ đơn.** Fixture chỉ có đơn của user 2. Nếu API bỏ lọc theo chủ đơn và trả toàn bộ bảng, cả hai request vẫn trả cùng một đơn và test vẫn pass. [fr11-orders.json:162](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr11-orders.json:162)
- **TC-25 và TC-26 có thể bỏ lọt dữ liệu trong response lỗi.** Kiểm tra mã HTTP vẫn có hiệu lực, nhưng phần kiểm tra nội dung coi body không parse được hoặc có cấu trúc JSON khác là danh sách rỗng. [fr11-order-history.spec.ts:39](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr11-order-history.spec.ts:39)
- **TC-01 đếm heading cấp 1 theo ARIA.** Một phần tử có `role="heading"` và `aria-level="1"` cũng có thể làm test pass, trong khi FR-21 yêu cầu đúng một thẻ `<h1>`. [ProfilePage.ts:37](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/ProfilePage.ts:37)
- **TC-02 chưa gắn biểu tượng với thông báo rỗng.** Bất kỳ `img` hoặc `svg` nào trong vùng lịch sử, kể cả icon trang trí cạnh tiêu đề, đều có thể thỏa assertion. [ProfilePage.ts:35](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/ProfilePage.ts:35)

### Case còn thiếu

- **Phân quyền:** TC-05 kiểm tra đơn của một user thường khác. Suite cũng chưa có tình huống tài khoản đang đăng nhập không có đơn, nhưng tài khoản khác có đơn. TC-02 hiện dùng bảng đơn rỗng. [04-test-cases.md:48](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/04-test-cases.md:48)
- **Giá trị biên:** TC-06 (`id=0`), TC-07 (một đơn có `id=2`), TC-12–14 (`-1`, `0`, `1`), TC-17 (`1001`) và TC-18–20 quanh ngưỡng một triệu đồng. [04-test-cases.md:52](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/04-test-cases.md:52)
- **Dữ liệu bất thường:** TC-21 ngày đặt `NULL`, TC-22 tổng tiền `NULL` và TC-23 trạng thái ngoài FR-10. TC-21 và TC-22 là kiểm thử độ bền. [04-test-cases.md:72](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/04-test-cases.md:72)