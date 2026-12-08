### Quoting và fixture CSV

- **TC-03 đúng quoting.** `"Mo ta, co phay"` được đọc thành một trường và dòng có đủ 5 cột. Lỗi trong lần chạy trước nằm ở parser của ứng dụng. [tc-03.csv](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-csv/tc-03.csv:2)
- **TC-15 cố ý thiếu nháy kép.** Dấu phẩy làm dòng dữ liệu có 6 cột thay vì 5, đúng mục đích của ca âm. [tc-15.csv](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-csv/tc-15.csv:2)
- **TC-27 hiện có CRLF đúng**, cả trong Git index và file làm việc. File chưa có thuộc tính Git riêng để bảo vệ CRLF khi cấu hình chuyển đổi xuống dòng thay đổi. [tc-27.csv](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-csv/tc-27.csv)

### Assertion yếu

- **Báo cáo số dòng thành công có thể pass sai.** Regex của TC-02 nhận cả `1/2 sản phẩm được thêm` vì khớp với phần `2 sản phẩm được thêm`. Nó cũng nhận `2/99` vì không kiểm tra mẫu số. Đã xác nhận cả hai bằng chính regex trong spec. [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts:49)
- **Regex lỗi có thể khớp sai nguyên nhân.** TC-13 chấp nhận `✅ Đã nhận tệp CSV` vì pattern chứa `csv`. TC-18 và TC-20 có thể chấp nhận `Hàng 2: Danh mục không hợp lệ` vì pattern giá chứa `không hợp lệ` mà assertion không kiểm tra trường `price`. Kiểm tra DB vẫn phát hiện việc lưu sai, nhưng không xác nhận UI báo đúng lỗi. [fr16-cases.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-cases.json:186) · [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts:68)
- **Thông báo bị khóa vào emoji.** Locator chỉ nhận đoạn văn bắt đầu bằng `✅` hoặc `❌`. Một thông báo đúng nội dung nhưng bỏ emoji sẽ khiến test fail. [AdminProductsPage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/AdminProductsPage.ts:17)
- **TC-22 yêu cầu nút Import bị vô hiệu hóa.** Ca này sẽ fail nếu UI cho bấm rồi từ chối file chỉ có header, dù kết quả theo đặc tả vẫn đúng là không thêm sản phẩm. [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts:89)
- **TC-12 bỏ qua `authorization.account` trong fixture.** Helper hiện đăng nhập đúng user seed, nhưng sửa tài khoản trong JSON sẽ không đổi tài khoản thực tế mà test sử dụng. [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts:21)

### Ca còn thiếu so với tài liệu FR-16

- **CSV và quoting:** TC-25 kiểm tra nháy kép thoát bằng `""`, TC-26 kiểm tra xuống dòng bên trong trường bọc nháy kép. [Tài liệu FR-16](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-16/04-test-cases.md:109)
- **Phiên và API:** TC-09 kiểm tra UI khi chưa đăng nhập, TC-24 kiểm tra query dư không làm đổi kết quả import. [Tài liệu FR-16](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-16/04-test-cases.md:61)
- **Biên tên và giá:** TC-04–TC-08, TC-17, TC-19, TC-29 và TC-31 chưa có trong bộ 16 ca. TC-28 cũng chưa có và tài liệu vẫn để mở kết quả mong đợi cho tên chỉ chứa dấu cách. [Tài liệu FR-16](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-16/04-test-cases.md:48)