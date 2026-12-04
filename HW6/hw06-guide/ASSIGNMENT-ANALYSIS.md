# Phân tích đề HW06-AI

## Phạm vi và mục tiêu

HW06-AI là bài cá nhân, thời lượng 10 giờ. Nộp qua Moodle trước hạn ghi ở link nộp. Mức Bloom-AI áp dụng cho HW06 gồm G9.2 Apply, G9.3 Analyse, G9.4 Collaborate và G9.5 Create. Cần đọc lại bài giảng API testing trước khi thực hiện, dẫn AI theo từng kỹ thuật, tự kiểm chứng và chỉnh sửa kết quả, lưu quá trình bằng định dạng văn bản. Đề đánh giá cả số lượng lẫn chất lượng của test case, audit, collection và báo cáo chạy, bug report, thiết kế generator và các liên kết. [Đề §1–3, §8, §14–17](<../2026.HW06.API Testing_En.pdf>)

Chọn đúng **3 API backend**, mỗi Pool A, B, C một API. Mỗi thành viên trong nhóm chọn **một bộ ba khác nhau**. Pool D (Mobile App) nằm ngoài phạm vi HW06. Tra method, path và cấu trúc API trong đặc tả rồi đối chiếu FR/SEC trong README của bản SUT hiện có. [Đề §4–5](<../2026.HW06.API Testing_En.pdf>) · [Đặc tả API](../../api_specification.md) · [Yêu cầu hệ thống](../../README.md)

| Pool | Tính năng trong đề |
| --- | --- |
| A | FR-01 Đăng ký, FR-02 Đăng nhập và khóa tài khoản, FR-03 Quên/đặt lại mật khẩu, FR-04 Hồ sơ, FR-05 Danh sách/tìm kiếm sản phẩm, FR-06 Chi tiết sản phẩm |
| B | FR-07 Giỏ hàng, FR-08 Checkout, FR-09 Coupon, FR-10 Order state machine, FR-11 Lịch sử đơn hàng |
| C | FR-12 Access control, FR-13 Dashboard, FR-14 Category CRUD, FR-15 Product CRUD, FR-16 Import CSV, FR-17 Coupon CRUD, FR-18 Quản lý đơn hàng, FR-19 Quản lý người dùng |

## Pipeline áp dụng cho từng API

| Việc | Yêu cầu | Step |
| --- | --- | --- |
| Generate | Cung cấp API spec và dẫn AI theo nhiều lượt. Mục tiêu **≥ 35 test case do AI sinh/API**. Bao phủ domain partitions trên mọi tham số, state transitions, security và response schema theo đúng spec. Với FR-10, xét luồng `pending → confirmed → shipping → delivered` và quy tắc hủy. Theo dõi SEC-01–SEC-07, gồm các nhóm rủi ro đề nêu như SQL injection, IDOR và role escalation. Tra FR/SEC liên quan của từng API. | 02 |
| Audit | Sinh viên gán `VALID / INVALID / INCOMPLETE` và nêu lý do cho từng case AI sinh. Sửa case sai hoặc thiếu và chịu trách nhiệm về suite cuối. | 03 |
| Extend | Sinh viên tự thêm **ít nhất 5 case/API** mà AI bỏ sót, ưu tiên security và state transitions. Giải thích nguyên nhân từng khoảng trống dựa vào prompt, giới hạn mô hình hoặc đặc điểm API. | 03 |
| Execute | Postman + Newman mặc định. Karate / RestAssured là lựa chọn thay thế được phép. Mọi request mang `X-Student-Id: {StudentID}`. Nộp báo cáo chạy HTML và bằng chứng console của cách gắn header. Hostname trong kết quả chạy khớp deployment, chấp nhận `localhost` hoặc `127.0.0.1` khi chạy local. | 04 |
| Report bugs | Báo cáo mọi lỗi thật tìm thấy, kể cả lỗi AI bỏ sót, trong báo cáo Markdown và trên GitHub Issues. Mỗi issue có ảnh đính kèm. | 05 |

## Yêu cầu xuyên suốt

