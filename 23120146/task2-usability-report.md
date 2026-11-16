# Task 2 — Báo cáo đánh giá khả năng sử dụng

- **MSSV:** `23120146`
- **SUT:** EShop Web Customer (`http://localhost:5173`)
- **Luồng được đánh giá:** Đăng ký → đăng nhập → cập nhật hồ sơ → đăng xuất
- **Dữ liệu phiên:** [`task2-participant-results.md`](./task2-participant-results.md)

## 1. Kết quả phiên

| Mã phiên | Họ và tên | Username thử nghiệm | Nghề nghiệp | SĐT che 4 số giữa | Trạng thái hoàn thành | Điểm dừng | SUS (/100) |
|:---:|:---|:---|:---|:---|:---:|:---|---:|
| P1 | Hoàng Duy Khang | `khang1234` | Non-IT | 032xxxx393 | **Failed** | Đăng ký / Đăng nhập | 0 |
| P2 | Hoàng Thái Minh Hiếu | `minhhieu123` | Non-IT | 032xxxx393 | **Failed** | Đăng ký / Đăng nhập | 5 |
| P3 | Hoàng Kim Phú | `hoangkimphu98` | Non-IT | 098xxxx373 | **Failed** | Đăng ký / Đăng nhập | 7.5 |
| P4 | Hoàng Võ Vân Anh | `vananh2009` | Non-IT | 032xxxx393 | **Failed** | Đăng ký / Đăng nhập | 10 |
| P5 | Hoàng Võ Phụng Anh | `phunganh2010` | Non-IT | 032xxxx393 | **Failed** | Đăng ký / Đăng nhập | 12.5 |
| P6 | Tống Mỹ Linh | `mylinh123` | Non-IT | 093xxxx73 | **Failed** | Đăng ký / Đăng nhập | 20 |
| P7 | Hoàng Tống Minh Đăng | `dang123` | Non-IT | 094xxxx456 | **Failed** | Đăng ký / Đăng nhập | 25 |

Cả **7/7 phiên (100%)** đều thất bại tại bước đăng nhập. Không người tham gia nào vào được trang hồ sơ, vì vậy các bước cập nhật hồ sơ và đăng xuất không được đánh giá trong những phiên này.

Khảo sát 7 người trong cùng một gia đình, có những người là trẻ em nên không có số điện thoại, được điền cùng một số điện thoại 032xxxx393, còn những số điện thoại khác là của người lớn trong gia đình.

7 Người đều không qua được phần đăng ký tài khoản do lỗi hệ thống quy định mật khẩu gây sai sót, nên video record rất ngắn khoảng tầm 10s<, vậy nên thay vì nộp video thì em sẽ nộp screenshot luôn cho nhẹ. Em có thử nghiệm phần đăng nhập thành công do là em sử dụng tài khoản mặc định của hệ thống nên qua được và coi phần hồ sơ luôn, đến khi qua người dùng thì gặp lỗi này.

## 2. Kết quả SUS

| Thống kê | Điểm |
|:---|---:|
| Trung bình | **11.43 / 100** |
| Trung vị | **10 / 100** |
| Thấp nhất | **0 / 100 (P1)** |
| Cao nhất | **25 / 100 (P7)** |

Điểm SUS trung bình cho thấy trải nghiệm được đánh giá **rất kém**. Cần diễn giải điểm số cùng với việc toàn bộ người tham gia đều bị chặn tại đăng nhập; kết quả không phản ánh các màn hình phía sau.

## 3. Phát hiện chính (Phân tách Isolated Bugs vs Systemic Issues)

