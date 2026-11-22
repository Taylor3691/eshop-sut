# Báo Cáo Kiểm Toán Sử Dụng AI — AI Audit Report (Phụ Lục Bắt Buộc — HW05)

- **MSSV:** `23120146`
- **Họ và tên:** Hoàng Ngọc

**Khai báo bắt buộc (Declaration):** I use AI tools for the following tasks: phân tích yêu cầu đề bài HW05, lựa chọn luồng nghiệp vụ backend không trùng lặp với thành viên nhóm, sinh dữ liệu CSV và các kịch bản Apache JMeter `.jmx` (Load, Stress, Spike, Endurance), hỗ trợ xử lý sự cố chạy GUI/CLI và xuất báo cáo HTML, thực hiện phân tích thô ban đầu trên log `.jtl` (để sinh viên tự rà soát lỗi AI hiểu sai và thẩm định tính khả thi tối ưu), đề xuất kiến trúc Kiểm thử Hiệu năng Liên tục (Continuous Performance Testing), và xây dựng Agent Skill tái sử dụng.

---

## 1. Tổng Hợp Công Cụ Sử Dụng

| Hạng mục | Công cụ / Phiên bản | Mục đích sử dụng |
| :--- | :--- | :--- |
| **Trợ lý AI chính** | Antigravity (Gemini) | Phân tích yêu cầu, khảo sát mã nguồn API, sinh tệp CSV/JMX, viết script hỗ trợ, kiểm chứng số liệu gốc và hoàn thiện báo cáo. |
| **Tác nhân AI phụ (Task 2)** | Gemini Flash-Lite (`Initial AI Log Analyst`) | Phân tích độc lập các lát cắt log `.jtl` thô (không có `statistics.json`, source code hay Task Manager) để làm đầu vào cho bài săn lỗi AI hiểu sai. |
| **Công cụ Performance Test** | Apache JMeter `5.6.3` (OpenJDK `21.0.11`) | Thực thi các kịch bản Load, Stress, Spike, Endurance và xuất báo cáo HTML Dashboard. |
| **Giám sát & Ghi hình** | Windows 11 Task Manager, `dxdiag`, OBS Studio | Giám sát CPU/RAM/Disk của tiến trình `Node.js` cùng khung hình với JMeter và ghi hình demo. |
| **Mức Bloom-AI mục tiêu** | `G9.2 (Apply)`, `G9.3 (Analyse)`, `G9.4 (Collaborate)`, `G9.6 (Disrupt)` | Áp dụng AI theo từng bước kỹ thuật, phản biện sai lệch và đề xuất mô hình CPT. |

---

## 2. Nhật Ký Tương Tác AI Chi Tiết (Interaction Log)

> **Nguyên tắc ghi nhận:** Toàn bộ prompt dưới đây được trích nguyên bản từ phiên làm việc thực tế của sinh viên (chỉ chuẩn hóa trình bày/ngắt dòng cho dễ đọc, không bịa đặt hay thay đổi nội dung thật), kèm theo mục tiêu kỹ thuật của từng bước theo chiến lược **AI-First từng bước**.

---

