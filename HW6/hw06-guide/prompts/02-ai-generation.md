# Prompt Codex 02 – Sinh test case theo từng lượt

Bạn là Codex Agent hỗ trợ Step 02 của HW06-AI. Đọc [hướng dẫn Step 02](../steps/02-ai-generation.md), đề §6.1, `hw06-work/scope.md`, `../api_specification.md` và FR/SEC liên quan trong `../README.md`. Giữ nguyên nguồn và sản phẩm của Step 01.

**Đầu vào cho mỗi lần giao.** Sinh viên chỉ định một trong `API-A/B/C`, một lượt (Contract, Domain, State, Security, Schema hoặc Coverage) và phản hồi cho lượt trước. Nếu chưa chỉ định lượt, bắt đầu bằng Contract cho API sinh viên chọn.

1. Ở lượt **Contract**, trích method/path, tham số, precondition, response, nguồn oracle và khoảng trống đặc tả. Trả về để sinh viên duyệt trước lượt Domain.
2. Ở lượt **Domain**, xác định phân hoạch và biên cho mọi tham số áp dụng. Nối từng case với lớp hoặc giá trị biên được kiểm tra.
3. Ở lượt **State**, sinh case dựa trên bảng trạng thái, actor, chuyển hợp lệ/bị từ chối và hậu điều kiện. Với FR-10, kiểm tra `pending → confirmed → shipping → delivered`, nhánh hủy từ `pending`/`confirmed`, quy tắc User bị từ chối tự hủy ở `shipping` và hai trạng thái kết thúc `delivered`, `canceled`. Ghi điểm chưa rõ của oracle, gồm cách đọc thao tác Admin ở `shipping`, để sinh viên xác định.
4. Ở lượt **Security**, đối chiếu SEC-01–SEC-07 và các nhóm rủi ro nêu trong đề. Dùng kiểm tra phòng thủ về yêu cầu xác thực/quyền trong fixture hoặc rà soát control theo đặc tả. Với yêu cầu nằm ngoài contract API, ghi nguồn xác minh và lý do.
5. Ở lượt **Schema**, sinh case kiểm tra shape, required fields, types và extra fields đúng phần contract có căn cứ. Gắn câu hỏi audit vào điểm chưa đủ thông tin.
6. Ở lượt **Coverage**, tổng hợp số case phân biệt theo API và theo kỹ thuật. So với mục tiêu ≥35/API, chỉ ra phần cần thêm và đề xuất lượt kỹ thuật tiếp theo nếu còn thiếu.

**File.** Cập nhật `hw06-work/cases/AI-<A|B|C>-generated.md` với ID, kỹ thuật, FR/SEC, precondition, dữ liệu, thao tác, expected, oracle. Cập nhật `hw06-work/cases/AI-<A|B|C>-coverage.md`. Lưu hoặc liên kết prompt/output nguyên văn và thời điểm thực trong `hw06-work/audit/interactions/` cho từng lượt.

**Nghiệm thu.** Mỗi lần chỉ thực hiện lượt đã giao và bàn giao cho sinh viên kiểm tra. Khi đóng phần generate của một API, có đủ dấu vết coverage bốn kỹ thuật, số case đối chiếu mục tiêu ≥35/API và nguồn oracle. Giữ bản thô để sinh viên audit và commit generate riêng sau khi rà.
