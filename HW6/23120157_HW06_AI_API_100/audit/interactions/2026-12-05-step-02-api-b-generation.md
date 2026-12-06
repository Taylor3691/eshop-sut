# Nhật ký AI · Step 02 · API-B

**Công cụ** Codex và Agent Skill eshop-api-test-generator. Python được dùng để xác minh dữ liệu và render Markdown.

**Thời gian ghi nhận** 2026-12-05 16:57 đến 2026-12-05 16:58 ICT (UTC+07:00). Các lượt dưới đây là các đợt xử lý theo kỹ thuật trong cùng phiên Codex.

**Prompt gốc**

> thực hiện prompt 02-ai-generation

**Nguồn** [Prompt 02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/02-ai-generation.md) · [Phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) · [API spec](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [FR/SEC](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md) · [Đề §6.1](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf)

**Bản thô AI** [JSON theo từng kỹ thuật và ID](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-B-cases.json) · [Markdown](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-generated.md).

## 1. Contract

- Chỉ dẫn áp dụng. Trích actor, body, JWT và hậu kiểm giỏ/đơn. Dùng FR-08 cho tổng tiền dù §4.3 minh họa total_amount.
- Đầu ra. [Hợp đồng HTTP](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-generated.md#hợp-đồng-http).

## 2. Domain

- Chỉ dẫn áp dụng. Tách số lượng/đơn giá từ giỏ, địa chỉ hợp lệ và các dạng total_amount. Giữ oracle bất biến và không suy diễn mã lỗi.
- Đầu ra. 18 case (B-001–B-018) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md#truy-vết-mục-tiêu).

## 3. State

- Chỉ dẫn áp dụng. Kiểm tra khởi tạo pending, giỏ sau checkout, giao dịch kế tiếp và tính độc lập giữa tài khoản/đơn. Đặt luồng FR-10 hỗ trợ vào tệp riêng.
- Đầu ra. 8 case (B-019–B-026) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md#truy-vết-mục-tiêu).

## 4. Security

- Chỉ dẫn áp dụng. Kiểm tra Bearer JWT, phiên thử hết hạn, và cách ly danh tính với hai khách thuộc fixture.
- Đầu ra. 8 case (B-027–B-034) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md#truy-vết-mục-tiêu).

## 5. Schema

- Chỉ dẫn áp dụng. Kiểm tra phần dữ liệu quan sát được của đơn vừa tạo qua lịch sử theo FR-11. Ghi rõ hợp đồng response checkout chưa đầy đủ.
- Đầu ra. 1 case (B-035) có trong JSON và Markdown. Đối chiếu tiếp với [ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md#truy-vết-mục-tiêu).

## 6. Coverage

- Chỉ dẫn áp dụng. Đếm chỉ case checkout, giữ ma trận FR/SEC và tách 12 luồng FR-10 bổ trợ ra khỏi 35 case.
- Đầu ra. Kiểm tra được 35 case có ID duy nhất, đủ bốn kỹ thuật, có nguồn oracle. Helper chấp nhận ngưỡng ≥35 và không phát hiện kịch bản trùng chính xác.
- [Coverage và điểm chưa rõ](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md). Lượt này sinh case và lập ma trận coverage.
