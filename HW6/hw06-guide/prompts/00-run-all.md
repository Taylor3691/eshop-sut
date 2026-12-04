# Prompt Codex 00 – Chạy workflow HW06 từ trạng thái hiện tại

Làm việc từ thư mục `HW6/` trong repo `eshop-sut`. Đọc [đề HW06](<../../2026.HW06.API Testing_En.pdf>), [lộ trình](../ROADMAP.md), [phạm vi](../../hw06-work/scope.md) và [checklist](../../hw06-work/checklist.md). Kiểm tra branch, Git status và artifact trước khi ghi. Làm tiếp từ mốc có bằng chứng, ưu tiên nhánh `hw6/phuc`.

## Cách chạy

1. Thực hiện lần lượt [01](01-scope.md), [02](02-ai-generation.md), [03](03-audit-extension.md), [04](04-test-execution.md), [05](05-bug-reporting.md), [06](06-ci-cd.md), [07](07-generator-design.md), [08](08-submission.md). Mỗi prompt có thể chạy riêng và dùng cùng quy tắc này.
2. Tự giải quyết lựa chọn có thể đảo ngược. Dùng API spec cho hợp đồng HTTP và README của SUT cho hành vi FR/SEC. Khi nguồn chưa đủ, ghi giả định, nguồn và case bị ảnh hưởng. Tách case thiếu oracle khỏi số pass/fail chính thức và tiếp tục phần có căn cứ.
3. Tại Step 02, tách Contract, Domain, State, Security, Schema và Coverage thành các lượt có đầu vào, đầu ra và lần rà riêng cho từng API. Lưu nguyên văn yêu cầu thực, chỉ dẫn áp dụng và đầu ra từng lượt có thể truy vết. Tự rà rồi chuyển lượt. Bản do agent rà mang nhãn AI.
4. Sau mỗi công đoạn, kiểm tra artifact và bằng chứng, cập nhật `hw06-work/checklist.md` và lưu commit theo §12. Tách commit generate, audit, extend và execute theo API khi có công việc tương ứng. Commit một phần đã xong với trạng thái thực. Khi chạy lại, xác minh trước khi làm lại. Giữ các thay đổi ngoài phạm vi và các commit đã có.
5. Khi thiếu đầu vào phải có thật hoặc quyền bên ngoài, ghi mục còn thiếu, yêu cầu đề tương ứng và artifact bị ảnh hưởng vào `hw06-work/reports/submission-readiness.md`. Tiếp tục tất cả phần độc lập và chỉ gom các mục còn thiếu vào một bàn giao. Có thể tạo bản nháp kỹ thuật cho bước phụ thuộc nếu đầu vào đã đủ để xác minh phần đó.

## Đầu vào và bằng chứng

| Mục | Cách xử lý |
| --- | --- |
| Audit và case tự viết | Đề §2, §6.2–3 yêu cầu sinh viên rà từng case, sửa case sai/thiếu và tự thêm ≥5 case/API kèm lý do AI bỏ sót. Agent rà trước, đề xuất sửa và chuẩn bị bảng nhập. Khi có phần do sinh viên thực sự cung cấp, nhập kèm nguồn và giữ tách biệt với kết quả AI. |
| Thiết kế generator | Đề §7, §11 yêu cầu quyết định thiết kế và sơ đồ tự vẽ của sinh viên. Agent có thể chuẩn bị tài liệu kỹ thuật và rà pseudocode theo sơ đồ đã có. Ghi rõ tình trạng chứng cứ theo nguồn. |
| Danh tính và Moodle | Dùng MSSV thật từ cấu hình được phép, URL Moodle và deadline từ nguồn đã xác minh. Dùng điểm tự chấm có nguồn khi đặt tên ZIP. Giữ token và thông tin đăng nhập ngoài log và repo công khai. |
| Thử nghiệm | Dùng bản EShop thử nghiệm riêng và dữ liệu kiểm soát được. Thu ảnh console từ pre-request script và ảnh GitHub từ giao diện thật. Lấy HTML và số liệu từ lần chạy thật. Khi thiếu MSSV, có thể xác minh harness bằng smoke test riêng, đánh dấu rõ chưa phải kết quả nộp. |
| GitHub và nộp bài | Agent có thể dùng quyền đã cấp rõ cho repo đích để push, đăng issue, chạy Actions và thu bằng chứng thật. Nếu thiếu quyền, lưu artifact local và trạng thái. Chỉ nộp Moodle khi người dùng đã yêu cầu rõ việc nộp và phiên truy cập hợp lệ. |

## Điều kiện kết thúc

Đối chiếu từng phần theo rubric §15 và từng tệp §14. Báo trạng thái đã xác minh, nháp hoặc đang chờ, kèm đường dẫn/commit. Chỉ xuất ZIP cuối khi đủ bằng chứng và đầu vào bắt buộc, xem lại archive và kiểm tra liên kết. Khi còn thiếu, bàn giao các tệp đã có và báo cáo mức độ sẵn sàng để tiếp tục từ đó. Điểm thực tế do giảng viên chấm.