- **Tính năng công cụ.** Dùng và liệt kê nhiều tính năng phù hợp nhất có thể. Ví dụ trong đề gồm workspace, collection, variables, environments, data-driven run bằng Collection Runner với data file, monitor và mock server. Với Karate / RestAssured, mô tả tính năng tương đương. [Đề §6, §8](<../2026.HW06.API Testing_En.pdf>)
- **CI/CD.** Tích hợp API test vào pipeline của SUT và có báo cáo ngắn về cấu hình, hai commit mẫu và hai run thực tế tương ứng. Một run toàn bộ API test case pass, một run có một test case fail. Có screenshot và link. [Đề §6](<../2026.HW06.API Testing_En.pdf>)
- **Generator.** Thiết kế AI-driven generator nhận API spec và tự động sinh test case. Nộp sơ đồ do sinh viên quyết định thiết kế và tự vẽ, cùng pseudocode. Triển khai thành Agent Skill tái sử dụng và demo sinh test cho một API qua YouTube là phần khuyến khích. [Đề §7, §11, §14](<../2026.HW06.API Testing_En.pdf>)
- **AI Audit.** Bắt buộc có tuyên bố sử dụng AI và phụ lục. Nếu dùng AI, theo câu mở đầu §9 “I use AI tools for the following tasks,” rồi kê công việc và ghi tên công cụ, ngày giờ, prompt, output cho mỗi tương tác. Câu khai báo §9 dành cho trường hợp thực tế không dùng AI là “I do not use any AI help in this exercise.” Đề yêu cầu AI-First cho pipeline. Có thể chọn AI tool tùy ý và dùng thêm Promptfoo, DeepEval hoặc Ragas. Khai báo các công cụ đã dùng. Skill/rule tự trích log là phần khuyến khích. [Đề §2, §8–9](<../2026.HW06.API Testing_En.pdf>)
- **Mẫu AI-02.** Khi dùng mẫu, điền thông tin sinh viên, audit theo từng artifact, lưu prompt nguyên văn và output nguyên văn hoặc screenshot có nhãn, verdict, lý do có nguồn từ slide/ISTQB/RFC, bản sửa làm rõ chỗ đổi. Tổng hợp số lượng và tỷ lệ verdict, viết kết luận của mẫu 80–150 từ, điền disclosure và chữ ký. Kết luận của mẫu và AI Critique là hai nội dung riêng. [Mẫu AI-02, mục 1–6](<../docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf>)
- **AI Critique.** Một đoạn **200–300 từ**, nêu AI sai, thiên lệch hoặc thiếu ở đâu, vì sao bỏ sót và bài học khi cộng tác với AI. [Đề §10](<../2026.HW06.API Testing_En.pdf>)
- **Bằng chứng và Git.** Header có ảnh console, Newman output và hostname phản ánh lần chạy thật, sơ đồ do sinh viên tự vẽ. Tạo commit mới cho từng công đoạn của quy trình, ví dụ generate, audit, extend, execute theo từng API. Nộp Git commit log dạng text. [Đề §11–12](<../2026.HW06.API Testing_En.pdf>)
- **Oral defense.** Khoảng 30% sinh viên được chọn ngẫu nhiên, thời lượng 5–7 phút trong tuần sau deadline. Cần giải thích được quá trình làm và các quyết định của mình. Thiếu tài liệu bắt buộc được 0 điểm. Sao chép giữa sinh viên, gồm prompt, khiến cả hai bên được 0 điểm. [Đề §13, §17](<../2026.HW06.API Testing_En.pdf>)

## Sản phẩm cần nộp

Tên ZIP đúng mẫu `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`. Điểm tự chấm là ba chữ số trong `000`–`100`. [Đề §14–15](<../2026.HW06.API Testing_En.pdf>)

| Sản phẩm | Nội dung, định dạng |
| --- | --- |
| Báo cáo chính | Markdown + PDF, gồm báo cáo API testing, quá trình và phụ lục AI Audit |
| Repo công khai | Link GitHub tới repo chứa collections, scripts, reports |
| Suite và báo cáo chạy | Postman collection `.json`, Newman HTML, danh sách tính năng đã dùng. §6, §8 cho phép Karate / RestAssured, còn §14 gọi tên Postman/Newman. Roadmap dùng Postman/Newman để khớp trực tiếp các mục nộp. |
| Báo cáo CI/CD | Cấu hình pipeline, hai commit và run mẫu, screenshot và link |
| Test cases và test summary | Excel, truy vết được test case và kết quả |
| Thiết kế generator | Sơ đồ sinh viên tự vẽ dạng PNG hoặc Mermaid, pseudocode dạng `.md` hoặc `.py` |
| Bug report | Nội dung trong báo cáo Markdown, link GitHub Issues có ảnh đính kèm và ảnh các issue trong bộ nộp |
| AI Critique và AI Audit Report | Mỗi tài liệu có Markdown + PDF, đồng thời đưa audit vào phụ lục báo cáo chính |
| Git commit log | File text |
| README.md | Bảng tự chấm, số API, số case generated, added, executed, passed, failed và số bug |
| Hỗ trợ | Bằng chứng theo §6, §11 và tài liệu hỗ trợ có liên quan. OpenAPI `.yaml`/`.json` là tùy chọn, phải audit nếu AI sinh. |

## Rubric tự chấm

| Tiêu chí | Điểm tối đa | Tự chấm |
| --- | ---: | ---: |
| API 1 – generate + audit + extend + execute + bugs | 30 | |
| API 2 – cùng pipeline | 30 | |
| API 3 – cùng pipeline | 30 | |
| Agent Skills – AI-driven test generator | 10 | |
| **Tổng** | **100** | |

Đề công bố điểm theo bốn dòng trên. Các nguồn trong §16 gồm ISTQB Foundation Level Syllabus, Hardman về Bloom-AI, OECD Working Paper No. 338, Anthropic về AI test agents và tài liệu DeepEval/Promptfoo. Viện dẫn những nguồn đã sử dụng trong bài. [Đề §15–16](<../2026.HW06.API Testing_En.pdf>)
