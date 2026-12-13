# Báo Cáo Chính HW04 — Automation Testing (EShop)

- **Sinh viên thực hiện:** Hoàng Ngọc (`23120146`)
- **Bài tập:** `HW04-AI` — Automation Testing (Cá nhân)
- **Hệ thống kiểm thử (SUT):** EShop (`backend` `:3000`, `frontend-web` `:5173`, `frontend-admin` `:5174`)
- **Test Oracle:** `README.md` (`FR-02`, `FR-08`, `FR-12`, `FR-13`, `FR-21`, `FR-22`, `SEC-01`, `SEC-03`, `SEC-07`)
- **Công cụ:** Playwright `1.52` (TypeScript) + Playwright HTML Reporter (custom `StampHtmlReporter`)
- **Kho lưu trữ GitHub Public:** https://github.com/Taylor3691/eshop-sut/tree/feat/hw04
- **Trang GitHub Issues (`[HW04]`):** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW04%5D

---

## 1. Phạm vi Tính năng (Kế thừa từ HW02)

Theo Mục 5 đề bài HW04, bộ automation kế thừa đúng **3 tính năng Web** đã thực hiện ở **HW02** (nhánh `feature/login+account-lockout`, loại bỏ Pool D `FR-15 Mobile`):

| Pool | Feature | Ứng dụng & URL | Số TC HW02 | Số TC Automate HW04 | File dữ liệu (Data-driven) | File Test Script |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| **Pool A** | **FR-02:** Đăng nhập & Khóa tài khoản | Storefront (`http://localhost:5173/login`) | 39 | **15** | `automation/data/fr02-login.json` | `automation/tests/fr02-login.spec.ts` |
| **Pool B** | **FR-08:** Thanh toán (Checkout) | Storefront (`http://localhost:5173/checkout`) | 9 | **15** *(+6 mới)* | `automation/data/fr08-checkout.json` | `automation/tests/fr08-checkout.spec.ts` |
| **Pool C** | **FR-13:** Dashboard Quản trị | Web Admin (`http://localhost:5174`) | 7 | **15** *(+8 mới)* | `automation/data/fr13-dashboard.json` | `automation/tests/fr13-dashboard.spec.ts` |
| **Tổng** | **3 tính năng Web** | **Storefront + Admin** | **55** | **45 TC** | **3 file JSON ngoài** | **3 file `.spec.ts` + 3 Page Objects** |

---

## 2. Thiết kế Kiến trúc Automation (Data-driven, Multi-browser & Assertions)

### 2.1. Kiến trúc Data-driven & Page Object Model (POM)
- **Tách dữ liệu ngoài 100%:** Toàn bộ 45 test cases (positive, negative, edge/oracle) được lưu trong 3 file `.json` trong `automation/data/` và nạp động qua `automation/utils/dataLoader.ts` (`loadJsonData()` / `loadCsvData()`). Không có mảng test case hardcode nào trong các file `.spec.ts`.
- **Page Object Model (POM):** Sau bước Human Review, các tương tác DOM được tách sạch thành 3 lớp trong `automation/pages/`:
  - `LoginPage.ts` (FR-02)
  - `CheckoutPage.ts` (FR-08)
  - `AdminDashboardPage.ts` (FR-13)

### 2.2. Các Assertion Patterns sử dụng (4 nhóm ≥ 3 nhóm yêu cầu)
1. **Điều hướng & URL:** `expect(page).toHaveURL(...)`
2. **Hiển thị & Nội dung văn bản:** `expect(locator).toBeVisible()`, `expect(locator).not.toBeVisible()`, `expect(locator).toContainText(...)`, `expect(locator).toHaveText(...)`
3. **Thuộc tính DOM, Số lượng & Giá trị:** `expect(locator).toHaveAttribute('type', ...)`, `expect(locator).toHaveCount(...)`, `expect(locator).toHaveValue(...)`, `el.checkValidity()`, `el.readOnly || el.disabled`
4. **Trạng thái API, Bảo mật & Lưu trữ:** `expect(res.status())`, `expect(token).toMatch(/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/)`, `expect(body.user?.password).toBeUndefined()`, `expect(createdOrder.total_amount).toBe(...)`

