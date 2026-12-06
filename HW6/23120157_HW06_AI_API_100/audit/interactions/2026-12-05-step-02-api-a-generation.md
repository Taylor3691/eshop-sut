# Nhật ký AI · Step 02 · API-A

**Công cụ** Codex và Agent Skill eshop-api-test-generator. Python được dùng để xác minh dữ liệu và render Markdown.

**Thời gian ghi nhận** 2026-12-05 16:51 đến 2026-12-05 16:54 ICT (UTC+07:00). Các lượt dưới đây là các đợt xử lý theo kỹ thuật trong cùng phiên Codex.

**Prompt gốc**

> thực hiện prompt 02-ai-generation

**Nguồn** [Prompt 02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/02-ai-generation.md) · [Phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) · [API spec](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [FR/SEC](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md) · [Đề §6.1](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf)

**Bản thô AI** [JSON theo từng kỹ thuật và ID](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-A-cases.json) · [Markdown](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-generated.md).

## 1. Contract

- Chỉ dẫn áp dụng. Rà lại Contract đã lưu tại 724384b với §1.2, FR-02. Tách thành công HTTP khỏi mã lỗi chưa công bố.
- Đầu ra. [Hợp đồng HTTP](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-generated.md#hợp-đồng-http).
- Bản Contract ban đầu nằm trong commit 724384b. [Nhật ký lượt trước](2026-12-04-step-02-api-a-contract.md).

## 2. Domain

- Chỉ dẫn áp dụng. Chia email/password theo thông tin đã biết, thiếu/rỗng/null/kiểu khác và body không phải object. Chỉ assert việc xác thực.
- Đầu ra. 18 case (A-001–A-018) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md#truy-vết-mục-tiêu).

## 3. State

- Chỉ dẫn áp dụng. Duyệt chuỗi sai 1/2/3 lần, cửa sổ 30 giây, cách ly tài khoản, tính liên tiếp, lần khóa tiếp theo và cùng tài khoản qua nhiều client.
- Đầu ra. 10 case (A-019–A-028) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md#truy-vết-mục-tiêu).

## 4. Security

- Chỉ dẫn áp dụng. Kiểm tra an toàn việc cấp/dùng JWT trên fixture, yêu cầu Bearer của hồ sơ và giới hạn tiết lộ chi tiết lỗi.
- Đầu ra. 6 case (A-029–A-034) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md#truy-vết-mục-tiêu).

## 5. Schema

- Chỉ dẫn áp dụng. Gộp các thuộc tính token/user được mô tả vào một case contract thành công. Ghi riêng các phần chưa mô tả.
- Đầu ra. 1 case (A-035) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md#truy-vết-mục-tiêu).

## 6. Coverage

- Chỉ dẫn áp dụng. Đếm case có oracle, rà lớp email/password và chuỗi trạng thái, kiểm tra trùng ID và trùng kịch bản.
- Đầu ra. Kiểm tra được 35 case có ID duy nhất, đủ bốn kỹ thuật, có nguồn oracle. Helper chấp nhận ngưỡng ≥35 và không phát hiện kịch bản trùng chính xác.
- [Coverage và điểm chưa rõ](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md). Lượt này sinh case và lập ma trận coverage.
