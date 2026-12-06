# CI/CD · cấu hình và giới hạn hiện tại

Collection [Postman](../postman/eshop.postman_collection.json), environment mẫu và workflow `.github/workflows/hw6-api.yml` đã có trong workspace. Pipeline: checkout → cài backend và Newman → chạy SUT với database thử riêng → tạo JWT hết hạn trong environment tạm → chạy full collection → ẩn JWT trong HTML → lưu HTML đã lọc làm artifact. Workflow truyền MSSV 23120117 qua environment; collection gắn header cho **mọi request**. Tài khoản Admin trong workflow là fixture seed công khai của SUT, không phải thông tin đăng nhập cá nhân. Không đưa JWT hoặc Newman JSON gốc vào artifact công khai.

**Chưa có hai GitHub Actions run đáp ứng yêu cầu để dẫn liên kết/ảnh.** Workflow đã có trên nhánh `DANH/HW6`; cấu hình JWT hết hạn được cập nhật ở lượt này. SUT hiện có 44 assertion fail ở full suite, nên chưa thể ghi một commit “toàn bộ case đều passed” mà vẫn kiểm đúng hợp đồng. Có thể làm run xanh sau khi sửa SUT và xác minh lại toàn bộ suite; run đỏ cần một thay đổi có kiểm soát ở commit khác. Không dùng lọc case, `continue-on-error`, hoặc bỏ assertion để tạo trạng thái xanh giả.

Việc ghi hai run demo thật và chụp ảnh sẽ tiếp tục sau khi các lỗi sản phẩm được xử lý và bộ case có oracle đầy đủ để xác nhận trạng thái đạt.
