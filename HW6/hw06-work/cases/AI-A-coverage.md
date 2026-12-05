# Coverage sinh test · API-A

`POST /api/login` · **35 case AI**. Mục tiêu ≥35/API đã đạt ở mức thiết kế.

[Bộ case](AI-A-generated.md#test-case) · [JSON gốc](raw/AI-A-cases.json) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-a-generation.md)

| Lượt | ID case | Số case | Nội dung rà |
| --- | --- | ---: | --- |
| Contract | — | — | Rà lại Contract đã lưu tại 724384b với §1.2, FR-02. Tách thành công HTTP khỏi mã lỗi chưa công bố. |
| Domain | A-001–A-018 | 18 | Chia email/password theo thông tin đã biết, thiếu/rỗng/null/kiểu khác và body không phải object. Chỉ assert việc xác thực. |
| State | A-019–A-028 | 10 | Duyệt chuỗi sai 1/2/3 lần, cửa sổ 30 giây, cách ly tài khoản, tính liên tiếp, lần khóa tiếp theo và cùng tài khoản qua nhiều client. |
| Security | A-029–A-034 | 6 | Kiểm tra an toàn việc cấp/dùng JWT trên fixture, yêu cầu Bearer của hồ sơ và giới hạn tiết lộ chi tiết lỗi. |
| Schema | A-035 | 1 | Gộp các thuộc tính token/user được mô tả vào một case contract thành công. Ghi riêng các phần chưa mô tả. |
| Coverage | Tổng | 35 | Đếm case có oracle, rà lớp email/password và chuỗi trạng thái, kiểm tra trùng ID và trùng kịch bản. |

## Truy vết mục tiêu

| Case | Kỹ thuật | Phân hoạch hoặc mục tiêu | Oracle |
| --- | --- | --- | --- |
| [A-001](<login/TC-LOGIN-001.md>) | Domain | Email đã đăng ký và mật khẩu đúng | FR-02 |
| [A-002](<login/TC-LOGIN-002.md>) | Domain | Email hợp lệ nhưng chưa đăng ký | FR-02 |
| [A-003](<login/TC-LOGIN-003.md>) | Domain | Mật khẩu khác mật khẩu của tài khoản | FR-02 |
| [A-004](<login/TC-LOGIN-004.md>) | Domain | Body thiếu email | FR-02 |
| [A-005](<login/TC-LOGIN-005.md>) | Domain | Body thiếu password | FR-02 |
| [A-006](<login/TC-LOGIN-006.md>) | Domain | Email là null | FR-02 |
| [A-007](<login/TC-LOGIN-007.md>) | Domain | Password là null | FR-02 |
| [A-008](<login/TC-LOGIN-008.md>) | Domain | Email là chuỗi rỗng | FR-02 |
| [A-009](<login/TC-LOGIN-009.md>) | Domain | Password là chuỗi rỗng | FR-02 |
| [A-010](<login/TC-LOGIN-010.md>) | Domain | Email là số | FR-02 |
| [A-011](<login/TC-LOGIN-011.md>) | Domain | Password là số | FR-02 |
| [A-012](<login/TC-LOGIN-012.md>) | Domain | Email là object | FR-02 |
| [A-013](<login/TC-LOGIN-013.md>) | Domain | Password là mảng | FR-02 |
| [A-014](<login/TC-LOGIN-014.md>) | Domain | Chuỗi email thiếu tên miền | FR-02 |
| [A-015](<login/TC-LOGIN-015.md>) | Domain | Password là boolean | FR-02 |
| [A-016](<login/TC-LOGIN-016.md>) | Domain | Email là mảng | FR-02 |
| [A-017](<login/TC-LOGIN-017.md>) | Domain | Password là object | FR-02 |
| [A-018](<login/TC-LOGIN-018.md>) | Domain | Body là mảng thay vì object đăng nhập | FR-02 |
| [A-019](<login/TC-LOGIN-019.md>) | State | Đăng nhập đúng sau một lần sai | FR-02 |
| [A-020](<login/TC-LOGIN-020.md>) | State | Lần đúng ngay sau hai lần sai | FR-02 |
| [A-021](<login/TC-LOGIN-021.md>) | State | Khóa ngay sau lần sai thứ ba | FR-02 |
| [A-022](<login/TC-LOGIN-022.md>) | State | Khóa vẫn còn gần cuối cửa sổ 30 giây | FR-02 |
| [A-023](<login/TC-LOGIN-023.md>) | State | Đăng nhập sau khi hết 30 giây | FR-02 |
| [A-024](<login/TC-LOGIN-024.md>) | State | Tài khoản khác vẫn dùng được khi U bị khóa | FR-02 |
| [A-025](<login/TC-LOGIN-025.md>) | State | Lần thành công ngắt chuỗi sai liên tiếp | FR-02 |
| [A-026](<login/TC-LOGIN-026.md>) | State | Tài khoản khóa lại ở chu kỳ mới sau khi mở | FR-02 |
| [A-027](<login/TC-LOGIN-027.md>) | State | Khóa theo tài khoản qua hai client | FR-02 |
| [A-028](<login/TC-LOGIN-028.md>) | State | Lần sai của U không tích lũy vào bộ đếm V | FR-02 |
| [A-029](<login/TC-LOGIN-029.md>) | Security | JWT mới cấp được chấp nhận cho hồ sơ tài khoản | FR-02, SEC-02 |
| [A-030](<login/TC-LOGIN-030.md>) | Security | JWT cấp khi đăng nhập chưa được gửi qua header | FR-02, SEC-02 |
| [A-031](<login/TC-LOGIN-031.md>) | Security | Header Bearer không có token | FR-02, SEC-02 |
| [A-032](<login/TC-LOGIN-032.md>) | Security | JWT đăng nhập đã hết hạn | FR-02, SEC-02 |
| [A-033](<login/TC-LOGIN-033.md>) | Security | Hai JWT khác tài khoản xác định đúng hai chủ thể | FR-02, SEC-02 |
| [A-034](<login/TC-LOGIN-034.md>) | Security | Phản hồi lỗi hạn chế tiết lộ thông tin tài khoản | FR-02 |
| [A-035](<login/TC-LOGIN-035.md>) | Schema | Schema phản hồi thành công được công bố | FR-02 |

## Đối chiếu SEC

| Yêu cầu | Phạm vi kiểm chứng |
| --- | --- |
| SEC-01 | Đối chiếu chính sách lưu mật khẩu ở tầng lưu trữ trên fixture; response đăng nhập không chứng minh cách lưu. Không tính vào 35 ca. |
| SEC-02 | A-029–A-033 kiểm tra JWT vừa cấp, Authorization và định danh trên endpoint hồ sơ bổ trợ. |
| SEC-03 | Quyền Admin được kiểm tra trực tiếp ở API-C. |
| SEC-04 | Kiểm chứng ở giao diện render dữ liệu; API-A không có oracle DOM. |
| SEC-05 | Rà cách tham số hóa truy vấn đăng nhập theo mã nguồn. Không cần dữ liệu khai thác và không suy ra từ response đơn lẻ. |
| SEC-06 | Nằm ở cập nhật hồ sơ. |
| SEC-07 | Nằm ở vòng đời OTP đặt lại mật khẩu. |

## Oracle chưa đủ

- API spec §1.2 chưa quy định status, schema lỗi hoặc chi tiết nội dung user và trường dư. Chỉ kiểm tra các trường thành công đã mô tả.
- FR-02 nêu định dạng email ở giao diện. Ca API email sai cú pháp chỉ xác minh thông tin đó không tạo được phiên cho fixture. Quy tắc trim và không phân biệt hoa thường cần nguồn riêng.
- FR-01 quy định độ mạnh khi đăng ký. API login chưa có oracle về giới hạn độ dài/mật khẩu ở tầng API.
- FR-02 chưa mô tả hiệu ứng lần sai trong lúc đang khóa, thời hạn JWT mặc định hoặc dung sai ở đúng mốc 30 giây. Các ca timing chọn điểm cách mốc và dùng đồng hồ đơn điệu.
- API spec chưa mô tả xử lý header Content-Type thiếu/sai hoặc query và trường JSON dư. Giữ các trường hợp này ở danh sách thăm dò.

Các mục này cần làm rõ hoặc chỉ quan sát. Số case bên trên gồm các kỳ vọng có nguồn.
