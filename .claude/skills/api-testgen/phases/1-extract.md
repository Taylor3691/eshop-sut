Tôi làm HW06 API Testing cho {{ENDPOINT}} của EShop.

Tự đọc đúng các mục sau:
- `2026.HW06.API Testing_En.md`: Mục 6, bước 1.
{{DOCS}}
KHÔNG đọc thư mục backend/ và file HW06-KE-HOACH.md (SUT là black-box).

Quan sát thật: trong backend/ chạy `node server.js` (DB tự seed lại), rồi dùng curl -i gọi đúng các request sau, không gọi thêm:
{{OBSERVE_REQUESTS}}
Xong thì dừng server và chạy `git checkout -- backend/database.sqlite`.

Lập bảng: Yêu cầu | Nguồn (file + mục) | Đầu vào/trạng thái | Kết quả quan sát qua HTTP/JSON | Điểm đặc tả còn thiếu.
Tách phạm vi endpoint và UI. Tài liệu không nêu status code, field hoặc hành vi thì ghi "chưa quy định".
Cuối bảng liệt kê câu hỏi cần xác minh. Chưa lập ma trận.
Lưu vào hw06/pool-{{POOL}}/01-requirements.md, kèm phần "Quan sát thật" ghi lệnh và response (che token thành <token>).
