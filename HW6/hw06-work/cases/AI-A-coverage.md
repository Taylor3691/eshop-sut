# Coverage sinh test · API-A

`POST /api/login` · FR-02 · Step 02 đang ở mốc Contract. Mục tiêu theo đề §6.1 là ≥35 case phân biệt cho API này. Số case AI đã sinh **0**.

| Lượt | Phạm vi theo dõi | Trạng thái | Bằng chứng |
| --- | --- | --- | --- |
| Contract | Endpoint, body, header, tiền điều kiện, response, oracle và điểm chưa rõ | Đã trích | [Hợp đồng](AI-A-generated.md) · [Nhật ký](../audit/interactions/2026-12-04-step-02-api-a-contract.md) |
| Domain | Các trường `email`, `password` và giá trị biên áp dụng | Sẵn sàng tiếp tục sau khi agent đối chiếu oracle | |
| State | Chuỗi đăng nhập sai, khóa và hết thời gian khóa theo FR-02 | Chưa thực hiện | |
| Security | SEC có liên quan và cách kiểm tra phòng thủ ở đúng tầng | Chưa thực hiện | |
| Schema | Phản hồi thành công và lỗi trong giới hạn hợp đồng có căn cứ | Chưa thực hiện | |
| Coverage | Tổng hợp theo kỹ thuật, loại case trùng và đối chiếu mục tiêu ≥35 | Chưa thực hiện | |

Mỗi case được đếm khi có ID và một hành vi cần xác minh cụ thể. Bản Contract ban đầu lưu checkpoint theo workflow cũ. Khi tiếp tục, áp dụng [Prompt 02 hiện hành](../../hw06-guide/prompts/02-ai-generation.md).
