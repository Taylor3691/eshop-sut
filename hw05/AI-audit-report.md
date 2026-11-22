# Báo Cáo Kiểm Toán Sử Dụng AI — AI Audit Report (Phụ Lục Bắt Buộc — HW05)

**Khai báo bắt buộc (Declaration):** I use AI tools for the following tasks: phân tích yêu cầu đề bài HW05, lựa chọn luồng nghiệp vụ backend không trùng lặp với thành viên nhóm, sinh dữ liệu CSV và các kịch bản Apache JMeter `.jmx` (Load, Stress, Spike, Endurance), hỗ trợ xử lý sự cố chạy GUI/CLI và xuất báo cáo HTML, thực hiện phân tích thô ban đầu trên log `.jtl` (để sinh viên tự rà soát lỗi AI hiểu sai và thẩm định tính khả thi tối ưu), đề xuất kiến trúc Kiểm thử Hiệu năng Liên tục (Continuous Performance Testing), và xây dựng Agent Skill tái sử dụng.

---

## Tổng Hợp Công Cụ Sử Dụng

- **Trợ lý AI chính:** Antigravity (Gemini) — trợ lý tương tác trực tiếp trên workspace cho việc phân tích yêu cầu, sinh tệp JMX/CSV, viết script hỗ trợ, đối chiếu số liệu gốc và hoàn thiện tài liệu.
- **Tác nhân AI phụ cho Task 2 (Săn lỗi AI hiểu sai):** Gemini Flash-Lite subagent (`Initial AI Log Analyst`) — được yêu cầu phân tích các lát cắt thô từ file `.jtl` mà không được xem `statistics.json`, `backend/server.js` hay ảnh Task Manager nhằm tạo ra kết quả phân tích AI nguyên bản để sinh viên tự kiểm chứng.
- **Công cụ kiểm thử hiệu năng:** Apache JMeter `5.6.3` (OpenJDK `21.0.11`).
- **Công cụ giám sát tài nguyên & quay demo:** Windows 11 Task Manager (lọc `node.js`), `dxdiag`, OBS Studio.
- **Mức Bloom-AI thể hiện:** `G9.2 (Apply)`, `G9.3 (Analyse)`, `G9.4 (Collaborate)`, `G9.6 (Disrupt)`.

---

## Nhật Ký Tương Tác AI (Interaction Log)

### Tương tác #1 — Phân tích tổng thể yêu cầu bài tập HW05
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 01:55`
- **Prompt của sinh viên:**
  > Bạn giải thích HW05 tôi cần phải làm những gì
- **Kết quả AI tạo ra:**
  > Đọc toàn bộ `2026.HW05.Performance Testing_En.pdf`, `README.md` và `api_specification.md`; tổng hợp bảng yêu cầu tiếng Việt gồm chọn phạm vi 3 nhóm endpoint, Task 1 (Load/Stress/Spike/Endurance, CSV data-driven, 3 kiểu Listener không trùng, giám sát tài nguyên, `dxdiag`, video ≥ 6 phút), Task 2 (phân tích AI + săn lỗi hiểu sai + đánh giá tối ưu), Task 3 (Continuous Performance Testing + Flowchart + Trade-offs), Agent Skill (10 điểm), ràng buộc Anti-AI-Cheat và checklist đóng gói `.zip`.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Đối chiếu thang điểm chi tiết (30/20/20/10/10/10) và tổng hợp danh sách luồng của các bạn cùng nhóm để tránh trùng lặp.

---

### Tương tác #2 — Lựa chọn luồng End-to-End không trùng lặp nhóm
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 04:11`
- **Prompt của sinh viên:**
  > Đăng nhập → Tìm kiếm sản phẩm → Xem chi tiết sản phẩm → Thêm vào giỏ hàng → Thanh toán
  > Đăng nhập → Lịch sử đơn hàng → Chọn đơn hàng → Hủy đơn hàng → Kiểm tra status → Đăng xuất
  > Đăng nhập → Lấy danh sách sản phẩm → Thêm sản phẩm vào giỏ → Thanh toán → Kiểm tra đơn hàng
  > Đăng nhập → Xem chi tiết sản phẩm → Thêm vào giỏ → Áp mã giảm giá → Thanh toán
  > Đây là các luồng bạn tôi, bạn thiết kế cho tôi luồng nào mà đáp ứng yêu cầu nhưng dễ thực hiện, dễ làm không tốn nhiều thời gian
