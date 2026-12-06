# HW06-AI · Đối chiếu hồ sơ theo §14–15

**Cập nhật ngày 06/12/2026 · Nhánh `hw6/phuc`**

Đã chuẩn bị hồ sơ Step 08 trong `hw06-work`. Các mục còn mở gồm audit chính thức và ít nhất 5 case tự viết cho mỗi API, quyết định thiết kế và sơ đồ tự vẽ, phần phản ánh cá nhân, xác nhận disclosure và chữ ký. Tổng 100 là giá trị sinh viên cung cấp. Các ô điểm thành phần chờ căn cứ và xác nhận. [Đề HW06](<../../2026.HW06.API Testing_En.pdf>) · [Bảng tự chấm và test summary](../README.md)

| Yêu cầu | Trạng thái và bằng chứng |
| --- | --- |
| Báo cáo chính Markdown và PDF, kèm AI Audit | Có hai định dạng. Phụ lục A nằm trong cả hai bản. [Markdown](main-report.md) · [PDF](main-report.pdf) |
| Repo GitHub công khai | Repo công khai. Kiểm tra qua GitHub API thấy nhánh `hw6/phuc` có collection, scripts và báo cáo thực thi. Step 08 được lưu trong Git cục bộ. [Repo](https://github.com/Taylor3691/eshop-sut) · [Hồ sơ trên nhánh](https://github.com/Taylor3691/eshop-sut/tree/hw6/phuc/HW6/hw06-work) |
| Collection, HTML Newman và danh sách tính năng | Đã đọc cấu trúc JSON và kiểm tra tài liệu HTML của bốn lần chạy. Báo cáo thực thi liệt kê tính năng thực dùng. [Collection](../postman/eshop.postman_collection.json) · [HTML toàn suite](newman/all.html) · [Tính năng](execution.md#tính-năng-postman-đã-dùng) |
| CI/CD, cấu hình, hai commit mẫu, link và ảnh | Có báo cáo và ảnh. GitHub API trả xanh tại `5c4335b`, đỏ tại `31e3a1f`. JSON xác nhận 111 Pass và 110 Pass + 1 Fail. [Run xanh](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) · [Run đỏ](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074) · [Báo cáo CI](ci-cd.md) |
| Excel test cases và summary | Workbook mở được và khớp JSON theo ID. Phần audit và case tự viết vẫn đang chờ. [Workbook](../cases/test-cases.xlsx) · [Kết quả Newman](newman/results.json) |
| Generator, sơ đồ và pseudocode | Có Agent Skill, bản nháp pseudocode và video demo. Chờ sinh viên quyết định thiết kế và cung cấp sơ đồ PNG hoặc Mermaid tự vẽ để đồng bộ pseudocode. [Pseudocode](../generator/pseudocode.md) · [Video](https://youtu.be/Bbkeu_LAoBE) |
| OpenAPI tùy chọn | Hồ sơ hiện dùng đặc tả Markdown của SUT. [Đặc tả](../../../api_specification.md) |
| Bug report và ảnh GitHub Issues | Có báo cáo Markdown, 7 URL issue đã kiểm tra và ảnh trang issue kèm ảnh bằng chứng chạy. [Báo cáo bug](bugs.md) · [Thư mục ảnh](../evidence/issues/) |
| AI Critique Markdown và PDF | Có một đoạn 200–300 từ từ bằng chứng thật. Chờ sinh viên sửa và xác nhận phần phản ánh cá nhân. [Markdown](ai-critique.md) · [PDF](ai-critique.pdf) |
| AI Audit Report Markdown và PDF | Có khai báo §9, thời điểm theo nhật ký hiện có, prompt và liên kết đầu ra. Chờ audit chính thức từng case, họ tên/lớp, disclosure và chữ ký nếu sinh viên dùng AI-02. Các lượt cũ thiếu giờ hoặc nguyên văn được ghi rõ. [Markdown](../audit/ai-audit-report.md) · [PDF](../audit/ai-audit-report.pdf) |
| Git commit log | Bản text ghi commit từng bước trên nhánh làm bài và hai commit demo CI. [Git log](../git-commit-log.txt) |
| README và tự chấm | Có bảng 30/30/30/10 và số API, generated, added, executed, passed, failed, bugs. Điểm 100 ghi theo thông tin sinh viên đã nhập. [README](../README.md) |
| Header, hostname và tài liệu hỗ trợ | JSON xác nhận host `127.0.0.1:3000` và 1.190/1.190 request trong bốn lần Newman local. Ảnh thật và log có MSSV lưu cục bộ tại `evidence/header/newman-console.private.jpg` và `evidence/header/newman-console.private.log`. [Bằng chứng thực thi](execution.md#bằng-chứng-header) |
| Tệp ZIP và Moodle | Thư mục theo MSSV và Grade 100 đã tạo ở lượt trước. Yêu cầu hiện tại dừng ở hoàn thiện hồ sơ. |

## Mục cần bằng chứng do sinh viên cung cấp

- **§6.2–3** Điền verdict, lý do và bản sửa cho từng case. Nộp ≥5 case tự viết mỗi API, có lý do AI bỏ sót, rồi đồng bộ workbook và kết quả chạy theo suite chính thức. Excel hiện ghi 0 case đã có audit sinh viên, 0 case tự viết. [Hướng dẫn rà](../audit/step-03-review-guide.md)
- **§7 và §11** Sơ đồ và quyết định thiết kế phải do sinh viên làm. Đối chiếu đầu vào, coverage, nhánh thiếu oracle, cách sinh bổ sung và đầu ra với pseudocode. [Pseudocode](../generator/pseudocode.md)
- **§9–10** Đối chiếu giờ hoặc nguyên văn với lịch sử cá nhân nếu còn lưu, hoàn thiện nhận xét của mình và xác nhận thông tin disclosure. [AI Audit](../audit/ai-audit-report.md) · [AI Critique](ai-critique.md)
- **§4–6, §14–15** Còn chờ danh sách bộ ba toàn nhóm, xác nhận đã xem lại bài giảng, hạn hiển thị trên Moodle và điểm từng tiêu chí. [Phạm vi](../scope.md) · [Checklist](../checklist.md) · [Tự chấm](../README.md)

Hai case Blocked đã gửi request và sáu case Blocked khác nằm ngoài collection, cùng với hai case Not Run. Báo cáo lỗi ghi nguyên nhân theo từng ID. Các mục này còn chờ oracle, fixture hoặc điều kiện tiên quyết, do đó được giữ ngoài số Pass + Fail. [Case chưa có verdict nghiệp vụ](bugs.md#case-chưa-có-verdict-nghiệp-vụ)
