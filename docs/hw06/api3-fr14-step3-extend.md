# HW06 — API 3 (`FR-14`): Bước 3 — Human Extension (Mở rộng ≥ 5 Test Cases AI bỏ sót)

> **API mục tiêu (Pool C — `FR-14` · Mục 3.4):** `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id`
> **Nguồn đầu vào:** [api3-fr14-step1-generate.md](file:///d:/Projects/eshop-sut/docs/hw06/api3-fr14-step1-generate.md) & [api3-fr14-step2-audit.md](file:///d:/Projects/eshop-sut/docs/hw06/api3-fr14-step2-audit.md) (40 test cases sau Audit)
> **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md) (`FR-12`, `FR-14`, `FR-19`, `SEC-02`, `SEC-03`, `SEC-04`, `SEC-05`) & [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) (Mục 3.4 & Mục 6)
> **Số test cases bổ sung:** **6 test cases** (`TC-FR14-41` → `TC-FR14-46`), nâng tổng số cho API 3 lên **46 test cases**.

---

## 1. Tóm tắt phân loại nguyên nhân AI bỏ sót (Root-Cause Analysis)

| Nhóm nguyên nhân (`Why AI Missed It`) | Số lượng | Các TC ID | Phân tích tổng quan |
| :--- | :---: | :--- | :--- |
| **`Prompt quality`** | **2** | `TC-FR14-42`, `TC-FR14-46` | Prompt Bước 1 chỉ yêu cầu test trùng tên chính xác (`TC-FR14-16`) và Stored XSS trên `POST` (`TC-FR14-33`), chưa nhắc kiểm tra trùng tên sau chuẩn hóa hoa/thường & khoảng trắng, Stored XSS trên `PUT`, và sai phương thức `PATCH`. |
| **`Model limitations`** | **2** | `TC-FR14-41`, `TC-FR14-44` | AI kiểm tra xác thực tĩnh và tạo danh mục tuần tự, bỏ qua việc tài khoản bị xóa (`FR-19`) vẫn giữ JWT tạo được danh mục và lỗi tranh chấp đồng thời (Concurrency) khi 2 request tạo cùng tên danh mục gửi song song. |
| **`API characteristics`** | **2** | `TC-FR14-43`, `TC-FR14-45` | Đặc thù riêng của EShop (Node.js + Express + SQLite): `PUT /api/categories/:id` thiếu key `name` (`{}`) có thể ghi đè `NULL` vào DB, và ép kiểu ngầm (type affinity) của SQLite khi `:id` có số 0 đứng đầu (`00{{catId}}`) trên `PUT`/`DELETE`. |
| **Tổng cộng** | **6** | `TC-FR14-41` → `TC-FR14-46` | **Vượt ngưỡng yêu cầu tối thiểu ≥ 5 test cases tự mở rộng / API** |

---

## 2. Bảng chi tiết 6 Test Cases tự mở rộng (`TC-FR14-41` → `TC-FR14-46`)

