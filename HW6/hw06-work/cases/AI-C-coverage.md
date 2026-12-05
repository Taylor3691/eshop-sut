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
| C-001 | Domain | Mảng một dòng hợp lệ với imageUrl rỗng | FR-16 |
| C-002 | Domain | JSON thiếu trường products | FR-16 |
| C-003 | Domain | Trường products là null | FR-16 |
| C-004 | Domain | Trường products là object thay vì mảng | FR-16 |
| C-005 | Domain | Trường products là chuỗi | FR-16 |
| C-006 | Domain | Mảng products rỗng | FR-16 |
| C-007 | Domain | Một phần tử của mảng là null | FR-16 |
| C-008 | Domain | Một phần tử của mảng là chuỗi | FR-16 |
| C-009 | Domain | Dòng thiếu trường name | FR-16 |
| C-010 | Domain | Tên sản phẩm là chuỗi rỗng | FR-16 |
| C-011 | Domain | Tên sản phẩm là null | FR-16 |
| C-012 | Domain | Dòng thiếu giá | FR-16 |
| C-013 | Domain | Giá là null | FR-16 |
| C-014 | Domain | Giá bằng 0 tại ranh giới | FR-16 |
| C-015 | Domain | Giá âm ngay dưới ranh giới 0 | FR-16 |
| C-016 | Domain | Giá là chuỗi không biểu diễn số | FR-16 |
| C-017 | Domain | Giá là boolean thay vì số | FR-16 |
| C-018 | Domain | Giá nguyên dương 1 ngay trên ranh giới 0 | FR-16 |
| C-019 | Domain | Mô tả có dấu phẩy sau khi đã đọc CSV | FR-16 |
| C-020 | Domain | Giá là mảng thay vì một số | FR-16 |
| C-021 | Domain | imageUrl là URL thử không rỗng | FR-16 |
| C-022 | Domain | Dòng nhập dùng danh mục có sẵn khác | FR-15, FR-16 |
| C-023 | State | Batch nhiều dòng hợp lệ lưu toàn bộ | FR-16 |
| C-024 | State | Lỗi ở dòng đầu ngăn cả dòng hợp lệ phía sau | FR-16 |
| C-025 | State | Lỗi ở giữa lô rollback cả dòng trước và sau | FR-16 |
| C-026 | State | Lỗi ở dòng cuối rollback mọi dòng trước | FR-16 |
| C-027 | State | Hai dòng sai khác lý do vẫn giữ lô nguyên tử | FR-16 |
| C-028 | State | Lô lỗi không thay đổi sản phẩm đã có | FR-16 |
| C-029 | State | Sửa dữ liệu rồi nhập lại sau một lô bị lỗi | FR-16 |
| C-030 | Security | Nhập sản phẩm thiếu Authorization | FR-12, SEC-02 |
| C-031 | Security | Bearer JWT sai định dạng | FR-12, SEC-02 |
| C-032 | Security | Header dùng scheme khác Bearer | FR-12, SEC-02 |
| C-033 | Security | JWT Admin đã hết hạn | FR-12, SEC-02 |
| C-034 | Security | JWT hợp lệ của user thường không cấp quyền import | FR-12, SEC-03 |
| C-035 | Security | Header Bearer không có giá trị token | FR-12, SEC-02 |
| C-036 | Schema | Báo cáo của lô thành công nêu số dòng thành công và lỗi | FR-16 |
| C-037 | Schema | Báo cáo lô lỗi nêu số dòng lỗi và nguyên nhân | FR-16 |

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
