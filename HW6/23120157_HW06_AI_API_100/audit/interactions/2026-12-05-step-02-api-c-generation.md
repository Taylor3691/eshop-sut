# Nhật ký AI · Step 02 · API-C

**Công cụ** Codex và Agent Skill eshop-api-test-generator. Python được dùng để xác minh dữ liệu và render Markdown.

**Thời gian ghi nhận** 2026-12-05 16:59 đến 2026-12-05 17:00 ICT (UTC+07:00). Các lượt dưới đây là các đợt xử lý theo kỹ thuật trong cùng phiên Codex.

**Prompt gốc**

> thực hiện prompt 02-ai-generation

**Nguồn** [Prompt 02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/02-ai-generation.md) · [Phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) · [API spec](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [FR/SEC](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md) · [Đề §6.1](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf)

**Bản thô AI** [JSON theo từng kỹ thuật và ID](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-C-cases.json) · [Markdown](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-generated.md).

## 1. Contract

- Chỉ dẫn áp dụng. Trích JSON products, năm trường, JWT và vai trò Admin. Phân biệt nghiệp vụ import và báo cáo với xử lý cú pháp CSV phía frontend.
- Đầu ra. [Hợp đồng HTTP](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-generated.md#hợp-đồng-http).

## 2. Domain

- Chỉ dẫn áp dụng. Tách cấu trúc batch/row, name, price, description, imageUrl và category_id. Chọn giá trị hợp lệ/không hợp lệ có căn cứ và biên price quanh 0.
- Đầu ra. 22 case (C-001–C-022) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md#truy-vết-mục-tiêu).

## 3. State

- Chỉ dẫn áp dụng. Đối chiếu toàn bộ lô thành công, lỗi ở hàng đầu/giữa/cuối, nhiều lỗi, bảo toàn dữ liệu có sẵn và retry sau khi sửa.
- Đầu ra. 7 case (C-023–C-029) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md#truy-vết-mục-tiêu).

## 4. Security

- Chỉ dẫn áp dụng. Kiểm tra từ chối nếu thiếu JWT hợp lệ hoặc thiếu role Admin. Đối chiếu trạng thái catalog trước/sau trên fixture riêng.
- Đầu ra. 6 case (C-030–C-035) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md#truy-vết-mục-tiêu).

## 5. Schema

- Chỉ dẫn áp dụng. Kiểm tra số lượng và lý do báo cáo theo FR-16. Chưa yêu cầu tên khóa, HTTP status hay top-level shape cố định của §6.3.
- Đầu ra. 2 case (C-036–C-037) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md#truy-vết-mục-tiêu).

## 6. Coverage

- Chỉ dẫn áp dụng. Đếm ca trực tiếp vào API import, kiểm tra nguồn FR/SEC và liệt kê các nhánh frontend hoặc oracle còn thiếu.
- Đầu ra. Kiểm tra được 37 case có ID duy nhất, đủ bốn kỹ thuật, có nguồn oracle. Helper chấp nhận ngưỡng ≥35 và không phát hiện kịch bản trùng chính xác.
- [Coverage và điểm chưa rõ](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md). Lượt này sinh case và lập ma trận coverage.