| TC ID | Category | Title | Preconditions | Method & Endpoint | Headers | Payload / Steps | Expected Status | Expected Schema / Behavior | Oracle Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `TC-FR14-41` | Security / Deleted Account JWT | Deleted user's still-valid JWT calls `POST /api/categories` (`FR-19` × `FR-12` × `SEC-02`) | Đăng ký user tạm `del_cat@eshop.com`, đăng nhập lấy `{{delCatToken}}`. Admin xóa user qua `DELETE /api/admin/users/{{delCatUserId}}`. | `POST /api/categories` | `Authorization: Bearer {{delCatToken}}`<br>`X-Student-Id: {{student_id}}` | Gửi `{"name": "Ghost Deleted User Cat"}` bằng `{{delCatToken}}` của tài khoản đã bị xóa. | `401` (hoặc `403`) | Token của tài khoản đã bị xóa phải bị từ chối truy cập, tuyệt đối không cho phép tạo mới danh mục (`FR-12`, `SEC-02`, `SEC-03`). | `FR-12`, `FR-19`, `SEC-02`, `SEC-03` |
| `TC-FR14-42` | Domain Normalization | Case-insensitive & whitespace duplicate category name | Admin tạo danh mục `"Âm Thanh Hi-Fi"` (`200 OK`). | `POST /api/categories` | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | Gửi `{"name": "  âm thanh hi-fi  "}` (chữ thường + khoảng trắng 2 đầu). | `400` (hoặc `409`) | Hệ thống nên chuẩn hóa (`trim()` + so sánh không phân biệt hoa/thường) để tránh tạo nhiều danh mục trùng nghĩa trong cùng cửa hàng. *(Ghi nhận Oracle Gap nếu chấp nhận `200`).* | `FR-14` |
| `TC-FR14-43` | Data Integrity on `PUT` | `PUT /api/categories/:id` with missing `name` (`{}`) or `null` must NOT overwrite with `NULL` or crash `500` | Admin tạo danh mục `{{catId43}}` với tên `"Original Cat Name"`. *(Tách `43a`: `{}` và `43b`: `{"name": null}` trong Postman).* | `PUT /api/categories/{{catId43}}` | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | 1. `43a`: Gửi `{}` → hậu kiểm `GET /api/categories`.<br>2. `43b`: Gửi `{"name": null}` → hậu kiểm `GET /api/categories`. | `400` | Từ chối với `400 Bad Request` (không crash `500`, không ghi đè `name = NULL`); tên của `{{catId43}}` vẫn giữ nguyên `"Original Cat Name"`. | `FR-14`, Spec 3.4 |
| `TC-FR14-44` | Concurrency / Race Condition | Concurrent duplicate `POST /api/categories` with identical `name` | Admin đã đăng nhập (`adminToken`). | `POST /api/categories` (×2 đồng thời) | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | Gửi **đồng thời 2 request** `POST /api/categories` với cùng `{"name": "Race Condition Cat"}` (1 qua `pm.sendRequest` trong Pre-request, 1 request chính). Sau đó kiểm tra `GET /api/categories`. | Không gây `500` và không tạo 2 bản ghi trùng tên | Tối đa 1 bản ghi `"Race Condition Cat"` được tạo; không phát sinh lỗi khóa SQLite `500 SQLITE_BUSY` hoặc nhân đôi dữ liệu. | `FR-14` |
| `TC-FR14-45` | Type Coercion on `:id` | Leading-zero numeric `:id` (`00{{catId}}`) on `PUT` (`45a`) & `DELETE` (`45b`) | Admin tạo danh mục `{{catId45}}`. *(Tách `45a` và `45b` trong Postman theo chuẩn Audit Bước 2).* | `45a`: `PUT /api/categories/00{{catId45}}`<br>`45b`: `DELETE /api/categories/00{{catId45}}` | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | 1. `45a`: Gửi `{"name": "Coerced Name"}` tới `00{{catId45}}`.<br>2. `45b`: Gửi `DELETE` tới `00{{catId45}}`. | `400` hoặc `404` | Từ chối định dạng path param không chuẩn canonical integer thay vì để SQLite ép kiểu ngầm `"00X"` sang `X` rồi sửa/xóa bản ghi thật (`200 OK`). | `FR-14`, Spec 3.4 |
| `TC-FR14-46` | Stored XSS on `PUT` & Wrong Method `PATCH` | Stored XSS payload via `PUT /api/categories/:id` (`46a`) & unsupported `PATCH` method (`46b`) | Admin tạo danh mục `{{catId46}}`. *(Tách `46a` và `46b` trong Postman).* | `46a`: `PUT /api/categories/{{catId46}}`<br>`46b`: `PATCH /api/categories/{{catId46}}` | `Authorization: Bearer {{adminToken}}`<br>`X-Student-Id: {{student_id}}` | 1. `46a`: Gửi `{"name": "<img src=x onerror=alert(1)>"}` qua `PUT`.<br>2. `46b`: Gửi `PATCH` với `{"name": "Patched"}`. | `46a`: `400`<br>`46b`: `404` hoặc `405` | `46a` chặn Stored XSS trên endpoint cập nhật (`SEC-04`); `46b` từ chối method `PATCH` không được định nghĩa trong Spec 3.4 (không `200`/`500`). | `SEC-04`, Spec 3.4 |

