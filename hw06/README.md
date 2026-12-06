# HW06 — API Testing (EShop SUT)

- **MSSV:** `23120175`
- **Public GitHub Repository:** https://github.com/Taylor3691/eshop-sut
- **Nhánh chính (SUT gốc + đầy đủ bài làm):** https://github.com/Taylor3691/eshop-sut/tree/hw06/toanhuynh
- **Nhánh demo CI/CD (2 sample commits):** https://github.com/Taylor3691/eshop-sut/tree/ci-demo
- **GitHub Actions CI/CD Runs:**
  - Baseline (SUT gốc — `hw06/toanhuynh`): https://github.com/Taylor3691/eshop-sut/actions/runs/47480052061
  - Sample 1 — All-Passing (`ci-demo`, `77e9610`): https://github.com/Taylor3691/eshop-sut/actions/runs/47480261045
  - Sample 2 — 1 Failing `B-HUM-007` (`ci-demo`, `674d809`): https://github.com/Taylor3691/eshop-sut/actions/runs/47480363045

---

## 1. Self-Assessment Table (Bảng tự chấm điểm)

| No. | Criteria | Grade | Self-Assessed Grade |
| :--- | :--- | ---: | ---: |
| 1 | API 1 — Pool A `GET /api/products` — full pipeline (generate + audit + extend + execute + bugs) | 30 | 29 |
| 2 | API 2 — Pool B `GET /api/orders/:id` — full pipeline (generate + audit + extend + execute + bugs) | 30 | 29 |
| 3 | API 3 — Pool C `PUT /api/admin/orders/:id/status` — full pipeline (generate + audit + extend + execute + bugs) | 30 | 29 |
| 4 | Agent Skills (AI-driven test generator: self-drawn diagram + pseudocode) | 10 | 8 |
| | **Total** | **100** | **95** |

*(Tên file ZIP tương ứng: `23120175_HW06_AI_API_095.zip` — điều chỉnh nếu bạn cập nhật điểm tự chấm trước khi nộp.)*

---

## 2. Test Summary Report

- **Số API kiểm thử:** **3** (Pool A: `GET /api/products`, Pool B: `GET /api/orders/:id`, Pool C: `PUT /api/admin/orders/:id/status`).
- **Tổng số test case:** **178** (**156** ca AI giữ lại sau audit + **22** tự bổ sung `HUM`). AI sinh ban đầu **160** ca (Pool A 65, Pool B 40, Pool C 55); 4 ca schema trùng của Pool A (`A-AI-060`, `061`, `062`, `065`) bị đánh `INVALID` và gộp vào `A-AI-059`.
- **Kết quả Audit (trên 160 ca AI sinh ban đầu):** **89 VALID**, **51 INCOMPLETE**, **20 INVALID** (16 ca sửa lại + 4 ca gộp).
- **Kết quả thực thi trên SUT local (`http://localhost:3000`, `X-Student-Id: 23120175`):**
  - **Đã chạy:** **175** ca (3 ca Pool C `Blocked` do phụ thuộc biên `orderId = 1` trong phiên chạy liên tục; `0` ca `Not run`).
  - **Pass:** **105** | **Fail:** **40** | **Observation `[EXP]`:** **30** | **Blocked:** **3**.
  - **Lượt Newman toàn bộ (`reports/newman-report-all.html`):** 231 items, **880 HTTP requests**, **1,062 assertions** (137 fail thuộc bug thật & quan sát exploratory).
- **Tổng số lỗi thật đã báo cáo (GitHub Issues):** **12** (`#247`–`#258`).

