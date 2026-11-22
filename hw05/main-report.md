# Báo Cáo Kiểm Thử Hiệu Năng HW05 — Hệ Thống EShop (Backend API)

- **MSSV:** `23120146`
- **Họ và tên:** Hoàng Ngọc
- **Mã bài tập:** `HW05-AI` — Performance Testing (Kiểm thử hiệu năng)
- **Mức Bloom-AI mục tiêu:** `G9.2 (Apply)`, `G9.3 (Analyse)`, `G9.4 (Collaborate)`, `G9.6 (Disrupt)`
- **Hệ thống kiểm thử (SUT):** EShop Backend REST API (`http://localhost:3000` — Node.js `v24.11.1`, Express, SQLite3)
- **Công cụ kiểm thử:** Apache JMeter `5.6.3` (OpenJDK `21.0.11`)
- **Kho lưu trữ GitHub công khai:** `https://github.com/Taylor3691/eshop-sut` (nhánh `hw05/ngoc`)
- **Video Demo chính (YouTube Unlisted, ≥ 6 phút):** https://youtu.be/fZhmx0dh028
- **Video Demo Agent Skill (YouTube):** https://youtu.be/pHucbWK0dvs

---

## 1. Phạm Vi Kiểm Thử & Lựa Chọn Luồng End-to-End

Để đảm bảo **không trùng lặp luồng** với các thành viên khác trong nhóm (các thành viên khác kiểm thử luồng khách hàng: tìm kiếm sản phẩm, xem chi tiết, thêm giỏ hàng, áp mã giảm giá, thanh toán và hủy đơn hàng), bài làm này lựa chọn luồng **Quản trị Danh mục (Admin Category CRUD)**. Cả 3 kịch bản chính (`Load`, `Stress`, `Spike`) và bài kiểm thử độ bền (`Endurance`) đều thực thi chung một quy trình end-to-end gồm 6 bước, bao phủ đầy đủ cả **3 nhóm endpoint** yêu cầu:

| Bước | Nhóm Endpoint | Method & Đường dẫn | Mục đích & Tham số hóa CSV | Kiểm tra (Assertions) & Trích xuất |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Auth-heavy** | `POST /api/login` | Đăng nhập tài khoản quản trị / tài khoản thăm dò khóa từ CSV (`email`, `password`), ký JWT và cập nhật `login_attempts` trong SQLite | Kiểm tra HTTP `200`, body chứa `"token"`; JSON Extractor `$.token` → `${auth_token}` (mặc định `NO_TOKEN`) |
| 2 | **Read-heavy** | `GET /api/categories` | Đọc toàn bộ danh sách danh mục từ SQLite | Kiểm tra HTTP `200`, body chứa `"name"` |
| 3 | **Read-heavy** | `GET /api/products` | Đọc toàn bộ danh sách sản phẩm từ SQLite | Kiểm tra HTTP `200`, body chứa `"price"` |
| 4 | **Transactional (Tạo mới)** | `POST /api/categories` | Được bảo vệ bởi `If_Authenticated`; gửi Header `Bearer ${auth_token}` và tên danh mục từ CSV `${cat_name}_${__threadNum}_${__counter(FALSE)}` | Kiểm tra HTTP `200`, body chứa `"Category created"`; JSON Extractor `$.id` → `${cat_id}` (mặc định `0`) |
| 5 | **Transactional (Cập nhật)** | `PUT /api/categories/${cat_id}` | Được bảo vệ bởi `If_CategoryCreated`; cập nhật tên danh mục vừa tạo thành `${cat_updated_name}_${__threadNum}` | Kiểm tra HTTP `200`, body chứa `"Category updated"` |
| 6 | **Transactional (Xóa)** | `DELETE /api/categories/${cat_id}` | Xóa chính danh mục vừa tạo (cơ chế tự dọn dữ liệu giúp bài Endurance 10 phút không làm phình bảng SQLite) | Kiểm tra HTTP `200`, body chứa `"Category deleted"` |

### Giải thích mức độ bao phủ 3 nhóm Endpoint
- **Auth-heavy:** `POST /api/login` truy vấn bảng `users`, đối chiếu mật khẩu, cập nhật `login_attempts`/`locked_until` và ký JWT; đồng thời cả 3 bước 4–6 đều xác thực JWT thông qua middleware `authenticateToken` (`backend/server.js#L100-L110`).
- **Read-heavy:** `GET /api/categories` và `GET /api/products` thực hiện truy vấn đọc đồng thời `SELECT *` trên SQLite (`backend/server.js#L141-L157`, `#L243-L247`).
- **Transactional:** Chuỗi `POST`, `PUT`, `DELETE /api/categories` thực hiện đầy đủ 3 thao tác ghi ACID (`INSERT`, `UPDATE`, `DELETE`) xuống tệp cơ sở dữ liệu SQLite (`backend/server.js#L249-L278`) và tự dọn sạch dữ liệu sau mỗi vòng lặp.

