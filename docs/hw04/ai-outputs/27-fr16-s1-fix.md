16 test case nên tự động hóa theo [tài liệu FR-16](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-16/04-test-cases.md), đã bổ sung **TC-27** cho file CSV dùng CRLF.

| ID | Loại | Lý do chọn |
|---|---|---|
| TC-01 | UI · Import một dòng hợp lệ | Kiểm tra luồng chuẩn từ chọn file đến lưu đúng các trường, giữ nguyên 5 sản phẩm seed và báo 1 thành công, 0 lỗi. |
| TC-02 | UI · Import nhiều dòng hợp lệ | Xác nhận cả hai sản phẩm đều được lưu và báo cáo đếm đúng 2 dòng thành công. |
| TC-03 | UI · CSV có dấu phẩy trong nháy kép | Xác nhận parser giữ nguyên dấu phẩy trong mô tả và đọc mô tả thành một trường. |
| TC-10 | API · Thiếu token | Xác nhận API từ chối request thiếu `Authorization` và không thêm sản phẩm. |
| TC-11 | API · JWT sai định dạng | Xác nhận API từ chối token sai định dạng và không thêm sản phẩm. |
| **TC-12** | **API · Token của user thường** | Dùng JWT hợp lệ của `test@eshop.com` với body hợp lệ. API phải từ chối vì tài khoản thiếu quyền admin và không thêm sản phẩm. |
| TC-13 | UI · Sai đuôi file | Dùng nội dung CSV hợp lệ với đuôi `.txt` để kiểm tra riêng quy tắc đuôi file. |
| TC-14 | UI · Sai header | Xác nhận header sai khiến file bị từ chối dù dòng dữ liệu hợp lệ. |
| TC-15 | UI · Dấu phẩy ngoài nháy kép | Bắt lỗi parser cắt mô tả hoặc làm lệch cột. Import phải báo lỗi và giữ nguyên dữ liệu. |
| TC-16 | UI · Tên rỗng | Xác nhận file một dòng có `name` rỗng bị từ chối và báo đúng lỗi tên. |
| TC-18 | UI · Giá bằng 0 | Kiểm tra điểm biên của điều kiện `price > 0`. Giá `0` phải bị từ chối và báo lỗi giá. |
| TC-20 | UI · Giá lẫn ký tự | Bắt lỗi chuyển kiểu khiến `100@` bị đọc thành `100` rồi được chấp nhận. |
| TC-22 | UI · File chỉ có header | Kiểm tra biên 0 dòng dữ liệu và xác nhận không có sản phẩm nào được thêm. |
| **TC-23** | **UI · Rollback toàn bộ file** | Dòng 1 hợp lệ, dòng 2 lỗi vì tên rỗng. Phải báo lỗi ở dòng 2, **dòng 1 cũng không được thêm**, và cả 5 sản phẩm seed vẫn nguyên vẹn. |
| **TC-27** | **UI · CSV dùng CRLF** | Dùng CRLF sau cả header và dòng dữ liệu để bắt lỗi đọc file tạo trên Windows. Phải thêm đúng một sản phẩm với dữ liệu nguyên vẹn và `category_id` bằng `1`. |
| TC-30 | UI · Giá thập phân dương sát 0 | Xác nhận `0.01` được chấp nhận và lưu đúng giá trị, qua đó bắt lỗi ép kiểu số nguyên hoặc làm tròn về 0. |