# Báo Cáo Chính HW06 — API Testing (EShop SUT)

- **Sinh viên thực hiện:** Hoàng Ngọc
- **MSSV (`X-Student-Id`):** `23120146`
- **Bài tập:** `HW06-AI` — API Testing (Bloom-AI: G9.2 Apply, G9.3 Analyse, G9.4 Collaborate, G9.5 Create)
- **Hệ thống kiểm thử (SUT):** EShop Backend REST API (`http://localhost:3000`, Node.js + Express + SQLite)
- **Kho lưu trữ GitHub Public:** https://github.com/Taylor3691/eshop-sut/tree/hw06/ngoc
- **Trang GitHub Issues (25 Bugs `#269`–`#293`):** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW06%5D
- **Test Oracle:** `README.md` (`FR-01`–`FR-19`, `SEC-01`–`SEC-07`) & `api_specification.md`

---

## 1. Lựa chọn 3 APIs (Không trùng lặp trong nhóm)

Mỗi API đại diện cho 1 Pool (không dùng Pool D — Mobile App), đã đối chiếu tránh trùng hoàn toàn với các thành viên trong nhóm (Phúc, Tất Toàn, Danh, Thái Toàn):

| STT | Pool | Yêu cầu (FR / SEC) | Endpoint(s) kiểm thử | Lý do chọn |
| :---: | :---: | :--- | :--- | :--- |
| **API 1** | **Pool A** | `FR-03` (+ `FR-01`, `FR-02`, `SEC-01`–`SEC-07`) | `POST /api/forgot-password` & `POST /api/reset-password` | Quy trình 2 bước có vòng đời OTP rõ ràng, nhiều quy tắc mật khẩu mạnh & bảo mật `SEC-07`. |
| **API 2** | **Pool B** | `FR-10` · Mục 4.6 (+ `FR-07`–`FR-11`, `FR-13`, `SEC-02`–`SEC-07`) | `PUT /api/orders/:id/cancel` | Trọng tâm kiểm thử Order State Machine (`pending → confirmed → shipping → delivered / canceled`) và IDOR. |
| **API 3** | **Pool C** | `FR-14` · Mục 3.4 (+ `FR-12`, `FR-15`, `FR-19`, `SEC-02`–`SEC-06`) | `POST / PUT / DELETE /api/categories` *(đối chiếu `GET /api/categories`)* | Trọng tâm CRUD Admin, kiểm soát phân quyền `FR-12`/`SEC-03`, toàn vẹn tham chiếu và Stored XSS. |

---

## 2. Tổng hợp Quy trình 5 Bước & Kết quả Thực thi (139 Test Cases)

Toàn bộ 3 APIs đều đi qua quy trình 5 bước có kỷ luật: **Bước 1 (Generate với AI qua 4 lượt tách biệt)** → **Bước 2 (Human Audit gán nhãn `VALID`/`INVALID`/`INCOMPLETE` & sửa lỗi)** → **Bước 3 (Human Extension tự thêm ≥ 5 cases AI bỏ sót + phân tích nguyên nhân)** → **Bước 4 (Thực thi Postman + Newman CLI với `X-Student-Id: 23120146` + CI/CD)** → **Bước 5 (Báo lỗi Markdown + GitHub Issues)**.

### 2.1. Bảng tổng hợp số liệu kiểm thử (Ground-Truth từ Newman JSON & Excel)

| API / Pool | AI Generated | Audit `VALID` | Audit `INCOMPLETE` | Audit `INVALID` | Human Extended | Tổng TCs | Executed | Passed | Failed (Real Bugs) | Bugs Reported |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **API 1 — Pool A (`FR-03`)** | 40 | 25 | 10 | 5 | 7 | **47** | 47 | 21 | 26 | **10** (`#269`–`#278`) |
| **API 2 — Pool B (`FR-10`)** | 40 | 25 | 10 | 5 | 6 | **46** | 46 | 38 | 8 | **6** (`#279`–`#284`) |
| **API 3 — Pool C (`FR-14`)** | 40 | 25 | 10 | 5 | 6 | **46** | 46 | 18 | 28 | **9** (`#285`–`#293`) |
| **TỔNG CỘNG (3 APIs)** | **120** | **75** | **30** | **15** | **19** | **139** | **139** | **77** | **62** | **25** (`#269`–`#293`) |

> Chi tiết 139 test cases kèm nhãn Audit và kết quả thực thi xem tại file Excel: `hw06/HW06_23120146_TestCases_Summary.xlsx`.

### 2.2. Tóm tắt Human Audit & Human Extension theo từng API

