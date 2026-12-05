# API-A · POST /api/login

Bản sinh bởi AI · 35 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-A-cases.json) · [Ma trận coverage](AI-A-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-a-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

## Hợp đồng HTTP

| Thành phần | Nội dung |
| --- | --- |
| Endpoint | `POST /api/login` trên base URL của môi trường thử nghiệm. |
| Path và query | §1.2 không mô tả tham số path hoặc query. |
| Body | JSON gồm `email` và `password`. Cả hai là chuỗi trong ví dụ hợp đồng và là dữ liệu người dùng nhập theo FR-02. |
| Header | Dùng `Content-Type: application/json` cho request JSON. Đây là endpoint cấp JWT và §1.2 không đặt JWT làm tiền điều kiện cho đăng nhập. `X-Student-Id` là yêu cầu khi chạy bài kiểm thử theo đề §6.4. |
| Tiền điều kiện luồng thành công | Có tài khoản thử với email đã đăng ký, mật khẩu hợp lệ và tài khoản không trong thời gian khóa. Giữ giá trị fixture ngoài tài liệu nộp. |
| Response thành công | HTTP `200 OK` có `token` là chuỗi JWT và có thông tin `user`. JWT được dùng qua `Authorization: Bearer <token>` ở request cần xác thực. |
| Response lỗi | FR-02 yêu cầu thông báo lỗi phù hợp và hạn chế tiết lộ chi tiết nguyên nhân. §1.2 chưa mô tả status, schema hay chuỗi thông báo cho từng trường hợp lỗi. |

[API specification §1.2 và §2.1](../../../api_specification.md) · [README FR-02](../../../README.md) · [Đề §6.4 và §11](<../../2026.HW06.API Testing_En.pdf>) · [Phạm vi đã chốt](../scope.md)

## Quy tắc làm oracle

| Thao tác hoặc điều kiện | Kết quả cần đối chiếu |
| --- | --- |
| Đăng nhập đúng khi tài khoản chưa bị khóa | Thành công, trả JWT và thông tin người dùng. Có thể dùng `GET /api/users/me` làm request phụ để xác nhận JWT thuộc về tài khoản thử. |
| Một lần đăng nhập sai với tài khoản thử | Bộ đếm sai tăng đúng một đơn vị theo FR-02. Nếu bộ đếm không được trả qua API, bằng chứng hộp đen chỉ cho thấy hành vi tại các mốc khóa quan sát được. |
| Ba lần đăng nhập sai liên tiếp | Tài khoản bị khóa tạm thời trong 30 giây ở môi trường demo. Trong thời gian khóa, đăng nhập với thông tin đúng vẫn bị từ chối. |
| Thời gian khóa đã hết | Với thông tin đúng và không có thay đổi khác trên tài khoản, đăng nhập lại được. Đây là hệ quả của yêu cầu khóa tạm thời. |

Các lượt sau dùng API spec §1.2 cho hợp đồng HTTP và README FR-02 cho nghiệp vụ. SEC-01 liên quan đến lưu trữ mật khẩu và SEC-05 liên quan đến cách truy vấn dữ liệu, nên lưu nguồn kiểm chứng ở đúng tầng. SEC-02 làm căn cứ cho việc dùng JWT ở request phụ cần xác thực. Chi tiết `type="email"` của FR-02 thuộc giao diện. [API specification](../../../api_specification.md) · [README FR-02 và SEC-01–07](../../../README.md)

## Ghi chú từ lượt Contract

| Chủ đề | Chi tiết cần xác nhận |
| --- | --- |
| Phân hoạch đầu vào | Chưa có hợp đồng đầy đủ về email/mật khẩu thiếu hoặc rỗng, giới hạn độ dài, cách xử lý chữ hoa/thường, khoảng trắng hay trường JSON dư. Quy tắc độ mạnh ở FR-01 áp dụng khi đăng ký. |
| Mã lỗi và schema | Chưa có mã HTTP, shape response hoặc nội dung cụ thể cho body sai, email không tồn tại, mật khẩu sai và tài khoản khóa. Chưa có danh sách trường, kiểu con hay quy tắc trường dư của `user`. |
| Vòng đời khóa | FR-02 cho biết ngưỡng và thời gian khóa. Cần ghi giả định cho trường hợp request sai trong lúc bị khóa, thời điểm làm mới bộ đếm sau khi hết khóa và dung sai đo ở mốc 30 giây. |
| JWT | §1.2 yêu cầu JWT. Claims bắt buộc, thời hạn và quy tắc chi tiết của payload chưa được mô tả ở mục này. |

## Coverage

- **domain** · 18 case · `email-registered-password-match`, `email-unregistered`, `password-mismatch`, `email-missing`, `password-missing`, `email-null`, `password-null`, `email-empty`, `password-empty`, `email-number`, `password-number`, `email-object`, `password-array`, `email-malformed`, `password-boolean`, `email-array`, `password-object`, `body-array`
- **state** · 10 case · `one-failure`, `below-threshold`, `lock-on-third-failure`, `lock-until-near-end`, `reopen-after-window`, `lock-is-account-scoped`, `success-breaks-streak`, `new-lock-cycle`, `lock-shared-between-clients`, `failed-counters-separated`
- **security** · 6 case · `issued-jwt-for-profile`, `profile-no-header`, `profile-bearer-without-credential`, `profile-expired-session`, `jwt-identity-per-account`, `error-does-not-disclose-cause`
- **schema** · 1 case · `success-json-token-user`

## Test case

Mở từng tệp TC theo [mẫu test case](test-case-template.md). Cột ID nguồn dùng để đối chiếu JSON gốc và nhật ký.

| Test case | ID nguồn | Hành vi cần kiểm tra |
| --- | --- | --- |
| [TC-LOGIN-001](<login/TC-LOGIN-001.md>) | `A-001` | Email đã đăng ký và mật khẩu đúng |
| [TC-LOGIN-002](<login/TC-LOGIN-002.md>) | `A-002` | Email hợp lệ nhưng chưa đăng ký |
| [TC-LOGIN-003](<login/TC-LOGIN-003.md>) | `A-003` | Mật khẩu khác mật khẩu của tài khoản |
| [TC-LOGIN-004](<login/TC-LOGIN-004.md>) | `A-004` | Body thiếu email |
| [TC-LOGIN-005](<login/TC-LOGIN-005.md>) | `A-005` | Body thiếu password |
| [TC-LOGIN-006](<login/TC-LOGIN-006.md>) | `A-006` | Email là null |
| [TC-LOGIN-007](<login/TC-LOGIN-007.md>) | `A-007` | Password là null |
| [TC-LOGIN-008](<login/TC-LOGIN-008.md>) | `A-008` | Email là chuỗi rỗng |
| [TC-LOGIN-009](<login/TC-LOGIN-009.md>) | `A-009` | Password là chuỗi rỗng |
| [TC-LOGIN-010](<login/TC-LOGIN-010.md>) | `A-010` | Email là số |
| [TC-LOGIN-011](<login/TC-LOGIN-011.md>) | `A-011` | Password là số |
| [TC-LOGIN-012](<login/TC-LOGIN-012.md>) | `A-012` | Email là object |
| [TC-LOGIN-013](<login/TC-LOGIN-013.md>) | `A-013` | Password là mảng |
| [TC-LOGIN-014](<login/TC-LOGIN-014.md>) | `A-014` | Chuỗi email thiếu tên miền |
| [TC-LOGIN-015](<login/TC-LOGIN-015.md>) | `A-015` | Password là boolean |
| [TC-LOGIN-016](<login/TC-LOGIN-016.md>) | `A-016` | Email là mảng |
| [TC-LOGIN-017](<login/TC-LOGIN-017.md>) | `A-017` | Password là object |
| [TC-LOGIN-018](<login/TC-LOGIN-018.md>) | `A-018` | Body là mảng thay vì object đăng nhập |
| [TC-LOGIN-019](<login/TC-LOGIN-019.md>) | `A-019` | Đăng nhập đúng sau một lần sai |
| [TC-LOGIN-020](<login/TC-LOGIN-020.md>) | `A-020` | Lần đúng ngay sau hai lần sai |
| [TC-LOGIN-021](<login/TC-LOGIN-021.md>) | `A-021` | Khóa ngay sau lần sai thứ ba |
| [TC-LOGIN-022](<login/TC-LOGIN-022.md>) | `A-022` | Khóa vẫn còn gần cuối cửa sổ 30 giây |
| [TC-LOGIN-023](<login/TC-LOGIN-023.md>) | `A-023` | Đăng nhập sau khi hết 30 giây |
| [TC-LOGIN-024](<login/TC-LOGIN-024.md>) | `A-024` | Tài khoản khác vẫn dùng được khi U bị khóa |
| [TC-LOGIN-025](<login/TC-LOGIN-025.md>) | `A-025` | Lần thành công ngắt chuỗi sai liên tiếp |
| [TC-LOGIN-026](<login/TC-LOGIN-026.md>) | `A-026` | Tài khoản khóa lại ở chu kỳ mới sau khi mở |
| [TC-LOGIN-027](<login/TC-LOGIN-027.md>) | `A-027` | Khóa theo tài khoản qua hai client |
| [TC-LOGIN-028](<login/TC-LOGIN-028.md>) | `A-028` | Lần sai của U không tích lũy vào bộ đếm V |
| [TC-LOGIN-029](<login/TC-LOGIN-029.md>) | `A-029` | JWT mới cấp được chấp nhận cho hồ sơ tài khoản |
| [TC-LOGIN-030](<login/TC-LOGIN-030.md>) | `A-030` | JWT cấp khi đăng nhập chưa được gửi qua header |
| [TC-LOGIN-031](<login/TC-LOGIN-031.md>) | `A-031` | Header Bearer không có token |
| [TC-LOGIN-032](<login/TC-LOGIN-032.md>) | `A-032` | JWT đăng nhập đã hết hạn |
| [TC-LOGIN-033](<login/TC-LOGIN-033.md>) | `A-033` | Hai JWT khác tài khoản xác định đúng hai chủ thể |
| [TC-LOGIN-034](<login/TC-LOGIN-034.md>) | `A-034` | Phản hồi lỗi hạn chế tiết lộ thông tin tài khoản |
| [TC-LOGIN-035](<login/TC-LOGIN-035.md>) | `A-035` | Schema phản hồi thành công được công bố |

## Điểm cần làm rõ

- API spec §1.2 chưa quy định status, schema lỗi hoặc chi tiết nội dung user và trường dư. Chỉ kiểm tra các trường thành công đã mô tả.
- FR-02 nêu định dạng email ở giao diện. Ca API email sai cú pháp chỉ xác minh thông tin đó không tạo được phiên cho fixture. Quy tắc trim và không phân biệt hoa thường cần nguồn riêng.
- FR-01 quy định độ mạnh khi đăng ký. API login chưa có oracle về giới hạn độ dài/mật khẩu ở tầng API.
- FR-02 chưa mô tả hiệu ứng lần sai trong lúc đang khóa, thời hạn JWT mặc định hoặc dung sai ở đúng mốc 30 giây. Các ca timing chọn điểm cách mốc và dùng đồng hồ đơn điệu.
- API spec chưa mô tả xử lý header Content-Type thiếu/sai hoặc query và trường JSON dư. Giữ các trường hợp này ở danh sách thăm dò.
