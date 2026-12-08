Mình chọn 15 test case từ [tài liệu FR-16](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-16/04-test-cases.md), ưu tiên tính toàn vẹn dữ liệu, phân quyền và các lỗi CSV dễ tái diễn.

| ID | Loại | Lý do chọn |
|---|---|---|
| TC-01 | UI · Import một dòng hợp lệ | Kiểm tra luồng chuẩn từ chọn file đến lưu đúng các trường, giữ nguyên 5 sản phẩm seed và báo 1 thành công, 0 lỗi. |
| TC-02 | UI · Import nhiều dòng hợp lệ | Xác nhận cả hai dòng đều được lưu và báo cáo đếm đúng 2 dòng thành công. |
| TC-03 | UI · CSV có dấu phẩy trong nháy kép | Bắt lỗi parser tách mô tả thành nhiều cột dù trường đã được đặt trong nháy kép. |
| TC-10 | API · Thiếu token | Gọi trực tiếp endpoint để xác nhận request thiếu `Authorization` bị từ chối và không thêm sản phẩm. |
| TC-11 | API · JWT sai định dạng | Xác nhận API kiểm tra tính hợp lệ của JWT và không thêm sản phẩm khi nhận token sai định dạng. |
| **TC-12** | **API · Token của user thường** | Dùng JWT hợp lệ của `test@eshop.com` với body hợp lệ. API phải từ chối vì tài khoản thiếu quyền admin và không thêm sản phẩm. |
| TC-13 | UI · Sai đuôi file | Giữ nội dung CSV hợp lệ và đổi đuôi thành `.txt` để kiểm tra riêng quy tắc định dạng file. |
| TC-14 | UI · Sai header | Giữ dòng dữ liệu hợp lệ để xác nhận header sai khiến file bị từ chối và không có sản phẩm nào được thêm. |
| TC-15 | UI · CSV có dấu phẩy ngoài nháy kép | Bắt lỗi parser âm thầm cắt mô tả hoặc làm lệch cột. Import phải báo lỗi và giữ nguyên dữ liệu. |
| TC-16 | UI · Tên rỗng | Kiểm tra lỗi trường bắt buộc trên file một dòng. Import phải báo lỗi tên và giữ nguyên 5 sản phẩm seed. |
| TC-18 | UI · Giá bằng 0 | Kiểm tra điểm biên của điều kiện `price > 0`. Giá `0` phải bị từ chối và báo lỗi giá. |
| TC-20 | UI · Giá lẫn ký tự | Bắt lỗi chuyển kiểu chỉ đọc phần số, khiến `100@` bị chấp nhận thành `100`. |
| TC-22 | UI · File chỉ có header | Kiểm tra biên 0 dòng dữ liệu và xác nhận không có bản ghi nào được tạo. |
| **TC-23** | **UI · Rollback toàn bộ file** | Dòng 1 hợp lệ, dòng 2 lỗi vì tên rỗng. Phải báo lỗi ở dòng 2, **dòng 1 cũng không được thêm**, và cả 5 sản phẩm seed vẫn nguyên vẹn. |
| TC-30 | UI · Giá thập phân dương sát 0 | Xác nhận `0.01` được chấp nhận và lưu đúng giá trị, giúp bắt lỗi ép kiểu số nguyên hoặc làm tròn về 0. |