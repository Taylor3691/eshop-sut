# AI Audit Log – HW06 API Testing

**Tuyên bố:** I use AI tools for the following tasks.

| AI tool | Model | Dùng cho |
|---|---|---|
| Grok Build | Claude Opus 5.5 | Pool A: trích xuất yêu cầu `GET /api/products`, quan sát SUT qua curl |

Mỗi mục gồm đúng 4 trường bắt buộc theo đề (mục 9): **AI tool**, **Date & time**, **Prompt**, **AI output** (kèm ghi chú quyết định giữ/sửa/loại sau khi tự review).

---

## #01 — Pool A — Trích xuất yêu cầu GET /api/products

- **AI tool:** Grok Build (Claude Opus 5.5)
- **Date & time:** 2026-12-03 21:01
- **Prompt:**

```
Tôi làm HW06 API Testing cho GET /api/products của EShop.

Tự đọc đúng các mục sau:
- `2026.HW06.API Testing_En.md`: Mục 6, bước 1.
- `api_specification.md`: phần mở đầu, §3.1, §3.3 (§3.3 chỉ để tạo fixture).
- `README.md`: Mục 1 (tài khoản mặc định), FR-05, FR-12, Mục 9 (SEC-01..SEC-07).
KHÔNG đọc thư mục backend/ và file HW06-KE-HOACH.md (SUT là black-box).

Quan sát thật: trong backend/ chạy `node server.js` (DB tự seed lại), rồi dùng curl -i gọi đúng các request sau, không gọi thêm:
1. GET /api/products
2. GET /api/products?search=iPhone
Xong thì dừng server và chạy `git checkout -- backend/database.sqlite`.

Lập bảng: Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu.
Tách phạm vi endpoint và UI. Tài liệu không nêu status code, field hoặc hành vi thì ghi "chưa quy định".
Cuối bảng liệt kê câu hỏi cần xác minh. Chưa lập ma trận.
Lưu vào hw06/pool-a/01-requirements.md, kèm phần "Quan sát thật" ghi lệnh và response (che token thành <token>).
```

- **AI output:**
  - Chạy `node server.js`, gọi đúng 2 request bằng `curl -i`: cả hai trả `200 OK`, JSON array; không query → 5 sản phẩm seed (`id` 1..5); `?search=iPhone` → 1 sản phẩm (`id=1`). Sau đó dừng server, `git checkout -- backend/database.sqlite`. Không có token nào trong 2 request.
  - Lập 13 yêu cầu phạm vi endpoint (RQ-01..RQ-13), bảng đối chiếu SEC-01..SEC-07 (SEC-05 trực tiếp qua `search`; SEC-02/03 gián tiếp; SEC-01/06/07 không áp dụng), 7 yêu cầu phạm vi UI (UI-01..UI-07), phần "Quan sát thật" và 11 câu hỏi cần xác minh.
  - Thiếu sót chính của đặc tả: không có schema response (trong khi đề yêu cầu "response shape exactly matches the spec"), không có status code, ngữ nghĩa tìm kiếm chưa rõ (hoa-thường, chuỗi con/tiền tố, có tìm `description`), không nói thẳng endpoint là public.
  - Cần xác minh: `hw06/test-oracle-policy.md` suy schema từ cấu trúc CSDL, mâu thuẫn nguyên tắc black-box; lấy token admin cho fixture cần §1.2 (ngoài các mục được giao). AI đã đọc toàn bộ `README.md` và `api_specification.md` nhưng chỉ trích các mục được chỉ định; không đọc `backend/` và `HW06-KE-HOACH.md`.
  - Quyết định giữ/sửa/loại: <người dùng điền sau khi review>
  - File: `hw06/pool-a/01-requirements.md`

---

<!--
MẪU MỤC MỚI (chèn ngay phía trên khối comment này, đánh số tăng dần)

## #NN — <Tên bước ngắn gọn, ví dụ: Pool A — Trích xuất đặc tả GET /api/products>

- **AI tool:** <Tên công cụ AI> (<Tên model>)
- **Date & time:** <YYYY-MM-DD HH:MM>   (lấy bằng: date "+%Y-%m-%d %H:%M")
- **Prompt:**

```
<nguyên văn tin nhắn, không sửa, không tóm tắt>
```

- **AI output:**
  - <đã làm gì, phát hiện gì; số liệu chính>
  - <quyết định giữ / sửa / loại của người dùng sau khi đối chiếu đặc tả>
  - <phát hiện ngoài phạm vi hoặc điều cần xác minh thêm, nếu có>
  - File: <đường dẫn tương đối các file đã tạo/sửa>

---
-->
