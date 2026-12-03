# Pool A — `GET /api/products`: Phân tích yêu cầu

> Bước chuẩn bị cho HW06 Mục 6, bước 1 (sinh test case). Tài liệu này chỉ tổng hợp yêu cầu và điểm còn thiếu trong đặc tả; **chưa lập ma trận test case**.
> SUT được xem là black-box: không đọc mã nguồn `backend/`.

## 0. Nguồn đã đọc

| File | Mục đã dùng |
| --- | --- |
| `2026.HW06.API Testing_En.md` | Mục 6, bước 1 (Generate with AI: ≥ 35 ca/API; bao phủ domain partition mọi tham số, state transition, SEC-01..SEC-07, schema validation "response shape exactly matches the spec") |
| `api_specification.md` | Phần mở đầu (Base URL `http://localhost:3000`), §3.1, §3.3 (chỉ để tạo fixture) |
| `README.md` | Mục 1 (tài khoản mặc định), FR-05, FR-12, Mục 9 (SEC-01..SEC-07) |

Mọi điều các nguồn trên không nêu được ghi là **chưa quy định**.

## 1. Phạm vi

**Trong phạm vi (endpoint):** `GET /api/products` có hoặc không có query `search`, quan sát qua HTTP status, header và JSON body.

**Ngoài phạm vi (UI):** Phần hiển thị của FR-05 trên Frontend Web (lưới, ảnh, alt text, định dạng giá ₫, loading, empty state, `<h1>`, hiển thị an toàn từ khóa). Các điểm này không kiểm được qua API; chỉ ghi lại để biết API cung cấp dữ liệu gì cho UI.

**Dùng phụ trợ:** `POST/PUT/DELETE /api/products` (§3.3) chỉ dùng để dựng/dọn fixture (thêm, sửa, xóa sản phẩm rồi đọc lại qua `GET /api/products`), không phải đối tượng kiểm thử chính.

## 2. Bảng yêu cầu — phạm vi endpoint

