# Nhật ký AI · Step 07 · Agent Skill

**Công cụ** Codex với skill `skill-creator`, Python và trình kiểm tra cấu trúc skill đi kèm.

**Thời điểm ghi nhận** 05/12/2026, 08:54–08:57 ICT (UTC+07:00).

**Prompt** Người dùng trích yêu cầu Agent Skill ở §7, gồm thiết kế generator, pseudocode, sơ đồ tự vẽ và video minh họa được khuyến khích. Yêu cầu trong phiên là “tạo agent skill cho HW6”. [Đề HW06 §7](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf)

**Đầu vào dùng cho demo** `POST /api/login`, đặc tả §1.2, FR-02 và SEC-02. [Đặc tả API](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [Yêu cầu EShop](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md)

**Đầu ra thực tế** [Skill](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/SKILL.md), [pseudocode](../../generator/pseudocode.md), [11 case JSON](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/demo/api-a-cases.json) và [Markdown từ lần chạy helper](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/demo/api-a-cases.md). Codex tạo case từ đặc tả. Helper Python kiểm tra cấu trúc và render Markdown. Không thực thi request trên SUT trong lượt demo.

**Kiểm tra** Trình `quick_validate.py` xác nhận skill hợp lệ. Đầu ra Markdown khớp 11 case demo. Các kiểm tra âm xác nhận helper từ chối thiếu coverage, trùng case hoặc ID, thiếu oracle, chồng phạm vi kỹ thuật và thiếu số lượng case. Helper giữ tệp có sẵn nếu đường dẫn xuất đã tồn tại.
