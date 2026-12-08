Đã thêm [AdminProductsPage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/AdminProductsPage.ts) để đăng nhập admin, mở tab Sản phẩm, chọn file CSV và bấm Import.

`submitImport()` bắt đầu chờ phản hồi `POST /api/admin/import-products` trước khi bấm nút, rồi chờ thông báo hiển thị. Page object cung cấp locator cho thông báo và danh sách lỗi từng dòng. Các locator không dựa vào class CSS và không dùng `waitForTimeout`.

Đã kiểm tra thứ tự thao tác và bộ lọc phản hồi bằng mô phỏng. Chưa xác minh trên Chromium vì sandbox chặn khởi chạy trình duyệt và yêu cầu chạy ngoài sandbox bị hệ thống từ chối.