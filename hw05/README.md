# Hồ Sơ Nộp Bài HW05 — Kiểm Thử Hiệu Năng (`23120146`)

- **MSSV:** `23120146`
- **Họ và tên:** Hoàng Ngọc
- **Bài tập:** `HW05-AI` — Performance Testing (EShop Backend API)
- **Kho lưu trữ GitHub công khai:** `https://github.com/Taylor3691/eshop-sut/tree/hw05/ngoc/hw05`
- **Video Demo chính (YouTube Unlisted, ≥ 6 phút):** https://youtu.be/fZhmx0dh028
- **Video Demo Agent Skill (YouTube):** https://youtu.be/pHucbWK0dvs

---

## 1. Báo Cáo Tóm Tắt Kiểm Thử (Test Summary Report)

- **Luồng End-to-End được chọn (Quản trị Danh mục — không trùng lặp trong nhóm):**
  - **Auth-heavy:** `POST /api/login` (cấp JWT & kiểm chứng cơ chế khóa tài khoản trong Stress/Spike)
  - **Read-heavy:** `GET /api/categories`, `GET /api/products`
  - **Transactional:** `POST /api/categories` → `PUT /api/categories/:id` → `DELETE /api/categories/:id` (CRUD tự dọn dữ liệu)
- **Cấu hình phần cứng thực thi:** Máy `MSI` (`Cyborg 14 A13VE`, Intel Core `i7-13620H` 16 CPUs, `16 GB RAM`, Windows 11)
- **Các kịch bản đã thực thi (Apache JMeter `5.6.3`):**

| Kịch bản | File Test Plan | Listener riêng | Số mẫu | Thời lượng | Thông lượng | Tỷ lệ lỗi | p95 tổng |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Load** | `23120146_Load_20261122.jmx` | Summary Report | `2,062` | `118.81s` | `17.36 RPS` | `0.00%` | `27.0 ms` |
| **Stress** | `23120146_Stress_20261122.jmx` | Aggregate Report | `16,389` | `149.79s` | `109.41 RPS` | `1.78%` *(lockout)* | `1,023.6 ms` |
| **Spike** | `23120146_Spike_20261122.jmx` | View Results Tree | `11,432` | `59.72s` | `191.42 RPS` | `1.80%` *(lockout)* | `1,115.0 ms` |
| **Endurance** | `23120146_Endurance_20261122.jmx` | Response Time Graph | `30,197` | `598.83s` | `50.43 RPS` | `0.00%` | `79.0 ms` |

- **Ngưỡng chịu tải thực nghiệm của phần cứng (Endurance 10 phút với 40 VUs):**
  - **Thông lượng ổn định tối đa (Max Stable RPS):** **`50.43 RPS`** (trạng thái ổn định từ phút 2–10 giữ đều `50.7 – 52.5 RPS`, `0.00%` lỗi, `p95 = 79.0 ms`, `p99 = 180.0 ms`).
  - **Trần bộ nhớ backend quan sát được (Memory Ceiling):** **`~84.9 MB`** (tiến trình `Node.js JavaScript Runtime`; CPU `1.9%`, Disk `0.8 MB/s`, không rò rỉ bộ nhớ).
  - **Điểm bão hòa:** Vượt quá `40 VUs`, cơ chế ghi đĩa đồng bộ của SQLite (Disk hệ thống chạm `57%` tại `120 VUs`) làm `p95` vượt quá `1,000 ms`.
- **Số lỗi & vấn đề hiệu năng đã báo cáo:** **`3` GitHub Issues** ([#244](https://github.com/Taylor3691/eshop-sut/issues/244) `BUG-PERF-01`: lỗi lockout `+2`/180s/không reset FR-02; [#245](https://github.com/Taylor3691/eshop-sut/issues/245) `BUG-PERF-02`: thiếu kiểm tra quyền `role=admin` trên `/api/categories` FR-12/SEC-03; [#246](https://github.com/Taylor3691/eshop-sut/issues/246) `BUG-PERF-03`: nghẽn ghi đĩa SQLite làm `p95` chậm đi >35×). Chi tiết xem [bug-report.md](bug-report.md) & [bug-report.pdf](bug-report.pdf).

---

## 2. Bảng Tự Đánh Giá (Assessment Template)

| STT | Tiêu chí chấm điểm (Criteria) | Điểm tối đa | Điểm tự đánh giá |
| :---: | :--- | :---: | :---: |
| **1** | Task 1 — Load testing | 30 | 30 |
| **2** | Task 1 — Stress testing | 20 | 20 |
| **3** | Task 1 — Spike testing | 20 | 20 |
| **4** | Task 2 — AI analysis + misinterpretation hunt (đối chiếu giá trị đúng từ log gốc) | 10 | 10 |
| **5** | Task 3 — Continuous Performance Testing proposal (G9.6) | 10 | 10 |
| **6** | Agent Skills | 10 | 10 |
| | **Tổng cộng (Total)** | **100** | **100** |

*(Cập nhật lại điểm tự đánh giá trong bảng trên và tên file nén `23120146_HW05_AI_Performance_<Điểm>.zip` trước khi nộp nếu không quay video demo Agent Skill.)*

---

## 3. Danh Mục Tài Liệu Trong Gói Nộp Bài

- `main-report.md` & `main-report.pdf` — Báo cáo chính (Task 1, Task 2 săn lỗi AI & đánh giá tối ưu, Task 3 Continuous Performance Testing).
- `bug-report.md` & `bug-report.pdf` — Báo cáo 3 lỗi thật kèm ảnh chụp trang GitHub Issues (`#244`, `#245`, `#246`).
- `AI-audit-report.md` & `AI-audit-report.pdf` — Phụ lục nhật ký tương tác AI bắt buộc.
- `AI-critique.md` & `AI-critique.pdf` — Đoạn phê bình AI bắt buộc (200–300 từ).
- `test-plans/` — Đầy đủ 4 kịch bản JMeter `.jmx` (`Load`, `Stress`, `Spike`, `Endurance`).
- `data/` — Các tệp CSV tham số hóa (`users_load.csv`, `users_stress.csv`, `categories.csv`).
- `results/` — Toàn bộ 4 file `.jtl` thô đầy đủ và 4 thư mục báo cáo HTML Dashboard.
- `screenshots/` — `dxdiag.png`, `load.png`, `stress.png`, `spike.png`, `endurance.png` và thư mục `github-issues/`.
- `skill/` (và `.agents/skills/performance-testing-eshop/`) — Agent Skill tái sử dụng + script `analyze_jtl.py`.
- `git-log.txt` — Lịch sử Git commit từng bước thực hiện.