---

## 3. Phân tích chi tiết "Tại sao AI bỏ sót?" (Dùng cho `AI-audit-report.md` & `AI-critique.md`)

1. **`TC-FR14-41` (JWT của tài khoản đã bị xóa tạo được danh mục) — `Model limitations`:**
   - AI kiểm tra RBAC trên user thường đang hoạt động (`TC-FR14-27`) và token sai chữ ký (`TC-FR14-26`), nhưng không kết hợp chuỗi nghiệp vụ xóa user (`FR-19`) với kiểm soát truy cập (`FR-12`/`SEC-02`) — lỗ hổng kép rất dễ gặp ở hệ thống JWT stateless + thiếu kiểm tra role như EShop.
2. **`TC-FR14-42` (Trùng tên danh mục khác hoa/thường & khoảng trắng) — `Prompt quality`:**
   - Prompt Lượt 2 chỉ nhắc kiểm tra trùng tên chính xác (`TC-FR14-16`), không yêu cầu kiểm tra tính bất biến sau chuẩn hóa chuỗi (`trim` + `case-folding`).
3. **`TC-FR14-43` (`PUT` thiếu `name` hoặc `null` gây ghi đè `NULL` / `500`) — `API characteristics`:**
   - Ở Bước 1, AI đã tạo case `{}` và `{"name": null}` cho `POST` (`TC-FR14-05`, `06`), nhưng ở `PUT` AI chỉ kiểm tra chuỗi rỗng `""` (`TC-FR14-11`) mà bỏ sót `undefined`/`null` — điểm rất dễ làm vỡ ràng buộc `NOT NULL` hoặc xóa trắng tên danh mục trong SQLite.
4. **`TC-FR14-44` (Gửi 2 `POST` trùng tên đồng thời) — `Model limitations`:**
   - LLM mặc định sinh test tuần tự từng bước, bỏ qua kịch bản đồng thời (concurrency) vốn dễ lộ lỗi khóa file DB (`SQLITE_BUSY`) hoặc tạo bản ghi nhân đôi trên SQLite.
5. **`TC-FR14-45` (Ép kiểu ngầm SQLite `00{{catId}}` trên `PUT`/`DELETE`) — `API characteristics`:**
   - Đặc thù SQLite tự ép kiểu chuỗi `"005"` thành số nguyên `5` khi so sánh với khóa chính `INTEGER PRIMARY KEY`; AI chỉ test `abc` và `999999` mà bỏ qua biên leading zero.
6. **`TC-FR14-46` (Stored XSS trên `PUT` & method `PATCH`) — `Prompt quality`:**
   - AI chỉ kiểm tra Stored XSS ở đầu vào `POST` (`TC-FR14-33`), bỏ sót vectơ tấn công tương tự trên `PUT` (thường hay bị lập trình viên quên validate lại khi cập nhật) và phương thức `PATCH`.

---

## 4. Tổng hợp bộ Test Cases hoàn chỉnh cho API 3 (`FR-14`) trước Bước 4

| Giai đoạn | Phạm vi ID | Số lượng | Trạng thái |
| :--- | :--- | :---: | :--- |
| Bước 1 + Bước 2 (AI Generate + Human Audit & Fix) | `TC-FR14-01` → `TC-FR14-40` | 40 | Đã chuẩn hóa (25 `VALID`, 10 `INCOMPLETE` đã sửa, 5 `INVALID` đã sửa) |
| Bước 3 (Human Extension) | `TC-FR14-41` → `TC-FR14-46` | 6 | Mới bổ sung (Deleted JWT, Normalization, PUT Null/Missing, Concurrency, Type Coercion, PUT XSS/PATCH) |
| **Tổng cộng API 3 (`FR-14`)** | **`TC-FR14-01` → `TC-FR14-46`** | **46** | **Sẵn sàng đưa vào Postman Collection & Newman (Bước 4)** |

---

## Git Commit đề xuất cho Bước 3 (API 3)
```powershell
git add docs/hw06/api3-fr14-step3-extend.md
git commit -m "api3(FR-14): step 3 - extend 6 missed security, normalization, concurrency, and PUT integrity cases"
```
