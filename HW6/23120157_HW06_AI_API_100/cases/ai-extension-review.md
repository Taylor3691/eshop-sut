# Hồ sơ 15 case bổ sung do AI soạn

Mỗi API có 5 case ứng viên. Nguồn của cả 15 case là OpenAI Codex, trạng thái **Not Run**. Số liệu thực thi và số case do sinh viên tự viết được lấy từ workbook. Các tình huống dưới đây dùng tài khoản, dữ liệu và môi trường thử nghiệm riêng. [Bản gốc và dữ liệu fixture](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-supplement.md) · [Workbook](test-cases.xlsx)

## API-A · Login `POST /api/login`

| Case | Fixture và thao tác | Kỳ vọng và oracle | Khoảng trống của bộ ban đầu |
| --- | --- | --- | --- |
| `TC-LOGIN-036` | Tài khoản thử U bắt đầu ở bộ đếm 0. Quan sát bộ đếm chỉ đọc sau từng lần trong hai lần đăng nhập sai. | Cả hai lần bị từ chối. Bộ đếm của U lần lượt là 0, 1 và 2 theo FR-02. Cần quyền đọc dữ liệu thử. | A-019–A-021 chủ yếu suy ra biến đổi từ phản hồi HTTP ở ngưỡng khóa. |
| `TC-LOGIN-037` | Chuẩn bị email N chưa đăng ký và tài khoản thử U hoạt động. Kiểm tra đăng nhập U sau chuỗi đăng nhập sai với N. | N chưa được xác thực. U vẫn nhận phản hồi thành công và JWT theo FR-02 và API spec §1.2. | A-002 chỉ thử N một lần. A-028 xét hai tài khoản đã đăng ký. |
| `TC-LOGIN-038` | Hai client dùng cùng một tài khoản thử U. Cho client thứ hai đăng nhập đúng giữa hai chuỗi sai ngắn thực hiện từ client thứ nhất. | Hai lần đăng nhập đúng đều thành công. FR-02 tính chuỗi sai liên tiếp theo tài khoản. | A-025 kiểm việc reset bộ đếm. A-027 kiểm trạng thái khóa từ nhiều client. Cần kiểm kết hợp hai điều kiện. |
| `TC-LOGIN-039` | Đăng nhập bằng tài khoản Admin thử được cấp quyền thật. Dùng JWT mới để đọc danh sách đơn của môi trường thử. | Đăng nhập thành công và truy cập đúng quyền đọc được cấp theo FR-02, FR-12 và API spec §6.2. | A-029 chủ yếu đối chiếu hồ sơ người dùng. C-034 đo từ chối trên chức năng nhập hàng. |
| `TC-LOGIN-040` | Tài khoản thử U có phiên hợp lệ. Gửi một lần đăng nhập khác của U với thông tin sai và chỉ đánh giá phản hồi lần sau. | Lần sau bị từ chối và không cấp JWT mới theo FR-02. | A-003 kiểm tra sai mật khẩu khi chưa xét phiên đang tồn tại. |

## API-B · Checkout `POST /api/checkout`