### Tương tác #1 — Khảo sát đặc tả đề bài HW05 & xác định cấu trúc đầu ra
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 01:55`
- **Mục tiêu bước thực hiện:** Nắm rõ yêu cầu cốt lõi, thang điểm (30/20/20/10/10/10), quy định Anti-AI-Cheat và các tệp bắt buộc trước khi thiết kế kiểm thử.
- **Prompt thực tế của sinh viên:**
  > *"Bạn giải thích HW05 tôi cần phải làm những gì"*
- **Tóm tắt đầu ra của AI:**
  > Đọc `2026.HW05.Performance Testing_En.pdf`, `README.md` và `api_specification.md`; tổng hợp chi tiết các yêu cầu Task 1 (Load/Stress/Spike/Endurance, CSV data-driven, 3 Listener khác nhau, giám sát tài nguyên, `dxdiag`, video ≥ 6 phút), Task 2 (săn lỗi AI hiểu sai & đánh giá tối ưu), Task 3 (CPT + Flowchart + Trade-offs), Agent Skill (10 điểm) và checklist nộp Moodle.
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Đối chiếu thang điểm từng mục và tổng hợp 4 luồng các thành viên cùng nhóm đã chọn để tránh trùng lặp.

---

### Tương tác #2 — Thiết kế luồng End-to-End không trùng lặp & bao phủ 3 nhóm Endpoint
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 04:11`
- **Mục tiêu bước thực hiện:** Cung cấp danh sách luồng của các thành viên trong nhóm để AI khảo sát `backend/server.js` và đề xuất luồng mới phủ đủ Auth-heavy, Read-heavy, Transactional, đồng thời an toàn khi chạy Endurance.
- **Prompt thực tế của sinh viên:**
  > *"Đăng nhập → Tìm kiếm sản phẩm → Xem chi tiết sản phẩm → Thêm vào giỏ hàng → Thanh toán*
  > *Đăng nhập → Lịch sử đơn hàng → Chọn đơn hàng → Hủy đơn hàng → Kiểm tra status → Đăng xuất*
  > *Đăng nhập → Lấy danh sách sản phẩm → Thêm sản phẩm vào giỏ → Thanh toán → Kiểm tra đơn hàng*
  > *Đăng nhập → Xem chi tiết sản phẩm → Thêm vào giỏ → Áp mã giảm giá → Thanh toán*
  > *Đây là các luồng bạn tôi, bạn thiết kế cho tôi luồng nào mà đáp ứng yêu cầu nhưng dễ thực hiện, dễ làm không tốn nhiều thời gian"*
- **Tóm tắt đầu ra của AI:**
  > Khảo sát `backend/server.js` và `backend/database.js`, đề xuất 2 phương án không trùng lặp: **Phương án 1 (Admin Category CRUD: `POST /api/login` → `GET /api/categories` + `GET /api/products` → `POST/PUT/DELETE /api/categories`)** và Phương án 2 (User Profile Update). Phân tích ưu điểm tự dọn dữ liệu, không trùng khóa `UNIQUE` và khả năng bộc lộ các lỗi thật (`FR-02`, `FR-12`) của Phương án 1.
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Đánh giá cả 2 phương án và quyết định chọn **Phương án 1** với **Apache JMeter** vì phủ đủ CRUD ghi SQLite (`INSERT/UPDATE/DELETE`) và tự dọn rác cho Endurance 10 phút.

---

### Tương tác #3 — Xác nhận tham số môi trường & sinh dữ liệu CSV + 4 Test Plan JMeter
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 04:13 – 04:17`
- **Mục tiêu bước thực hiện:** Cung cấp MSSV (`23120146`), quy ước ngày thực tế (`20261122`), đường dẫn cài đặt JMeter cục bộ và xác nhận thư mục làm việc `hw05/` để AI sinh bộ CSV và 4 file `.jmx`.
- **Prompt thực tế của sinh viên:**
  > *"tôi chọn phương án 1, sử dụng jmeter"*
  > *"1. mssv 23120146 và chọn ngày thật*
  > *2. tui đã tải jmeter và để trong D/tools/apache-mêtr*
  > *3. ổn"*
- **Tóm tắt đầu ra của AI:**
  > Xác định chính xác đường dẫn JMeter `D:\Tools\apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat`; tạo `hw05/data/users_load.csv`, `users_stress.csv` (90% admin hợp lệ + 10% `test@eshop.com` sai mật khẩu để kiểm thử lockout), `categories.csv` (25 dòng tiếng Việt), 4 test plan (`23120146_{Load,Stress,Spike,Endurance}_20261122.jmx`) với 4 Listener riêng biệt và script `run-scenario.ps1`; smoke-test thực tế 8 giây đạt `16/16` request thành công (`0%` lỗi).
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Khi chạy thử Endurance 10 phút đầu tiên trên JMeter GUI (`12:04–12:14`), sinh viên phát hiện AI tắt `Response Time Graph` (`enabled="false"`) và bỏ trống ô `Filename` làm mất dữ liệu mẫu. Sinh viên đã phản hồi yêu cầu bật lại `enabled="true"`, sửa lỗi khoảng trắng XML `<code >`, và cấu hình lưu `.jtl` tường minh trước khi chạy chính thức.

---

### Tương tác #4 — Vận hành JMeter GUI/CLI, xử lý xuất HTML & xác minh từng file `.jtl`
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 12:02 – 20:49`
- **Mục tiêu bước thực hiện:** Kiểm tra log chạy JMeter GUI, khắc phục lỗi hộp thoại `Tools → Generate HTML report` trên Windows, chuẩn hóa khung hình quay OBS (Task Manager + JMeter) và xác minh từng kịch bản sau khi chạy xong.
- **Các prompt tiêu biểu của sinh viên:**
  > - *"cho tôi hỏi làm sao để chạy trực tiếp trên GUI jemter mà coi được kết quả, tôi thường open mở file jxm xong chạy run đợi nhưng không thấy file hay cây gì có cả"*
  > - *"Hiện tại tôi đã có file 23120146v2.jtl thì làm sao để thành báo cáo html mà thao tác trên GUI jmeter vậy"*
  > - *"Tôi đã chạy xong kịch bản load bạn check phần result đi"* / *"tôi đã xong phần stress..."* / *"đã xong, bạn kiểm tra thử"* / *"Tôi đã chạy xong hết, record đầy đủ rồi, giờ tôi phải làm gì"*
