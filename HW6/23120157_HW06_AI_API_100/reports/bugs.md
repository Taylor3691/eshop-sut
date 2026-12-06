# Step 05 · Đối chiếu lỗi từ lần chạy Newman

Ngày 06/12/2026, đối chiếu 37 case Fail của lần chạy toàn suite ngày 05/12/2026 với oracle, từng request và dữ liệu hậu kiểm. Kết quả có **7 bug SUT duy nhất**, gồm 2 issue mới và 5 issue hiện hữu được xác nhận lại. Một case có thể liên quan đến nhiều bug. [Newman HTML](newman/all.html) · [Kết quả theo ID](newman/results.json) · [Workbook](../cases/test-cases.xlsx)

Hai issue mới dùng tiêu đề `[BUG][Module]` và sáu mục theo slide 6. So sánh tiêu đề, mô tả, endpoint và hành vi trong toàn bộ danh sách issue mở và đóng trước khi đăng. Ảnh Newman bên dưới lấy các trường cần thiết từ lần chạy thật để đối chiếu, gồm mã HTTP, trạng thái hoặc số lượng. [Tài liệu GitHub Bug Management](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/03%20-%20github_bug_management.pptx.pdf)

Trong Excel, mỗi ô Issue hiển thị các mã bug liên quan và mở issue đứng đầu. Bảng bên dưới có URL của từng mã.