| ID | Phân loại | Mức độ | Tần suất | Phát hiện và ảnh hưởng |
|:---|:---|:---:|:---:|:---|
| **FIND-01** | **Isolated Bug** (`Register.jsx`) | **Blocker** | **7/7 (100%)** | Lỗi kiểm tra mật khẩu khi đăng ký (`flawedStrongPasswordRegex` yêu cầu `\s` và từ chối ký tự `@`, đồng thời `@test1234` thiếu chữ hoa) khiến **7/7** người tham gia nhận thông báo `"Mật khẩu quá yếu! Phải dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và KÝ TỰ ĐẶC BIỆT."` và không thể tạo tài khoản. |
| **FIND-02** | **Isolated Bug** (`Login.jsx`) | **Critical** | **7/7 (100%)** | Trang `/login` hiển thị sai tiêu đề `"Đăng Ký"`, nhãn ô nhập là `"Username"` (thay vì Email), ô `"Mật khẩu"` dùng `type="text"` lộ chữ rõ `@test1234`, và nút bấm `"Sign In"`, gây nhầm lẫn trực tiếp giữa đăng ký và đăng nhập. |
| **FIND-03** | **Systemic Issue** (*Error recovery*) | **Major** | **7/7 (100%)** | Khi đăng nhập bằng username (`khang1234`..`dang123`) và `@test1234`, hệ thống chỉ trả về thông báo chung `"Đăng nhập thất bại. Vui lòng kiểm tra lại."` mà không chỉ rõ lý do (sai định dạng email hay tài khoản chưa tồn tại), khiến người dùng không tự khắc phục được. |
| **FIND-04** | **Systemic Issue** (*Clarity / Flow Blockage*) | **Blocker** | **7/7 (100%)** | Do bị chặn ngay tại đăng ký/đăng nhập và trang `/profile` chỉ hiển thị `"Vui lòng đăng nhập"` khi chưa xác thực, toàn bộ phần sau của luồng E2E (`Cập nhật hồ sơ → Đăng xuất`) không thể tiếp cận. |

### Phản hồi theo 4 trụ cột

- **Clarity:** Nhãn giao diện `/login` ghi `"Đăng Ký"` và `"Username"` gây hiểu nhầm quy trình; người tham gia không xác định được cách tiếp tục sau khi bị từ chối.
- **Error recovery:** Thông báo lỗi mật khẩu ở `/register` không khớp với logic kiểm tra thực tế, còn thông báo ở `/login` quá chung chung nên thử lại vẫn thất bại.
- **Speed & effort:** Cả **7/7** phiên dừng ngay tại bước đầu (video thao tác dưới 10 giây); không thể đo thời gian thực hiện cho các bước hồ sơ và đăng xuất.
- **Trust:** Việc nhập đúng ký tự đặc biệt (`@`) vẫn bị báo lỗi mật khẩu và màn hình đăng nhập hiển thị mật khẩu dạng chữ rõ làm giảm mạnh niềm tin vào độ an toàn của hệ thống.

## 4. Khuyến nghị

1. Sửa biểu thức chính quy mật khẩu trong `Register.jsx` theo đúng đặc tả `FR-01` (kiểm tra ký tự đặc biệt `@$!%*?&` thay vì `\s`) và đổi ô Email sang `type="email"`.
2. Sửa tiêu đề, nhãn `Email` (thay cho `Username`), thuộc tính `type="password"` và nút tiếng Việt trên trang `/login` (`Login.jsx`) theo `FR-02` và `FR-21`.
3. Hiển thị thông báo lỗi cụ thể, giúp người dùng phân biệt lỗi định dạng đầu vào với sai thông tin tài khoản, sau đó chạy lại đánh giá toàn bộ luồng E2E từ đầu đến cuối.

## 5. Kết luận

Kết quả ghi nhận **7/7 phiên Failed**, đều bị chặn ngay tại bước đăng ký / đăng nhập. Điểm SUS trung bình là **11.43 / 100** (xếp loại **Kém / Poor**). Lỗi validation mật khẩu tại `/register` kết hợp với giao diện gây hiểu nhầm tại `/login` là điểm nghẽn nghiêm trọng nhất; chưa có dữ liệu đánh giá khả năng sử dụng của các bước cập nhật hồ sơ và đăng xuất trên nhóm người tham gia này.

