# Case bổ sung do AI đề xuất · Step 03

15 case nháp có nguồn AI, mỗi API năm case. Các ca này được lưu riêng để đối chiếu coverage và chuẩn bị review. Thực thi chỉ trên môi trường thử nghiệm đã xác nhận. Trạng thái hiện tại là Not Run.

[Hướng dẫn audit](../audit/step-03-review-guide.md) · [Checklist](../checklist.md)

## API-A · `POST /api/login`

[Bộ case AI gốc](AI-A-generated.md) · [Ma trận gốc](AI-A-coverage.md)

| Case | Ca gốc gần nhất | Hành vi bổ sung | Điều kiện |
| --- | --- | --- | --- |
| [TC-LOGIN-036](<ai-supplement/login/TC-LOGIN-036.md>) | A-019–A-021 | Bộ gốc quan sát ngưỡng qua HTTP. Case mới đo trực tiếp delta của bộ đếm cho từng request. | Cần quyền đọc fixture |
| [TC-LOGIN-037](<ai-supplement/login/TC-LOGIN-037.md>) | A-002, A-028 | Kiểm tra ảnh hưởng của chuỗi sai trên một danh tính vắng mặt. A-028 dùng hai tài khoản đã đăng ký. | Có oracle |
| [TC-LOGIN-038](<ai-supplement/login/TC-LOGIN-038.md>) | A-025, A-027 | Kết hợp việc ngắt chuỗi với ranh giới client. Ca gốc tách reset một client và khóa qua hai client. | Có oracle |
| [TC-LOGIN-039](<ai-supplement/login/TC-LOGIN-039.md>) | A-029, C-034 | Kiểm chứng quyền dương của JWT vừa cấp qua endpoint Admin chỉ đọc. A-029 đo hồ sơ thường, C-034 đo từ chối nhập. | Có oracle |
| [TC-LOGIN-040](<ai-supplement/login/TC-LOGIN-040.md>) | A-003, A-030 | Case mới đo một lần login sai trong bối cảnh đã có phiên và đánh giá riêng việc cấp token ở lần sau. | Có oracle |

## API-B · `POST /api/checkout`

[Bộ case AI gốc](AI-B-generated.md) · [Ma trận gốc](AI-B-coverage.md)

| Case | Ca gốc gần nhất | Hành vi bổ sung | Điều kiện |
| --- | --- | --- | --- |
| [TC-CHECKOUT-036](<ai-supplement/checkout/TC-CHECKOUT-036.md>) | B-004, B-007–B-018 | Đo lệch giữa tổng đã đọc và tổng giỏ sau khi số lượng thay đổi. | Có oracle |
| [TC-CHECKOUT-037](<ai-supplement/checkout/TC-CHECKOUT-037.md>) | B-022, B-033 | Kiểm tra cả hai lần checkout của hai khách với cùng SKU và số lượng riêng, rồi đối chiếu từng tổng. | Có oracle |
| [TC-CHECKOUT-038](<ai-supplement/checkout/TC-CHECKOUT-038.md>) | B-003 | Dùng so sánh hai hoán vị cùng bộ dòng để kiểm tra tính bất biến theo thứ tự. | Có oracle |
| [TC-CHECKOUT-039](<ai-supplement/checkout/TC-CHECKOUT-039.md>) | B-025, B-027 | Bộ gốc chủ yếu chặn ở xác thực. Case mới đặt điểm lỗi tại thao tác ghi đơn đã được fixture kiểm soát. | Chờ fixture |
| [TC-CHECKOUT-040](<ai-supplement/checkout/TC-CHECKOUT-040.md>) | B-005–B-006, B-021 | Hai ca địa chỉ gốc chỉ thử một đơn. Case này kiểm tra địa chỉ của bản ghi cũ sau lần checkout kế tiếp. | Có oracle |

## API-C · `POST /api/admin/import-products`

[Bộ case AI gốc](AI-C-generated.md) · [Ma trận gốc](AI-C-coverage.md)

| Case | Ca gốc gần nhất | Hành vi bổ sung | Điều kiện |
| --- | --- | --- | --- |
| [TC-IMPORT-PRODUCTS-038](<ai-supplement/import-products/TC-IMPORT-PRODUCTS-038.md>) | C-007, C-008 | Kiểm tra phần tử mảng lồng thay cho object dòng. Hai đại diện cũ là null và chuỗi. | Có oracle |
| [TC-IMPORT-PRODUCTS-039](<ai-supplement/import-products/TC-IMPORT-PRODUCTS-039.md>) | C-016, C-017, C-020 | Thêm phân lớp object cho price, tách khỏi chuỗi, boolean và mảng. | Có oracle |
| [TC-IMPORT-PRODUCTS-040](<ai-supplement/import-products/TC-IMPORT-PRODUCTS-040.md>) | C-019, C-023 | Tập trung vào vòng ghi và đọc của trường name. C-019 kiểm tra dấu phẩy trong description. | Có oracle |
| [TC-IMPORT-PRODUCTS-041](<ai-supplement/import-products/TC-IMPORT-PRODUCTS-041.md>) | C-028, C-029 | Kiểm tra ảnh hưởng giữa hai lô nhập cùng endpoint theo thứ tự thành công rồi lỗi. C-028 bắt đầu từ sản phẩm dựng sẵn. | Có oracle |
| [TC-IMPORT-PRODUCTS-042](<ai-supplement/import-products/TC-IMPORT-PRODUCTS-042.md>) | C-023, C-034 | Kiểm tra sản phẩm vừa nhập xuất hiện trong kết quả tìm kiếm công khai của khách. | Có oracle |

Trong đề §6.3, phần case sinh viên tự viết được theo dõi tại ba hồ sơ riêng. Workbook chính tiếp tục phản ánh bộ 107 case ban đầu và các ca do sinh viên thật sự cung cấp khi có.