| Pool | Endpoint | AI (giữ lại sau audit) | Human Added | Total | Executed | Pass | Fail | Observation `[EXP]` | Blocked | Bugs (GitHub Issues) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **Pool-A** | `GET /api/products` | 61 *(65 sinh, 4 gộp)* | 7 | 68 | 68 | 56 | 11 | 1 | 0 | 5 (`#247`–`#251`) |
| **Pool-B** | `GET /api/orders/:id` | 40 | 8 | 48 | 48 | 21 | 13 | 14 | 0 | 3 (`#252`–`#254`) |
| **Pool-C** | `PUT /api/admin/orders/:id/status` | 55 | 7 | 62 | 59 | 28 | 16 | 15 | 3 | 4 (`#255`–`#258`) |
| **TOTAL** | **3 APIs** | **156** *(160 sinh)* | **22** | **178** | **175** | **105** | **40** | **30** | **3** | **12 (`#247`–`#258`)** |

> **Lưu ý:** Postman Monitor chạy định kỳ trên Postman Mock Server (13 Saved Examples) chỉ kiểm tra contract/schema của các ví dụ, **không** kiểm thử SUT thật và **không** được tính vào bảng Test Summary ở trên.

---

## 3. Danh mục tài liệu trong bài nộp

| Tài liệu | Đường dẫn trong repo |
| --- | --- |
| **Main Report** (Markdown + xuất PDF) | `hw06/HW06_Report.md` |
| **AI Audit Report** (Markdown + xuất PDF) | `hw06/AILOG.md` |
| **AI Critique** (267 từ, Markdown + xuất PDF) | `hw06/AI_Critique.md` |
| **Test Oracle Policy** | `hw06/test-oracle-policy.md` |
| **Excel Test Cases & Test Summary** | `HW06_TestCases.xlsx` |
| **Postman Collection & Environment** | `postman/EShop-HW06.postman_collection.json`, `postman/Local.postman_environment.json` |
| **Data-driven Files** | `postman/data/pool-a-search.json`, `pool-b-order-ids.json`, `pool-c-transitions.json` |
| **Newman HTML Report (chính)** | `reports/newman-report-all.html` |
| **Danh sách 11 tính năng Postman** | `hw06/postman-features.md` |
| **Bằng chứng `X-Student-Id` Console** | `reports/postman-console-student-id.png` |
| **CI/CD Workflow & Report** | `.github/workflows/api-tests.yml`, `hw06/cicd-report.md`, `reports/ci-run-*.png` |
| **Bug Report & Ảnh GitHub Issues** | `bug-report.md`, `reports/github-issue-247.jpg` … `258.jpg` |
| **AI Test-Generator (Diagram + Pseudocode)** | `hw06/test-generator/test-generator-design.png`, `test-generator-design.excalidraw`, `test-generator-pseudocode.md` |
| **Agent Skill `api-testgen`** | `.claude/skills/api-testgen/` — gọi bằng `/api-testgen <pool: a\|b\|c\|d> <phase: extract\|matrix\|generate\|review\|postman>`; `pools/d.md` là pool phụ dùng cho video demo |
| **Agent Skill demo video (YouTube)** | [https://youtu.be/ElSueX1ivhM](https://youtu.be/ElSueX1ivhM) — skill `.claude/skills/api-testgen`, demo sinh test cho `POST /api/login` |
| **Git Commit Log** (text) | `hw06/git-commit-log.txt` |
| **Chi tiết từng Pool (Generate/Audit/Final)** | `hw06/pool-a/`, `hw06/pool-b/`, `hw06/pool-c/` |

---

## 4. Hướng dẫn chạy lại bộ test Newman trên local

```bash
# 1. Khởi động backend SUT sạch
cd backend && npm ci && node server.js &

# 2. Chạy toàn bộ 3 Pool bằng Newman (kèm X-Student-Id)
cd ..
npx newman run postman/EShop-HW06.postman_collection.json \
  -e postman/Local.postman_environment.json \
  --env-var "studentId=23120175" \
  --folder "00-Setup-Auth" \
  --folder "Pool-A-Products" \
  --folder "Pool-B-Order-Detail" \
  --folder "Pool-C-Admin-Order-Status" \
  -r cli,htmlextra \
  --reporter-htmlextra-export reports/newman-report-all.html
```