- **Tóm tắt đầu ra của AI:**
  > Hướng dẫn điền `Filename` và chọn `Overwrite` trên Listener của JMeter GUI; viết script `hw05/jtl-to-html.ps1` thay thế hộp thoại GUI lỗi; kiểm chứng số liệu thật từ `.jtl` sau mỗi lượt chạy (`Load`: 2,062 mẫu / `0%` lỗi; `Stress`: 16,389 mẫu / `1.78%` lockout; `Spike`: 11,432 mẫu / `1.80%` lockout; `Endurance`: 30,197 mẫu / `0%` lỗi / `50.43 RPS`), chuẩn hóa tên file và xuất đủ 4 thư mục HTML Dashboard.
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Sinh viên trực tiếp khởi chạy backend `node server.js`, reset lockout giữa Stress và Spike, căn chỉnh khung hình Task Manager + JMeter, chụp đủ 5 ảnh (`dxdiag`, `load`, `stress`, `spike`, `endurance`) và quay đủ 4 clip OBS.

---

### Tương tác #5 — Phân tích log `.jtl` thô bằng AI (Đầu vào cho Task 2 Misinterpretation Hunt)
- **Tên công cụ AI:** Gemini Flash-Lite (`Initial AI Log Analyst` subagent)
- **Ngày và giờ:** `2026-11-22 21:05`
- **Mục tiêu bước thực hiện:** Thu nhận bài phân tích độc lập từ mô hình AI nhẹ chỉ đọc lát cắt file `.jtl` gốc (100 dòng đầu + 50 dòng cuối, không có `statistics.json`, source code hay ảnh Task Manager) để làm đối tượng kiểm chứng cho Task 2.
- **Prompt thực tế gửi tác nhân phân tích:**
  > *"Read ONLY the first 100 lines and last 50 lines of each of these three raw .jtl files (`Load`, `Stress`, `Spike`). Provide: (1) sample counts, throughput (RPS), error rate and root cause, mean and p95 latency, bottleneck diagnosis; (2) suggested SLA thresholds; (3) top 6 concrete backend optimization recommendations."*
- **Tóm tắt đầu ra của AI:**
  > Ước lượng Stress đạt `~18,141` mẫu (`120.9 RPS`, `~0.5%` lỗi) và Spike đạt `~12,668` mẫu (`211.1 RPS`, `~0.3%` lỗi, `p95 ~620–650 ms`); quy lỗi `401/403` cho *"database lock contention, race conditions, and SQLite connection pool exhaustion"*; đề xuất 6 hướng tối ưu (SQLite WAL + connection pooling, Redis/LRU caching, DB index `email`/`category_id`, async JWT, batch transaction, Node.js Clustering / PM2).
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Chạy `analyze_jtl.py` trên toàn bộ file `.jtl` gốc kết hợp đối chiếu `backend/server.js`, `database.js` và ảnh `stress.png` (CPU Node `3.5%`, Disk `57%`) để bóc tách **5 lỗi hiểu sai nghiêm trọng** (đếm dư >10% mẫu, đánh giá thấp lỗi 3.5×–6×, hụt `465–495 ms` ở `p95` Spike, đoán sai nguyên nhân lockout `401/403`, bịa đặt SQLite connection pool) và phân loại rạch ròi 6 đề xuất thành **Khả thi** hay **Ảo giác**.

