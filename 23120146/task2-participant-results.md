# Task 2 — Kết quả người tham gia (P1–P7)

## Tổng hợp phiên

| Mã phiên | Trạng thái | Điểm dừng | SUS (/100) |
|:---:|:---:|:---|---:|
| P1 | Failed | Không đăng nhập được | 0 |
| P2 | Failed | Không đăng nhập được | 5 |
| P3 | Failed | Không đăng nhập được | 7.5 |
| P4 | Failed | Không đăng nhập được | 10 |
| P5 | Failed | Không đăng nhập được | 12.5 |
| P6 | Failed | Không đăng nhập được | 20 |
| P7 | Failed | Không đăng nhập được | 25 |
| **Trung bình** | **7/7 Failed** | **Cả phiên đều dừng tại đăng nhập** | **11.43** |

## Phản hồi sau phiên

- **P1:** Không tìm được cách hoàn tất đăng nhập; dừng tại trang `/login`, quay về đăng nhập tiêu đề vẫn hiện login.
- **P2:** Bị kẹt ở bước đăng nhập và không thể tiếp tục nhiệm vụ.
- **P3:** Không đăng nhập thành công; không vào được trang hồ sơ.
- **P4:** Dừng ở màn hình đăng nhập vì không biết cần làm gì tiếp theo.
- **P5:** Không vượt qua bước đăng nhập nên không thể hoàn thành luồng.
- **P6:** Thử lại đăng nhập nhưng vẫn không vào được tài khoản.
- **P7:** Kết thúc phiên tại trang đăng nhập; chưa thực hiện được các bước sau.

## Chi tiết câu trả lời SUS

| Phiên | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | SUS |
|:---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| P1 | 1 | 5 | 1 | 5 | 1 | 5 | 1 | 5 | 1 | 5 | **0** |
| P2 | 1 | 5 | 1 | 4 | 1 | 5 | 2 | 5 | 1 | 5 | **5** |
| P3 | 1 | 5 | 2 | 5 | 1 | 5 | 1 | 4 | 2 | 5 | **7.5** |
| P4 | 2 | 5 | 1 | 4 | 1 | 5 | 2 | 4 | 1 | 5 | **10** |
| P5 | 2 | 4 | 2 | 5 | 1 | 5 | 2 | 4 | 1 | 5 | **12.5** |
| P6 | 2 | 4 | 2 | 4 | 2 | 5 | 2 | 5 | 2 | 4 | **20** |
| P7 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 4 | **25** |

Điểm SUS tính theo công thức chuẩn: tổng `(Q lẻ − 1)` cộng tổng `(5 − Q chẵn)`, nhân `2.5`. Điểm trung bình **11.43/100**, cho thấy mức đánh giá rất thấp.

---

## Kết quả kiểm chứng E2E thực tế trên SUT (`P1`–`P7`)

- **Môi trường kiểm thử:** EShop Web Customer (`http://localhost:5173`) + Backend API (`http://localhost:3000`).
- **Trạng thái khởi tạo:** Khi mở trang chủ có sẵn phiên đăng nhập `Chào, Test User`; đã bấm `Thoát` để chạy luồng E2E sạch từ trạng thái chưa đăng nhập ([`00-home.png`](./screenshots/task2/e2e/00-home.png)).
- **Dữ liệu đầu vào kiểm chứng:** Mỗi người tham gia nhập username tương ứng cùng mật khẩu chung `@test1234`.

| Mã phiên | Họ và tên | Username thử nghiệm | Mật khẩu | Kết quả `/register` | Kết quả `/login` | Kết quả `/profile` | Ảnh minh chứng |
|:---:|:---|:---|:---|:---|:---|:---|:---|
| **P1** | Hoàng Duy Khang | `khang1234` | `@test1234` | **Thất bại** — `Mật khẩu quá yếu! Phải dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và KÝ TỰ ĐẶC BIỆT.` | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P1-register`](./screenshots/task2/e2e/P1-khang1234-register.png) · [`P1-login`](./screenshots/task2/e2e/P1-khang1234-login.png) |
| **P2** | Hoàng Thái Minh Hiếu | `minhhieu123` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P2-register`](./screenshots/task2/e2e/P2-minhhieu123-register.png) · [`P2-login`](./screenshots/task2/e2e/P2-minhhieu123-login.png) |
| **P3** | Hoàng Kim Phú | `hoangkimphu98` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P3-register`](./screenshots/task2/e2e/P3-hoangkimphu98-register.png) · [`P3-login`](./screenshots/task2/e2e/P3-hoangkimphu98-login.png) |
| **P4** | Hoàng Võ Vân Anh | `vananh2009` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P4-register`](./screenshots/task2/e2e/P4-vananh2009-register.png) · [`P4-login`](./screenshots/task2/e2e/P4-vananh2009-login.png) |
| **P5** | Hoàng Võ Phụng Anh | `phunganh2010` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P5-register`](./screenshots/task2/e2e/P5-phunganh2010-register.png) · [`P5-login`](./screenshots/task2/e2e/P5-phunganh2010-login.png) |
| **P6** | Tống Mỹ Linh | `mylinh123` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P6-register`](./screenshots/task2/e2e/P6-mylinh123-register.png) · [`P6-login`](./screenshots/task2/e2e/P6-mylinh123-login.png) |
| **P7** | Hoàng Tống Minh Đăng | `dang123` | `@test1234` | **Thất bại** — cùng thông báo lỗi mật khẩu | **Thất bại** — `Đăng nhập thất bại. Vui lòng kiểm tra lại.` | **Bị chặn** (`Vui lòng đăng nhập`) | [`P7-register`](./screenshots/task2/e2e/P7-dang123-register.png) · [`P7-login`](./screenshots/task2/e2e/P7-dang123-login.png) |

- **Kiểm tra truy cập trực tiếp `/profile` khi chưa đăng nhập:** Hệ thống chỉ hiển thị `Vui lòng đăng nhập` ([`15-profile-blocked.png`](./screenshots/task2/e2e/15-profile-blocked.png)), xác nhận các bước cập nhật hồ sơ và đăng xuất không thể thực hiện nếu không vượt qua được đăng ký/đăng nhập.