1. **API 1 (`FR-03` — 47 TCs: 40 AI + 7 Human):**
   - **Audit:** 25 `VALID`, 10 `INCOMPLETE`, 5 `INVALID`. Phát hiện AI gây State Pollution khi đổi mật khẩu trực tiếp trên `test@eshop.com`, ghi expected status nước đôi (`200/400`), giả định thời gian TTL chưa ghi rõ trong spec. Ngoài ra, trong quá trình kiểm chứng Bước 4, sinh viên phát hiện thêm 1 **False Positive** ở `TC-FR03-44b` (do dùng chung OTP đã bị `44a` tiêu thụ) và đã sửa bằng cách cấp `atomOtp2` mới, bắt thêm lỗi chấp nhận mật khẩu 8 dấu cách.
   - **Extend (+7 cases):** Reset tài khoản bị khóa (`FR-02` × `FR-03`), thu hồi JWT cũ sau khi đổi mật khẩu, chuẩn hóa hoa/thường & khoảng trắng email, tính nguyên tử OTP khi thiếu `newPassword`/8 dấu cách, tái sử dụng mật khẩu cũ, ép kiểu JSON Number/Array trên SQLite, và lỗ hổng lộ OTP của `admin@eshop.com`.
   - **Tài liệu chi tiết:** `docs/hw06/api1-fr03-step1-generate.md`, `step2-audit.md`, `step3-extend.md`.

2. **API 2 (`FR-10` — 46 TCs: 40 AI + 6 Human):**
   - **Audit:** 25 `VALID`, 10 `INCOMPLETE`, 5 `INVALID`. Phát hiện AI ảo giác endpoint Admin Dashboard (`FR-13` không có endpoint riêng — phải tính từ `GET /api/admin/orders`), thiếu chuỗi đăng ký 2 user tách biệt cho IDOR và thiếu Expired JWT mẫu chạy tự động. Khi chạy Newman lần 1, phát hiện 1 **False Failure** ở `TC-FR10-21` do `TC-FR10-20` đã làm biến đổi `orderId13` từ `canceled` sang `delivered` → đã tách sang `orderId14` độc lập.
   - **Extend (+6 cases):** Admin gọi nhầm endpoint user `/api/orders/:id/cancel`, JWT của tài khoản đã bị Admin xóa (`FR-19`) vẫn hủy được đơn, Race Condition hủy 2 lần đồng thời (TOCTOU), kiểm tra giỏ hàng sau `Cart → Checkout → Cancel`, hoàn lượt mã `SAVE10` khi hủy đơn `pending`, và URL-encoded path traversal `%2F..%2F`.
   - **Tài liệu chi tiết:** `docs/hw06/api2-fr10-step1-generate.md`, `step2-audit.md`, `step3-extend.md`.

3. **API 3 (`FR-14` — 46 TCs: 40 AI + 6 Human):**
   - **Audit:** 25 `VALID`, 10 `INCOMPLETE`, 5 `INVALID`. Phát hiện AI bị **Cross-FR Hallucination** (`TC-FR14-09`: áp đặt giới hạn 255 ký tự của `FR-15` Product sang `FR-14` Category), ghi status nước đôi `200/201`, gộp `PUT & DELETE` vào 1 case và thiếu bước cleanup bản ghi rác.
   - **Extend (+6 cases):** JWT của tài khoản đã bị xóa tạo được danh mục, trùng tên danh mục sau chuẩn hóa hoa/thường & khoảng trắng, `PUT` thiếu `name`/`null`, gửi 2 `POST` trùng tên đồng thời, SQLite ép kiểu leading-zero ID `00{{catId}}`, và Stored XSS trên `PUT` + method `PATCH`.
   - **Tài liệu chi tiết:** `docs/hw06/api3-fr14-step1-generate.md`, `step2-audit.md`, `step3-extend.md`.

---

## 3. Danh sách Tính năng Postman đã khai thác & Bằng chứng Thực thi