### 2.3. Cấu hình Đa trình duyệt & Tem Báo cáo HTML (Anti-AI-Cheat)
- `automation/playwright.config.ts` cấu hình **3 trình duyệt**: `chromium` (Desktop Chrome), `firefox` (Desktop Firefox), `webkit` (Desktop Safari) với `workers: 1` (tránh xung đột dữ liệu SQLite giữa các trình duyệt), `screenshot: 'only-on-failure'`, `trace: 'retain-on-failure'`.
- `automation/reporters/stamp-html-reporter.ts` tự động gắn **`Run by: 23120146`** kèm **ISO timestamp** (`2026-12-12T19:55:15.932Z`) vào cả thẻ `<title>` lẫn thanh banner đầu trang `automation/reports/html-report/index.html`.

---

## 3. Kết quả Thực thi Đa trình duyệt (9 Browser Runs — 135 Lượt chạy)

Chạy toàn bộ bộ test trên DB sạch (`node server.js`) qua 3 trình duyệt (`45 TC × 3 browsers = 135 lượt chạy`, tổng thời gian `6.1 phút`, **0 lỗi script / 0 flaky**):

| Feature | Số TC | Chromium (Pass / Fail) | Firefox (Pass / Fail) | WebKit (Pass / Fail) | Tổng lượt (Pass / Fail) | Số Bug thật SUT |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **FR-02** (Login & Lockout) | 15 | 8 / 7 | 8 / 7 | 8 / 7 | **24 / 21** | 6 (`#313`–`#318`) |
| **FR-08** (Checkout) | 15 | 11 / 4 | 11 / 4 | 11 / 4 | **33 / 12** | 4 (`#319`–`#322`) |
| **FR-13** (Admin Dashboard) | 15 | 13 / 2 | 12 / 3 | 12 / 3 | **37 / 8** | 2 (`#323`–`#324`) |
| **Tổng cộng** | **45** | **32 / 13** | **31 / 14** | **31 / 14** | **94 / 41** | **12 Bugs** |

> **Phân tích hiện tượng chênh lệch 1 ca giữa Chromium và Firefox/WebKit (`TC-FR13-04`):** Khi Chromium chạy `TC-FR13-04` trên DB vừa reset, hệ thống chưa có đơn hàng nào ở trạng thái `delivered` (`0 × 2 = 0`), nên phép so sánh bằng `0` cho kết quả **Pass**. Sau đó `TC-FR13-11` trên Chromium tạo đơn `delivered` đầu tiên (`200,000 ₫`); khi Firefox và WebKit chạy `TC-FR13-04`, lỗi nhân đôi doanh thu (`400,000 ₫` vs `200,000 ₫`) lập tức lộ rõ và **Fail** nhất quán.

---

## 4. Human Review & Gap Analysis (Phân tích Lỗi Script AI & Cách Khắc phục)

Ở lượt chạy thử đầu tiên với bộ script thô do AI sinh (`26e71ce`, `5dbe149`, `5cc8056` — 36 TC × 3 = 108 lượt), có **69 Pass / 39 Fail**, trong đó xuất hiện nhiều **lỗi do chính script AI** chứ không phải lỗi SUT. Sinh viên đã rà soát toàn bộ, sửa lỗi qua 4 commits (`1a582d2`, `7a0b94a`, `5619c71`, `87f5088`) và mở rộng thêm 9 edge cases qua 3 commits (`be79cd9`, `e9886c3`, `56320fc`):

