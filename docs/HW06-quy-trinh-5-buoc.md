# Quy trình 5 Bước Thực hiện HW06 — API Testing (EShop)

> **Nguồn tham chiếu:** [2026.HW06.API Testing_En.pdf](file:///d:/Projects/eshop-sut/2026.HW06.API%20Testing_En.pdf) | **API Spec:** [api_specification.md](file:///d:/Projects/eshop-sut/api_specification.md) | **Test Oracle:** [README.md](file:///d:/Projects/eshop-sut/README.md)

---

## 0. Chuẩn bị trước khi bắt đầu

### 0.1. Chọn 3 APIs (Đã chốt — không trùng bộ 3 API với thành viên khác trong nhóm)
Bộ 3 API đã chốt (mỗi pool 1 API, không dùng Pool D — Mobile):
- **API 1 — Pool A (`FR-03` — Quên mật khẩu & Đặt lại mật khẩu):** `POST /api/forgot-password` & `POST /api/reset-password`
- **API 2 — Pool B (`FR-10` · Mục 4.6 — Hủy đơn hàng User):** `PUT /api/orders/:id/cancel`
- **API 3 — Pool C (`FR-14` · Mục 3.4 — Quản lý Danh mục):** `POST /api/categories` *(kèm `PUT /api/categories/:id`, `DELETE /api/categories/:id`)*

### 0.2. Khởi chạy SUT & Công cụ
1. Khởi chạy backend EShop tại `http://localhost:3000`:
   ```powershell
   cd backend
   npm ci
   node server.js
   ```
   > **Lưu ý:** Mỗi lần chạy lại `node server.js`, `database.js` sẽ tự reset và seed lại `database.sqlite` (tài khoản mặc định: `admin@eshop.com` / `Admin123!` và `test@eshop.com` / `Test1234!`).
2. Cài đặt **Postman** + **Newman** và reporter HTML:
   ```powershell
   npm install -g newman newman-reporter-htmlextra
   ```
3. Quy tắc **Git Commit**: Tạo **1 commit riêng cho từng bước** (`generate`, `audit`, `extend`, `execute`, `bugs`) của từng API để xuất `git-log.txt` cuối bài.
4. Quy tắc **AI Audit**: Mở sẵn file log (hoặc dùng skill `ai-audit-logger`) để ghi lại **Tên AI, Ngày giờ, Prompt chính xác, Output** cho mọi lượt tương tác.

---

## Quy trình 5 bước (Lặp lại cho TỪNG API trong 3 API đã chọn)

Mỗi API chiếm **30/100 điểm** (tổng 3 API = **90/100 điểm**).

### Bước 1: Generate with AI (Sinh test case từng bước — Mục tiêu ≥ 35 test cases / API)

> **Nguyên tắc bắt buộc:** Không dùng 1 prompt chung chung kiểu *"generate all API test cases"*. Phải cung cấp đặc tả từ `api_specification.md` + `README.md` và dẫn dắt AI qua **4 lượt prompt tách biệt**:

1. **Lượt 1 — Domain Partitions & BVA (≥ 12 cases):**
   - Liệt kê toàn bộ tham số (path params, query params, headers, JSON body fields).
   - Chia phân vùng tương đương hợp lệ / không hợp lệ và giá trị biên (VD: email sai định dạng, mật khẩu 7 vs 8 ký tự, `price = -1 / 0 / 1`, `quantity = 0 / -1 / 1.5`, chuỗi rỗng, vượt 255 ký tự, thiếu field bắt buộc, sai kiểu dữ liệu).
2. **Lượt 2 — State Transitions (≥ 8 cases):**
   - Áp dụng cho `FR-10` (`pending → confirmed → shipping → delivered` + luật hủy đơn `canceled`) hoặc trạng thái nghiệp vụ của API (VD: khóa tài khoản sau 3 lần login sai, OTP dùng 1 lần, giỏ hàng rỗng khi checkout, coupon đã dùng hết lượt).
   - Bao gồm cả chuyển trạng thái hợp lệ và bất hợp lệ (nhảy cóc bước, chuyển ngược từ `delivered`/`canceled`).
3. **Lượt 3 — Security (`SEC-01` đến `SEC-07`, ≥ 10 cases):**
   - `SEC-02` / `SEC-03`: Thiếu JWT, JWT hết hạn/sai chữ ký, user thường gọi API Admin (Privilege Escalation).
   - `SEC-04`: XSS payload trong `name`, `shipping_address`, `search`.
   - `SEC-05`: SQL Injection (`' OR '1'='1`, `'; DROP TABLE--`) trên query/body/path.
   - `SEC-06`: Mass Assignment (gửi kèm `"role": "admin"` khi cập nhật profile/đăng ký).
   - `SEC-07` & Logic Abuse: IDOR (xem/hủy đơn người khác), chỉnh sửa `total_amount` / `price` từ client.
4. **Lượt 4 — Schema Validation (≥ 5 cases):**
   - Kiểm tra chính xác HTTP Status Code, `Content-Type: application/json`, cấu trúc JSON response (đủ key, đúng kiểu dữ liệu, không rò rỉ field nhạy cảm như `password`, format error response khớp spec).

- **Đầu ra Bước 1:** Bảng/file test cases thô của AI (≥ 35 cases/API) + ghi log vào `AI-audit-report.md`.
- **Git commit:** `git commit -m "api1: step 1 - generate initial 35+ test cases with AI"`

---

### Bước 2: Audit — Human Review (Rà soát & Chỉnh sửa)

Kiểm tra thủ công **100% test cases** AI vừa sinh ra đối chiếu với `README.md` và `api_specification.md`:

1. Gắn nhãn từng test case theo 3 mức:
   - `VALID`: Đúng đặc tả, rõ input, rõ expected status & response, không trùng lặp.
   - `INVALID`: Sai đặc tả/oracle (VD: mong đợi status code sai, nhầm tên field, đặt giả định không có trong spec).
   - `INCOMPLETE`: Thiếu precondition (chưa tạo user/token/order trước), thiếu expected response schema, hoặc bước kiểm chứng mơ hồ.
2. **Ghi rõ lý do (Reasoning)** cho từng nhãn.
3. **Trực tiếp sửa lại** toàn bộ các case `INVALID` và `INCOMPLETE` thành bản hoàn chỉnh (sinh viên chịu trách nhiệm hoàn toàn cho bộ test case cuối cùng).

| TC ID | Title | AI Label | Reasoning | Action Taken / Correction |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | ... | `VALID` | Khớp FR-xx & api_specification.md | Giữ nguyên |
| TC-02 | ... | `INVALID` | AI đặt kỳ vọng `201` nhưng spec trả `200` | Sửa expected status thành `200` |
| TC-03 | ... | `INCOMPLETE` | Thiếu precondition đăng nhập lấy JWT | Bổ sung bước login & header Bearer |

- **Git commit:** `git commit -m "api1: step 2 - human audit and fix invalid/incomplete cases"`

---

### Bước 3: Extend (Mở rộng thủ công — Thêm ≥ 5 test cases / API)

Tự thiết kế và bổ sung **ít nhất 5 test cases mới** mà AI đã bỏ sót cho mỗi API, tập trung vào các điểm yếu thường gặp của AI:
- **Security nâng cao:** IDOR chéo giữa 2 user thật, dùng JWT của user đã bị xóa, leo thang quyền bằng sửa payload, thao túng giá/tổng tiền (`total_amount = 0` hoặc âm), brute-force/bypass lockout, dùng OTP của email A cho email B.
- **State Transitions phức tạp:** User tự hủy đơn đang ở trạng thái `shipping` (FR-10 cấm), chuyển ngược `delivered → pending` hoặc `canceled → confirmed`, admin tự xóa chính tài khoản đang đăng nhập (`FR-19`), rollback nguyên tử khi import CSV lỗi 1 dòng (`FR-16`), dùng coupon đúng biên `total == min_order_amount` hoặc vượt `max_uses_per_user`.

Với **mỗi test case tự thêm**, bắt buộc ghi rõ **tại sao AI bỏ sót** theo 3 nhóm nguyên nhân:
1. **Prompt quality:** Prompt chưa nêu rõ ngữ cảnh liên kết giữa nhiều endpoint/bảng.
2. **Model limitations:** AI chỉ kiểm tra từng field độc lập, bỏ qua tương tác đa bước (multi-step state / cross-user IDOR).
3. **API characteristics:** Đặc thù riêng của EShop (`README.md` ghi nghiệp vụ nhưng `api_specification.md` mô tả ngắn gọn).

- **Git commit:** `git commit -m "api1: step 3 - extend with 5+ human-designed security and state cases"`

---

### Bước 4: Execute (Thực thi Postman + Newman & Tích hợp CI/CD)

#### 4.1. Thực thi bằng Postman + Newman
1. **Bắt buộc gắn Header chống gian lận** `X-Student-Id: {StudentID}` cho **mọi request** (khuyến nghị đặt ở **Collection-level Pre-request Script**):
   ```javascript
   const studentId = pm.environment.get("student_id") || "<StudentID>";
   pm.request.headers.upsert({
     key: "X-Student-Id",
     value: studentId
   });
   console.log("X-Student-Id sent:", pm.request.headers.get("X-Student-Id"));
   ```
   > **Anti-AI-Cheat:** Chụp ảnh màn hình **Postman Console** hiển thị rõ header `X-Student-Id: {StudentID}` được gửi đi từ pre-request script.
2. **Tận dụng tối đa tính năng Postman** và lập danh sách các tính năng đã dùng trong báo cáo:
   - Workspaces, Collections (chia folder theo 3 APIs & 4 nhóm test).
   - Environments (`local.postman_environment.json`) & Collection/Environment Variables (`baseUrl`, `student_id`, `userToken`, `adminToken`, `orderId`).
   - Pre-request Scripts & Post-response Tests (JSON Schema validation bằng `ajv` / `tv4`, chaining token & ID).
   - **Data-driven testing:** Collection Runner chạy kèm file `.csv` hoặc `.json` cho các bộ domain partition.
   - **Mock Server** (giả lập response chuẩn theo spec) và **Monitor** (nếu khả dụng trên tài khoản Postman).
3. **Chạy Newman và xuất HTML Report** (đảm bảo hostname trong report là `localhost:3000` hoặc `127.0.0.1:3000`):
   ```powershell
   newman run postman/eshop-hw06.postman_collection.json `
     -e postman/local.postman_environment.json `
     -r cli,htmlextra `
     --reporter-htmlextra-export reports/newman-report.html
   ```
4. Xuất bảng tổng hợp test cases & kết quả ra file **Excel (`.xlsx`)** (gồm sheet từng API và sheet `Test Summary`).

#### 4.2. Tích hợp CI/CD (GitHub Actions)
1. Thêm workflow `.github/workflows/api-tests.yml` tự động: checkout code → cài Node.js → `npm ci` trong `backend/` → chạy `node server.js &` → chờ port `3000` sẵn sàng → chạy Newman → upload HTML report artifact.
2. Tạo **2 sample commits** trên repo GitHub public và viết **CI/CD Report** (kèm link run & ảnh chụp màn hình):
   - **Commit 1 (All-Passing):** Pipeline chạy xanh toàn bộ test cases.
   - **Commit 2 (1 Failing Test Case):** Cố ý tạo 1 test case fail (ví dụ assertion kiểm tra bug thật trên SUT hoặc 1 kỳ vọng bị sai lệch) để chứng minh pipeline bắt được lỗi và báo đỏ.

- **Git commit:** `git commit -m "api1: step 4 - execute Postman/Newman suite and capture reports"`

---

### Bước 5: Report Bugs, Agent Skill & Đóng gói Nộp bài

#### 5.1. Báo cáo Bug (Markdown + GitHub Issues)
- Với **mọi bug thật** phát hiện được trên EShop (đặc biệt các bug AI bỏ sót về Security & State Transition):
  1. Ghi chi tiết vào `bug-report.md`: Bug ID, Title, Severity, Endpoint, Preconditions, Steps to Reproduce, Expected Result (trích `FR-xx`/`SEC-xx`), Actual Result, AI Missed? (Yes/No).
  2. Mở **GitHub Issue** trên repo public cho từng bug, **đính kèm ảnh chụp màn hình** (Postman/Newman response hoặc console).
  3. Chụp ảnh trang GitHub Issues và đính kèm link trong báo cáo.

#### 5.2. Agent Skill & AI-Driven Test Generator (10/100 điểm — G9.5 Create)
1. **Thiết kế hệ thống sinh API test case tự động** (Input: `api_specification.md` + `README.md` → Output: Test cases + Postman Collection):
   - **Sơ đồ tự vẽ (Anti-AI-Cheat):** Dùng Draw.io / Excalidraw / Lucidchart tự vẽ sơ đồ kiến trúc/luồng xử lý (**không** dùng AI vẽ trực tiếp), xuất PNG (hoặc Mermaid tự thiết kế).
   - **Pseudocode:** Viết mã giả rõ ràng bằng `.md` hoặc `.py`.
2. **Hiện thực Reusable Agent Skill:** Dùng file `.agents/skills/api-testing-eshop/SKILL.md` và (khuyến khích) quay **video YouTube** demo skill sinh test cho 1 API.

#### 5.3. Hoàn thiện Tài liệu Bắt buộc & Đóng gói `.zip`
- **AI Audit Report** (`Markdown + PDF`): Khai báo `"I use AI tools for the following tasks,"` + log đầy đủ (Tool, Date/Time, Prompt, Output).
- **AI Critique** (`Markdown + PDF`): Đúng **200–300 từ** (kiểm đếm chính xác), trả lời 3 câu hỏi: AI sai/lệch/thiếu ở đâu? Tại sao không bắt được? Nguyên tắc cộng tác rút ra là gì?
- **Git Commit Log:** Xuất bằng lệnh `git log --stat > git-log.txt`.
- **`README.md`:** Chứa bảng tự chấm điểm (`30 + 30 + 30 + 10 = 100`) và bảng tổng hợp số liệu (số API, test cases generated / added / executed / passed / failed, số bug).
- **Tên file nộp Moodle:** `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip` (VD: `25127001_HW06_AI_API_090.zip`).

#### Checklist trước khi nộp (Thiếu 1 mục = 0 điểm)
- [ ] Main report (`Markdown + PDF`) gồm API testing report & AI audit.
- [ ] Link GitHub repo public (collections, scripts, reports).
- [ ] Postman collection (`.json`) + Newman HTML report + danh sách tính năng Postman đã dùng.
- [ ] CI/CD report (cấu hình + 2 sample runs: 1 pass hết, 1 fail 1 case, kèm link & ảnh).
- [ ] File Excel test cases & test summary.
- [ ] Sơ đồ **tự vẽ** + pseudocode AI test-generator (PNG/Mermaid + `.md`/`.py`).
- [ ] Bug report + ảnh chụp các bug trên GitHub Issues.
- [ ] AI Critique (200–300 từ) & AI Audit Report (`Markdown + PDF`).
- [ ] Ảnh console chứng minh header `X-Student-Id: {StudentID}` & hostname thật trong Newman output.
- [ ] `git-log.txt` & `README.md` (bảng tự chấm điểm + test summary).
- [ ] *(Tùy chọn)* OpenAPI spec (`.yaml`/`.json`) đã được audit.
