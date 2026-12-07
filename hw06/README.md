# Hồ Sơ Nộp Bài HW06 — API Testing (`23120146`)

- **Sinh viên thực hiện:** Hoàng Ngọc
- **MSSV (`X-Student-Id`):** `23120146`
- **Bài tập:** `HW06-AI` — API Testing (EShop Backend REST API)
- **Kho lưu trữ GitHub Public:** https://github.com/Taylor3691/eshop-sut/tree/hw06/ngoc
- **Trang GitHub Issues (25 Bugs `#269`–`#293`):** https://github.com/Taylor3691/eshop-sut/issues?q=is%3Aissue+is%3Aopen+%5BHW06%5D
- **GitHub Actions CI/CD:**
  - Sample Run 1 (All-Passing ✅ — `15c0330`): https://github.com/Taylor3691/eshop-sut/actions/runs/47734389903
  - Sample Run 2 (1 Failing Test Case ❌ — `be0dcf8`): https://github.com/Taylor3691/eshop-sut/actions/runs/47734432649
- **Postman Mock Server Live:** https://69a8049a-fd3e-48a0-8cb2-dc4486e3c12d.mock.pstmn.io

---

## 1. Bảng Tự Chấm Điểm (Self-Assessment Table)

| No. | Criteria | Grade | Self-Assessed Grade |
| :---: | :--- | :---: | :---: |
| **1** | API 1 — Pool A (`FR-03`: `POST /api/forgot-password` & `/api/reset-password`) — full pipeline (generate + audit + extend + execute + bugs) | 30 | **29** |
| **2** | API 2 — Pool B (`FR-10`: `PUT /api/orders/:id/cancel`) — full pipeline (same criteria) | 30 | **29** |
| **3** | API 3 — Pool C (`FR-14`: `POST / PUT / DELETE /api/categories`) — full pipeline (same criteria) | 30 | **29** |
| **4** | Agent Skills (AI-driven API test generator — diagram + pseudocode + reusable skill `.agents/skills/api-testing-eshop/SKILL.md`) | 10 | **9** |
| | **Total** | **100** | **96** |

> **Tên file nộp Moodle đề xuất:** `23120146_HW06_AI_API_096.zip`

---

## 2. Báo Cáo Tóm Tắt Kiểm Thử (Test Summary Report)

- **Số lượng APIs kiểm thử:** **3 APIs** (1 từ mỗi Pool A, B, C — không trùng lặp trong nhóm)
- **Tổng số test cases sinh bởi AI (Bước 1):** **120** (40 / API; sau Audit Bước 2: `75 VALID`, `30 INCOMPLETE`, `15 INVALID` — đã sửa 100%)
- **Tổng số test cases mở rộng thủ công (Bước 3):** **19** (`7 + 6 + 6`, vượt mức tối thiểu ≥ 5 / API)
- **Tổng số test cases đã thực thi (Bước 4):** **139** (`47 + 46 + 46`)
- **Kết quả thực thi Newman trên `http://localhost:3000` (`X-Student-Id: 23120146`):**
  - **Passed:** **77**
  - **Failed (Real Bugs so với Oracle `README.md`):** **62**
- **Tổng số Bug thật báo cáo (Markdown + GitHub Issues `#269`–`#293`):** **25 bugs** (14 từ AI + **11 bugs AI bỏ sót** phát hiện nhờ Human Extension)

| API / Pool | Endpoints | Generated (AI) | Added (Human) | Executed | Passed | Failed | Bugs Reported |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **API 1 — Pool A (`FR-03`)** | `POST /api/forgot-password`, `POST /api/reset-password` | 40 | 7 | 47 | 21 | 26 | 10 (`#269`–`#278`) |
| **API 2 — Pool B (`FR-10`)** | `PUT /api/orders/:id/cancel` | 40 | 6 | 46 | 38 | 8 | 6 (`#279`–`#284`) |
| **API 3 — Pool C (`FR-14`)** | `POST / PUT / DELETE /api/categories` | 40 | 6 | 46 | 18 | 28 | 9 (`#285`–`#293`) |
| **Tổng cộng** | **3 APIs** | **120** | **19** | **139** | **77** | **62** | **25** |

---

## 3. Danh mục Tài liệu trong Gói Nộp Bài (`hw06/`)

- **Báo cáo chính:** `main-report.md`, `main-report.pdf`
- **Báo cáo lỗi (25 Bugs + GitHub Issues):** `bug-report.md`, `bug-report.pdf`, `screenshots/github-issues/` (26 PNGs), `screenshots/bugs/` (24 PNGs)
- **Báo cáo CI/CD (GitHub Actions):** `cicd-report.md`, `cicd-report.pdf`, `screenshots/cicd/` (5 PNGs), `.github/workflows/api-tests.yml`
- **Phụ lục AI bắt buộc:** `AI-audit-report.md`, `AI-audit-report.pdf`, `AI-critique.md`, `AI-critique.pdf` (222 từ — chuẩn 200–300 từ)
- **File Excel tổng hợp (139 TCs + Test Summary):** `HW06_23120146_TestCases_Summary.xlsx`
- **Postman Collections, Environments, CSV & Newman HTML Reports:** `postman/`, `reports/`, `evidence.png`, `evidence2.png`, `evidence3.png`, `evidence4.png`, `screenshots/newman/`
- **Agent Skill & AI Test Generator (G9.5):** `AI API Test Generator Architecture.pdf`, `ai-test-generator-pseudocode.py`, `.agents/skills/api-testing-eshop/SKILL.md`
- **Lịch sử Git Commit:** `git-log.txt`