- **Kết quả AI tạo ra:**
  > Đọc `backend/server.js` và `backend/database.js`, đề xuất 2 phương án không trùng lặp: Phương án 1 (Admin Category CRUD: `POST /api/login` → `GET /api/categories` + `GET /api/products` → `POST/PUT/DELETE /api/categories`) và Phương án 2 (Quản lý hồ sơ cá nhân). Phân tích ưu điểm tự dọn dữ liệu, không trùng khóa `UNIQUE` và khả năng bộc lộ các lỗi thực tế (`FR-02`, `FR-12`) của Phương án 1.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Chốt chọn Phương án 1 với Apache JMeter (`23120146`, ngày `20261122`, đường dẫn cục bộ `D:\Tools\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat`).

---

### Tương tác #3 — Sinh dữ liệu CSV và 4 Test Plan JMeter theo từng bước
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 04:17`
- **Prompt của sinh viên:**
  > tôi chọn phương án 1, sử dụng jmeter
  > 1. mssv 23120146 và chọn ngày thật
  > 2. tui đã tải jmeter và để trong D/tools/apache-mêtr
  > 3. ổn
- **Kết quả AI tạo ra:**
  > Tạo `hw05/data/users_load.csv`, `hw05/data/users_stress.csv` (90% admin hợp lệ + 10% `test@eshop.com` sai mật khẩu để kiểm thử lockout), `hw05/data/categories.csv` (25 dòng tiếng Việt), 4 test plan JMeter `5.6.3` (`23120146_Load_20261122.jmx`, `23120146_Stress_20261122.jmx`, `23120146_Spike_20261122.jmx`, `23120146_Endurance_20261122.jmx`) với 4 Listener riêng biệt và script `hw05/run-scenario.ps1`. Kiểm tra chạy thử 8 giây đạt `16/16` request thành công (`0%` lỗi).
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Khi chạy thử trên JMeter GUI (`12:04–12:14`), sinh viên phát hiện AI tắt nhầm Listener `Response Time Graph` (`enabled="false"`) và bỏ trống `Filename` khiến lần chạy 10 phút đầu không lưu kết quả. Sinh viên yêu cầu bật lại `enabled="true"`, cấu hình đường dẫn lưu `.jtl`, sửa lỗi khoảng trắng thẻ XML `<code >`, và tự chạy lại đủ 4 kịch bản trên máy thật `MSI`.

---

### Tương tác #4 — Hỗ trợ chạy JMeter GUI/CLI, xuất HTML Report và xác minh 4 file `.jtl`
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 12:02 – 20:49`
- **Prompt của sinh viên:**
  > [Chuỗi prompt xử lý sự cố chạy JMeter GUI, xuất HTML khi hộp thoại `Tools → Generate HTML report` báo lỗi trên Windows, căn chỉnh khung hình quay OBS gồm Task Manager + JMeter, xác định thời điểm chụp screenshot từng kịch bản và kiểm tra số liệu từng file `.jtl` sau khi chạy xong.]
- **Kết quả AI tạo ra:**
  > Giải thích nguyên nhân GUI không lưu file, viết script `hw05/jtl-to-html.ps1` thay thế hộp thoại GUI lỗi, kiểm tra số liệu thật cho từng file `.jtl` (`Load`: 2,062 mẫu / 0% lỗi; `Stress`: 16,389 mẫu / 1.78% lỗi lockout; `Spike`: 11,432 mẫu / 1.80% lỗi lockout; `Endurance`: 30,197 mẫu / 0% lỗi / 50.43 RPS), chuẩn hóa tên file (`23120146_Stress_20261122.jtl`, `dxdiag.png`, `spike.png`) và xuất đủ 4 thư mục HTML Dashboard.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Trực tiếp vận hành backend EShop, restart `node server.js` reset lockout giữa Stress và Spike, chụp đủ 5 ảnh màn hình (`dxdiag`, `load`, `stress`, `spike`, `endurance`) và quay đủ tư liệu OBS.

---

### Tương tác #5 — Phân tích log `.jtl` thô bằng AI (Dữ liệu đầu vào cho Task 2 Misinterpretation Hunt)
- **Tên công cụ AI:** Gemini Flash-Lite (`Initial AI Log Analyst` subagent)
- **Ngày và giờ:** `2026-11-22 21:05`
- **Prompt của sinh viên:**
  > Đọc 100 dòng đầu và 50 dòng cuối của 3 file `.jtl` gốc (`Load`, `Stress`, `Spike`) để phân tích số mẫu, RPS, tỷ lệ lỗi và nguyên nhân gốc, độ trễ trung bình & `p95`, đề xuất ngưỡng SLA và 6 giải pháp tối ưu backend cụ thể.