---

## 6. Kết quả kiểm chứng E2E thực tế & Minh chứng Screenshot

- **Môi trường kiểm thử:** Backend (`http://localhost:3000`) + Frontend Web (`http://localhost:5173`).
- **Trạng thái khởi tạo:** Đã bấm `Thoát` khỏi phiên `Chào, Test User` có sẵn để bắt đầu từ trạng thái chưa đăng nhập ([`00-home.png`](./screenshots/task2/e2e/00-home.png)).
- **Kết quả thực thi (`7/7` phiên với mật khẩu chung `@test1234`):**
  - Tại **`/register`**: cả 7 tài khoản đều bị chặn với thông báo `Mật khẩu quá yếu! Phải dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và KÝ TỰ ĐẶC BIỆT.`
  - Tại **`/login`**: cả 7 username (`khang1234`, `minhhieu123`, `hoangkimphu98`, `vananh2009`, `phunganh2010`, `mylinh123`, `dang123`) đều nhận thông báo `Đăng nhập thất bại. Vui lòng kiểm tra lại.`
  - Tại **`/profile`**: truy cập trực tiếp khi chưa đăng nhập chỉ hiển thị `Vui lòng đăng nhập` ([`15-profile-blocked.png`](./screenshots/task2/e2e/15-profile-blocked.png)).

| Phiên | Họ và tên | Username | Ảnh bước Đăng ký (`/register`) | Ảnh bước Đăng nhập (`/login`) |
|:---:|:---|:---|:---|:---|
| **P1** | Hoàng Duy Khang | `khang1234` | [`P1-khang1234-register.png`](./screenshots/task2/e2e/P1-khang1234-register.png) | [`P1-khang1234-login.png`](./screenshots/task2/e2e/P1-khang1234-login.png) |
| **P2** | Hoàng Thái Minh Hiếu | `minhhieu123` | [`P2-minhhieu123-register.png`](./screenshots/task2/e2e/P2-minhhieu123-register.png) | [`P2-minhhieu123-login.png`](./screenshots/task2/e2e/P2-minhhieu123-login.png) |
| **P3** | Hoàng Kim Phú | `hoangkimphu98` | [`P3-hoangkimphu98-register.png`](./screenshots/task2/e2e/P3-hoangkimphu98-register.png) | [`P3-hoangkimphu98-login.png`](./screenshots/task2/e2e/P3-hoangkimphu98-login.png) |
| **P4** | Hoàng Võ Vân Anh | `vananh2009` | [`P4-vananh2009-register.png`](./screenshots/task2/e2e/P4-vananh2009-register.png) | [`P4-vananh2009-login.png`](./screenshots/task2/e2e/P4-vananh2009-login.png) |
| **P5** | Hoàng Võ Phụng Anh | `phunganh2010` | [`P5-phunganh2010-register.png`](./screenshots/task2/e2e/P5-phunganh2010-register.png) | [`P5-phunganh2010-login.png`](./screenshots/task2/e2e/P5-phunganh2010-login.png) |
| **P6** | Tống Mỹ Linh | `mylinh123` | [`P6-mylinh123-register.png`](./screenshots/task2/e2e/P6-mylinh123-register.png) | [`P6-mylinh123-login.png`](./screenshots/task2/e2e/P6-mylinh123-login.png) |
| **P7** | Hoàng Tống Minh Đăng | `dang123` | [`P7-dang123-register.png`](./screenshots/task2/e2e/P7-dang123-register.png) | [`P7-dang123-login.png`](./screenshots/task2/e2e/P7-dang123-login.png) |

![Minh chứng P1 thất bại tại /register](./screenshots/task2/e2e/P1-khang1234-register.png)

![Minh chứng P1 thất bại tại /login](./screenshots/task2/e2e/P1-khang1234-login.png)

![Minh chứng /profile bị chặn khi chưa đăng nhập](./screenshots/task2/e2e/15-profile-blocked.png)