| ID | Yêu cầu | Nguồn (file + mục) | Đầu vào / trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- | --- |
| RQ-01 | Endpoint `GET /api/products` tồn tại tại Base URL `http://localhost:3000` | `api_specification.md` phần mở đầu, §3.1 | Không query, không header `Authorization`, DB vừa seed | `200 OK`, `Content-Type: application/json; charset=utf-8` | Status code thành công: chưa quy định. Content-Type: chưa quy định. |
| RQ-02 | Không có `search` → trả danh sách sản phẩm | `api_specification.md` §3.1 ("Lấy danh sách sản phẩm"); `README.md` FR-05 ("danh sách **tất cả** sản phẩm" — câu này nói về trang chủ) | Không query, DB seed (5 sản phẩm) | JSON array 5 phần tử, `id` 1..5 | Có trả **tất cả** sản phẩm hay không: chỉ suy ra gián tiếp từ UI (FR-05), API chưa quy định. Phân trang / giới hạn số lượng: chưa quy định. Thứ tự sắp xếp: chưa quy định (quan sát: tăng dần theo `id`). Kết quả khi DB không có sản phẩm nào: chưa quy định. |
| RQ-03 | `?search=keyword` tìm sản phẩm **theo tên** | `api_specification.md` §3.1; `README.md` FR-05 ("Thanh tìm kiếm tìm theo tên sản phẩm") | `search=iPhone`, DB seed | `200 OK`, array 1 phần tử `id=1`, `name="iPhone 15 Pro Max"` | Kiểu so khớp (chứa chuỗi con / tiền tố / chính xác): chưa quy định. Phân biệt hoa-thường: chưa quy định. Có so khớp `description` hay không: chưa quy định (chỉ nói "theo tên"). Tiếng Việt có dấu / không dấu: chưa quy định. Khoảng trắng đầu-cuối, nhiều từ: chưa quy định. Ký tự đặc biệt (`%`, `_`, `'`, `"`, `<`, `>`): chưa quy định. Độ dài tối đa của keyword: chưa quy định. |
| RQ-04 | Tìm kiếm không có kết quả | `README.md` FR-05 (UI phải hiện empty state) | Chưa quan sát | Chưa quan sát | API trả `200` + `[]` hay `404` hay object khác: chưa quy định. |
| RQ-05 | `search` rỗng hoặc tham số lạ | `api_specification.md` §3.1 ("Tùy chọn") | Chưa quan sát | Chưa quan sát | `?search=` (rỗng), `search` lặp nhiều lần (`?search=a&search=b`), tham số không định nghĩa (`?foo=bar`), tên tham số sai hoa-thường (`?Search=`): chưa quy định — xử lý như không lọc hay báo lỗi `400`? |
| RQ-06 | Cấu trúc phần tử sản phẩm trong response | Không có nguồn nào định nghĩa | DB seed | Mỗi phần tử có đúng 6 field: `id` (number), `name` (string), `price` (number, số nguyên, ví dụ `30000000`), `description` (string), `imageUrl` (string URL), `category_id` (number) | Schema response: **chưa quy định** — HW06 bước 1 yêu cầu "response shape exactly matches the spec" nhưng spec không có shape. Field bắt buộc / cho phép `null`: chưa quy định. Đơn vị của `price` (VND?): chưa quy định ở mức API (FR-05 chỉ nói UI hiển thị ₫). Có trả tên danh mục kèm `category_id` không: chưa quy định. Field thừa có bị cấm không: chưa quy định. |
| RQ-07 | Truy cập không cần xác thực | `api_specification.md` §3.1 (không ghi yêu cầu header, khác với §2, §4, §6 có ghi rõ); `README.md` FR-12 (chỉ liệt kê `POST/PUT/DELETE /api/products` là API cần token + admin) | Không gửi `Authorization` | `200 OK`, trả dữ liệu đầy đủ | Không có câu nào nói thẳng `GET /api/products` là public; chỉ suy ra từ việc không được liệt kê. SEC-02 nói "API có tính bảo mật" nhưng không định nghĩa danh sách. Hành vi khi gửi token sai/hết hạn tới endpoint public (bỏ qua hay `401`): chưa quy định. |
| RQ-08 | Truy vấn dùng Parameterized Query (chống SQL injection qua `search`) | `README.md` SEC-05 | Chưa quan sát (ví dụ `search=' OR '1'='1`, `search=%`, `search=_`) | Chưa quan sát | SEC-05 nói về cách cài đặt (không quan sát trực tiếp được ở black-box). Kết quả mong đợi với payload injection (`200 []` hay `400`): chưa quy định. Ký tự wildcard của `LIKE` (`%`, `_`) có được coi là ký tự thường không: chưa quy định. Lỗi có được lộ thông điệp CSDL không: chưa quy định (chỉ có nguyên tắc chung "không nối chuỗi"). |
| RQ-09 | Dữ liệu người nhập phải được escape khi hiển thị | `README.md` SEC-04; FR-05 ("Từ khóa tìm kiếm phải được hiển thị an toàn") | Chưa quan sát | Chưa quan sát | SEC-04 thuộc UI. Ở mức API: có phải encode/loại bỏ HTML trong `name`/`description` trả về, hay trả nguyên văn và để UI escape: chưa quy định. Fixture: tạo sản phẩm có `name` chứa `<script>` qua §3.3 rồi đọc lại bằng `GET`. |
| RQ-10 | Dữ liệu trả về phản ánh thay đổi do Admin (thêm / sửa / xóa) | `api_specification.md` §3.3 (dùng làm fixture); `README.md` FR-12 (POST/PUT/DELETE cần token hợp lệ + `role = 'admin'`); Mục 1 (`admin@eshop.com` / `Admin123!`) | Chưa quan sát | Chưa quan sát | Spec không nói `GET` phải phản ánh ngay sau khi ghi (giả định hợp lý nhưng chưa quy định). Sản phẩm đã xóa có còn xuất hiện (soft delete) không: chưa quy định. Cách lấy token admin nằm ở `api_specification.md` §1.2 — ngoài các mục được giao, cần xác minh khi dựng fixture. |
| RQ-11 | Tác động của request ghi trái phép lên danh sách | `README.md` FR-12, SEC-02, SEC-03 | Chưa quan sát | Chưa quan sát | Đây là hậu điều kiện dùng `GET` làm oracle: sau `POST/PUT/DELETE /api/products` không token hoặc bằng token user `test@eshop.com`, danh sách phải không đổi. Status code từ chối (`401`/`403`): chưa quy định trong các mục được giao. |
| RQ-12 | Phương thức HTTP khác trên `/api/products` | `api_specification.md` §3.1, §3.3 | Chưa quan sát | Chưa quan sát | `PATCH`, `HEAD`, `OPTIONS`: chưa quy định. |
| RQ-13 | Header phản hồi | Không có nguồn | Hai request ở mục 4 | `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, `ETag` | CORS, cache, header bảo mật: chưa quy định. `X-Powered-By` lộ công nghệ server — không có SEC nào cấm, chỉ ghi nhận. |

### SEC-01..SEC-07 với endpoint này

| SEC | Nội dung (`README.md` Mục 9) | Liên quan tới `GET /api/products` |
| --- | --- | --- |
| SEC-01 | Mật khẩu không lưu plaintext | Không áp dụng trực tiếp (endpoint không trả dữ liệu user). Có thể kiểm phụ: response không chứa field nhạy cảm của user — chưa quy định. |
| SEC-02 | API bảo mật phải yêu cầu JWT hợp lệ | Gián tiếp: xem RQ-07 (endpoint có phải public không) và RQ-11 (ghi trái phép không làm đổi danh sách). |
| SEC-03 | API Admin kiểm tra `role = 'admin'` | Gián tiếp qua RQ-11 (token user thường không được thêm/sửa/xóa sản phẩm). |
| SEC-04 | Escape dữ liệu khi hiển thị trên UI | Thuộc UI; ở API xem RQ-09. |
| SEC-05 | Parameterized Query | Trực tiếp qua tham số `search` — RQ-08. |
| SEC-06 | API cập nhật hồ sơ không cho đổi `role` | Không áp dụng. |
| SEC-07 | OTP đủ entropy, có hạn, dùng một lần | Không áp dụng. |

### Về "state transition" (HW06 bước 1)

`GET /api/products` không có máy trạng thái riêng. Trạng thái ở đây là **tập sản phẩm trong DB**: seed → sau thêm → sau sửa → sau xóa, dựng bằng §3.3 với token admin (RQ-10, RQ-11). Đặc tả không mô tả chuyển trạng thái nào cho sản phẩm.

## 3. Bảng yêu cầu — phạm vi UI (ngoài phạm vi kiểm thử API)

| ID | Yêu cầu | Nguồn | Dữ liệu API cung cấp (quan sát) | Điểm đặc tả còn thiếu |
| --- | --- | --- | --- | --- |
| UI-01 | Trang chủ hiển thị tất cả sản phẩm dạng lưới | `README.md` FR-05 | Array sản phẩm | Không kiểm được qua API. |
| UI-02 | Mỗi sản phẩm có Ảnh (tỷ lệ chuẩn, alt text mô tả), Tên, Giá | `README.md` FR-05 | `imageUrl`, `name`, `price` | API không có field riêng cho alt text; nguồn của alt text: chưa quy định. |
| UI-03 | Giá hiển thị đơn vị ₫, phân cách hàng nghìn | `README.md` FR-05 | `price` là số nguyên, không định dạng (ví dụ `30000000`) | Định dạng là trách nhiệm UI; API chỉ cần trả số — chưa quy định rõ. |
| UI-04 | Từ khóa tìm kiếm hiển thị an toàn (không render HTML) | `README.md` FR-05, SEC-04 | API không trả lại từ khóa | Không kiểm được qua API. |
| UI-05 | Trạng thái loading khi tải | `README.md` FR-05 | — | Không kiểm được qua API. |
| UI-06 | Empty state khi không có kết quả | `README.md` FR-05 | Chưa quan sát response rỗng | Phụ thuộc RQ-04. |
| UI-07 | Đúng một thẻ `<h1>` mỗi trang | `README.md` FR-05 | — | Không kiểm được qua API. |

## 4. Quan sát thật

Môi trường: macOS, Node v24.18.0, 2026-12-03 (header `Date` ghi `Thu, 03 Dec 2026 14:01:49 GMT`). Hai request dưới đây đều **không gửi token**, nên không có giá trị nào cần che thành `<token>`.

### 4.1 Khởi động server

```bash
cd backend
node server.js
```

```text
Database initialized and seeded (Phase 2).
Server is running on http://localhost:3000
Connected to database
```

### 4.2 Request 1 — `GET /api/products`

```bash
curl -i -sS 'http://localhost:3000/api/products'
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 969
ETag: W/"3c9-xZtUG8WzM2DPdamB2+opTehuwVI"
Date: Thu, 03 Dec 2026 14:01:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"name":"iPhone 15 Pro Max","price":30000000,"description":"Điện thoại cao cấp của Apple","imageUrl":"https://placehold.co/300x300/png?text=iPhone+15","category_id":1},{"id":2,"name":"Samsung Galaxy S24 Ultra","price":28000000,"description":"Màn hình hiển thị xuất sắc, camera siêu zoom","imageUrl":"https://placehold.co/300x300/png?text=Samsung+S24","category_id":1},{"id":3,"name":"MacBook Pro M3","price":45000000,"description":"Laptop chuyên nghiệp mạnh mẽ","imageUrl":"https://placehold.co/300x300/png?text=Macbook+Pro","category_id":2},{"id":4,"name":"Tai nghe AirPods Pro 2","price":6000000,"description":"Chống ồn chủ động xuất sắc","imageUrl":"https://placehold.co/300x300/png?text=AirPods+Pro","category_id":3},{"id":5,"name":"Bàn phím cơ Keychron Q1","price":4000000,"description":"Gõ cực sướng, thiết kế kim loại","imageUrl":"https://placehold.co/300x300/png?text=Keychron+Q1","category_id":3}]
```

Dữ liệu seed (baseline cho fixture):

| id | name | price | category_id |
| --- | --- | --- | --- |
| 1 | iPhone 15 Pro Max | 30000000 | 1 |
| 2 | Samsung Galaxy S24 Ultra | 28000000 | 1 |
| 3 | MacBook Pro M3 | 45000000 | 2 |
| 4 | Tai nghe AirPods Pro 2 | 6000000 | 3 |
| 5 | Bàn phím cơ Keychron Q1 | 4000000 | 3 |

### 4.3 Request 2 — `GET /api/products?search=iPhone`

```bash
curl -i -sS 'http://localhost:3000/api/products?search=iPhone'
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 185
ETag: W/"b9-rNNum7PNA2NuLbZleiVNOBAD/10"
Date: Thu, 03 Dec 2026 14:01:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"name":"iPhone 15 Pro Max","price":30000000,"description":"Điện thoại cao cấp của Apple","imageUrl":"https://placehold.co/300x300/png?text=iPhone+15","category_id":1}]
```

Hai request này chỉ cho biết `iPhone` (đúng hoa-thường như trong tên) khớp với một phần đầu của tên. Chúng **không** cho biết hành vi khi không phân biệt hoa-thường, khớp giữa chuỗi, hay khớp `description`.

### 4.4 Dọn dẹp

```bash
# dừng server (Ctrl+C / kill PID)
git checkout -- backend/database.sqlite
```

Sau khi dừng: port 3000 không còn tiến trình lắng nghe; `git status` không còn thay đổi ở `backend/database.sqlite`.

## 5. Câu hỏi cần xác minh

1. **Schema:** Mỗi phần tử sản phẩm phải có những field nào, kiểu gì, field nào bắt buộc / được `null`? Có cấm field thừa không? Nếu đặc tả không trả lời, schema dùng để kiểm "response shape" sẽ lấy theo căn cứ nào (quan sát thực tế, hay quy ước trong `hw06/test-oracle-policy.md` — vốn suy ra từ cấu trúc CSDL, mâu thuẫn với nguyên tắc black-box)?
2. **Status code:** Thành công là `200`? Không có kết quả là `200 []` hay `404`? Tham số không hợp lệ có trả `400` không?
3. **Ngữ nghĩa tìm kiếm:** Chứa chuỗi con hay tiền tố? Có phân biệt hoa-thường không? Có tìm trong `description` không? Xử lý tiếng Việt có dấu / không dấu thế nào? Có cắt khoảng trắng không?
4. **`search` rỗng / lặp / tham số lạ:** `?search=` có tương đương không lọc không? `?search=a&search=b` xử lý ra sao?
5. **Wildcard và injection:** `%` và `_` trong `search` có được coi là ký tự thường không? Payload SQL injection phải cho `200 []` hay `400`? Có được lộ thông điệp lỗi CSDL không?
6. **Xác thực:** `GET /api/products` có chính thức là public không? Gửi token sai/hết hạn thì bỏ qua hay trả `401`?
7. **Phân trang, sắp xếp, giới hạn:** Có phân trang hay luôn trả toàn bộ? Thứ tự kết quả có được đảm bảo không?
8. **Đơn vị và kiểu `price`:** API trả VND dạng số nguyên — có phải là hợp đồng không, hay chỉ là dữ liệu seed tình cờ?
9. **HTML trong dữ liệu:** API trả nguyên văn `name`/`description` chứa HTML (để UI escape theo SEC-04) có được coi là đúng không?
10. **Tính nhất quán sau ghi:** Sau thêm / sửa / xóa qua §3.3, `GET` có phải phản ánh ngay không? Xóa là xóa cứng hay soft delete?
11. **Fixture:** Lấy token admin qua `POST /api/login` (`api_specification.md` §1.2) — có được dùng mục này để dựng fixture không? Status code khi ghi trái phép (`401`/`403`) được lấy theo căn cứ nào?

## 6. Quyết định xác minh (đầu vào cho bước lập ma trận)

Các quyết định dưới đây được chốt theo `hw06/test-oracle-policy.md`, `api_specification.md` và `README.md` trước khi lập ma trận kiểm thử:

1. **Schema:** Chốt theo `hw06/test-oracle-policy.md` kết hợp quan sát thật (§4.2): phản hồi là JSON array, mỗi phần tử có đúng 6 field (`id`: integer, `name`: string, `price`: integer, `description`: string, `imageUrl`: string, `category_id`: integer), không chứa field nhạy cảm (như `password`). Ghi nhận đây là baseline policy do spec không định nghĩa response schema; chỉ báo bug khi sai kiểu dữ liệu, thiếu field hoặc trả HTML thay vì JSON.
2. **Status code:** Thành công là `200 OK`; tìm không có kết quả là `200 OK` + `[]` (chuẩn REST cho collection search, không phải `404`). Tham số không hợp lệ theo policy là `400` + `{"error": ...}`; vì spec không nêu quy tắc từ chối cho `search`, các ca biên tham số lạ gắn nhãn `exploratory` (assert không 5xx và là JSON).
3. **Ngữ nghĩa tìm kiếm:** Bắt buộc chỉ tìm theo `name`, không khớp sản phẩm chỉ trùng ở `description` (`api_specification.md` §3.1, FR-05). Substring và không phân biệt hoa-thường (ASCII) là kỳ vọng chuẩn cần xác nhận khi chạy. Tiếng Việt có dấu/không dấu và cắt khoảng trắng đầu-cuối chưa quy định → gắn nhãn `exploratory`.
4. **`search` rỗng / lặp / tham số lạ:** `?search=` kỳ vọng tương đương không lọc (`200` trả đủ danh sách), gắn nhãn `exploratory`. Các ca `?search=a&search=b`, `?foo=bar`, `?Search=iPhone` gắn nhãn `exploratory` (chỉ assert không 5xx và trả JSON hợp lệ).
5. **Wildcard và SQL Injection (SEC-05):** Với payload SQL injection (`'`, `' OR '1'='1`, `' UNION SELECT ...`), căn cứ trực tiếp theo SEC-05 và `test-oracle-policy.md`: chấp nhận `200 []` hoặc `400 {"error": ...}`; bắt buộc không `500`, không trả HTML, không lộ lỗi CSDL, và không bị bypass trả toàn bộ danh sách. Wildcard `%`, `_` gắn nhãn `exploratory` để quan sát có bị hiểu như ký tự đại diện của `LIKE` hay không.
6. **Xác thực:** `GET /api/products` là endpoint public (không cần `Authorization`, căn cứ §3.1 và FR-12). Gửi token sai/hết hạn tới endpoint public gắn nhãn `exploratory` (chấp nhận bỏ qua trả `200` hoặc từ chối `401`, không 5xx).
7. **Phân trang, sắp xếp, giới hạn:** Luôn trả toàn bộ sản phẩm hiện có trong DB (khớp FR-05 "hiển thị tất cả sản phẩm"). Thứ tự sắp xếp chưa quy định → không hard-code assert thứ tự, chỉ kiểm tra đúng tập phần tử.
8. **Đơn vị và kiểu `price`:** Chốt theo `test-oracle-policy.md` và FR-15: `price` là số nguyên dương (`integer > 0`), không phải string; định dạng `₫` thuộc trách nhiệm UI.
9. **HTML trong dữ liệu:** Chấp nhận API trả nguyên văn chuỗi JSON với `Content-Type: application/json` (vì SEC-04 quy định escape khi hiển thị trên UI). Gắn nhãn `exploratory`, assert trả đúng JSON (không phải `text/html`) và không 5xx.
10. **Tính nhất quán sau ghi:** Có — sau khi thêm / sửa / xóa qua §3.3, `GET /api/products` phải phản ánh ngay (thêm thấy ngay, sửa thấy dữ liệu mới, xóa thì không còn trong danh sách).
11. **Fixture & quyền ghi trái phép:** Được phép dùng `POST /api/login` (§1.2) làm bước setup/precondition để lấy token admin/user (ghi rõ là phụ trợ, không phải đối tượng test chính). Status code từ chối khi ghi trái phép áp theo `test-oracle-policy.md`: thiếu/sai token → `401`, user thường → `403` (bắt buộc không 2xx và danh sách `GET /api/products` không đổi). Chỉ giữ tối đa 1–2 ca hậu điều kiện loại này để giữ trọng tâm Pool A ở `GET /api/products`, không lấn sang FR-15.