### Dữ liệu đầu vào theo hướng Data-Driven (CSV)
- [users_load.csv](data/users_load.csv): Tài khoản quản trị hợp lệ (`admin@eshop.com,Admin123!`) phục vụ đo chuẩn nền (Load & Endurance).
- [users_stress.csv](data/users_stress.csv): 9 dòng hợp lệ (`admin@eshop.com,Admin123!`) + 1 dòng sai mật khẩu (`test@eshop.com,WrongPass123!`) = **10% lưu lượng đăng nhập sai** nhằm kích hoạt thực tế cơ chế khóa tài khoản (**account lockout**) trong Stress & Spike mà không làm khóa tài khoản `admin@eshop.com`.
- [categories.csv](data/categories.csv): 25 cặp tên danh mục tiếng Việt (`cat_name,cat_updated_name`) dùng xoay vòng giữa các Virtual User kết hợp hậu tố `${__threadNum}` và `${__counter(FALSE)}`.

---

## 2. Báo Cáo Phần Cứng & Môi Trường Thực Thi

Thông số phần cứng được thu thập bằng công cụ `dxdiag` trên máy thực thi (trùng khớp tên máy `MSI` đã dùng ở các bài tập trước):

| Thành phần | Thông số chi tiết |
| :--- | :--- |
| **Tên máy (Hostname)** | `MSI` |
| **Hãng & Dòng máy** | Micro-Star International Co., Ltd. — `Cyborg 14 A13VE` |
| **Hệ điều hành** | Windows 11 Home Single Language 64-bit (`10.0, Build 26300`) |
| **Vi xử lý (CPU)** | 13th Gen Intel(R) Core(TM) `i7-13620H` (`16 CPUs`, `~2.4 GHz`) |
| **Bộ nhớ (RAM)** | `16,384 MB` (`16 GB`) |
| **Nền tảng & Công cụ** | Node.js `v24.11.1`, OpenJDK `21.0.11`, Apache JMeter `5.6.3` |
| **Thời điểm chụp `dxdiag`** | Chủ nhật, `22/11/2026`, `19:52:19` |

![Báo cáo cấu hình phần cứng bằng dxdiag](screenshots/dxdiag.png)

---

## 3. Task 1 — Thiết Kế Kịch Bản Với AI, Rà Soát Thủ Công (Human Review) & Thực Thi

### 3.1 Ma trận Kịch bản & 3 Kiểu Report View Không Lặp Lại

Tất cả test plan tuân thủ đúng quy ước đặt tên `{StudentID}_{ScenarioType}_{YYYYMMDD}.jmx` và sử dụng **3 kiểu Listener / Report View khác nhau hoàn toàn** giữa Load, Stress và Spike:

| Kịch bản | Tên file Test Plan | Số VU (Threads) | Ramp-up | Thời lượng | Think Time | Listener riêng (không lặp) | File CSV tài khoản |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **Load** | `23120146_Load_20261122.jmx` | `20` | `30s` | `120s` (2 phút) | Uniform `500–1500 ms` | **Summary Report** | `users_load.csv` |
| **Stress** | `23120146_Stress_20261122.jmx` | `120` | `60s` | `150s` (2.5 phút) | Uniform `200–500 ms` | **Aggregate Report** | `users_stress.csv` |
| **Spike** | `23120146_Spike_20261122.jmx` | `150` | **`5s`** | `60s` (1 phút) | Constant `100 ms` | **View Results Tree** | `users_stress.csv` |
| **Endurance** | `23120146_Endurance_20261122.jmx` | `40` | `30s` | `600s` (10 phút) | Uniform `500–1000 ms` | **Response Time Graph** | `users_load.csv` |

### 3.2 Kết Quả Rà Soát Thủ Công & Chỉnh Sửa (Human Review)

Theo nguyên tắc AI-First có kiểm chứng, toàn bộ test plan do AI sinh ra đã được mở kiểm tra trực tiếp trên JMeter `5.6.3` GUI và chạy thực nghiệm. Có **5 lỗi / thiếu sót** của AI đã được phát hiện và khắc phục:

