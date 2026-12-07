# Báo Cáo Lỗi Tổng Hợp HW06 — EShop Backend API (25 Bugs)

- **Sinh viên thực hiện:** Hoàng Ngọc (`23120146`)
- **Trang GitHub Issues:** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW06%5D
- **Tổng số Bug thật báo cáo:** **25 Bugs** (`#269` → `#293`) — gồm **14 bugs** phát hiện từ bộ AI + Audit và **11 bugs** phát hiện nhờ **Human Extension (AI bỏ sót)**

![GitHub Issues Overview (HW06)](screenshots/github-issues/00-github-issues-overview.png)

---

## 1. Bảng tổng hợp toàn bộ 25 Bugs (`#269` → `#293`)

| Bug ID | API | Tiêu đề ngắn gọn | Mức độ | Oracle Ref | Phát hiện bởi | GitHub Issue |
| :--- | :---: | :--- | :---: | :--- | :---: | :--- |
| `BUG-FR03-01` | API 1 | OTP chỉ có 4 chữ số thay vì 6 chữ số | **High** | `FR-03`, `SEC-07` | AI (Step 1–2) | [#269](https://github.com/Taylor3691/eshop-sut/issues/269) |
| `BUG-FR03-02` | API 1 | `POST /api/reset-password` không kiểm tra độ mạnh mật khẩu mới | **High** | `FR-01`, `FR-03` | AI (Step 1–2) | [#270](https://github.com/Taylor3691/eshop-sut/issues/270) |
| `BUG-FR03-03` | API 1 | OTP không có thời hạn (TTL) và không chống brute-force | **High** | `SEC-07` | AI (Step 1–2) | [#271](https://github.com/Taylor3691/eshop-sut/issues/271) |
| `BUG-FR03-04` | API 1 | Mật khẩu lưu plaintext và lộ nguyên văn qua `GET /api/users/me` | **Critical** | `SEC-01` | AI (Step 1–2) | [#272](https://github.com/Taylor3691/eshop-sut/issues/272) |
| `BUG-FR03-05` | API 1 | Thiếu validate email; `text/plain` gây `500`; malformed JSON lộ stack trace | **Medium** | `FR-01`, `FR-03` | AI (Step 1–2) | [#273](https://github.com/Taylor3691/eshop-sut/issues/273) |
| `BUG-FR03-06` | API 1 | Reset mật khẩu không mở khóa tài khoản đang bị khóa (`locked_until`) | **High** | `FR-02`, `FR-03` | **Human (AI sót)** | [#274](https://github.com/Taylor3691/eshop-sut/issues/274) |
| `BUG-FR03-07` | API 1 | JWT cũ cấp trước khi đổi mật khẩu vẫn còn hiệu lực `200 OK` | **High** | `FR-02`, `FR-03`, `SEC-02` | **Human (AI sót)** | [#275](https://github.com/Taylor3691/eshop-sut/issues/275) |
| `BUG-FR03-08` | API 1 | Thiếu `newPassword` hoặc 8 dấu cách vẫn trả `200 OK` và tiêu thụ OTP | **High** | `FR-01`, `FR-03`, `SEC-07` | **Human (AI sót)** | [#276](https://github.com/Taylor3691/eshop-sut/issues/276) |
| `BUG-FR03-09` | API 1 | SQLite ép kiểu ngầm chấp nhận `resetToken` kiểu JSON Number | **Medium** | `FR-03`, `SEC-07` | **Human (AI sót)** | [#277](https://github.com/Taylor3691/eshop-sut/issues/277) |
| `BUG-FR03-10` | API 1 | Lộ OTP tài khoản `admin@eshop.com`, thiếu chuẩn hóa email & cho dùng lại mật khẩu cũ | **Critical** | `FR-03`, `FR-12`, `SEC-03` | **Human (AI sót)** | [#278](https://github.com/Taylor3691/eshop-sut/issues/278) |
| `BUG-FR10-01` | API 2 | User tự hủy được đơn hàng đang ở trạng thái `shipping` | **Critical** | `FR-10` | AI (Step 1–2) | [#279](https://github.com/Taylor3691/eshop-sut/issues/279) |
| `BUG-FR10-02` | API 2 | Admin chuyển được đơn từ trạng thái kết thúc `canceled` sang `delivered` | **High** | `FR-10`, `FR-18` | AI (Step 1–2) | [#280](https://github.com/Taylor3691/eshop-sut/issues/280) |
| `BUG-FR10-03` | API 2 | Thiếu validate `:id` (`004` hủy đơn `4`, `abc` → `404`) & malformed JSON stack trace | **Medium** | `FR-10`, Spec 4.6 | AI (Step 1–2) | [#281](https://github.com/Taylor3691/eshop-sut/issues/281) |
| `BUG-FR10-04` | API 2 | JWT của tài khoản đã bị Admin xóa vẫn hủy đơn hàng thành công (`200 OK`) | **High** | `FR-19`, `SEC-02` | **Human (AI sót)** | [#282](https://github.com/Taylor3691/eshop-sut/issues/282) |
| `BUG-FR10-05` | API 2 | Giỏ hàng không bị xóa sau khi checkout & hủy đơn (`GET /api/cart` vẫn còn SP) | **Medium** | `FR-07`, `FR-08`, `FR-10` | **Human (AI sót)** | [#283](https://github.com/Taylor3691/eshop-sut/issues/283) |
| `BUG-FR10-06` | API 2 | Hủy đơn `pending` không hoàn lại lượt dùng mã giảm giá `SAVE10` | **Medium** | `FR-09`, `FR-10` | **Human (AI sót)** | [#284](https://github.com/Taylor3691/eshop-sut/issues/284) |
| `BUG-FR14-01` | API 3 | Broken Access Control: Customer gọi `POST/PUT/DELETE /api/categories` trả `200 OK` | **Critical** | `FR-12`, `SEC-03` | AI (Step 1–2) | [#285](https://github.com/Taylor3691/eshop-sut/issues/285) |
| `BUG-FR14-02` | API 3 | Không validate `name` trên `POST` & `PUT` (chấp nhận `""`, `"   "`, `{}`, `null`, số) | **High** | `FR-14` | AI + Human | [#286](https://github.com/Taylor3691/eshop-sut/issues/286) |
| `BUG-FR14-03` | API 3 | `PUT`/`DELETE` không kiểm tra `this.changes === 0` → ID `999999`/đã xóa/`abc` trả `200` | **High** | `FR-14`, Spec 3.4 | AI (Step 1–2) | [#287](https://github.com/Taylor3691/eshop-sut/issues/287) |
| `BUG-FR14-04` | API 3 | Cho phép xóa danh mục đang được sản phẩm tham chiếu (dữ liệu mồ côi) | **High** | `FR-14`, `FR-15` | AI (Step 1–2) | [#288](https://github.com/Taylor3691/eshop-sut/issues/288) |
| `BUG-FR14-05` | API 3 | Stored XSS (`<script>` & `<img onerror>`) được lưu nguyên văn trên `POST` & `PUT` | **High** | `SEC-04` | AI + **Human (`PUT`)** | [#289](https://github.com/Taylor3691/eshop-sut/issues/289) |
| `BUG-FR14-06` | API 3 | `Content-Type: text/plain` gây `500` & malformed JSON lộ HTML stack trace | **Medium** | Spec 3.4 | AI (Step 1–2) | [#290](https://github.com/Taylor3691/eshop-sut/issues/290) |
| `BUG-FR14-07` | API 3 | JWT của tài khoản đã bị Admin xóa vẫn tạo được danh mục mới (`200 OK`) | **Critical** | `FR-12`, `FR-19`, `SEC-02` | **Human (AI sót)** | [#291](https://github.com/Taylor3691/eshop-sut/issues/291) |
| `BUG-FR14-08` | API 3 | Cho phép tạo nhiều danh mục trùng tên (chính xác, hoa/thường & đồng thời) | **Medium** | `FR-14` | AI + **Human** | [#292](https://github.com/Taylor3691/eshop-sut/issues/292) |
| `BUG-FR14-09` | API 3 | SQLite ép kiểu ngầm cho phép leading-zero ID (`00{{id}}`) sửa/xóa bản ghi thật | **Medium** | `FR-14`, Spec 3.4 | **Human (AI sót)** | [#293](https://github.com/Taylor3691/eshop-sut/issues/293) |

---

## 2. Ảnh chụp tiêu biểu GitHub Issues kèm bằng chứng Newman nhúng trực tiếp

> Toàn bộ 25 ảnh chụp chi tiết từng GitHub Issue (`issue-269-BUG-FR03-01.png` → `issue-293-BUG-FR14-09.png`) và 24 ảnh Newman evidence gốc được lưu trong thư mục `hw06/screenshots/github-issues/` và `hw06/screenshots/bugs/`.

### Tiêu biểu API 1 (`FR-03`) — Issue `#269` (`BUG-FR03-01`) & `#274` (`BUG-FR03-06` — AI Missed)
![Issue #269](screenshots/github-issues/issue-269-BUG-FR03-01.png)

![Issue #274](screenshots/github-issues/issue-274-BUG-FR03-06.png)

### Tiêu biểu API 2 (`FR-10`) — Issue `#279` (`BUG-FR10-01`) & `#282` (`BUG-FR10-04` — AI Missed)
![Issue #279](screenshots/github-issues/issue-279-BUG-FR10-01.png)

![Issue #282](screenshots/github-issues/issue-282-BUG-FR10-04.png)

### Tiêu biểu API 3 (`FR-14`) — Issue `#285` (`BUG-FR14-01`) & `#291` (`BUG-FR14-07` — AI Missed)
![Issue #285](screenshots/github-issues/issue-285-BUG-FR14-01.png)

![Issue #291](screenshots/github-issues/issue-291-BUG-FR14-07.png)

---

## 3. Tài liệu Bug Report chi tiết từng API
- **API 1 (`FR-03`, 10 bugs):** `docs/hw06/api1-fr03-step5-bug-report.md`
- **API 2 (`FR-10`, 6 bugs):** `docs/hw06/api2-fr10-step5-bug-report.md`
- **API 3 (`FR-14`, 9 bugs):** `docs/hw06/api3-fr14-step5-bug-report.md`
