# Checklist thực hiện HW06-AI

Cập nhật ngày 05/12/2026 trên nhánh `hw6/phuc`. Đánh dấu từng mục khi có tệp, commit, kết quả chạy hoặc xác nhận tương ứng. [Đề HW06](<../2026.HW06.API Testing_En.pdf>) · [Lộ trình](../hw06-guide/ROADMAP.md)

Agent tiếp tục phần độc lập khi một mục thiếu bằng chứng, cập nhật checklist và commit sau mỗi công đoạn. [Prompt chạy toàn bộ](../hw06-guide/prompts/00-run-all.md)

| API | Pool | Yêu cầu | Endpoint |
| --- | --- | --- | --- |
| API-A | A | FR-02 · Đăng nhập và khóa tài khoản | `POST /api/login` |
| API-B | B | FR-08 · Checkout | `POST /api/checkout` |
| API-C | C | FR-16 · Import sản phẩm | `POST /api/admin/import-products` |

## 01. Chốt phạm vi và thiết lập hồ sơ

- [x] Sinh viên đã chọn đúng ba API backend, mỗi pool A/B/C một API. Bộ ba đã được đối chiếu với các lựa chọn gửi trong cuộc trò chuyện. [Phạm vi](scope.md)
- [x] Ghi method/path, FR/SEC, nguồn đặc tả, oracle, coverage dự kiến và các điểm hợp đồng cần làm rõ. Ghi luồng FR-10 và các endpoint hỗ trợ việc chuẩn bị dữ liệu hoặc kiểm tra hậu điều kiện. [Phạm vi](scope.md)
- [x] Ghi bản SUT tham chiếu và môi trường dự kiến `http://localhost:3000`, dùng Postman + Newman, có kế hoạch gắn `X-Student-Id`. [Phạm vi](scope.md)
- [x] Mở thư mục lưu tương tác AI và ghi các lượt chốt phạm vi đã diễn ra. [Nhật ký Step 01](audit/interactions/2026-12-04-step-01-codex.md)
- [x] Lưu hồ sơ thiết lập trong repo `eshop-sut`, nhánh `hw6/phuc` tách từ `main`. Commit thiết lập `9484b2f`.
- [ ] Sinh viên đọc lại bài giảng API testing, duyệt hồ sơ phạm vi và xác nhận bộ ba với cả nhóm.
- [ ] Kiểm tra hạn nộp trên Moodle và ghi thời điểm cụ thể.

## 02. Sinh test case bằng AI · §6.1

- [x] API-A · Hoàn thành lượt Contract cho `POST /api/login`, lưu đầu ra và nhật ký. [Hợp đồng](cases/AI-A-generated.md) · [Coverage](cases/AI-A-coverage.md) · [Nhật ký](audit/interactions/2026-12-04-step-02-api-a-contract.md)
- [ ] API-A · Agent đối chiếu lại Contract với API spec và FR-02, rồi tiếp tục Domain. Ghi giả định đối với điểm đặc tả chưa rõ.

- [ ] API-A đạt mục tiêu ≥35 case khác nhau do AI sinh. Bao phủ `email`, `password`, ngưỡng khóa và thời gian mở khóa.
- [ ] API-B đạt mục tiêu ≥35 case khác nhau do AI sinh. Bao phủ dữ liệu checkout, xác thực, tổng tiền, giỏ và đơn sau checkout. Có kịch bản FR-10 cho chuyển trạng thái và các nhánh hủy áp dụng.
- [ ] API-C đạt mục tiêu ≥35 case khác nhau do AI sinh. Bao phủ cấu trúc mảng, từng trường sản phẩm, quyền admin, validation và rollback cả lô.
- [ ] Dẫn AI qua từng kỹ thuật. Lập ma trận cho phân lớp đầu vào và biên, chuyển trạng thái, bảo mật và schema response. Liên kết case với FR/SEC và oracle, ghi rõ các điểm đặc tả còn mơ hồ.
- [ ] Lưu bản AI sinh ban đầu và nhật ký từng lượt. Truy vết theo ID case và tạo commit generate cho từng API sau khi rà soát.

## 03. Audit, bổ sung và lập Excel · §6.2–3

- [x] Chuẩn bị mẫu test case Markdown theo tài liệu quản lý test case trên GitHub, có trường phù hợp cho cả ba API. [Mẫu test case](cases/test-case-template.md)

- [ ] Audit API-A. Mỗi case có verdict `VALID`, `INVALID` hoặc `INCOMPLETE`, lý do và bản sửa nếu sai hoặc thiếu.
- [ ] Audit API-B theo cùng tiêu chí, có đối chiếu FR-08 và FR-10.
- [ ] Audit API-C theo cùng tiêu chí, có đối chiếu FR-12 và FR-16.
- [ ] Sinh viên tự viết ít nhất 5 case API-A mà AI bỏ sót và giải thích lý do từng case.
- [ ] Sinh viên tự viết ít nhất 5 case API-B mà AI bỏ sót và giải thích lý do từng case.
- [ ] Sinh viên tự viết ít nhất 5 case API-C mà AI bỏ sót và giải thích lý do từng case.
- [ ] Tạo Excel chứa suite cuối và test summary. Mỗi case có ID, nguồn, expected và chỗ ghi actual/kết quả.
- [ ] Lưu commit audit và extend riêng theo từng API.