| Bug | Module | Oracle | Severity / Priority | GitHub | Ảnh Newman | Ảnh trang GitHub |
| --- | --- | --- | --- | --- | --- | --- |
| HW06-BUG-01 | Login | FR-02 | Major / P1 | [#243](https://github.com/Taylor3691/eshop-sut/issues/243) · hiện hữu | [Ảnh](../evidence/issues/HW06-BUG-01-newman.png) | [Trang #243](../evidence/issues/issue-243.png) |
| HW06-BUG-02 | Checkout | FR-08 | Critical / P0 | [#239](https://github.com/Taylor3691/eshop-sut/issues/239) · hiện hữu | [Ảnh](../evidence/issues/HW06-BUG-02-newman.png) | [Trang #239](../evidence/issues/issue-239.png) |
| HW06-BUG-03 | Checkout | FR-08 | Major / P1 | [#240](https://github.com/Taylor3691/eshop-sut/issues/240) · hiện hữu | [Ảnh](../evidence/issues/HW06-BUG-03-newman.png) | [Trang #240](../evidence/issues/issue-240.png) |
| HW06-BUG-04 | Orders API | FR-10 | Major / P1 | [#259](https://github.com/Taylor3691/eshop-sut/issues/259) · mới | [Ảnh](../evidence/issues/HW06-BUG-04-newman.png) | [Trang #259](../evidence/issues/issue-259.png) |
| HW06-BUG-05 | Admin Import | FR-16 | Major / P1 | [#61](https://github.com/Taylor3691/eshop-sut/issues/61) · hiện hữu | [Ảnh](../evidence/issues/HW06-BUG-05-newman.png) | [Trang #61](../evidence/issues/issue-61.png) |
| HW06-BUG-06 | Admin Import | FR-16 | Major / P1 | [#63](https://github.com/Taylor3691/eshop-sut/issues/63) · hiện hữu | [Ảnh](../evidence/issues/HW06-BUG-06-newman.png) | [Trang #63](../evidence/issues/issue-63.png) |
| HW06-BUG-07 | Admin Import | FR-16 và API spec §6.3 | Major / P2 | [#260](https://github.com/Taylor3691/eshop-sut/issues/260) · mới | [Ảnh](../evidence/issues/HW06-BUG-07-newman.png) | [Trang #260](../evidence/issues/issue-260.png) |

Môi trường chung là Windows, Node.js 22.20.0, Newman 6.2.3 và EShop local `http://127.0.0.1:3000` tại `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`, chạy trên SQLite riêng. Các case phát hiện đều thuộc bộ test do AI sinh đã qua rà kỹ thuật ở Step 03, bao gồm một luồng FR-10. [Môi trường lần chạy](execution.md) · [Oracle FR](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md) · [API spec](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md)

## HW06-BUG-01 · Tài khoản bị khóa sớm và quá thời hạn

**Case** `TC-LOGIN-020`, `TC-LOGIN-023`, `TC-LOGIN-025`, `TC-LOGIN-026`.

1. Dùng tài khoản thử mới với số lần sai bằng 0.
2. Nhập sai mật khẩu hai lần rồi thử mật khẩu đúng. Dùng tài khoản thử độc lập để kiểm tra cửa sổ khóa sau khi chờ 31 giây.

**Expected** FR-02 tăng bộ đếm đúng 1, khóa sau 3 lần sai liên tiếp trong 30 giây.

**Actual** Hai lần sai lần lượt trả 401. Lần nhập đúng ngay sau đó trả 403 ở `TC-LOGIN-020`. Case `TC-LOGIN-023` vẫn trả 403 sau 31 giây. Mã backend xác nhận cả bộ đếm và thời hạn thuộc cùng điều kiện khóa. Chuỗi của 025 và 026 cũng bị chặn ở bước đăng nhập đúng, nên kết quả chưa chứng minh thêm một lỗi reset độc lập. [Handler đăng nhập](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/backend/server.js#L32) · [Issue #243](https://github.com/Taylor3691/eshop-sut/issues/243)

## HW06-BUG-02 · Tổng tiền đơn phụ thuộc tổng do client cung cấp

**Case** `TC-CHECKOUT-007` đến `TC-CHECKOUT-018`.

1. Dùng tài khoản mua thử có giỏ một mặt hàng giá 100.000.
2. Kiểm tra checkout với các biến thể tổng tiền trong bộ test, rồi đọc tổng của đơn vừa tạo từ lịch sử.

**Expected** Theo FR-08, đơn được tạo với tổng backend tính lại từ giỏ. Hệ thống có thể từ chối dữ liệu ngoài hợp đồng và giữ nguyên giỏ, đơn.

**Actual** `TC-CHECKOUT-007` tạo đơn HTTP 200 nhưng lưu 99.999 khi tổng giỏ là 100.000. Các case còn lại quan sát cả số cao hơn, số 0, giá trị âm, số thập phân, giá trị rỗng hoặc kiểu khác được lưu sai. Handler dùng trực tiếp trường tổng từ request. [Handler checkout](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/backend/server.js#L297) · [Issue #239](https://github.com/Taylor3691/eshop-sut/issues/239)

## HW06-BUG-03 · Giỏ hàng vẫn còn sản phẩm sau checkout

**Case** `TC-CHECKOUT-001`, `TC-CHECKOUT-007` đến `TC-CHECKOUT-018`, `TC-CHECKOUT-020` đến `TC-CHECKOUT-022`, `TC-CHECKOUT-025`, `TC-CHECKOUT-034`. Cùng lỗi này làm hai chuỗi `TC-CHECKOUT-023` và `TC-CHECKOUT-024` dừng ở điều kiện thiết lập.

1. Đăng nhập bằng tài khoản mua thử và thêm một sản phẩm.
2. Checkout với dữ liệu hợp lệ, xác minh đơn mới rồi đọc lại giỏ.

**Expected** Theo FR-08, sau checkout thành công giỏ của tài khoản vừa đặt hàng phải rỗng.

**Actual** `TC-CHECKOUT-001` trả HTTP 200, tạo đơn và vẫn giữ một dòng trong giỏ. Case `TC-CHECKOUT-020` còn hai dòng. Các case có hai vi phạm được nối thêm với HW06-BUG-02. Case 025 và 034 chỉ nối với điều kiện giỏ hàng đã thất bại. [Issue #240](https://github.com/Taylor3691/eshop-sut/issues/240)

## HW06-BUG-04 · Người mua hủy được đơn đang giao

**Case** `FLOW-B-008`. Tài khoản mua thử là chủ đơn.

1. Tạo đơn thử, rồi dùng quy trình Admin bình thường để chuyển đơn đến `shipping`.
2. Quan sát trạng thái trước và sau khi người mua yêu cầu hủy đơn.

**Expected** FR-10 yêu cầu API từ chối thao tác hủy của người mua và giữ nguyên `shipping`.

**Actual** `PUT /api/orders/:id/cancel` trả HTTP 200 với thông báo hủy thành công. Lịch sử đơn sau thao tác trả `canceled`. Issue #201 theo dõi điều kiện hiển thị nút trên UI. Issue #259 theo dõi điều kiện chuyển trạng thái ở backend. [Handler hủy đơn](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/backend/server.js#L321) · [Issue #259](https://github.com/Taylor3691/eshop-sut/issues/259)

## HW06-BUG-05 · Giá ngoài hợp đồng vẫn được import

**Case** `TC-IMPORT-PRODUCTS-012` đến `TC-IMPORT-PRODUCTS-017`, `TC-IMPORT-PRODUCTS-020`, `TC-IMPORT-PRODUCTS-024` đến `TC-IMPORT-PRODUCTS-029`.

1. Dùng fixture Admin và ghi nhận sản phẩm trước import.
2. Import một sản phẩm thử có giá 0 qua quy trình import, rồi đọc lại danh mục.

**Expected** Theo FR-16, giá phải là số dương. Hệ thống báo lỗi dòng và giữ danh mục ban đầu.

**Actual** `TC-IMPORT-PRODUCTS-014` trả HTTP 200, `inserted=1`, không có lỗi dòng và danh mục xuất hiện sản phẩm mới có giá 0. Các case khác xác nhận giá âm, thiếu giá, `null` hoặc giá trị khác kiểu số cũng đi qua kiểm tra đầu vào. [Handler import](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/backend/server.js#L199) · [Issue #61](https://github.com/Taylor3691/eshop-sut/issues/61)

## HW06-BUG-06 · Lô import lỗi vẫn lưu một phần dữ liệu

**Case** `TC-IMPORT-PRODUCTS-024` đến `TC-IMPORT-PRODUCTS-029`.

1. Dùng fixture Admin và ghi nhận tập ID sản phẩm trước import.
2. Import lô có dòng hợp lệ và một dòng thiếu tên. Đối chiếu số lỗi được báo và các ID mới trong danh mục.

**Expected** Theo FR-16, một dòng lỗi làm cả lô bị rollback, giữ nguyên tập ID ban đầu.

**Actual** `TC-IMPORT-PRODUCTS-027` trả HTTP 200, báo một lỗi thiếu tên nhưng vẫn thêm hai dòng. Case 028 có hai ID mới, còn các ID cũ và trường dữ liệu của chúng giữ nguyên. Case 029 để lại hai dòng từ lô lỗi đầu tiên, rồi lô đã sửa tạo thêm hai dòng. Các biểu hiện thuộc cùng vấn đề bảo toàn dữ liệu của lô. [Issue #63](https://github.com/Taylor3691/eshop-sut/issues/63)

## HW06-BUG-07 · Dòng import sai cấu trúc trả HTTP 500

**Case** `TC-IMPORT-PRODUCTS-007`, dùng fixture Admin.

1. Ghi nhận danh mục trước import và chạy case kiểm tra cấu trúc dòng.
2. Kiểm tra mã HTTP, kiểu nội dung phản hồi và đọc lại danh mục.

**Expected** API từ chối lô như lỗi đầu vào, báo lỗi cấu trúc dòng theo FR-16 và đặc tả §6.3, giữ nguyên danh mục.

**Actual** API trả HTTP 500 `text/html` kèm thông tin chẩn đoán nội bộ. Danh mục sau request giữ nguyên. Issue #257 là lỗi xử lý body của API đổi trạng thái đơn, còn issue #260 theo dõi lỗi validation từng dòng của API import. [Issue #260](https://github.com/Taylor3691/eshop-sut/issues/260)

## Case chưa có verdict nghiệp vụ

| Phân loại | Case | Kết luận triage |
| --- | --- | --- |
| Blocked · điều kiện thiết lập | `TC-CHECKOUT-023`, `TC-CHECKOUT-024` | Checkout thiết lập để lại sản phẩm trong giỏ. Nối HW06-BUG-03 để theo dõi. |
| Blocked · thiếu fixture | `TC-LOGIN-032`, `TC-CHECKOUT-031`, `TC-IMPORT-PRODUCTS-033` | Thiếu JWT hết hạn do SUT thử nghiệm cấp. |
| Blocked · cần oracle quan sát | `TC-IMPORT-PRODUCTS-036`, `TC-IMPORT-PRODUCTS-037`, `FLOW-B-012` | Cần xác nhận vị trí đọc báo cáo import và quy tắc quyền sở hữu khi hủy đơn. |
| Not Run | `TC-CHECKOUT-035`, `TC-IMPORT-PRODUCTS-034` | Case 035 là hậu kiểm lịch sử. Case 034 chưa được tự động thực thi trong lần chạy. |
