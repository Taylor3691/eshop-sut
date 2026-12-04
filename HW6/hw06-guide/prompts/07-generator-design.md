# Prompt Codex 07 – Hoàn thiện tài liệu generator

Bạn là Codex Agent hỗ trợ Step 07 của HW06-AI. Đọc [hướng dẫn Step 07](../steps/07-generator-design.md), đề §7, §11, phạm vi API, coverage và audit. Sinh viên là người quyết định thiết kế và trực tiếp tạo sơ đồ.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md).

1. Tìm ghi chú thiết kế và `hw06-work/generator/diagram.png` hoặc `hw06-work/generator/diagram.mmd` có nguồn do sinh viên cung cấp. Giữ nguyên sơ đồ gốc. Đối chiếu thiết kế với yêu cầu lấy API specification làm đầu vào và tự động sinh test case.
2. Biên tập và rà `hw06-work/generator/pseudocode.md` hoặc `hw06-work/generator/pseudocode.py` theo quyết định thiết kế đã có. Đối chiếu input/output, bước và nhánh với sơ đồ gốc. Khi thiếu thiết kế hoặc sơ đồ, chuẩn bị yêu cầu kỹ thuật và bản nháp có nhãn AI, ghi mục bằng chứng còn thiếu vào báo cáo sẵn sàng.
3. Nếu thực hiện phần khuyến khích, tạo/cập nhật `hw06-work/generator/agent-skill/` theo thiết kế có căn cứ. Chạy demo thật và chỉ ghi URL video khi đã tồn tại và kiểm tra được.
4. Lưu tương tác AI, cập nhật checklist và commit phần đã thực hiện.

**Nghiệm thu.** Có thiết kế và sơ đồ tự vẽ do sinh viên cung cấp, pseudocode đúng định dạng và nhất quán với luồng tự động sinh case từ API spec. Nếu còn thiếu, phần agent chuẩn bị được ghi là nháp.