| STT | Tính năng Postman | Cách áp dụng thực tế trong HW06 |
| :---: | :--- | :--- |
| 1 | **Workspaces** | Quản lý tập trung trên Postman Workspace `Ngọc Hoàng's Workspace` (`57dd4bea-a7ca-4327-871b-b13c80d3a526`). |
| 2 | **Collections & Folders** | Tổ chức 3 collection chính (`api1-fr03`, `api2-fr10`, `api3-fr14`), 3 collection Data-Driven, 1 collection Mock & Monitor, và 2 collection CI/CD (`ci-smoke-all-pass`, `ci-single-fail`). |
| 3 | **Environments & Variables** | `EShop Local - 23120146` (`baseUrl = http://localhost:3000`, `student_id = 23120146`, biến động JWT/OTP/ID) và `EShop FR-03 Mock Environment - 23120146`. |
| 4 | **Pre-request Scripts** | Collection-level script tự động gắn header `X-Student-Id: 23120146` cho **100% requests**, sinh chuỗi biên 255/256 ký tự, và gửi request song song kiểm thử Race Condition (`pm.sendRequest`). |
| 5 | **Post-response Test Scripts** | Viết `pm.test(...)` kiểm tra HTTP status, business rules, JSON schema, chống rò rỉ stack trace & mật khẩu plaintext, và lưu biến chaining. |
| 6 | **Data-Driven Testing (Collection Runner + CSV)** | Chạy lặp với 3 bộ dữ liệu biên `fr03-bva.csv`, `fr10-bva.csv`, `fr14-bva.csv` qua Newman `-d`. |
| 7 | **Mock Server** | Triển khai live Mock Server `EShop FR-03 Spec Mock Server - 23120146` tại `https://69a8049a-fd3e-48a0-8cb2-dc4486e3c12d.mock.pstmn.io` (lưu kèm bản JSON `api1-fr03-mock.postman_collection.json`). |
| 8 | **Monitors** | Tạo Monitor định kỳ `EShop FR-03 Daily Contract Monitor - 23120146` (chạy hằng ngày 09:00 `Asia/Ho_Chi_Minh`) kiểm tra hợp đồng API trên Mock Server. |
| 9 | **Newman CLI + `htmlextra` Reporter** | Thực thi non-GUI xuất toàn bộ HTML & JSON reports trên `http://localhost:3000` và tích hợp vào GitHub Actions. |

### Bằng chứng Anti-AI-Cheat (`X-Student-Id: 23120146` & `localhost:3000`)

![Postman Console Evidence on localhost:3000](evidence2.png)

![Postman Request Headers & Mock Server Evidence](evidence.png)

### Tổng quan Newman HTML Reports (3 APIs trên `http://localhost:3000`)

![API 1 Newman Summary](screenshots/newman/api1-fr03-newman-summary.png)

![API 2 Newman Summary](screenshots/newman/api2-fr10-newman-summary.png)

![API 3 Newman Summary](screenshots/newman/api3-fr14-newman-summary.png)

---

## 4. Tích hợp CI/CD (GitHub Actions + Newman)

Pipeline [.github/workflows/api-tests.yml](../.github/workflows/api-tests.yml) tự động khởi chạy backend EShop trên `ubuntu-latest`, chạy Newman và upload Artifact `newman-ci-html-report`:

- **Sample Commit 1 — All-Passing (✅):** Commit [`15c0330`](https://github.com/Taylor3691/eshop-sut/commit/15c0330) → [Run #47734389903](https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903) (`12/12` passed, Artifact `newman-ci-html-report` 15.6 KB).
- **Sample Commit 2 — 1 Failing Test Case (❌):** Commit [`be0dcf8`](https://github.com/Taylor3691/eshop-sut/commit/be0dcf8) → [Run #47734432649](https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649) (`12` passed / `1` failed ở `BUG-FR03-01`, Artifact vẫn được upload).

Chi tiết cấu hình và 5 ảnh chụp màn hình xem tại `hw06/cicd-report.md` / `hw06/cicd-report.pdf`.

---

## 5. Agent Skill — Thiết kế AI-Driven API Test Generator (G9.5 Create)

- **Sơ đồ kiến trúc tự thiết kế & chỉnh sửa:** `hw06/AI API Test Generator Architecture.pdf` (6 khối tuần tự: *Input Specification → Spec & Oracle Parser → 4-Stage AI Test Generator → Human-in-the-Loop Gate (có vòng phản hồi về bước 3) → Compiler & CI/CD Runner → Verification Outputs*).
- **Pseudocode hoàn chỉnh:** `hw06/ai-test-generator-pseudocode.py`.
- **Reusable Agent Skill đã cài đặt trong repo:** `.agents/skills/api-testing-eshop/SKILL.md`.

---

## 6. Báo cáo Bug & Phụ lục AI

- **Tổng số Bug thật phát hiện:** **25 bugs** (10 bugs API 1, 6 bugs API 2, 9 bugs API 3) — trong đó **11 bugs do Human Extension phát hiện mà AI bỏ sót**. Tất cả đã mở thành **GitHub Issues `#269` → `#293`** có đính kèm ảnh chụp bằng chứng hiển thị trực tiếp (xem chi tiết tại `hw06/bug-report.md` / `bug-report.pdf`).
- **AI Audit Report & AI Critique (200–300 từ):** Đính kèm đầy đủ tại `hw06/AI-audit-report.md/.pdf` và `hw06/AI-critique.md/.pdf`.