- **Kết quả AI tạo ra:**
  > Ước lượng Stress đạt `~18,141` mẫu (`120.9 RPS`, `~0.5%` lỗi) và Spike đạt `~12,668` mẫu (`211.1 RPS`, `~0.3%` lỗi, `p95 ~620–650 ms`). Quy lỗi `401/403` cho *"tranh chấp khóa DB, race condition tạo token và cạn kiệt SQLite connection pool"*. Đề xuất 6 hướng tối ưu gồm SQLite WAL + connection pooling, cache Redis/LRU, DB index (`email`, `category_id`), async JWT, gom nhóm transaction và Node.js Clustering / PM2.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Dùng `analyze_jtl.py`, `statistics.json`, mã nguồn `backend/server.js`/`database.js` và ảnh `stress.png` để đối chiếu từng nhận định; phát hiện **5 lỗi hiểu sai/đọc nhầm lớn** (đếm dư >10% mẫu, đánh giá thấp tỷ lệ lỗi 3.5×–6×, hụt `465–495 ms` ở `p95` Spike, đoán sai nguyên nhân lỗi lockout `401/403`, bịa đặt SQLite connection pool) và phân loại rạch ròi 6 đề xuất thành **Khả thi** hay **Ảo giác**.

---

### Tương tác #6 — Xây dựng Agent Skill, đăng GitHub Issues và tổng hợp báo cáo tiếng Việt
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 21:05 – 21:40`
- **Prompt của sinh viên:**
  > Tôi đã update screenshot / Bạn đăng dùm tôi 3 issue rồi capture về làm file PDF bug issue page đi / Chuyển hết tất cả thành tiếng việt cho tôi
- **Kết quả AI tạo ra:**
  > Trích xuất thông số CPU/RAM/Disk từ 5 ảnh chụp màn hình, xây dựng Agent Skill `.agents/skills/performance-testing-eshop/` (`SKILL.md` + `scripts/analyze_jtl.py`), đăng trực tiếp 3 GitHub Issues thật (`#244`, `#245`, `#246`) kèm 4 ảnh chụp trang Issues, hoàn thiện toàn bộ báo cáo bằng tiếng Việt (`main-report`, `bug-report`, `AI-audit-report`, `AI-critique`, `README.md`), xuất toàn bộ bản PDF và tạo các Git commit theo từng bước.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Kiểm tra chéo toàn bộ bảng số liệu với `statistics.json` và dòng log `.jtl` gốc, xác minh độ dài đoạn AI Critique (261 từ, chuẩn 200–300 từ), rà soát 3 GitHub Issues thực tế (`#244`, `#245`, `#246`) trên repo.

---

### Tương tác #7 — Demo tái sử dụng Agent Skill trên nhóm Endpoint mới & Đóng gói bài nộp
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-23 04:32 – 04:55`
- **Prompt của sinh viên:**
  > bạn sử dụng `@[.agents/skills/performance-testing-eshop/SKILL.md]` làm bước 1, kết quả để ở root project / làm bước thứ 2, kết để trong folder w-step 2 / cập nhật link YouTube demo chính (`https://youtu.be/fZhmx0dh028`) và Agent Skill (`https://youtu.be/pHucbWK0dvs`)
- **Kết quả AI tạo ra:**
  > Nạp `SKILL.md` và áp dụng end-to-end trên nhóm endpoint mới (**User Profile & Catalog**: `POST /api/login` → `GET /api/products` → `GET/PUT /api/users/me`), sinh đầy đủ tài liệu ánh xạ, 3 tệp CSV (`w-step1/`) và 4 kịch bản JMeter `5.6.3` (`w-step 2/`). Cập nhật 2 link YouTube vào báo cáo, xuất lại 4 bản PDF, refresh `git-log.txt` và đóng gói file `.zip` nộp Moodle.
- **Rà soát & chỉnh sửa của sinh viên (Human review):** Tự quay và lồng tiếng Việt video demo chính (`https://youtu.be/fZhmx0dh028`), quay video demo Agent Skill (`https://youtu.be/pHucbWK0dvs`), kiểm tra danh sách tệp trong gói `.zip` trước khi nộp.
