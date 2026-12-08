Đã tạo 13 file đầu vào trong [data/fr16-csv/](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/data/fr16-csv) và ánh xạ đủ 16 ca với kết quả mong đợi trong [data/fr16-cases.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/data/fr16-cases.json). Ba ca phân quyền API dùng chung dữ liệu chuẩn.

- **TC-03** chứa đúng `"Mo ta, co phay"`. **TC-15** cố ý bỏ nháy kép theo đặc tả ca lỗi.
- **TC-27** đã được kiểm tra ở mức byte. Cả header và dòng dữ liệu đều kết thúc bằng `\r\n`.
- **TC-23** ghi rõ dòng 2 lỗi và dòng 1 cũng không được thêm. **TC-12** dùng token của `test@eshop.com` và kỳ vọng API từ chối.

Đã kiểm tra nội dung fixture và các đường dẫn trong JSON. Chưa viết mã kiểm thử hoặc chạy test trên ứng dụng.