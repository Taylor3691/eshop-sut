# Step 07 – Thiết kế AI-driven test generator

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 07](../prompts/07-generator-design.md)

**Mục tiêu.** Đạt G9.5 bằng thiết kế generator nhận API specification của EShop và tự động sinh test case.

**Phụ thuộc.** Dùng phạm vi, kỹ thuật và bài học audit từ Step 01–03. Có thể chuẩn bị khi Step 06 còn chờ bằng chứng.

## Thực hiện

1. Sinh viên quyết định đầu vào, đầu ra và luồng xử lý. Cân nhắc cách đọc spec, lập kế hoạch coverage, sinh case, kiểm tra tính nhất quán, xử lý điểm mơ hồ và bàn giao cho người review. Dùng ví dụ từ bài để giải thích quyết định.
2. Sinh viên trực tiếp tự vẽ sơ đồ bằng công cụ phù hợp và lưu PNG hoặc tự viết Mermaid. Tên bước, dữ liệu và nhánh thể hiện đúng thiết kế do mình quyết định.
3. Agent biên tập pseudocode dạng Markdown hoặc Python dựa trên thiết kế đã có, đối chiếu đầu vào/đầu ra và luồng với sơ đồ. Khi thiếu thiết kế hoặc sơ đồ do sinh viên tạo, agent vẫn chuẩn bị yêu cầu kỹ thuật và ghi rõ phần còn chờ. Lưu tương tác AI, cập nhật checklist và commit phần đã xác minh. [Quy tắc chạy](../prompts/00-run-all.md).
4. Nếu chọn phần khuyến khích, triển khai thiết kế thành Agent Skill tái sử dụng, quay demo thực tế sinh test cho một API, lưu link YouTube. Có thể làm sau khi đủ phần bắt buộc.

## Kết quả mong đợi

`hw06-work/generator/diagram.png` hoặc `hw06-work/generator/diagram.mmd` do sinh viên tự vẽ, cùng `hw06-work/generator/pseudocode.md` hoặc `hw06-work/generator/pseudocode.py`. Nếu có phần mở rộng, lưu Agent Skill tại `hw06-work/generator/agent-skill/` và link video trong báo cáo chính.

## Checklist

- [ ] Thiết kế nhận API spec và mô tả cách tự động sinh test case.
- [ ] Sinh viên tự quyết định thiết kế và tự vẽ sơ đồ.
- [ ] Pseudocode nhất quán với sơ đồ, có đúng định dạng.
- [ ] Nếu triển khai phần khuyến khích, có Agent Skill và link demo thật sinh test cho một API.
