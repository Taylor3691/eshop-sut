# AI Critique · HW06-AI

**Nguyễn Hữu Phúc · MSSV 23120157**

**Kiểm thử phần mềm - CQ2023/31**

**Bản phân tích do OpenAI Codex soạn từ hồ sơ kiểm thử.**

AI đánh giá quá cao độ bao phủ schema của Checkout khi gắn nhãn schema cho `TC-CHECKOUT-035`. Case này quan sát dữ liệu từ API lịch sử đơn hàng. Việc đọc lại đơn cung cấp bằng chứng về dữ liệu đã lưu theo FR-11. Đặc tả §4.3 vẫn thiếu schema đầy đủ để kiểm tra trực tiếp phản hồi Checkout, nên bản rà kỹ thuật đánh dấu case `INVALID` đối với mục tiêu schema và giữ phần hậu kiểm. Một nguyên nhân khả dĩ là AI đã liên hệ hai API qua cùng dữ liệu đơn hàng rồi dùng cấu trúc quan sát được ở endpoint lịch sử để lấp khoảng trống của hợp đồng Checkout. Chỉ tiêu 35 case vì thế có thể đạt khi một mục tiêu coverage vẫn chưa có phép kiểm phù hợp. Newman cho thấy một giới hạn khác của việc dùng tín hiệu thay thế. `TC-CHECKOUT-001` nhận HTTP 200 và đơn được tạo, nhưng lần đọc giỏ sau đó vẫn thấy sản phẩm, trái với FR-08. Bài học cho việc cộng tác với AI là gắn mỗi assertion với đúng yêu cầu, đúng đối tượng quan sát và đúng thời điểm. Trước khi chấp nhận một case, người rà cần chỉ ra oracle, dữ liệu dùng để kiểm và bằng chứng sẽ thu khi chạy. Khi hợp đồng còn thiếu, ghi rõ câu hỏi và phạm vi chưa kiểm được để tránh đưa ra kết luận sớm về coverage.

[Audit Checkout](../audit/AI-B-review.md) · [Báo cáo chạy](execution.md) · [Báo cáo lỗi](bugs.md) · [Đặc tả HTTP](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md)
