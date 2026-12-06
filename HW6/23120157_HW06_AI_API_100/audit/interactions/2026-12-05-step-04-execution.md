# Nhật ký AI · Step 04 · Thực thi API

**Công cụ** Codex, PowerShell, Node.js, Newman, htmlextra, Python, Artifact Tool và Git.

**Thời điểm** 05/12/2026. Lần chạy có nhận diện thực diễn ra từ 21:51:08 đến 21:56:23 ICT (UTC+07:00).

**Prompt gốc**

> thực hiện prompt 04

**Prompt áp dụng** [Prompt 04](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/04-test-execution.md). Codex đối chiếu phạm vi và workbook nháp, dựng lại tình trạng ban đầu cho từng case trên bản sao backend, tạo collection, chạy Newman và ghi actual theo ID. Người dùng cung cấp MSSV cho header trong cuộc trao đổi. Giá trị được lưu trong cấu hình riêng của lần chạy.

| Công việc | Đầu ra kiểm tra được |
| --- | --- |
| Dựng bản sao backend với SQLite riêng, chuẩn bị dữ liệu và từng chuỗi thiết lập | [Môi trường và cách chạy lại](../../reports/execution.md) |
| Sinh collection và environment mẫu | [Collection](../../postman/eshop.postman_collection.json) · [Environment mẫu](../../postman/eshop.postman_environment.json) |
| Chạy từng API và toàn suite, đối chiếu host và header trên 1.190 request | [Kết quả theo ID](../../reports/newman/results.json) · [HTML toàn suite](../../reports/newman/all.html) |
| Đối chiếu 119 ID, cập nhật actual, trạng thái, liên kết bằng chứng và kiểm tra công thức tổng hợp | [Workbook](../../cases/test-cases.xlsx) |

**Ghi nhận lúc chạy** Công cụ chụp giao diện không khởi động được sau hai lần thử. Codex lưu các dòng stdout Newman có header vào `evidence/header/newman-console.private.log` trên máy làm việc.

**Bổ sung ngày 06/12/2026** Người dùng yêu cầu thử chụp lại. Codex dùng công cụ chụp Windows để lưu ảnh Chrome DevTools Console hiển thị nguyên văn trích đoạn của `TC-LOGIN-001` trong stdout của lần chạy toàn bộ. Ảnh `evidence/header/newman-console.private.jpg` ghi nhận header và kết quả HTTP của cả hai request. Ảnh và log được Git bỏ qua vì có MSSV. [Bằng chứng header](../../reports/execution.md#bằng-chứng-header)