| # | Điểm AI làm sai hoặc bỏ sót | Cách chỉnh sửa (Human Review) | Nguyên nhân AI bỏ sót |
| :---: | :--- | :--- | :--- |
| 1 | **Tắt Listener trong file Endurance `.jmx`:** AI để `Response Time Graph` ở trạng thái `enabled="false"` và để trống ô `filename`, khiến lần chạy thử 10 phút đầu tiên trên GUI (`12:04–12:14`) bị mất toàn bộ dữ liệu mẫu. | Bật lại `enabled="true"`, điền rõ đường dẫn file `.jtl` trước khi chạy trên GUI và dùng chế độ CLI (`run-scenario.ps1`) cho lần chạy Endurance chính thức. | AI ngầm giả định người dùng chỉ chạy bằng CLI để tiết kiệm RAM, không tính đến việc thao tác chạy trực tiếp trên giao diện GUI. |
| 2 | **Rủi ro khóa trắng toàn bộ kịch bản Stress/Spike do Account Lockout:** Nếu trộn mật khẩu sai cho `admin@eshop.com`, lỗi khóa tài khoản 180 giây của EShop (`server.js#L54-L57`) sẽ làm 100% bước ghi phía sau thất bại. | Tách thành `users_load.csv` (100% hợp lệ) và `users_stress.csv` (90% `admin@eshop.com` hợp lệ + 10% `test@eshop.com` sai mật khẩu), đồng thời bọc bước 4–6 trong `If_Authenticated` và `If_CategoryCreated`. | Mẫu sinh kịch bản chung của LLM coi lỗi đăng nhập là độc lập theo từng luồng, không biết EShop lưu khóa tài khoản theo dòng trong SQLite và khóa tới 180s. |
| 3 | **Lỗi định dạng XML nhỏ & không đồng nhất tên file:** File Load ban đầu có khoảng trắng thừa trong thẻ `<code >true</code>`; quá trình lưu GUI ban đầu tạo ra `23120146_stress_20261122.jtl` (chữ thường) và ảnh `strike.png`. | Sửa thẻ XML chuẩn, chuẩn hóa tên file thành `23120146_Stress_20261122.jtl` và `spike.png`, đồng thời viết `jtl-to-html.ps1` để xuất HTML ổn định thay cho hộp thoại GUI JMeter 5.6.3 bị kẹt trên Windows. | XML sinh tay thiếu kiểm tra lược đồ tự động; hộp thoại lưu file của Windows không ép viết hoa/thường theo quy ước. |
| 4 | **Sai đường dẫn cài đặt JMeter lồng thư mục:** AI giả định `D:\tools\apache-jmeter-5.6.3\bin\jmeter.bat`, trong khi thực tế thư mục giải nén bị lồng 2 lớp `apache-jmeter-5.6.3\apache-jmeter-5.6.3\bin\jmeter.bat`. | Kiểm tra trực tiếp cấu trúc thư mục thực tế trên ổ `D:` và cập nhật đúng đường dẫn trong `run-scenario.ps1` và `jtl-to-html.ps1`. | Mô hình không thể tự đoán cấu trúc thư mục giải nén cục bộ nếu không kiểm tra thực tế. |
| 5 | **Thiếu giới hạn thời gian chờ (Timeout) trên Sampler mặc định:** Khi SQLite bị khóa nặng dưới Stress/Spike, thread JMeter có thể treo quá thời lượng cấu hình. | Cấu hình tường minh `connect_timeout=5000 ms` và `response_timeout=10000 ms` trong `HTTP Request Defaults` cho cả 4 test plan. | Các mẫu JMeter mặc định của AI thường bỏ qua thuộc tính timeout nếu prompt không nhắc cụ thể. |

### 3.3 Quy Trình Reset Khóa Tài Khoản (Account Lockout) Giữa Stress và Spike

Trong kịch bản **Stress**, tài khoản `test@eshop.com` (trong `users_stress.csv`) kích hoạt cơ chế khóa tài khoản (`HTTP 401` → `HTTP 403 Tài khoản đã bị khóa. Vui lòng thử lại sau.`) kéo dài 180 giây. Giữa các lần chạy **Load → Stress → Spike → Endurance**, trạng thái backend được đặt lại sạch theo 4 bước:
1. Chuyển sang cửa sổ terminal đang chạy `node server.js` trong thư mục `d:\Projects\eshop-sut\backend`.
2. Dừng máy chủ Express bằng tổ hợp phím `Ctrl + C`.
3. Khởi động lại bằng lệnh `node server.js`. Vì `backend/database.js` tự động chạy hàm `initDatabase()` (`DROP TABLE` + `CREATE TABLE` + nạp lại dữ liệu mẫu) mỗi lần khởi động, các cột `users.login_attempts` được đặt về `0`, `users.locked_until` về `NULL`, và bảng `categories` quay về đúng 3 danh mục mẫu.
4. Xác nhận terminal in đủ 2 dòng `Server is running on http://localhost:3000` và `Database initialized and seeded (Phase 2).` rồi mới chạy kịch bản kế tiếp.

### 3.4 Kết Quả Thực Thi & Bằng Chứng Giám Sát Tài Nguyên

Toàn bộ số liệu dưới đây được tính trực tiếp từ 4 file log `.jtl` gốc bằng script `analyze_jtl.py` và đối chiếu khớp với `statistics.json` trong báo cáo HTML của JMeter:

| Kịch bản | Số mẫu | Thời lượng | Thông lượng (RPS) | Số lỗi (%) | Trung bình | Trung vị (p50) | p90 | **p95** | p99 | Max | Tài nguyên `Node.js` (Task Manager) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Load (20 VUs)** | `2,062` | `118.81s` | `17.36` | `0` (`0.00%`) | `10.19 ms` | `10.0 ms` | `24.0 ms` | **`27.0 ms`** | `36.0 ms` | `67 ms` | CPU `0.5%` \| RAM `17.1 MB` \| Disk `0.3 MB/s` (Disk hệ thống `15%`) |
| **Stress (120 VUs)** | `16,389` | `149.79s` | `109.41` | `292` (`1.78%`)* | `530.92 ms` | `567.0 ms` | `904.0 ms` | **`1,023.6 ms`** | `1,281.0 ms` | `1,707 ms` | CPU `3.5%` \| RAM `40.9 MB` \| Disk `1.7 MB/s` (**Disk hệ thống `57%`**) |
| **Spike (150 VUs, 5s)** | `11,432` | `59.72s` | `191.42` | `206` (`1.80%`)* | `651.31 ms` | `671.0 ms` | `1,004.0 ms` | **`1,115.0 ms`** | `1,269.0 ms` | `1,370 ms` | RAM sau đỉnh `56.7 MB` (CPU hệ thống `27%`, RAM `76%`) |
| **Endurance (40 VUs, 10p)** | `30,197` | `598.83s` | `50.43` | `0` (`0.00%`) | `21.95 ms` | `12.0 ms` | `49.0 ms` | **`79.0 ms`** | `180.0 ms` | `440 ms` | CPU `1.9%` \| RAM **`84.9 MB`** \| Disk `0.8 MB/s` (Disk hệ thống `26%`) |

*\*Toàn bộ lỗi trong Stress (`1×401`, `291×403`) và Spike (`1×401`, `205×403`) đều chỉ phát sinh từ 10% dòng thăm dò sai mật khẩu có chủ đích (`test@eshop.com`) tại `01_Auth_POST_Login`. Toàn bộ nhóm Read và Transactional đạt tỷ lệ lỗi `0.00%`.*

#### Chi tiết độ trễ `p95` theo từng Endpoint (`ms`)

| Endpoint | Load p95 | Endurance p95 | Stress p95 | Spike p95 | Mức chậm đi (Load → Spike) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `01_Auth_POST_Login` *(Auth)* | `16.0 ms` | `68.0 ms` | `1,004.0 ms` | `1,083.7 ms` | **67.7×** |
| `02_Read_GET_Categories` *(Read)* | `12.0 ms` | `62.0 ms` | `1,032.0 ms` | `1,102.0 ms` | **91.8×** |
| `03_Read_GET_Products` *(Read)* | `12.8 ms` | `68.3 ms` | `1,013.6 ms` | `1,120.0 ms` | **87.8×** |
| `04_Tx_POST_CreateCategory` *(Write)* | `30.9 ms` | `86.0 ms` | `1,014.6 ms` | `1,075.0 ms` | **34.8×** |
| `05_Tx_PUT_UpdateCategory` *(Write)* | `29.0 ms` | `87.0 ms` | `1,022.8 ms` | `1,098.0 ms` | **37.9×** |
| `06_Tx_DELETE_DeleteCategory` *(Write)* | `32.0 ms` | `92.0 ms` | `1,045.1 ms` | `1,131.9 ms` | **35.4×** |

#### Ảnh chụp màn hình JMeter + Task Manager cùng khung hình

**1. Load Test (`Summary Report` + Task Manager tại `01:26`, `20/20 VUs`):**
![Giám sát tài nguyên Load Test](screenshots/load.png)

**2. Stress Test (`Aggregate Report` + Task Manager tại `01:33`, `120/120 VUs` — chú ý Disk hệ thống `57%`, CPU Node.js chỉ `3.5%`):**
![Giám sát tài nguyên Stress Test](screenshots/stress.png)

**3. Spike Test (`View Results Tree` + Task Manager tại `01:00`, bùng nổ `150 VUs`):**
![Giám sát tài nguyên Spike Test](screenshots/spike.png)

**4. Endurance Test (`Response Time Graph` + Task Manager, duy trì `40/40 VUs` trong 10 phút):**
![Giám sát tài nguyên Endurance Test](screenshots/endurance.png)

### 3.5 Xác Định Ngưỡng Chịu Tải Thực Nghiệm Của Phần Cứng (Endurance 10 Phút)

Kịch bản `23120146_Endurance_20261122.jmx` (`40 VUs`, `600s`) thực thi được **30,197 yêu cầu** với **0 lỗi (`0.00%`)**. Diễn biến theo từng phút từ `analyze_jtl.py`:

| Phút | Số mẫu | RPS xấp xỉ | Trung bình (ms) | p95 (ms) | Max (ms) | Trạng thái |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 *(Ramp-up)* | 2,416 | 40.27 | 13.03 | 30.25 | 262 | Tăng dần 0 → 40 VUs |
| 2 | 3,118 | 51.97 | 19.47 | 74.0 | 282 | Ổn định |
| 3 | 3,117 | 51.95 | 17.02 | 58.0 | 249 | Ổn định |
| 4 | 3,085 | 51.42 | 22.92 | 91.8 | 440 | Ổn định |
| 5 | 3,152 | 52.53 | 15.15 | 38.0 | 284 | Ổn định |
| 6 | 3,041 | 50.68 | 32.49 | 134.0 | 361 | Dao động nhẹ do ghi đĩa |
| 7 | 3,088 | 51.47 | 20.40 | 74.0 | 196 | Phục hồi ngay |
| 8 | 3,064 | 51.07 | 29.09 | 92.0 | 258 | Ổn định |
| 9 | 3,059 | 50.98 | 30.76 | 96.0 | 316 | Ổn định |
| 10 | 3,057 | 50.95 | 17.72 | 55.2 | 164 | Không suy giảm |

**Ngưỡng chịu tải thực nghiệm trên máy `MSI` (`i7-13620H`, `16 GB RAM`, SSD NVMe):**
- **Thông lượng ổn định tối đa (Max Stable RPS):** **`~50.4 – 52.5 RPS`** tại **`40 VUs đồng thời`** (`p95 = 79.0 ms`, `p99 = 180.0 ms`, `0.00%` lỗi, không suy giảm hiệu năng suốt 10 phút).
- **Trần bộ nhớ tiến trình backend (Memory Ceiling):** **`~84.9 MB`** (`Node.js JavaScript Runtime` giữ ổn định dưới `85 MB`; RAM hệ thống ở mức `75–80%`, không có hiện tượng rò rỉ bộ nhớ).
- **Vùng bão hòa (Saturation Knee):** Giữa `40 VUs` (`50.4 RPS`, `p95 = 79 ms`) và `120 VUs` (`109.4 RPS`, `p95 = 1,023.6 ms`), cơ chế đồng bộ đĩa của SQLite làm Disk I/O chạm `57%` và đẩy `p95` vượt ngưỡng 1 giây.

---

## 4. Task 2 — Phân Tích Log Bằng AI & "Săn" Lỗi AI Hiểu Sai (Misinterpretation Hunt)

### 4.1 Kết Quả Phân Tích Thô Của AI (Chưa Chỉnh Sửa)

Để đánh giá trung thực khả năng phân tích log của AI, một tác nhân phân tích nhẹ (`Gemini Flash-Lite` — `Initial AI Log Analyst`) được yêu cầu đọc trực tiếp các lát cắt của 3 file `.jtl` gốc (`Load`, `Stress`, `Spike`) mà không được xem `statistics.json`, mã nguồn `backend/server.js` hay ảnh Task Manager. Các nhận định chính nguyên văn của AI gồm:
- **Load:** `~2,062` request, `~17.2 RPS`, `0%` lỗi, trung bình `5–15 ms`, `p95 < 30 ms`.
- **Stress:** `~18,141` request, `~120.9 RPS`, tỷ lệ lỗi `~0.5%` (`401`/`403`) do *"tranh chấp khóa cơ sở dữ liệu và race condition khi tạo session/token dưới tải ghi cao"*, trung bình `500–900 ms`, `p95 ~1,100 ms`.
- **Spike:** `~12,668` request, `~211.1 RPS`, tỷ lệ lỗi `~0.3%` do *"bão hòa kết nối đột ngột và tranh chấp luồng"*, trung bình `300–600 ms`, `p95 ~620–650 ms`, chẩn đoán nghẽn do *"cạn kiệt event loop Node.js và SQLite connection pool"*.
- **6 đề xuất tối ưu của AI:** (1) Bật SQLite WAL & Connection Pooling, (2) Cache bằng Redis/LRU cho endpoint đọc, (3) Thêm DB Index (`email`, `category_id`), (4) Ký JWT bất đồng bộ (async), (5) Gom nhóm (batch) giao dịch ghi danh mục, (6) Chạy Node.js Clustering / PM2 trên toàn bộ nhân CPU.

