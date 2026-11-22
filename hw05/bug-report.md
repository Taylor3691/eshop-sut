# Báo Cáo Lỗi & Vấn Đề Hiệu Năng HW05 — Hệ Thống EShop (Backend API)

- **MSSV:** `23120146`
- **Họ và tên:** Hoàng Ngọc
- **Hệ thống kiểm thử (SUT):** EShop Backend REST API (`http://localhost:3000`, Node.js + Express + SQLite)
- **Đặc tả tham chiếu (Test Oracle):** [README.md](../README.md) (`FR-02`, `FR-12`, `SEC-03`) & [api_specification.md](../api_specification.md)
- **Luồng kiểm thử:** Quản trị Danh mục (`POST /api/login` → `GET /api/categories` → `GET /api/products` → `POST /api/categories` → `PUT /api/categories/:id` → `DELETE /api/categories/:id`)
- **Trang GitHub Issues:** https://github.com/Taylor3691/eshop-sut/issues

---

## 1. Tổng Hợp Các GitHub Issues Đã Đăng

Cả 3 lỗi chức năng, bảo mật và hiệu năng thực tế phát hiện trong quá trình kiểm thử HW05 đã được ghi nhận đầy đủ trên GitHub Issues của kho lưu trữ:

| Mã lỗi | GitHub Issue | Tiêu đề | Phân loại | Mức độ | Yêu cầu vi phạm |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **BUG-PERF-01** | [#244](https://github.com/Taylor3691/eshop-sut/issues/244) | `POST /api/login` tăng `login_attempts` thêm `+2`, khóa tới `180s` (thay vì `30s`) và không reset bộ đếm sau khi hết hạn khóa | Chức năng / Bảo mật | **Cao (High)** | `FR-02` |
| **BUG-PERF-02** | [#245](https://github.com/Taylor3691/eshop-sut/issues/245) | Các API `POST/PUT/DELETE /api/categories` thiếu kiểm tra quyền `role === 'admin'` | Bảo mật (Broken Access Control) | **Nghiêm trọng (Critical)** | `FR-12`, `SEC-03` |
| **BUG-PERF-03** | [#246](https://github.com/Taylor3691/eshop-sut/issues/246) | Suy giảm độ trễ `p95` nghiêm trọng (`> 1,000 ms`, chậm đi `35×–92×`) ở 120–150 VUs do nghẽn ghi đĩa rollback-journal của SQLite | Hiệu năng (Performance) | **Cao (High)** | NFR / Khả năng mở rộng |

### Ảnh chụp trang danh sách GitHub Issues (`#244`, `#245`, `#246`)
![Trang danh sách GitHub Issues](screenshots/github-issues/issues-list.png)

---

## 2. Chi Tiết Từng Báo Cáo Lỗi & Ảnh Chụp Bằng Chứng

### BUG-PERF-01 (GitHub Issue #244): Khóa tài khoản sớm (`+2` mỗi lần sai), thời gian khóa `180s` thay vì `30s` và tự khóa lại ngay sau 1 lần sai khi hết hạn

- **Đường dẫn GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/244
- **Mức độ nghiêm trọng:** Cao (High) | **Phân loại:** Chức năng / Xác thực (`FR-02`)
- **Endpoint ảnh hưởng:** `POST /api/login` (`backend/server.js`, dòng 40–64)
- **Kết quả mong đợi (theo `README.md` FR-02):**
  1. Mỗi lần đăng nhập sai tăng bộ đếm `login_attempts` lên **đúng 1 đơn vị**.
  2. Tài khoản chỉ bị khóa sau từ **3 lần sai liên tiếp trở lên**.
  3. Thời gian khóa trong môi trường demo là **30 giây**.
  4. Sau khi hết 30 giây khóa, người dùng được cấp lại đủ 3 lần thử mới trước khi bị khóa tiếp.
- **Kết quả thực tế quan sát được:**
  1. `backend/server.js` dòng 54 viết `const newAttempts = user.login_attempts + 2;` — khiến tài khoản bị khóa ngay sau **2 lần sai** thay vì 3 lần.
  2. Dòng 57 viết `lockedUntil = new Date(Date.now() + 180000).toISOString();` — khóa tài khoản tới **180 giây (3 phút)** thay vì 30 giây.
  3. Khi `locked_until` hết hạn (`new Date() >= new Date(user.locked_until)`), hệ thống **không reset `login_attempts` về `0`** nếu chưa đăng nhập đúng trước đó. Do đó, ngay ở lần sai đầu tiên sau khi mở khóa, `newAttempts = 4 + 2 = 6 >= 3` lập tức khóa lại thêm 180 giây.
- **Các bước tái hiện:**
  1. Khởi động backend (`cd backend && node server.js`).
  2. Chạy kịch bản `23120146_Stress_20261122.jmx` (chứa 10% dòng sai mật khẩu cho `test@eshop.com`).
  3. Kiểm tra `23120146_Stress_20261122.jtl`: có 292 lượt đăng nhập thất bại (`HTTP 401` chuyển ngay sang `HTTP 403 Tài khoản đã bị khóa` và duy trì khóa suốt toàn bộ 150 giây chạy — chứng minh thời gian khóa vượt xa 30s).
  4. Kể cả khi chờ quá 180 giây mà chưa khởi động lại backend, chỉ 1 lần sai (`Dòng 20` của `23120146_Spike_20261122.jtl`, HTTP `401`) đã khóa lại ngay khiến yêu cầu tiếp theo (`Dòng 68`, sau 307 ms) nhận `HTTP 403 Forbidden`.
- **Bằng chứng log `.jtl` gốc:**
  - `23120146_Stress_20261122.jtl`: Dòng 35 (`HTTP 401`) → Dòng 78 (`HTTP 403`) → tổng `291 × 403` trong `149.79s`.
  - `23120146_Spike_20261122.jtl`: Dòng 20 (`HTTP 401`) → Dòng 68 (`HTTP 403`) → tổng `205 × 403` trong `59.72s`.
- **Cách xử lý tạm khi kiểm thử:** Khởi động lại `node server.js` giữa các kịch bản để `database.js` đặt lại `login_attempts = 0` và `locked_until = NULL`.

![Ảnh chụp GitHub Issue #244](screenshots/github-issues/issue-244.png)

---

### BUG-PERF-02 (GitHub Issue #245): Thiếu kiểm tra quyền `role = 'admin'` trên các API CRUD Danh mục

- **Đường dẫn GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/245
- **Mức độ nghiêm trọng:** Nghiêm trọng (Critical) | **Phân loại:** Bảo mật / Kiểm soát truy cập (`FR-12`, `SEC-03`)
- **Endpoints ảnh hưởng:**
  - `POST /api/categories` (`backend/server.js`, dòng 249)
  - `PUT /api/categories/:id` (`backend/server.js`, dòng 257)
  - `DELETE /api/categories/:id` (`backend/server.js`, dòng 269)
- **Kết quả mong đợi (theo `README.md` FR-12 & SEC-03):**
  - Mọi API quản trị có tác động thay đổi dữ liệu (`POST/PUT/DELETE /api/categories`) bắt buộc phải kiểm tra đủ 2 điều kiện: (1) JWT Token hợp lệ và (2) `req.user.role === 'admin'`. Người dùng thường (`role = 'user'`) phải bị từ chối với mã `403 Forbidden`.
- **Kết quả thực tế quan sát được:**
  - Cả 3 route chỉ gắn middleware `authenticateToken` (dòng 100–110) để xác thực chữ ký JWT mà hoàn toàn không kiểm tra `req.user.role`. Mọi tài khoản khách hàng thường (`test@eshop.com`, `role = 'user'`) đều có thể tạo, sửa hoặc xóa danh mục của cửa hàng.
- **Các bước tái hiện:**
  1. Đăng nhập bằng tài khoản thường `test@eshop.com` / `Test1234!` (`role = 'user'`) qua `POST /api/login` để lấy JWT Token.
  2. Gửi `POST http://localhost:3000/api/categories` kèm header `Authorization: Bearer <user_token>` và body `{"name":"Unauthorized Category"}`.
  3. Hệ thống trả về `200 OK` kèm `{"message":"Category created","id":4}` thay vì `403 Forbidden`.

![Ảnh chụp GitHub Issue #245](screenshots/github-issues/issue-245.png)

---

### BUG-PERF-03 (GitHub Issue #246): Nghẽn Disk I/O & khóa ghi SQLite làm `p95` suy giảm >35× dưới Stress/Spike

- **Đường dẫn GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/246
- **Mức độ nghiêm trọng:** Cao (High) | **Phân loại:** Nút thắt hiệu năng (Scalability)
- **Endpoints ảnh hưởng:** Toàn bộ 6 endpoint trong luồng (`POST /api/login`, `GET /api/categories`, `GET /api/products`, `POST/PUT/DELETE /api/categories`)
- **Số liệu thực đo (từ file `.jtl` gốc trên máy `MSI` i7-13620H / 16 GB RAM):**
  - **Load (20 VUs, 17.36 RPS):** Trung bình `10.19 ms`, `p95 = 27.0 ms` (`GET` p95 `12–13 ms`, `POST/PUT/DELETE` p95 `29–32 ms`), CPU Node.js `0.5%`, Disk hệ thống `15%`.
  - **Endurance (40 VUs, 50.43 RPS, 10 phút):** Trung bình `21.95 ms`, `p95 = 79.0 ms`, `0%` lỗi — ngưỡng ổn định của phần cứng.
  - **Stress (120 VUs, 109.41 RPS):** Trung bình `530.92 ms`, **`p95 = 1,023.6 ms`** (API chỉ đọc `GET /api/categories` nhảy **86×** từ `12 ms` lên `1,032 ms`), trong khi CPU `Node.js` chỉ **`3.5%`** còn Disk hệ thống vọt lên **`57%`** (`Node.js` ghi đĩa `1.7 MB/s`).
  - **Spike (150 VUs, ramp-up 5s, 191.42 RPS):** Trung bình `651.31 ms`, **`p95 = 1,115.0 ms`**, Max `1,370 ms`.
- **Phân tích nguyên nhân gốc:**
  1. SQLite chạy ở chế độ rollback journal mặc định (`DELETE`) cùng `synchronous=FULL`, buộc đồng bộ đĩa cứng (`fsync`) trên từng lệnh `INSERT`/`UPDATE`/`DELETE` (kể cả lệnh `UPDATE users SET login_attempts = 0` trong mọi lượt `POST /api/login` thành công).
  2. Khóa tệp độc quyền khi ghi SQLite chặn đứng các truy vấn đọc đồng thời (`GET /api/categories`, `GET /api/products`), làm request dồn hàng đợi trong event loop đơn luồng của Node.js và đẩy độ trễ vượt 1 giây dù CPU gần như nhàn rỗi (`3.5%`).
- **Đề xuất khắc phục khả thi trên SQLite:** Bật `PRAGMA journal_mode = WAL;`, `PRAGMA synchronous = NORMAL;`, `PRAGMA busy_timeout = 5000;`, thêm chỉ mục cho `users(email)`, và tránh chạy `UPDATE users SET login_attempts = 0` khi `login_attempts` vốn đã bằng `0`.

![Ảnh chụp GitHub Issue #246](screenshots/github-issues/issue-246.png)