---

### Tương tác #6 — Hoàn thiện Agent Skill, đăng GitHub Issues, biên tập báo cáo tiếng Việt & kịch bản thuyết minh
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-22 21:02 – 23:04`
- **Mục tiêu bước thực hiện:** Tổng hợp số liệu tài nguyên từ 5 ảnh chụp màn hình, đăng công khai 3 lỗi thật lên GitHub Issues kèm ảnh chụp, chuẩn hóa ngôn ngữ toàn bộ báo cáo sang tiếng Việt và xây dựng kịch bản lồng tiếng khớp mốc thời gian video.
- **Các prompt thực tế của sinh viên:**
  > - *"Tôi đã update screenshot"*
  > - *"Bạn đăng dùm tôi 3 issue rồi capture về làm file PDF bug issue page đi"*
  > - *"Chuyển hết tất cả thành tiếng việt cho tôi"*
  > - *"bạn coi video bạn coi tài liệu, bạn thiết kế kịch bản nói để tôi lồng tiếng"*
- **Tóm tắt đầu ra của AI:**
  > Trích xuất số liệu CPU/RAM/Disk từ 5 ảnh chụp màn hình; xây dựng Agent Skill `.agents/skills/performance-testing-eshop/` (`SKILL.md` + `scripts/analyze_jtl.py`); đăng 3 GitHub Issues (`#244`, `#245`, `#246`) kèm 4 ảnh trang Issues; biên soạn bộ báo cáo tiếng Việt (`main-report`, `bug-report`, `AI-audit-report`, `AI-critique` 261 từ, `README.md`) kèm PDF và Flowchart SVG; phân tích 4 video OBS (`load.mp4`, `stress.mp4`, `strike.mp4`, `endurance.mp4`) để viết kịch bản lồng tiếng khớp từng khung hình.
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Kiểm tra chéo toàn bộ bảng số liệu với `statistics.json`, kiểm chứng 3 GitHub Issues trên repo, tự ghép clip và thu giọng thật tiếng Việt lồng tiếng cho video demo chính.

---

### Tương tác #7 — Kiểm chứng tái sử dụng Agent Skill trên nhóm Endpoint mới & đóng gói bài nộp
- **Tên công cụ AI:** Antigravity (Gemini)
- **Ngày và giờ:** `2026-11-23 04:32 – 05:01`
- **Mục tiêu bước thực hiện:** Thực hiện demo end-to-end việc áp dụng Agent Skill `performance-testing-eshop` trên một nhóm endpoint hoàn toàn mới (**User Profile & Catalog**), gắn 2 link YouTube vào báo cáo và kiểm tra toàn vẹn gói nộp Moodle.
- **Các prompt thực tế của sinh viên:**
  > - *"bạn sử dụng `@[.agents/skills/performance-testing-eshop/SKILL.md]` làm bước 1, kết quả để ở root project"*
  > - *"bạn sử dụng `@[.agents/skills/performance-testing-eshop/SKILL.md]` làm bước thứ 2, kết để trong folder w-step 2"*
  > - *"performance testing: `https://youtu.be/fZhmx0dh028` / agent-dem: `https://youtu.be/pHucbWK0dvs` — Bạn cập nhật lại báo cáo vào link youtube. Sau đó checklist lại bài nộp xem đã đủ hay chưa hay còn thiếu gì"*
- **Tóm tắt đầu ra của AI:**
  > Áp dụng Skill tạo tài liệu ánh xạ + 3 tệp CSV (`w-step1/`) và 4 kịch bản JMeter `5.6.3` (`w-step 2/`) cho luồng `POST /api/login` → `GET /api/products` → `GET/PUT /api/users/me`; cập nhật 2 link YouTube vào `main-report.md` và `README.md`, xuất lại 4 bản PDF, refresh `git-log.txt` và đóng gói + kiểm tra tự động `36/36` tệp bắt buộc trong `23120146_HW05_AI_Performance_100.zip`.
- **Rà soát & chỉnh sửa của sinh viên (Human Review):** Kiểm tra toàn bộ link YouTube (`Unlisted`), đối chiếu nội dung `AI-audit-report.md` đảm bảo trung thực và dễ theo dõi, chuẩn bị push nhánh `hw05/ngoc` lên GitHub và nộp bài lên Moodle.