*(Prompt và output đầy đủ nguyên văn được lưu trong phụ lục [AI-audit-report.md](AI-audit-report.md), Tương tác #5.)*

### 4.2 Bảng Săn Lỗi AI Hiểu Sai / Đọc Nhầm Chỉ Số (Đối Chiếu `.jtl` Gốc)

Mọi con số và chẩn đoán của AI được đối chiếu lại bằng giá trị chính xác từ file `.jtl` gốc qua `analyze_jtl.py`:

| # | Nhận định sai của AI | Giá trị chính xác từ file `.jtl` gốc | Mức sai lệch & Giải thích nguyên nhân |
| :---: | :--- | :--- | :--- |
| 1 | Ước lượng Stress có `~18,141` mẫu (`120.9 RPS`); Spike có `~12,668` mẫu (`211.1 RPS`) | `23120146_Stress_20261122.jtl`: chính xác **`16,389`** mẫu, **`109.41 RPS`**.<br>`23120146_Spike_20261122.jtl`: chính xác **`11,432`** mẫu, **`191.42 RPS`**. | **Đếm dư `+1,752` mẫu (+10.7%) ở Stress và `+1,236` (+10.8%) ở Spike.** Do chỉ đọc lát cắt đầu/cuối, LLM tự suy đoán ngoại suy tổng dòng thay vì đếm chính xác toàn bộ tệp CSV. |
| 2 | Báo lỗi Stress `~0.5%`; Spike `~0.3%` | Stress: **`292 / 16,389 = 1.78%`** tổng thể (**`9.99%`** trên `01_Auth_POST_Login`).<br>Spike: **`206 / 11,432 = 1.80%`** tổng thể (**`9.96%`** trên `01_Auth_POST_Login`). | **Đánh giá thấp tỷ lệ lỗi tới `3.56×` (Stress) và `6.0×` (Spike).** AI chỉ ước lượng cảm tính từ vài dòng lỗi nhìn thấy trong đoạn mẫu thay vì tổng hợp cột `success == "false"` trên toàn file. |
| 3 | Quy lỗi `401/403` cho *"tranh chấp khóa DB, race condition tạo token và bão hòa kết nối"* | Stress: **`0`** lỗi 5xx/timeout; `292` lỗi = `1×401` (Dòng `35`, `9 ms`) + `291×403` (từ Dòng `78`).<br>Spike: **`0`** lỗi 5xx/timeout; `206` lỗi = `1×401` (Dòng `20`, `2 ms`) + `205×403` (từ Dòng `68`). | **Sai hoàn toàn nguyên nhân gốc.** Toàn bộ lỗi khớp chính xác tỷ lệ `10%` tài khoản sai mật khẩu cố ý (`test@eshop.com`) trong `users_stress.csv`, kích hoạt lỗi khóa tài khoản `FR-02` (`+2` lần, khóa 180s). Độ trễ phản hồi chỉ `2 ms` chứng tỏ không hề do nghẽn kết nối. |
| 4 | Báo `p95` của Spike là `~620–650 ms` (Mean `300–600 ms`) | `23120146_Spike_20261122.jtl`: **Mean = `651.31 ms`**, **Median = `671.0 ms`**, **`p95 = 1,115.0 ms`** (`DELETE` p95 = `1,131.9 ms`), **Max = `1,370 ms`**. | **Ước lượng thấp hơn thực tế `465–495 ms` (-42% đến -44%).** Mức `p95` AI đoán thậm chí còn thấp hơn cả **trung vị (median `671 ms`)** vì đầu/cuối file rơi vào giai đoạn khởi động và hạ tải, bỏ sót hoàn toàn giai đoạn đỉnh giữa file. |
| 5 | Chẩn đoán *"cạn kiệt SQLite connection pool"* và *"bão hòa CPU / event loop"* | `backend/database.js` chỉ mở **1 kết nối tệp nhúng duy nhất** (không có pool). Ảnh `screenshots/stress.png` cho thấy CPU `Node.js` chỉ **`3.5%`**, còn Disk hệ thống vọt lên **`57%`** (`Node.js` ghi `1.7 MB/s`). | **Ảo giác kiến trúc & chỉ số.** SQLite không có connection pool để cạn kiệt, và bằng chứng Task Manager khẳng định nút thắt cổ chai là **nghẽn ghi đĩa đồng bộ (`fsync`) và khóa độc quyền của SQLite**, không phải nghẽn CPU. |

### 4.3 Thẩm Định Tính Khả Thi Của 6 Đề Xuất Tối Ưu Từ AI

| # | Đề xuất tối ưu của AI | Phân loại | Lập luận kỹ thuật (trên kiến trúc thực tế Node.js + Express + SQLite của EShop) |
| :---: | :--- | :---: | :--- |
| 1a | **Bật SQLite WAL Mode (`PRAGMA journal_mode=WAL;`, `busy_timeout=5000`, `synchronous=NORMAL`)** | **Khả thi (Feasible)** | Giải quyết trúng nút thắt thực tế (`Disk 57%`, `GET` p95 tăng `86×` khi có tải ghi). Chế độ WAL cho phép đọc đồng thời khi đang ghi và giảm mạnh thao tác đồng bộ đĩa mỗi giao dịch. |
| 1b | **Cấu hình SQLite Connection Pooling** | **Ảo giác (Hallucinated)** | SQLite là CSDL dạng tệp nhúng đơn luồng ghi (embedded single-writer), không phải hệ quản trị khách–chủ qua TCP như PostgreSQL/MySQL. Tạo pool nhiều kết nối ghi vào cùng 1 file `database.sqlite` chỉ làm tăng xung đột `SQLITE_BUSY`. |
| 2 | **Cache các API đọc nhiều (`/api/categories`, `/api/products`)** | **Khả thi (In-memory)** / *Dư thừa (Redis)* | Dùng bộ đệm trong RAM của Node.js (kèm cơ chế xóa cache khi có `POST/PUT/DELETE`) giúp phục vụ `GET` trong `< 2 ms` mà không chạm SQLite. Tuy nhiên triển khai cụm Redis riêng là dư thừa cho ứng dụng demo đơn nút này. |
| 3 | **Thêm chỉ mục DB (`users.email`, `products.category_id`)** | **Khả thi (`users.email`)** / *Không tác dụng (`category_id`)* | `backend/database.js#L50-L61` định nghĩa `users.email TEXT` không có index nên mọi `POST /api/login` (`WHERE email = ?`) phải quét toàn bảng — thêm `CREATE INDEX idx_users_email ON users(email)` là hợp lý. Ngược lại, `GET /api/products` chạy `SELECT * FROM products` không lọc theo `category_id` nên index cột này vô ích cho luồng đang test. |
| 4 | **Chuyển `jsonwebtoken` sang ký bất đồng bộ (Async)** | **Ảo giác (Hallucinated)** | Ký JWT HS256 tốn `< 0.1 ms` (bằng chứng: trung vị `POST /api/login` ở Load chỉ `2.0 ms`). Độ trễ `> 1,000 ms` dưới Stress/Spike đến từ lệnh ghi SQLite `UPDATE users SET login_attempts = 0` trên mỗi lượt login, không phải do mã hóa JWT. |
| 5 | **Gom nhóm (Batch) các giao dịch CRUD danh mục** | **Ảo giác (Hallucinated)** | Trong luồng REST API thời gian thực (`POST /api/categories` → `PUT` → `DELETE`), client cần nhận ngay mã `200 OK` kèm `id` mới tạo. Việc trì hoãn gom nhiều request độc lập vào một giao dịch phá vỡ ngữ nghĩa REST và tự làm tăng độ trễ phản hồi. |
| 6 | **Chạy Node.js Clustering / PM2 trên toàn bộ nhân CPU** | **Ảo giác (Phản tác dụng)** | Task Manager (`stress.png`) chứng minh `Node.js` chỉ dùng **`3.5%` CPU** (không hề nghẽn CPU). Nhân bản lên 16 tiến trình cùng ghi vào một file `database.sqlite` sẽ gây bùng nổ lỗi khóa tệp `SQLITE_BUSY` và làm vỡ đối tượng giỏ hàng lưu trên RAM `userCarts = {}` (`server.js#L14`) giữa các worker. |

---

## 5. Task 3 — Đề Xuất Mô Hình Kiểm Thử Hiệu Năng Liên Tục (`G9.6 Disrupt`)

### 5.1 Kiến Trúc Continuous Performance Testing (CPT) Theo Dõi Commit

Thay vì chạy bộ stress/soak dài tốn kém trên mọi commit nhỏ, báo cáo đề xuất mô hình **Kiểm thử Hiệu năng Liên tục theo Mức độ Rủi ro (Risk-Aware CPT)** tích hợp GitHub Actions, tự động theo dõi commit trên `eshop-sut`, quyết định có chạy kiểm thử hiệu năng hay không và cảnh báo sớm khi **`p95` suy giảm (regression)**:

```mermaid
flowchart TD
    A["Lập trình viên đẩy Commit / Mở PR"] --> B{"Bộ phân loại tác động thay đổi<br/>(Theo dõi backend/, SQL, package.json)"}
    B -- "Chỉ sửa Docs / CSS / README" --> C["Bỏ qua cổng hiệu năng<br/>(Chỉ chạy Unit Test & Lint)"]
    B -- "Đụng tới backend/server.js,<br/>database.js hoặc thư viện" --> D["Cấp phát Runner cấu hình cố định<br/>(Khởi tạo sạch SQLite Seed)"]
    D --> E["Chạy JMeter Smoke-Load chuẩn hóa<br/>(40 VUs, 3 phút; loại bỏ 30s warm-up)"]
    E --> F["Phân tích .jtl gốc bằng analyze_jtl.py<br/>Tính p95, RPS, Error% từng Endpoint"]
    F --> G{"So sánh p95 với chuẩn nền<br/>(Trung vị 5 lần chạy gần nhất trên main)"}
    G -- "p95 <= Chuẩn nền * 1.15 (+10ms)<br/>VÀ Error% <= 0.1%" --> H["ĐẠT: Cho phép Merge PR<br/>Cập nhật chuẩn nền trên main"]
    G -- "p95 > Chuẩn nền * 1.15<br/>(Nghi ngờ suy giảm hiệu năng)" --> I{"Tự động chạy lại xác nhận (1 lần)<br/>(Bộ lọc chống báo động giả)"}
    I -- "Lần chạy lại ĐẠT<br/>(Nhiễu môi trường nhất thời)" --> J["CẢNH BÁO: Ghi nhận nhiễu Runner<br/>Cho phép Merge + Lưu log"]
    I -- "Lần chạy lại vẫn vượt +15% p95<br/>(Xác nhận Regression thật)" --> K["CHẶN PR & Bình luận bảng chênh lệch p95<br/>(Chỉ rõ Endpoint suy giảm mạnh nhất)"]
    K --> L["Lịch chạy hằng đêm (Nightly Job):<br/>Full Stress + Endurance 15 phút trên main"]
```

### 5.2 Quy Tắc Quyết Định & Phát Hiện Suy Giảm `p95`
1. **Bộ lọc đường dẫn Commit (Khi nào chạy):** Chỉ kích hoạt cổng kiểm thử hiệu năng cho PR khi thay đổi chạm vào `backend/**`, `package*.json`, schema SQLite hoặc cấu hình `PRAGMA`; bỏ qua các commit chỉ sửa tài liệu/giao diện để tiết kiệm tài nguyên. Bộ Stress & Endurance 15 phút chạy định kỳ **mỗi đêm (nightly)** trên nhánh `main`.
2. **Loại bỏ giai đoạn Warm-up:** Cắt bỏ 30 giây mẫu đầu tiên (giai đoạn ramp-up, JIT V8 và làm ấm bộ nhớ đệm trang SQLite) trước khi tính `p95`.
3. **Ngưỡng cảnh báo kép (Relative + Absolute):** Chỉ đánh dấu suy giảm khi `p95` tăng đồng thời **> 15% VÀ > 10 ms tuyệt đối** so với trung vị 5 lần chạy thành công gần nhất trên `main` (tránh báo động giả khi độ trễ nhỏ nhích từ `3 ms` lên `4 ms`), hoặc tỷ lệ lỗi ngoài lockout vượt `0.1%`.
4. **Cơ chế chạy lại xác nhận (Anti-Flake Retry):** Tự động chạy xác nhận thêm 1 lần trước khi chặn PR nhằm loại bỏ nhiễu tài nguyên nhất thời.

### 5.3 Phân Tích Đánh Đổi (Trade-offs: Chi Phí vs. Báo Động Giả vs. Độ Phủ)

| Khía cạnh | Chạy toàn bộ kịch bản trên mọi Commit | Mô hình phân tầng theo rủi ro đề xuất | Đánh đổi thực tế (Trade-off) |
| :--- | :--- | :--- | :--- |
| **Chi phí hạ tầng & Thời gian** | Rất cao: tốn 15–20 phút cho mỗi PR trên máy cấu hình cố định, làm chậm vòng phản hồi của lập trình viên. | **Thấp–Trung bình:** Chỉ chạy Smoke-Load 3 phút cho PR sửa backend (giảm ~70% số lượt chạy); Soak 15 phút dời sang lịch hằng đêm. | Chấp nhận không phát hiện ngay rò rỉ bộ nhớ chậm trên từng PR mà phát hiện vào bản chạy hằng đêm để đổi lấy tốc độ merge nhanh. |
| **Cảnh báo giả (False Alarms)** | Cao nếu dùng runner chia sẻ (VM dùng chung trên cloud có nhiễu CPU/Disk 20–40%, dễ phá ngưỡng `p95`). | **Thấp:** Kết hợp ngưỡng kép (`+15%` và `+10 ms`) + chạy lại xác nhận 1 lần + runner cấu hình cố định. | Lần chạy lại nhân đôi chi phí khi có lỗi thật; ngưỡng `+15%` có thể bỏ lọt hiện tượng suy giảm nhỏ tích lũy dần qua nhiều PR nếu không neo lại chuẩn nền theo phiên bản phát hành hằng tháng. |
| **Độ tin cậy môi trường** | VM chia sẻ làm sai lệch hoặc che khuất nghẽn ghi đĩa của SQLite. | Self-hosted runner cố định CPU/IOPS cho chuỗi `p95` ổn định, lặp lại được. | Tốn công vận hành runner cố định ban đầu, nhưng đây là điều kiện bắt buộc để đội ngũ tin tưởng cổng cảnh báo `p95` thay vì bỏ qua do quá nhiều báo động giả. |

---

## 6. Agent Skill Tái Sử Dụng & Tổng Kết Sản Phẩm

Để tự động hóa và tái sử dụng toàn bộ quy trình kiểm thử hiệu năng và kiểm chứng log `.jtl` cho các nhóm endpoint khác (`User Profile`, `Products`, `Orders`...), bài làm đã xây dựng bộ **Agent Skill**:
- **Định nghĩa Skill:** [.agents/skills/performance-testing-eshop/SKILL.md](../.agents/skills/performance-testing-eshop/SKILL.md) (đồng bộ bản nộp tại `hw05/skill/performance-testing-eshop/SKILL.md`)
- **Công cụ phân tích `.jtl` gốc:** [.agents/skills/performance-testing-eshop/scripts/analyze_jtl.py](../.agents/skills/performance-testing-eshop/scripts/analyze_jtl.py)

Skill này chuẩn hóa 6 bước (khảo sát API → sinh CSV & JMX tự dọn rác → quy trình reset lockout → tính toán số liệu thật từ `.jtl` → săn lỗi AI hiểu sai & đánh giá tính khả thi tối ưu → đề xuất cổng CPT), đảm bảo các bài kiểm thử sau này không bao giờ phụ thuộc vào số liệu ước lượng thiếu kiểm chứng từ AI.
