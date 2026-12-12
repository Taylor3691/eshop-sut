# Kế hoạch Thực hiện HW04 — Automation Testing (EShop)

> **Nguồn tham chiếu:** [2026.HW04.Automation Testing_En.pdf](file:///d:/Projects/eshop-sut/2026.HW04.Automation%20Testing_En.pdf) | **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) | **Dữ liệu HW02:** nhánh git `feature/login+account-lockout` (`report/main-report.md`, `tests/test-cases/`)

---

## 1. Thông tin chung & Quy định bắt buộc

| Hạng mục | Chi tiết |
| :--- | :--- |
| **Mã bài tập** | `HW04-AI` — Automation Testing (Bài tập cá nhân) |
| **Thời lượng dự kiến** | 10 giờ |
| **Công cụ** | **Playwright** (khuyến nghị) + **Playwright HTML Reporter** (hoặc Allure) |
| **Chính sách AI** | Mở — **Bắt buộc** có **AI Audit Report** (log từng lượt) + **AI Critique** (200–300 từ) |
| **Mức Bloom-AI** | **G9.2 (Apply)**, **G9.3 (Analyse)**, **G9.4 (Collaborate with AI)** |
| **Anti-AI-Cheat** | • HTML report hiển thị `"Run by: {StudentID}"` + **ISO timestamp**<br>• Demo video giọng thật tiếng Việt + **face-cam** HOẶC terminal chạy `whoami` và `hostname` |
| **Git Commit Log** | Public GitHub repo, **≥ 8 commits** có ý nghĩa **chỉnh sửa file test script** (`.spec.ts`/`.spec.js`). Commit chỉ sửa README/PDF/doc **không tính**. |
| **Vấn đáp (Oral Defense)** | 30% sinh viên ngẫu nhiên vấn đáp 5–7 phút sau deadline |
| **Quy định nghiêm ngặt** | Không nộp trễ; thiếu bất kỳ tài liệu bắt buộc nào = **0 điểm**; sao chép (kể cả prompt) = **0 điểm** cả hai bên |

---

## 2. Phạm vi 3 Tính năng Web (Lấy từ HW02)

Theo mục 5 của đề bài HW04, kế thừa đúng **3 tính năng Web** đã thực hiện ở **HW02** (nhánh `feature/login+account-lockout`), **loại bỏ Pool D (`FR-15 Mobile`)**:

| Pool | Tính năng (HW02) | Ứng dụng & URL | Số TC ở HW02 | Kế hoạch cho HW04 (Yêu cầu ≥ 12 TC/feature) | Các lỗi đã ghi nhận ở HW02 (dự kiến fail thật trên SUT) |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **Pool A** | **FR-02:** Login and account lockout *(Đăng nhập và khóa tài khoản)* | Web Customer (`http://localhost:5173`) | 39 TC | Chọn lọc **≥ 12 TC** tiêu biểu (đủ positive, negative, boundary/lockout, HTML5 email, JWT/localStorage, UI thông báo khóa) | Bộ đếm tăng sai / khóa sớm; khóa quá 30s; ô email thiếu `type="email"`; response rò rỉ password / chấp nhận JWT rỗng; UI thiếu thông báo khi bị khóa |
| **Pool B** | **FR-08:** Checkout *(Thanh toán)* | Web Customer (`http://localhost:5173`) | 9 TC | Kế thừa 9 TC từ HW02 + **bổ sung thêm ≥ 3 TC** (tổng ≥ 12 TC): chưa đăng nhập vào `/checkout`, giỏ hàng rỗng, địa chỉ giao hàng rỗng/biên dài/ký tự đặc biệt, kiểm tra tổng tiền không sửa được, giỏ được xóa sau khi đặt hàng | Client kiểm soát `total_amount`; ô tổng tiền trên UI cho phép chỉnh sửa; đặt hàng thành công nhưng giỏ hàng không bị xóa |
| **Pool C** | **FR-13:** Dashboard *(Bảng điều khiển quản trị)* | Web Admin (`http://localhost:5174`) | 7 TC | Kế thừa 7 TC từ HW02 + **bổ sung thêm ≥ 5 TC** (tổng ≥ 12 TC): truy cập không có token / bằng tài khoản customer bị chặn, xác minh công thức tổng doanh thu chỉ tính đơn `delivered`, tổng số đơn, số liệu cập nhật đúng sau khi đổi trạng thái đơn, kiểm tra hiển thị thẻ thống kê & định dạng tiền tệ | Doanh thu đơn `delivered` bị nhân đôi |

> **Lưu ý:** Không tự ý sửa code SUT (`backend/`, `frontend-web/`, `frontend-admin/`) để làm pass test. Các trường hợp fail do lỗi thật của EShop phải được giữ nguyên để ghi nhận vào **Bug Report** và mở **GitHub Issues** kèm screenshot.

---

## 3. Lộ trình Thực hiện Chi tiết (8 Bước)

### Bước 1: Chuẩn bị môi trường SUT & Public GitHub Repo
1. Đảm bảo repository GitHub ở chế độ **Public** và đang làm việc trên nhánh riêng cho HW04 (`feat/hw04`).
2. Khởi chạy 3 thành phần Web của EShop trên 3 terminal riêng:
   - **Backend (3000):** `cd backend` → `node server.js`
     *(Mỗi lần restart `node server.js`, `database.js` sẽ tự reset và reseed lại `database.sqlite`; tài khoản seed: `admin@eshop.com` / `Admin123!`, `test@eshop.com` / `Test1234!`)*
   - **Storefront (5173):** `cd frontend-web` → `npm run dev -- --port 5173 --strictPort`
   - **Admin (5174):** `cd frontend-admin` → `npm run dev`
3. Kiểm tra nhanh `GET http://localhost:3000/api/products`, `http://localhost:5173`, `http://localhost:5174` hoạt động bình thường.

---

### Bước 2: Khởi tạo khung Playwright (Data-driven + Multi-browser + Custom HTML Report)
1. Tạo thư mục `automation/` (hoặc `e2e/`), cài Playwright và 3 browser engines:
   ```bash
   npm init playwright@latest
   npx playwright install
   ```
2. Cấu trúc thư mục dự kiến:
   ```text
   automation/
   ├── playwright.config.ts       # Cấu hình 3 browsers + metadata "Run by: {StudentID}" + ISO timestamp
   ├── data/
   │   ├── fr02-login.json        # ≥ 12 test cases data-driven cho FR-02
   │   ├── fr08-checkout.json     # ≥ 12 test cases data-driven cho FR-08
   │   └── fr13-dashboard.json    # ≥ 12 test cases data-driven cho FR-13
   ├── pages/
   │   ├── LoginPage.ts           # Page Object cho FR-02
   │   ├── CheckoutPage.ts        # Page Object cho FR-08
   │   └── AdminDashboardPage.ts  # Page Object cho FR-13
   ├── tests/
   │   ├── fr02-login.spec.ts
   │   ├── fr08-checkout.spec.ts
   │   └── fr13-dashboard.spec.ts
   └── reports/                   # Multi-browser HTML reports
   ```
3. Cấu hình bắt buộc trong `playwright.config.ts`:
   - **3 Projects (Multi-browser):** `chromium`, `firefox`, `webkit` → 3 features × 3 browsers = **9 browser runs**.
   - **HTML Reporter:** gắn metadata hiển thị rõ `"Run by: {StudentID}"` và ISO timestamp (`new Date().toISOString()`).
   - Bật `screenshot: 'only-on-failure'` để tự động lưu bằng chứng khi assertion fail.

---

### Bước 3: Thực hiện Task 1 — Sinh & Sửa Script AI-First cho từng Feature (75/100 điểm)

Lặp lại quy trình **5 bước nhỏ** sau cho lần lượt **FR-02 (25đ)** → **FR-08 (25đ)** → **FR-13 (25đ)**. Với **mỗi lượt hỏi AI**, ghi ngay vào `AI-audit-report.md` (Tên AI tool, ngày giờ, prompt chính xác, output):

1. **Thiết kế dữ liệu Data-driven (`.json` / `.csv`):**
   - Trích xuất test case từ HW02 (và bổ sung thêm cho đủ ≥ 12 TC với FR-08, FR-13).
   - Lưu toàn bộ input & expected result vào file `data/frXX-*.json` (không hardcode inline array/object trong `.spec.ts`).
2. **Sinh Page Object & Test Script theo từng bước với AI:**
   - Cung cấp cho AI đặc tả từ `README.md` + cấu trúc DOM thực tế của trang + file `data/frXX-*.json`.
   - Đảm bảo mỗi script sử dụng **≥ 3 assertion patterns khác nhau**, ví dụ:
     - Điều hướng / URL: `expect(page).toHaveURL(...)`
     - Hiển thị & nội dung: `expect(locator).toBeVisible()`, `expect(locator).toContainText(...)`
     - Thuộc tính / trạng thái / số lượng: `expect(locator).toHaveAttribute('type', 'email')`, `expect(locator).toBeDisabled()`, `expect(locator).toHaveCount(...)`
     - Trạng thái mạng / lưu trữ: kiểm tra API response status hoặc `localStorage`.
3. **Commit bản AI sinh ban đầu** (chạm file `.spec.ts`).
4. **Chạy thử trên cả 3 trình duyệt** (`npx playwright test tests/frXX-*.spec.ts`).
5. **Human Review & Fix (Bắt buộc):**
   - Kiểm tra kỹ và sửa các lỗi thường gặp của AI:
     - Selector dễ vỡ (CSS/XPath dài) → đổi sang `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`.
     - Flaky waits (`waitForTimeout`) → đổi sang web-first assertions / `waitForResponse`.
     - Xung đột dữ liệu giữa 3 browser khi chạy song song (ví dụ FR-02 làm khóa tài khoản `test@eshop.com` trên Chromium ảnh hưởng Firefox/WebKit; FR-08/FR-13 thay đổi giỏ hàng/đơn hàng) → tạo user động hoặc cô lập state (`workers: 1` hoặc setup/teardown qua API).
     - Assertion yếu / thiếu kiểm tra điều kiện biên.
   - **Commit bản đã sửa** (chạm file `.spec.ts`).
   - Ghi chép chi tiết vào mục **Review / Gap Analysis** của Main Report: *AI sai/thiếu gì → Bạn sửa gì → Nguyên nhân (prompt quality / model limitations / đặc thù feature)*.

---

### Bước 4: Ghi nhận Bug Report & GitHub Issues
1. Phân loại mọi test case **Failed**:
   - Lỗi do script → quay lại sửa script ở Bước 3.
   - Lỗi thật của EShop (sai so với `README.md`) → giữ nguyên assertion chuẩn theo oracle.
2. Với mỗi lỗi thật tìm được:
   - Mở **GitHub Issue** trên public repo, đính kèm **screenshot** minh họa (từ Playwright failure screenshot hoặc chụp trực tiếp).
   - Tổng hợp đầy đủ vào **Bug Report** trong Main Report (kèm link GitHub Issue và ảnh chụp).
3. Liệt kê các test case không thể automate (nếu có) và giải thích rõ nguyên nhân kỹ thuật.

---

### Bước 5: Chạy Full Suite & Xuất Multi-browser HTML Report
1. Restart backend (`node server.js`) để có dữ liệu sạch.
2. Chạy toàn bộ test suite trên cả 3 trình duyệt:
   ```bash
   npx playwright test
   ```
   *(Hoặc chạy từng feature / từng browser để đảm bảo đủ tối thiểu **9 browser runs** rõ ràng trong report).*
3. Mở HTML Report kiểm tra kỹ các yêu cầu chống gian lận:
   - Hiển thị rõ **`Run by: {StudentID}`**
   - Hiển thị **ISO timestamp**
   - Đủ kết quả của **3 trình duyệt** và **≥ 36 test cases** (≥ 12 TC/feature).
4. Lưu bản HTML Report vào thư mục `reports/` để đưa lên GitHub và nén vào file nộp.

---

### Bước 6: Xây dựng & Demo Agent Skill (10/100 điểm)
1. Tạo Agent Skill mới (ví dụ `.agents/skills/playwright-eshop-automation/SKILL.md`) đóng gói quy trình:
   - Nhận đặc tả feature + danh sách test case → sinh file data `.json`/`.csv` tách biệt.
   - Sinh Page Object + test script Playwright với ≥ 3 assertion patterns & chạy đa trình duyệt (Chromium, Firefox, WebKit).
   - Checklist tự review & khắc phục lỗi AI (selectors, waits, data isolation giữa các browser).
   - Cấu hình HTML Report có `"Run by: {StudentID}"` + ISO timestamp.
2. Áp dụng thực tế Agent Skill này end-to-end trên **1 feature hoàn chỉnh** (gợi ý: dựng Skill sau khi làm xong FR-02, rồi dùng chính Skill đó chạy trọn vẹn cho FR-08 hoặc FR-13).
3. Quay **video demo Agent Skill** (đăng YouTube và gắn link vào báo cáo + `README.md`).

---

### Bước 7: Quay Demo Video — Task 2 (15/100 điểm)
- **Định dạng:** Video YouTube chế độ **Unlisted**, thời lượng **≥ 5 phút**, **thuyết minh bằng tiếng Việt** (giọng thật của sinh viên).
- **Kịch bản quay:**
  1. **Xác thực chính chủ (0:00 – 0:30):** Hiện **face-cam** HOẶC mở terminal chạy lệnh `whoami` và `hostname`.
  2. **Giới thiệu cấu trúc & dữ liệu (0:30 – 1:30):** Mở nhanh file data `.json`/`.csv`, file `.spec.ts` và `playwright.config.ts` (chỉ rõ cấu hình 3 trình duyệt + `Run by: {StudentID}`).
  3. **Chạy automation end-to-end (1:30 – 3:15):** Chạy lệnh `npx playwright test` cho 1 feature trên cả 3 trình duyệt (Chromium, Firefox, WebKit).
  4. **Xem HTML Report (3:15 – 4:00):** Mở Playwright/Allure HTML report, chỉ rõ `"Run by: {StudentID}"`, ISO timestamp, số lượng Pass/Fail trên từng trình duyệt và screenshot khi Fail.
  5. **Thuyết minh sửa lỗi AI (4:00 – 5:15+):** Mở `git diff` hoặc so sánh trực tiếp ít nhất **1 lỗi AI sinh ra** và giải thích cách bạn đã review và sửa lại.

---

### Bước 8: Hoàn thiện Tài liệu & Đóng gói Nộp bài Moodle

#### 8.1. Kế hoạch Git Commit (Mục tiêu ≥ 9 commits hợp lệ trên file `.spec.ts`)
1. `chore(hw04): setup Playwright multi-browser config and custom HTML report metadata`
2. `test(fr02): add initial AI-generated data-driven login automation script`
3. `fix(fr02): stabilize selectors and isolate lockout state across browsers`
4. `test(fr02): add edge assertions for HTML5 email, JWT and lockout UI`
5. `test(fr08): add initial AI-generated data-driven checkout automation script`
6. `fix(fr08): fix cart setup waits and verify client total tampering assertions`
7. `test(fr08): extend checkout edge cases (empty cart, unauthenticated, address validation)`
8. `test(fr13): add initial AI-generated admin dashboard automation script`
9. `fix(fr13): fix admin auth storage state and delivered revenue assertions`
10. `test(fr13): add access control and dynamic order metric test cases`
11. `feat(skill): add playwright-eshop-automation Agent Skill`
12. `docs(hw04): add main report, AI audit/critique, bug report, README and git-commit-log`

Xuất Git commit log ra file text:
```powershell
git log --stat --pretty=fuller > git-commit-log.txt
```

#### 8.2. Checklist Hồ sơ trong file `.zip`
- **Tên file:** `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip` *(3 chữ số `[000, 100]`, VD: `25127001_HW04_AI_Automation_095.zip`)*
- **Các mục bắt buộc (thiếu 1 mục = 0 điểm):**
  - [ ] **Main report** (`.md` + `.pdf`): báo cáo automation đầy đủ + review / gap analysis các script AI sinh ra + danh sách TC không automate được (nếu có).
  - [ ] **Link public GitHub repository** (chứa scripts, data files, HTML reports).
  - [ ] **Multi-browser HTML reports** (Playwright / Allure) có `"Run by: {StudentID}"` + ISO timestamp.
  - [ ] **Link YouTube video demo Task 2** (Unlisted, ≥ 5 phút, tiếng Việt, có face-cam hoặc `whoami` + `hostname`).
  - [ ] **AI Critique (200–300 từ)** + **AI Audit Report** (`.md` + `.pdf`).
  - [ ] **Git commit log** (`git-commit-log.txt`, ≥ 8 commits sửa file `.spec.ts`/`.spec.js`).
  - [ ] **Bug report** + ảnh chụp màn hình các bug đã tạo trên **GitHub Issues**.
  - [ ] **`README.md`** chứa bảng tự chấm điểm (**Assessment Template**) + bảng **Test Summary** (số feature; số TC automated / executed / passed / failed; số browser runs; số bugs; link video demo).
  - [ ] **Agent Skill** + **link YouTube video demo Skill**.

---

## 4. Bảng Tự đánh giá (Assessment Template)

| STT | Tiêu chí | Điểm tối đa | Tự đánh giá |
| :---: | :--- | :---: | :---: |
| 1 | Task 1 — Feature A (`FR-02`: Login & Account Lockout) | 25 | |
| 1 | Task 1 — Feature B (`FR-08`: Checkout) | 25 | |
| 1 | Task 1 — Feature C (`FR-13`: Admin Dashboard) | 25 | |
| 2 | Task 2 — Demo video | 15 | |
| 3 | Agent Skills (+ video demo) | 10 | |
| | **Tổng cộng** | **100** | |
