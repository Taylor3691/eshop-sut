# Báo Cáo Lỗi Tổng Hợp HW04 — EShop Web Automation (12 Bugs)

- **Sinh viên thực hiện:** Hoàng Ngọc (`23120146`)
- **Phạm vi kiểm thử:** `FR-02` (Login & Account Lockout), `FR-08` (Checkout), `FR-13` (Admin Dashboard)
- **Môi trường thực thi:** EShop SUT (`localhost:3000`, `localhost:5173`, `localhost:5174`) — Playwright Multi-browser (**Chromium, Firefox, WebKit**)
- **Trang GitHub Issues (`[HW04]`):** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW04%5D
- **Tổng số Bug thật báo cáo:** **12 Bugs** (`#313` → `#324`), tương ứng **14 ca Fail nhất quán** trên tổng 45 test cases tự động hóa (**41 lượt Fail / 135 lượt chạy** trên 3 trình duyệt; 0 lỗi script/flaky).

![GitHub Issues Overview (HW04)](screenshots/github-issues/00-github-issues-overview.png)

---

## 1. Bảng tổng hợp 12 Bugs đã ghi nhận (`#313` → `#324`)

| Bug ID | Feature | Tiêu đề ngắn gọn | Mức độ | Failing TC(s) | Oracle Ref | GitHub Issue |
| :--- | :---: | :--- | :---: | :--- | :---: | :--- |
| `BUG-HW04-FR02-01` | `FR-02` | Ô nhập Email dùng `type="text"` thay vì `type="email"`, bỏ qua HTML5 email validation | **Medium** | `TC-FR02-06`, `TC-FR02-07` | `FR-02` | [#313](https://github.com/Taylor3691/eshop-sut/issues/313) |
| `BUG-HW04-FR02-02` | `FR-02` | Ô nhập Mật khẩu dùng `type="text"` thay vì `type="password"`, làm lộ mật khẩu | **High** | `TC-FR02-08` | `FR-02`, `FR-22` | [#314](https://github.com/Taylor3691/eshop-sut/issues/314) |
| `BUG-HW04-FR02-03` | `FR-02` | Trang `/login` hiển thị sai tiêu đề `"Đăng Ký"` và nút `"Sign In"` | **Low** | `TC-FR02-09` | `FR-02`, `FR-21` | [#315](https://github.com/Taylor3691/eshop-sut/issues/315) |
| `BUG-HW04-FR02-04` | `FR-02` | API `POST /api/login` rò rỉ mật khẩu plaintext trong `user.password` | **Critical** | `TC-FR02-10` | `FR-02`, `SEC-01` | [#316](https://github.com/Taylor3691/eshop-sut/issues/316) |
| `BUG-HW04-FR02-05` | `FR-02` | Tài khoản bị khóa sớm ngay sau 2 lần sai thay vì ngưỡng ≥ 3 lần | **High** | `TC-FR02-11` | `FR-02` | [#317](https://github.com/Taylor3691/eshop-sut/issues/317) |
| `BUG-HW04-FR02-06` | `FR-02` | Giao diện `/login` không hiển thị thông báo khóa tài khoản khi bị lockout | **Medium** | `TC-FR02-15` | `FR-02` | [#318](https://github.com/Taylor3691/eshop-sut/issues/318) |
| `BUG-HW04-FR08-01` | `FR-08` | Ô Tổng tiền thanh toán trên Checkout cho phép chỉnh sửa trực tiếp | **High** | `TC-FR08-06` | `FR-08` | [#319](https://github.com/Taylor3691/eshop-sut/issues/319) |
| `BUG-HW04-FR08-02` | `FR-08` | Giỏ hàng không được xóa sau khi đặt hàng thanh toán thành công | **High** | `TC-FR08-07` | `FR-08` | [#320](https://github.com/Taylor3691/eshop-sut/issues/320) |
| `BUG-HW04-FR08-03` | `FR-08` | Backend `POST /api/checkout` tin tưởng `total_amount` giả mạo (`1 ₫`) từ client | **Critical** | `TC-FR08-08` | `FR-08`, `SEC-07` | [#321](https://github.com/Taylor3691/eshop-sut/issues/321) |
| `BUG-HW04-FR08-04` | `FR-08` | API `POST /api/checkout` chấp nhận `total_amount` âm (`-50000`) thay vì `400` | **Critical** | `TC-FR08-14` | `FR-08` | [#322](https://github.com/Taylor3691/eshop-sut/issues/322) |
| `BUG-HW04-FR13-01` | `FR-13` | Dashboard Admin nhân đôi (`× 2`) tổng doanh thu các đơn `delivered` | **High** | `TC-FR13-04`, `TC-FR13-11` | `FR-13` | [#323](https://github.com/Taylor3691/eshop-sut/issues/323) |
| `BUG-HW04-FR13-02` | `FR-13` | Broken Access Control: `GET /api/admin/orders` chấp nhận JWT của customer thường | **Critical** | `TC-FR13-14` | `FR-12`, `FR-13`, `SEC-03` | [#324](https://github.com/Taylor3691/eshop-sut/issues/324) |

---

## 2. Chi tiết từng Bug & Bằng chứng GitHub Issues

### Nhóm 1 — FR-02: Login and Account Lockout (6 Bugs)

#### `BUG-HW04-FR02-01` — Ô nhập Email dùng `type="text"` thay vì `type="email"` ([#313](https://github.com/Taylor3691/eshop-sut/issues/313))
- **Mức độ:** Medium | **Failing TCs:** `TC-FR02-06`, `TC-FR02-07` (Chromium, Firefox, WebKit)
- **Tái hiện:** Mở `http://localhost:5173/login`, kiểm tra thuộc tính `type` của ô nhập email và nhập `invalid-email-format`.
- **Mong đợi (`FR-02`):** Ô email dùng `type="email"`, trình duyệt từ chối chuỗi sai định dạng qua HTML5 validation (`checkValidity() === false`).
- **Thực tế:** `Login.jsx` đặt `type="text"`, `checkValidity()` trả `true` cho chuỗi không phải email.
- **Ảnh chụp GitHub Issue:** ![Issue #313](screenshots/github-issues/issue-313-BUG-HW04-FR02-01.png)

#### `BUG-HW04-FR02-02` — Ô nhập Mật khẩu dùng `type="text"` làm lộ mật khẩu ([#314](https://github.com/Taylor3691/eshop-sut/issues/314))
- **Mức độ:** High | **Failing TC:** `TC-FR02-08` (Chromium, Firefox, WebKit)
- **Tái hiện:** Mở `http://localhost:5173/login`, kiểm tra `type` của ô Mật khẩu.
- **Mong đợi (`FR-02`, `FR-22`):** Ô mật khẩu phải dùng `type="password"` để che ký tự.
- **Thực tế:** `Login.jsx` đặt `type="text"`, lộ toàn bộ mật khẩu trên màn hình.
- **Ảnh chụp GitHub Issue:** ![Issue #314](screenshots/github-issues/issue-314-BUG-HW04-FR02-02.png)

#### `BUG-HW04-FR02-03` — Trang Đăng nhập hiển thị sai tiêu đề `"Đăng Ký"` ([#315](https://github.com/Taylor3691/eshop-sut/issues/315))
- **Mức độ:** Low | **Failing TC:** `TC-FR02-09` (Chromium, Firefox, WebKit)
- **Tái hiện:** Mở `http://localhost:5173/login` và quan sát thẻ `<h2>` cùng nút submit.
- **Mong đợi (`FR-21`):** Tiêu đề hiển thị `"Đăng nhập"`, nhất quán tiếng Việt.
- **Thực tế:** Hiển thị `"Đăng Ký"` và nút `"Sign In"`.
- **Ảnh chụp GitHub Issue:** ![Issue #315](screenshots/github-issues/issue-315-BUG-HW04-FR02-03.png)

#### `BUG-HW04-FR02-04` — API `POST /api/login` rò rỉ mật khẩu plaintext ([#316](https://github.com/Taylor3691/eshop-sut/issues/316))
- **Mức độ:** Critical | **Failing TC:** `TC-FR02-10` (Chromium, Firefox, WebKit)
- **Tái hiện:** Gọi `POST /api/login` với `test@eshop.com` / `Test1234!` và kiểm tra `body.user.password`.
- **Mong đợi (`FR-02`, `SEC-01`):** Response không được chứa trường `password`.
- **Thực tế:** Response trả về nguyên văn `body.user.password: "Test1234!"`.
- **Ảnh chụp GitHub Issue:** ![Issue #316](screenshots/github-issues/issue-316-BUG-HW04-FR02-04.png)

#### `BUG-HW04-FR02-05` — Tài khoản bị khóa sớm ngay sau 2 lần sai ([#317](https://github.com/Taylor3691/eshop-sut/issues/317))
- **Mức độ:** High | **Failing TC:** `TC-FR02-11` (Chromium, Firefox, WebKit)
- **Tái hiện:** Tạo user mới, nhập sai mật khẩu liên tiếp 2 lần trên `/login`, sau đó nhập đúng mật khẩu ở lần thứ 3.
- **Mong đợi (`FR-02`):** Ngưỡng khóa là ≥ 3 lần sai liên tiếp; sau 2 lần sai, lần thứ 3 nhập đúng phải đăng nhập thành công.
- **Thực tế:** Tài khoản bị khóa ngay sau 2 lần sai do bộ đếm tăng sai quy định.
- **Ảnh chụp GitHub Issue:** ![Issue #317](screenshots/github-issues/issue-317-BUG-HW04-FR02-05.png)

#### `BUG-HW04-FR02-06` — UI không hiển thị thông báo khóa tài khoản khi lockout ([#318](https://github.com/Taylor3691/eshop-sut/issues/318))
- **Mức độ:** Medium | **Failing TC:** `TC-FR02-15` (Chromium, Firefox, WebKit)
- **Tái hiện:** Nhập sai 3 lần để khóa tài khoản mới, sau đó thử đăng nhập lần thứ 4 trên `/login`.
- **Mong đợi (`FR-02`):** UI hiển thị thông báo cho biết tài khoản đang bị tạm khóa.
- **Thực tế:** UI luôn hiện thông báo chung `"Đăng nhập thất bại. Vui lòng kiểm tra lại."` dù API trả mã lockout `403`/`429`.
- **Ảnh chụp GitHub Issue:** ![Issue #318](screenshots/github-issues/issue-318-BUG-HW04-FR02-06.png)

---

### Nhóm 2 — FR-08: Checkout (4 Bugs)

#### `BUG-HW04-FR08-01` — Ô Tổng tiền trên Checkout cho phép sửa trực tiếp ([#319](https://github.com/Taylor3691/eshop-sut/issues/319))
- **Mức độ:** High | **Failing TC:** `TC-FR08-06` (Chromium, Firefox, WebKit)
- **Tái hiện:** Đăng nhập customer, thêm 1 sản phẩm vào giỏ, đi tới `/checkout` và kiểm tra ô `input[type="number"]`.
- **Mong đợi (`FR-08`):** Tổng tiền tự tính từ giỏ hàng và không cho phép người dùng chỉnh sửa trực tiếp.
- **Thực tế:** Ô tổng tiền là `<input type="number">` không `readOnly` và không `disabled`.
- **Ảnh chụp GitHub Issue:** ![Issue #319](screenshots/github-issues/issue-319-BUG-HW04-FR08-01.png)

#### `BUG-HW04-FR08-02` — Giỏ hàng không được xóa sau khi checkout thành công ([#320](https://github.com/Taylor3691/eshop-sut/issues/320))
- **Mức độ:** High | **Failing TC:** `TC-FR08-07` (Chromium, Firefox, WebKit)
- **Tái hiện:** Đặt hàng thành công trên `/checkout`, sau đó nhấn liên kết `Giỏ hàng` trên header.
- **Mong đợi (`FR-08`):** Giỏ hàng phải trống (`"Giỏ hàng của bạn đang trống"`).
- **Thực tế:** `Checkout.jsx` không gọi `clearCart()`; sản phẩm đã đặt vẫn còn nguyên trong giỏ.
- **Ảnh chụp GitHub Issue:** ![Issue #320](screenshots/github-issues/issue-320-BUG-HW04-FR08-02.png)

#### `BUG-HW04-FR08-03` — Backend tin tưởng `total_amount = 1` giả mạo từ client ([#321](https://github.com/Taylor3691/eshop-sut/issues/321))
- **Mức độ:** Critical | **Failing TC:** `TC-FR08-08` (Chromium, Firefox, WebKit)
- **Tái hiện:** Trên `/checkout`, sửa ô tổng tiền thành `1` rồi bấm `Xác Nhận Thanh Toán`, đối chiếu đơn hàng vừa tạo qua `GET /api/admin/orders`.
- **Mong đợi (`FR-08`):** Backend tự tính lại tổng tiền từ giỏ hàng, bỏ qua `total_amount` client gửi.
- **Thực tế:** Đơn hàng được lưu với `total_amount = 1`.
- **Ảnh chụp GitHub Issue:** ![Issue #321](screenshots/github-issues/issue-321-BUG-HW04-FR08-03.png)

#### `BUG-HW04-FR08-04` — API `POST /api/checkout` chấp nhận `total_amount` âm (`-50000`) ([#322](https://github.com/Taylor3691/eshop-sut/issues/322))
- **Mức độ:** Critical | **Failing TC:** `TC-FR08-14` (Chromium, Firefox, WebKit)
- **Tái hiện:** Gửi `POST /api/checkout` kèm JWT hợp lệ và `total_amount: -50000`.
- **Mong đợi (`FR-08`):** Trả `400 Bad Request` từ chối tổng tiền âm.
- **Thực tế:** Backend trả `200 OK` và tạo đơn hàng có giá trị âm.
- **Ảnh chụp GitHub Issue:** ![Issue #322](screenshots/github-issues/issue-322-BUG-HW04-FR08-04.png)

---

### Nhóm 3 — FR-13: Admin Dashboard (2 Bugs)

#### `BUG-HW04-FR13-01` — Dashboard nhân đôi (`× 2`) tổng doanh thu đơn `delivered` ([#323](https://github.com/Taylor3691/eshop-sut/issues/323))
- **Mức độ:** High | **Failing TCs:** `TC-FR13-04` (Firefox, WebKit), `TC-FR13-11` (Chromium, Firefox, WebKit)
- **Tái hiện:** Tạo đơn hàng `200,000 ₫`, chuyển sang `delivered`, tải lại Admin Dashboard (`http://localhost:5174`).
- **Mong đợi (`FR-13`):** Doanh thu tăng đúng `200,000 ₫` (`1 × total_amount`).
- **Thực tế:** `frontend-admin/src/App.jsx` cộng `o.total_amount * 2`, khiến doanh thu tăng `400,000 ₫`.
- **Ảnh chụp GitHub Issue:** ![Issue #323](screenshots/github-issues/issue-323-BUG-HW04-FR13-01.png)

#### `BUG-HW04-FR13-02` — Broken Access Control: `GET /api/admin/orders` chấp nhận JWT của customer thường ([#324](https://github.com/Taylor3691/eshop-sut/issues/324))
- **Mức độ:** Critical | **Failing TC:** `TC-FR13-14` (Chromium, Firefox, WebKit)
- **Tái hiện:** Đăng nhập `test@eshop.com` (role `customer`), gọi `GET /api/admin/orders` với Bearer token này.
- **Mong đợi (`FR-12`, `SEC-03`):** Trả `403 Forbidden` vì token không có `role = 'admin'`.
- **Thực tế:** Trả `200 OK` và rò rỉ toàn bộ danh sách đơn hàng của hệ thống.
- **Ảnh chụp GitHub Issue:** ![Issue #324](screenshots/github-issues/issue-324-BUG-HW04-FR13-02.png)
