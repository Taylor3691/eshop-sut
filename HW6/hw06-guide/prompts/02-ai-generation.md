# Prompt Codex 02 – Sinh test case theo từng lượt

Bạn là Codex Agent hỗ trợ Step 02 của HW06-AI. Đọc [hướng dẫn Step 02](../steps/02-ai-generation.md), đề §6.1, `hw06-work/scope.md`, `../api_specification.md` và FR/SEC liên quan trong `../README.md`. Giữ nguyên nguồn và sản phẩm của Step 01.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md). Mặc định xử lý `API-A/B/C` theo thứ tự trong scope và tiếp tục từ lượt đã lưu. Nếu người dùng chỉ định API hoặc lượt thì giới hạn phạm vi tương ứng.

1. Ở lượt **Contract**, trích method/path, tham số, precondition, response, nguồn oracle và khoảng trống đặc tả. Tự rà nguồn và tiếp tục Domain với phần đã có căn cứ.
2. Ở lượt **Domain**, xác định phân hoạch và biên cho mọi tham số áp dụng. Nối từng case với lớp hoặc giá trị biên được kiểm tra.
3. Ở lượt **State**, sinh case dựa trên bảng trạng thái, actor, chuyển hợp lệ/bị từ chối và hậu điều kiện. Với FR-10, kiểm tra `pending → confirmed → shipping → delivered`, nhánh hủy từ `pending`/`confirmed`, quy tắc User bị từ chối tự hủy ở `shipping` và hai trạng thái kết thúc `delivered`, `canceled`. Ghi điểm chưa rõ của oracle, gồm cách đọc thao tác Admin ở `shipping`. Phân loại case phụ thuộc oracle chưa xác định theo quy tắc chạy.
4. Ở lượt **Security**, đối chiếu SEC-01–SEC-07 và các nhóm rủi ro nêu trong đề. Dùng kiểm tra phòng thủ về yêu cầu xác thực/quyền trong fixture hoặc rà soát control theo đặc tả. Với yêu cầu nằm ngoài contract API, ghi nguồn xác minh và lý do.
5. Ở lượt **Schema**, sinh case kiểm tra shape, required fields, types và extra fields đúng phần contract có căn cứ. Gắn câu hỏi audit vào điểm chưa đủ thông tin.
6. Ở lượt **Coverage**, tổng hợp số case phân biệt theo API và kỹ thuật. Nếu còn thiếu so với mục tiêu ≥35/API hoặc có lỗ hổng coverage, thực hiện thêm lượt kỹ thuật phù hợp rồi đếm lại. Giữ dấu vết phần chưa thể kiểm chứng.

**File.** Lưu dữ liệu AI gốc và dùng [mẫu test case](../../hw06-work/cases/test-case-template.md) để xuất một tệp Markdown cho mỗi case trong `hw06-work/cases/login/`, `checkout/` hoặc `import-products/`. Dùng ID `TC-[MODULE]-[NNN]` và giữ ID gốc trong trường nguồn. Skill hỗ trợ chế độ `--case-dir`. Cập nhật `hw06-work/cases/AI-<A|B|C>-generated.md` làm mục lục có hợp đồng API và liên kết từng case, cùng bảng `AI-<A|B|C>-coverage.md`. Lưu hoặc liên kết prompt/output nguyên văn và thời điểm thực trong `hw06-work/audit/interactions/` cho từng lượt.

**Nghiệm thu.** Mỗi lượt có log riêng và tự kiểm tra đầu ra trước khi chuyển lượt. Mỗi API có dấu vết bốn kỹ thuật, số case phân biệt đối chiếu mục tiêu ≥35 và nguồn oracle. Giữ bản thô, cập nhật checklist và commit generate riêng theo API.