## 04. Thực thi Postman và Newman · §6.4, §8, §11

- [ ] Chuẩn bị backend và dữ liệu thử. Ghi phiên bản SUT thực chạy, `baseUrl`, môi trường và cách lặp lại lần chạy.
- [ ] Tạo collection `.json` import được từ suite đã duyệt. Gắn MSSV thực qua `X-Student-Id` cho mọi request, kể cả request setup.
- [ ] Chạy API-A, ghi lại kết quả thực tế và kiểm tra khóa tài khoản theo chuỗi request.
- [ ] Chạy API-B, đối chiếu giỏ hàng, đơn hàng và các kịch bản FR-10.
- [ ] Chạy API-C, đối chiếu quyền, kết quả nhập và dữ liệu sản phẩm trước/sau.
- [ ] Thu ảnh console có header thực. Xuất Newman HTML từ lần chạy, kiểm tra hostname khớp deployment và lưu lệnh chạy lại.
- [ ] Cập nhật actual, pass/fail và summary trong Excel. Đối chiếu số liệu với báo cáo chạy và lưu commit execute theo từng API.
- [ ] Liệt kê tính năng Postman thực dùng, ví dụ environments, variables và data-driven run. Ghi thêm monitor hoặc mock server nếu sử dụng.

## 05. Báo cáo lỗi · §6.5

- [ ] Rà kết quả của cả ba API và phân biệt lỗi SUT với lỗi test, fixture hoặc môi trường.
- [ ] Ghi mọi lỗi SUT đã xác nhận, kể cả lỗi AI bỏ sót, trong Markdown. Mỗi lỗi có ID case, bước tái hiện, expected/actual, oracle và bằng chứng.
- [ ] Tạo GitHub Issue cho mỗi lỗi đã xác nhận. Đính kèm ảnh, lưu URL và ảnh issue vào bộ bằng chứng.
- [ ] Đối chiếu ID và số lỗi giữa Excel, báo cáo và GitHub Issues. Lưu commit báo cáo lỗi.

## 06. Tích hợp CI/CD · §6

- [ ] Tạo workflow chạy suite thực trên SUT với dữ liệu thử và header sinh viên.
- [ ] Lưu commit và run có tất cả case pass.
- [ ] Lưu commit và run có đúng một case fail.
- [ ] Viết báo cáo CI/CD ngắn, kèm cấu hình, link commit, link run và ảnh thật cho cả hai lần chạy.

## 07. Thiết kế AI test generator · §7, §11

- [ ] Sinh viên quyết định thiết kế generator nhận API spec và tự động tạo test case, có bước kiểm tra coverage và xử lý điểm mơ hồ.
- [ ] Nộp sơ đồ do sinh viên tự vẽ dạng PNG hoặc Mermaid và pseudocode `.md` hoặc `.py` khớp sơ đồ. Lưu commit thiết kế.
- [x] Triển khai Agent Skill tái sử dụng và kiểm tra với demo 11 case cho `POST /api/login`. [Skill](generator/agent-skill/eshop-api-test-generator/SKILL.md) · [Demo](generator/demo/api-a-cases.md) · [Nhật ký](audit/interactions/2026-12-05-step-07-agent-skill.md)
- [x] Có bản nháp pseudocode của triển khai để đối chiếu khi có sơ đồ. [Pseudocode](generator/pseudocode.md)
- [ ] Lưu link video demo sinh case cho một API nếu nộp phần video khuyến khích.

## 08. Audit AI, đóng gói và nộp bài · §9–17

- [ ] Hoàn tất AI Audit Report bằng Markdown và PDF. Khai báo mục đích sử dụng AI và ghi tên công cụ, ngày giờ, prompt và output cho từng tương tác. Bổ sung thông tin còn thiếu nếu tra lại được trong lịch sử thật.
- [ ] Sinh viên viết AI Critique thành một đoạn 200–300 từ về sai sót hoặc thiếu sót của AI, nguyên nhân và bài học. Xuất Markdown và PDF.
- [ ] Hoàn tất báo cáo chính bằng Markdown và PDF, kèm phụ lục AI Audit, kết quả theo từng API và tài liệu tham khảo đã dùng.
- [ ] Tạo README nộp bài có tự chấm theo thang 30/30/30/10 và số API, generated, added, executed, passed, failed, bugs. Đối chiếu với Excel và báo cáo.
- [ ] Xuất Git commit log dạng text và kiểm tra link repo GitHub công khai có collections, scripts và reports.
- [ ] Kiểm tra đủ tệp §14. Mở thử PDF, Excel, collection JSON, Newman HTML, ảnh và sơ đồ. Kiểm tra link Issues, CI và bằng chứng header, hostname. Nếu kèm OpenAPI do AI sinh, đính kèm audit tương ứng.
- [ ] Đóng gói `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip` với điểm ba chữ số từ `000` đến `100`. Mở lại ZIP và nộp bài cá nhân trên Moodle đúng hạn.
- [ ] Nếu được chọn bảo vệ, chuẩn bị giải thích phạm vi, cách sửa test case AI, bằng chứng chạy và thiết kế generator trong 5–7 phút.