| # | Lỗi / Thiếu sót của AI | Vị trí (Commit gốc) | Sửa chữa của sinh viên (Commit fix) | Nguyên nhân gốc rễ (Why AI missed it) |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Giả định sai HTTP status setup (`201` thay vì `200`):** AI assert `POST /api/register` và `POST /api/checkout` trả `201`, khiến `TC-FR02-11`, `TC-FR02-12`, `TC-FR13-09` fail ngay bước tạo dữ liệu trước khi kiểm tra nghiệp vụ. | `fr02-login.spec.ts` (`26e71ce`), `fr13-dashboard.spec.ts` (`5cc8056`) | Sửa thành `expect([200, 201]).toContain(res.status())` cho các bước API precondition (`1a582d2`, `5619c71`). | **Model limitation & Feature characteristic:** Mô hình AI mặc định quy chuẩn RESTful (`201 Created`) thay vì kiểm chứng response thực tế (`200 OK`) của `backend/server.js`. |
| 2 | **Race condition khi bắt `window.alert()` trên Chromium:** AI gắn `page.once('dialog')` rồi assert `dialogMessage` ngay sau `.click()` mà không chờ dialog hoàn tất → `TC-FR08-05` fail ngẫu nhiên trên Chromium (`Received: ""`) dù pass trên Firefox/WebKit. | `fr08-checkout.spec.ts` (`5dbe149`) | Chuyển sang chờ dialog bất đồng bộ có kiểm soát trong `CheckoutPage.ts` (`7a0b94a`). | **Model limitation:** AI không mô hình hóa độ trễ sự kiện giữa tốc độ xử lý JS của các engine trình duyệt khác nhau. |
| 3 | **Deadlock với synchronous `alert()`:** Khi sửa sang `Promise.all([waitForEvent('dialog'), click()])`, các hộp thoại `alert()` đồng bộ chặn luôn promise `click()` gây treo test trên Firefox/WebKit. | `CheckoutPage.ts`, `AdminDashboardPage.ts` (`7a0b94a`, `5619c71`) | Đăng ký listener `page.once('dialog')` bọc trong `Promise` nhận message và `dialog.accept()` trước khi gọi `.click()` (`87f5088`). | **Browser engine characteristic:** Hành vi chặn event-loop của `alert()` khác nhau giữa Chromium, Firefox và WebKit. |
| 4 | **Dùng `waitForTimeout(500)` cứng & selector dễ vỡ:** AI viết `page.waitForTimeout(500)` trong `FR-13` và dùng selector vị trí `form input >> nth(0)`, `.bg-red-100`. | Cả 3 file `.spec.ts` | Xóa hoàn toàn `waitForTimeout`, thay bằng `waitForResponse` (`submitAndWaitForLoginResponse`, `reloadAndWaitForOrders`); tách 3 Page Object (`LoginPage`, `CheckoutPage`, `AdminDashboardPage`) dùng semantic locators. | **Prompt quality & Model bias:** AI có xu hướng viết nhanh selector CSS ngắn và sleep cứng nếu không bị ràng buộc chặt chuẩn Page Object & event-driven waits. |
| 5 | **Bỏ sót các ca biên & bảo mật quan trọng (9 TC bổ sung):** AI ban đầu thiếu kiểm tra thông báo UI khi bị lockout (`TC-FR02-15`), phiên JWT bền vững sau reload (`TC-FR02-14`), từ chối `total_amount` âm (`TC-FR08-14`), và lỗ hổng RBAC customer đọc `/api/admin/orders` (`TC-FR13-14`). | Bản AI đầu tiên (12 TC/feature) | Mở rộng mỗi feature từ 12 lên **15 TC** (`be79cd9`, `e9886c3`, `56320fc`), phát hiện thêm **3 bug nghiêm trọng** (`#318`, `#322`, `#324`). | **Model limitation:** AI tập trung vào các kịch bản bề mặt từng màn hình, thiếu tư duy kiểm thử xuyên tầng UI–API và phân quyền RBAC. |

---

## 5. Các Test Case không Automate / Ngoài phạm vi & Lý do

1. **Pool D (`FR-15 Mobile`):** Không automate trong HW04 theo đúng Mục 5 đề bài (chỉ tự động hóa 3 tính năng Web thuộc Pool A, B, C).
2. **Kịch bản chờ mở khóa tự động đúng 30 giây (`FR-02`):** Đề bài HW02 có case chờ >30 giây sau khi khóa để kiểm tra tự động mở khóa. Trong bộ Playwright đa trình duyệt (chạy lặp trên 3 trình duyệt), việc chèn chờ thực 31+ giây làm tăng mạnh thời gian chạy và phụ thuộc đồng hồ máy chủ nên đã được ghi nhận là giới hạn kỹ thuật; thay vào đó bộ test tự động kiểm tra chặt ranh giới 2 lần sai (`TC-FR02-11`), 3 lần sai (`TC-FR02-12`) và phản hồi UI khi bị khóa (`TC-FR02-15`).

---

## 6. Tổng hợp Bug Report & Agent Skill

- **Bug Report chi tiết (12 Bugs thật — `#313` → `#324`):** Xem [hw04/bug-report.md](bug-report.md) (kèm đủ ảnh chụp từ trang GitHub Issues trong `hw04/screenshots/github-issues/` và Playwright failure screenshots trong `hw04/screenshots/bugs/`).
- **Agent Skill tái sử dụng (`playwright-automation-eshop`):** Lưu tại `.agents/skills/playwright-automation-eshop/SKILL.md`, đóng gói toàn bộ quy trình 5 bước (Data-driven → Initial Script → Multi-browser Run → 6-Point Human Review Checklist → Edge-Case Extension & Bug Triage).
- **Video Demo Task 2 (Unlisted YouTube, ≥ 5 phút, tiếng Việt):** *(Cập nhật link trong `hw04/README.md` sau khi quay)*
- **Video Demo Agent Skill (YouTube):** *(Cập nhật link trong `hw04/README.md` sau khi quay)*
