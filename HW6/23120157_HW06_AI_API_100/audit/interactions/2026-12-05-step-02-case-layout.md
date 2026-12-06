# Nhật ký AI · Step 02 · Chuẩn hóa bố cục test case

**Công cụ** Codex, Python và Git.

**Thời điểm ghi nhận** 05/12/2026, 17:18–17:21 ICT (UTC+07:00).

**Prompt gốc**

> tại sao test case không được trình bày theo template mẫu

**Nguồn** [Mẫu test case đang dùng](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/test-case-template.md) và các bộ JSON gốc của Step 02.

**Đầu ra thực tế** Bổ sung chế độ xuất theo mẫu trong [renderer](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/scripts/render_cases.py). Xuất 107 tệp Markdown theo mô-đun, thêm liên kết từ mục lục và coverage. Giữ ID nguồn `A-xxx`, `B-xxx`, `C-xxx` trong từng tệp cùng dữ liệu JSON, bước chạy và expected result gốc. Trạng thái ban đầu là `Not Run`. [Login](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-generated.md#test-case) · [Checkout](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-generated.md#test-case) · [Import Products](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-generated.md#test-case)
