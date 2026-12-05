# Coverage sinh test · API-C

`POST /api/admin/import-products` · **37 case AI**. Mục tiêu ≥35/API đã đạt ở mức thiết kế.

[Bộ case](AI-C-generated.md#test-case) · [JSON gốc](raw/AI-C-cases.json) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-c-generation.md)

| Lượt | ID case | Số case | Nội dung rà |
| --- | --- | ---: | --- |
| Contract | — | — | Trích JSON products, năm trường, JWT và vai trò Admin. Phân biệt nghiệp vụ import và báo cáo với xử lý cú pháp CSV phía frontend. |
| Domain | C-001–C-022 | 22 | Tách cấu trúc batch/row, name, price, description, imageUrl và category_id. Chọn giá trị hợp lệ/không hợp lệ có căn cứ và biên price quanh 0. |
| State | C-023–C-029 | 7 | Đối chiếu toàn bộ lô thành công, lỗi ở hàng đầu/giữa/cuối, nhiều lỗi, bảo toàn dữ liệu có sẵn và retry sau khi sửa. |
| Security | C-030–C-035 | 6 | Kiểm tra từ chối nếu thiếu JWT hợp lệ hoặc thiếu role Admin. Đối chiếu trạng thái catalog trước/sau trên fixture riêng. |
| Schema | C-036–C-037 | 2 | Kiểm tra số lượng và lý do báo cáo theo FR-16. Chưa yêu cầu tên khóa, HTTP status hay top-level shape cố định của §6.3. |
| Coverage | Tổng | 37 | Đếm ca trực tiếp vào API import, kiểm tra nguồn FR/SEC và liệt kê các nhánh frontend hoặc oracle còn thiếu. |

## Truy vết mục tiêu

| Case | Kỹ thuật | Phân hoạch hoặc mục tiêu | Oracle |
| --- | --- | --- | --- |
| [C-001](<import-products/TC-IMPORT-PRODUCTS-001.md>) | Domain | Mảng một dòng hợp lệ với imageUrl rỗng | FR-16 |
| [C-002](<import-products/TC-IMPORT-PRODUCTS-002.md>) | Domain | JSON thiếu trường products | FR-16 |
| [C-003](<import-products/TC-IMPORT-PRODUCTS-003.md>) | Domain | Trường products là null | FR-16 |
| [C-004](<import-products/TC-IMPORT-PRODUCTS-004.md>) | Domain | Trường products là object thay vì mảng | FR-16 |
| [C-005](<import-products/TC-IMPORT-PRODUCTS-005.md>) | Domain | Trường products là chuỗi | FR-16 |
| [C-006](<import-products/TC-IMPORT-PRODUCTS-006.md>) | Domain | Mảng products rỗng | FR-16 |
| [C-007](<import-products/TC-IMPORT-PRODUCTS-007.md>) | Domain | Một phần tử của mảng là null | FR-16 |
| [C-008](<import-products/TC-IMPORT-PRODUCTS-008.md>) | Domain | Một phần tử của mảng là chuỗi | FR-16 |
| [C-009](<import-products/TC-IMPORT-PRODUCTS-009.md>) | Domain | Dòng thiếu trường name | FR-16 |
| [C-010](<import-products/TC-IMPORT-PRODUCTS-010.md>) | Domain | Tên sản phẩm là chuỗi rỗng | FR-16 |
| [C-011](<import-products/TC-IMPORT-PRODUCTS-011.md>) | Domain | Tên sản phẩm là null | FR-16 |
| [C-012](<import-products/TC-IMPORT-PRODUCTS-012.md>) | Domain | Dòng thiếu giá | FR-16 |
| [C-013](<import-products/TC-IMPORT-PRODUCTS-013.md>) | Domain | Giá là null | FR-16 |
| [C-014](<import-products/TC-IMPORT-PRODUCTS-014.md>) | Domain | Giá bằng 0 tại ranh giới | FR-16 |
| [C-015](<import-products/TC-IMPORT-PRODUCTS-015.md>) | Domain | Giá âm ngay dưới ranh giới 0 | FR-16 |
| [C-016](<import-products/TC-IMPORT-PRODUCTS-016.md>) | Domain | Giá là chuỗi không biểu diễn số | FR-16 |
| [C-017](<import-products/TC-IMPORT-PRODUCTS-017.md>) | Domain | Giá là boolean thay vì số | FR-16 |
| [C-018](<import-products/TC-IMPORT-PRODUCTS-018.md>) | Domain | Giá nguyên dương 1 ngay trên ranh giới 0 | FR-16 |
| [C-019](<import-products/TC-IMPORT-PRODUCTS-019.md>) | Domain | Mô tả có dấu phẩy sau khi đã đọc CSV | FR-16 |
| [C-020](<import-products/TC-IMPORT-PRODUCTS-020.md>) | Domain | Giá là mảng thay vì một số | FR-16 |
| [C-021](<import-products/TC-IMPORT-PRODUCTS-021.md>) | Domain | imageUrl là URL thử không rỗng | FR-16 |
| [C-022](<import-products/TC-IMPORT-PRODUCTS-022.md>) | Domain | Dòng nhập dùng danh mục có sẵn khác | FR-15, FR-16 |
| [C-023](<import-products/TC-IMPORT-PRODUCTS-023.md>) | State | Batch nhiều dòng hợp lệ lưu toàn bộ | FR-16 |
| [C-024](<import-products/TC-IMPORT-PRODUCTS-024.md>) | State | Lỗi ở dòng đầu ngăn cả dòng hợp lệ phía sau | FR-16 |
| [C-025](<import-products/TC-IMPORT-PRODUCTS-025.md>) | State | Lỗi ở giữa lô rollback cả dòng trước và sau | FR-16 |
| [C-026](<import-products/TC-IMPORT-PRODUCTS-026.md>) | State | Lỗi ở dòng cuối rollback mọi dòng trước | FR-16 |
| [C-027](<import-products/TC-IMPORT-PRODUCTS-027.md>) | State | Hai dòng sai khác lý do vẫn giữ lô nguyên tử | FR-16 |
| [C-028](<import-products/TC-IMPORT-PRODUCTS-028.md>) | State | Lô lỗi không thay đổi sản phẩm đã có | FR-16 |
| [C-029](<import-products/TC-IMPORT-PRODUCTS-029.md>) | State | Sửa dữ liệu rồi nhập lại sau một lô bị lỗi | FR-16 |
| [C-030](<import-products/TC-IMPORT-PRODUCTS-030.md>) | Security | Nhập sản phẩm thiếu Authorization | FR-12, SEC-02 |
| [C-031](<import-products/TC-IMPORT-PRODUCTS-031.md>) | Security | Bearer JWT sai định dạng | FR-12, SEC-02 |
| [C-032](<import-products/TC-IMPORT-PRODUCTS-032.md>) | Security | Header dùng scheme khác Bearer | FR-12, SEC-02 |
| [C-033](<import-products/TC-IMPORT-PRODUCTS-033.md>) | Security | JWT Admin đã hết hạn | FR-12, SEC-02 |
| [C-034](<import-products/TC-IMPORT-PRODUCTS-034.md>) | Security | JWT hợp lệ của user thường không cấp quyền import | FR-12, SEC-03 |
| [C-035](<import-products/TC-IMPORT-PRODUCTS-035.md>) | Security | Header Bearer không có giá trị token | FR-12, SEC-02 |
| [C-036](<import-products/TC-IMPORT-PRODUCTS-036.md>) | Schema | Báo cáo của lô thành công nêu số dòng thành công và lỗi | FR-16 |
| [C-037](<import-products/TC-IMPORT-PRODUCTS-037.md>) | Schema | Báo cáo lô lỗi nêu số dòng lỗi và nguyên nhân | FR-16 |

## Đối chiếu SEC

| Yêu cầu | Phạm vi kiểm chứng |
| --- | --- |
| SEC-01 | Lưu trữ mật khẩu nằm ngoài API import. |
| SEC-02 | C-030–C-035 kiểm tra Bearer JWT, định dạng và vòng đời xác thực trên fixture Admin/khách. |
| SEC-03 | C-034 dùng user đã xác thực có role thường; các ca thành công kiểm tra actor Admin hợp lệ. Thay đổi catalog là hậu kiểm. |
| SEC-04 | Escape dữ liệu mô tả hoặc URL khi hiển thị cần kiểm tra giao diện riêng. Ca JSON kiểm tra dữ liệu, không chứng minh an toàn DOM. |
| SEC-05 | Rà thao tác truy vấn/ghi catalog ở mã nguồn hoặc lớp truy cập dữ liệu. Không tính đánh giá này vào 37 ca API. |
| SEC-06 | Nằm ở route cập nhật hồ sơ. |
| SEC-07 | Nằm ở OTP đặt lại mật khẩu. |

## Oracle chưa đủ

- §6.3 không quy định status, danh sách khóa JSON của báo cáo hay quy tắc trường dư. Kiểm tra ý nghĩa báo cáo và lưu actual riêng.
- Tệp .csv, header và dấu nháy RFC 4180 thuộc trình đọc CSV phía frontend. Một ca JSON chỉ kiểm tra giá trị đã đọc, không chứng minh parser CSV hoạt động đúng.
- FR-16 yêu cầu tên không rỗng và giá là số dương. Chưa rõ xử lý tên chỉ toàn khoảng trắng, độ dài tên, giá lẻ theo đơn vị tiền, ép kiểu chuỗi số, hay giới hạn kích thước lô.
- Cần làm rõ quan hệ FR-15 và FR-16 cho category_id thiếu/sai/không tồn tại, giới hạn của name, và các kiểu không hợp lệ của description/imageUrl. Không gán pass/fail cho phần oracle thiếu.
- Mảng rỗng có thể trả no-op hoặc từ chối. Chỉ kiểm chứng không phát sinh sản phẩm.
- Path/query không có tham số theo §6.3. Content-Type thiếu/sai, chính sách tải ảnh và việc trùng tên chưa có oracle cho API này.

Các mục này cần làm rõ hoặc chỉ quan sát. Số case bên trên gồm các kỳ vọng có nguồn.