| Case | Fixture và thao tác | Kỳ vọng và oracle | Khoảng trống của bộ ban đầu |
| --- | --- | --- | --- |
| `TC-CHECKOUT-036` | Giỏ thử có một sản phẩm với đơn giá đã biết. Ghi tổng cũ, cập nhật số lượng qua thao tác giỏ hàng rồi kiểm tổng đã lưu của đơn mới. | Tổng tính theo số lượng hiện tại của giỏ, theo FR-08. | B-004 xét nhiều lần thêm. B-007–B-018 phân lớp giá trị tổng. Chưa cô lập việc số lượng thay đổi sau lần đọc giỏ. |
| `TC-CHECKOUT-037` | Hai khách thử có cùng SKU với số lượng khác nhau. Checkout từng giỏ rồi đọc lại từng đơn theo ID và chủ sở hữu. | Mỗi tổng khớp số lượng nhân đơn giá của chính đơn đó. Chủ đơn và lịch sử tương ứng theo FR-08 và FR-11. | B-022 và B-033 kiểm cách ly quanh một lần checkout, chưa đối chiếu hai tổng của hai đơn đã đặt. |
| `TC-CHECKOUT-038` | Hai giỏ giống nhau về SKU và số lượng. Thêm các dòng theo thứ tự ngược nhau rồi checkout riêng. | Tổng của hai đơn bằng nhau và khớp tổng các dòng theo FR-08. | B-003 mới kiểm phép cộng trên một thứ tự dòng. |
| `TC-CHECKOUT-039` | Chuẩn bị fixture kiểm soát lỗi tại lúc ghi đơn, sau khi giỏ hợp lệ. So giỏ và trạng thái đơn trước và sau lần thử. | Lần thử không hoàn tất đơn và giỏ giữ nguyên theo FR-08. Cần fixture chèn lỗi trong môi trường thử. | B-025 và B-027 tập trung vào nhánh xác thực, trước thời điểm ghi đơn. |
| `TC-CHECKOUT-040` | Một khách thử tạo hai đơn liên tiếp với địa chỉ hợp lệ khác nhau. Đọc lại cả hai theo ID sau lần checkout sau. | Mỗi ID giữ đúng địa chỉ của đơn tương ứng theo đặc tả lưu và đọc đơn. | B-005/B-006 chỉ kiểm từng địa chỉ trên một đơn. B-021 chủ yếu kiểm tổng và ID. |

## API-C · Import Products `POST /api/admin/import-products`

| Case | Fixture và thao tác | Kỳ vọng và oracle | Khoảng trống của bộ ban đầu |
| --- | --- | --- | --- |
| `TC-IMPORT-PRODUCTS-038` | Admin thử nhập lô có phần tử kiểu mảng lồng. Đối chiếu delta ID catalog trước và sau. | Catalog không phát sinh bản ghi từ lô sai cấu trúc theo FR-16 và API spec §6.3. | C-007/C-008 dùng null hoặc chuỗi ở vị trí dòng. |
| `TC-IMPORT-PRODUCTS-039` | Admin thử nhập một sản phẩm có giá biểu diễn bằng object. Đối chiếu catalog theo dấu nhận diện của lô. | Một object không thỏa điều kiện giá là số dương. Lô không ghi sản phẩm theo FR-16. | C-016/C-017/C-020 tập trung vào chuỗi, boolean và mảng. |
| `TC-IMPORT-PRODUCTS-040` | Nhập một sản phẩm hợp lệ với tên tiếng Việt có dấu, xác định ID mới rồi đọc lại trường tên. | Có đúng một sản phẩm mới. Tên đọc lại giữ đầy đủ ký tự theo FR-05, FR-16 và API spec §3.1–3.2, §6.3. | C-019 xét dấu phẩy ở mô tả. Chưa kiểm vòng ghi và đọc ký tự có dấu trong tên. |
| `TC-IMPORT-PRODUCTS-041` | Nhập một lô hợp lệ. Sau đó nhập lô khác chứa cả dòng hợp lệ và dòng sai. Đọc lại sản phẩm của lô trước và so delta của lô sau. | Dữ liệu lô đầu giữ nguyên. Lô sau không lưu dòng nào khi có dòng không hợp lệ, theo FR-16. | C-028 bắt đầu từ catalog có sẵn. C-029 kiểm thứ tự lô lỗi trước rồi lô sửa. |
| `TC-IMPORT-PRODUCTS-042` | Admin thử nhập sản phẩm hợp lệ có tên duy nhất. Từ client khách, tìm theo tên đó sau khi import. | Tìm thấy đúng tên và ID sản phẩm mới theo FR-05, FR-16 và API spec §3.1, §6.3. | C-023 kiểm lô hợp lệ trong catalog. C-034 tập trung vào quyền import. |
