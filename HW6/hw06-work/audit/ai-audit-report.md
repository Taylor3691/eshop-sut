# AI Audit Report · HW06-AI

**Hồ sơ theo §9, tham chiếu mẫu AI-02 · 06/12/2026**

## 1. Thông tin và khai báo sử dụng AI

| Mục | Giá trị |
| --- | --- |
| Bài tập | HW06-AI · API Testing |
| Môn | Software Testing · CS423 / CSC13003 theo mẫu AI-02 |
| Sinh viên và lớp | Họ tên và lớp chờ sinh viên điền. MSSV đã cung cấp cho môi trường test riêng. |
| AI đã dùng | Có. OpenAI Codex và Agent Skill `eshop-api-test-generator` chạy trong Codex. |
| Công cụ kiểm thử | Postman collection v2.1, Newman và htmlextra. |
| Công cụ hỗ trợ | Git, GitHub CLI/Actions, PowerShell, Node.js, Python, Artifact Tool, PyMuPDF, Chrome, OBS Studio, FFmpeg và computer-use theo từng nhật ký. Step 08 dùng thêm openpyxl, Markdown-It và Chrome để đối chiếu, xuất PDF. |

> I use AI tools for the following tasks,

- Đề xuất và rà phạm vi ba API. Đọc hợp đồng, lập ma trận coverage và sinh các case AI.
- Rà sơ bộ case và oracle, đề xuất bản sửa, soạn 15 case mở rộng nháp và chuẩn bị workbook kỹ thuật.
- Tạo collection, scripts, workflow, hỗ trợ thực thi và tổng hợp từ kết quả Newman thật, đối chiếu bug và issue.
- Làm Agent Skill, soạn pseudocode kỹ thuật, hỗ trợ ghi demo và chuẩn bị báo cáo, AI Critique, hồ sơ audit.

[Đề §8–11](<../../2026.HW06.API Testing_En.pdf>) · [Mẫu AI-02](<../../docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf>)

## 2. Nhật ký tương tác có nguồn

Múi giờ ICT (UTC+07:00). Dấu ngoặc kép trích lời có trong nhật ký. Các lượt kỹ thuật Contract, Domain, State, Security, Schema và Coverage ghi theo khung giờ của phiên tương ứng. Nếu nhật ký chỉ có ngày hoặc tóm tắt, bảng giữ mức chi tiết đó. Cột đầu ra dẫn đến tài liệu thực tế hoặc bản thô đã lưu. [Thư mục nhật ký](interactions/)

| Nhật ký và thời điểm | Prompt đã lưu | Đầu ra và bằng chứng |
| --- | --- | --- |
| [01 · Đề xuất](interactions/2026-12-04-step-01-codex.md#1-đề-xuất-bộ-ba-api), chưa lưu giờ riêng | “chọn 3 API ngoài những API sau để không bị trùng” cùng hai bộ ba trong nhật ký. | Đề xuất Login, Checkout và Import Products. |
| [01 · Pool C](interactions/2026-12-04-step-01-codex.md#2-kiểm-tra-phương-án-pool-c-cho-web-khách-hàng), chưa lưu giờ riêng | “pool C hãy chọn api khác, tôi không muốn chọn của admin, hãy chọn của web” | Đề xuất phương án Categories và ghi nhận giao diện thực tế gọi endpoint. |
| [01 · Chốt phạm vi](interactions/2026-12-04-step-01-codex.md#3-chốt-lựa-chọn-và-thực-hiện-prompt-01), 04/12 10:01–10:03 | Chỉ định ba endpoint rồi yêu cầu “chọn 3 API này, bắt đầu thực hiện prompt 01-scope.md”. | [Phạm vi](../scope.md) với ba API đã chốt, FR/SEC và mục cần làm rõ. |
| [02 · Contract A](interactions/2026-12-04-step-02-api-a-contract.md), 04/12 10:44 | “thực hiện prompt 02, sau mỗi step thực hiện checklist và commit” | [Hợp đồng Login](../cases/AI-A-generated.md), câu hỏi mở và ma trận. |
| [07 · Agent Skill](interactions/2026-12-05-step-07-agent-skill.md), 05/12 08:54–08:57 | “tạo agent skill cho HW6” và yêu cầu §7 được nhắc trong nhật ký. | [Skill](../generator/agent-skill/eshop-api-test-generator/SKILL.md), [pseudocode nháp](../generator/pseudocode.md), [bộ demo 11 case](../generator/demo/api-a-cases.md). |
| [01 · Rà lại](interactions/2026-12-05-step-01-scope-review.md), 05/12 09:27–09:29 | “thực hiện prompt 01-scope, kiểm tra những phần đã thực hiện và thực hiện những phần chưa thực hiện, checklist đầy đủ” | [Phạm vi cập nhật](../scope.md) và [checklist](../checklist.md). |
| [02 · Sinh A](interactions/2026-12-05-step-02-api-a-generation.md), 05/12 16:51–16:54 | “thực hiện prompt 02-ai-generation” | [35 case JSON](../cases/raw/AI-A-cases.json), [coverage](../cases/AI-A-coverage.md). |
| [02 · Sinh B](interactions/2026-12-05-step-02-api-b-generation.md), 05/12 16:57–16:58 | “thực hiện prompt 02-ai-generation” | [35 case JSON](../cases/raw/AI-B-cases.json), [coverage](../cases/AI-B-coverage.md). |
| [02 · Sinh C](interactions/2026-12-05-step-02-api-c-generation.md), 05/12 16:59–17:00 | “thực hiện prompt 02-ai-generation” | [37 case JSON](../cases/raw/AI-C-cases.json), [coverage](../cases/AI-C-coverage.md). |
| [02 · Bố cục](interactions/2026-12-05-step-02-case-layout.md), 05/12 17:18–17:21 | “tại sao test case không được trình bày theo template mẫu” | [Template](../cases/test-case-template.md) và 107 tệp Markdown truy vết về ID nguồn. |
| [03 · Audit](interactions/2026-12-05-step-03-audit-extension.md), 05/12 17:28–17:37 | “thực hiện prompt 03” | [Audit A](AI-A-review.md), [B](AI-B-review.md), [C](AI-C-review.md) và [Excel nháp](../cases/test-cases.xlsx). |
| [03 · Bổ sung](interactions/2026-12-05-step-03-ai-supplement.md), 05/12 21:28–21:31 | “hãy thực hiện thay tôi phần này” | [15 case AI nháp](../cases/AI-supplement.md), 5 theo mỗi API và đều Not Run. |
| [04 · Execution](interactions/2026-12-05-step-04-execution.md), 05/12, Newman 21:51:08–21:56:23 | “thực hiện prompt 04” | [Collection](../postman/eshop.postman_collection.json), [HTML](../reports/newman/all.html), [JSON](../reports/newman/results.json) và kết quả vào workbook. |
| [05 · Bug](interactions/2026-12-06-step-05-bug-reporting.md), 06/12 | “thực hiện prompt 05, lưu ý đọc file docs/03_github_bug_management để tạo github issue theo đúng template” | [Báo cáo 7 bug](../reports/bugs.md), liên kết issue và chỉ mục ảnh. |
| [06 · CI/CD](interactions/2026-12-06-step-06-ci-cd.md), 06/12 | “thực hiện prompt 06” | [CI/CD](../reports/ci-cd.md) với run SUT gốc và kết quả có thể truy vết theo ID. |
| [06 · Hai run mẫu](interactions/2026-12-06-step-06-ci-demo.md), 06/12 | “thực hiện các yêu cầu còn lại của prompt 06” | Run [111 Pass](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) và [110 Pass, 1 Fail](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074). |
| [07 · Video](interactions/2026-12-06-step-07-video-demo.md), 06/12 | “thực hiện prompt 07, hãy sử dụng computer use để thực hiện quay video demo, tương tác chậm rãi cho giống với người thật” | OBS ghi màn hình demo và thao tác xuất [8 case Markdown](../generator/demo/video-login-cases.md). |
| [07 · Đăng video](interactions/2026-12-06-step-07-video-demo.md#đăng-video-lên-youtube), 06/12 | Nhật ký tóm tắt yêu cầu tải MP4 lên YouTube ở chế độ Không công khai. | [Video YouTube](https://youtu.be/Bbkeu_LAoBE) và [README demo](../generator/demo/README.md). |
| [08 · Tạo thư mục](interactions/2026-12-06-step-08-submission.md#lượt-tạo-thư-mục), 06/12, chưa lưu giờ riêng | Yêu cầu chỉ tạo thư mục theo MSSV và Grade 100. | Tạo thư mục đúng mẫu và xác minh thư mục rỗng ở cuối lượt. |
| [08 · Báo cáo](interactions/2026-12-06-step-08-submission.md#lượt-hoàn-thiện-hồ-sơ), 06/12 từ 16:57 | “thực hiện prompt 08, lưu ý không thực hiện đóng zip và nộp bài, thực hiện các phần còn lại” | Báo cáo chính, AI Audit, [AI Critique](../reports/ai-critique.md), [README](../README.md), [Git log](../git-commit-log.txt), [đối chiếu §14](../reports/submission-readiness.md) và checklist. |

## 3. Artifact, verdict, căn cứ và chỉnh sửa

Ba báo cáo audit sơ bộ ghi từng dòng theo ID và giữ verdict, nguồn oracle, lý do và bản sửa đề xuất. Mỗi ID trỏ về artifact Markdown gốc. Cột verdict, lý do và bản sửa của sinh viên nằm trong workbook và đang chờ xác nhận. Bảng dưới minh họa cách nối audit với nguồn kỹ thuật. [Excel](../cases/test-cases.xlsx) · [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)

| Artifact / nguồn | Verdict sơ bộ | Căn cứ | Chỉnh sửa hoặc việc còn mở |
| --- | --- | --- | --- |
| `TC-LOGIN-020` · [Audit A](AI-A-review.md) | VALID | ISTQB §4.2.2 về giá trị biên. FR-02 quy định ngưỡng khóa sau các lần sai liên tiếp. | Giữ thiết kế hai lần sai với fixture tài khoản có bộ đếm ban đầu bằng 0. |
| `TC-CHECKOUT-035` · [Audit B](AI-B-review.md) | INVALID | ISTQB §1.4.4 về truy vết. FR-11 và §4.4 mô tả lịch sử đơn. §4.3 chưa đưa schema phản hồi Checkout. | **Chuyển thành hậu kiểm FR-11**, ghi coverage schema Checkout còn mở. |
| `TC-IMPORT-PRODUCTS-013` · [Audit C](AI-C-review.md) | VALID | ISTQB §4.2.1 về phân lớp tương đương. API spec §6.3 và FR-16 đặt điều kiện về giá và nhất quán dữ liệu. | Giữ hậu kiểm độc lập qua snapshot catalog. |
| Collection, runner và workflow · [Thực thi](../reports/execution.md) · [CI/CD](../reports/ci-cd.md) | Rà bằng lần chạy thực | Lần chạy xác minh host, nhận diện, số case và hậu điều kiện bằng Newman. | Workbook ghi case bị chặn, thiếu oracle hoặc chưa vào collection. |
| Generator và pseudocode · [Demo](../generator/demo/README.md) | Rà kỹ thuật, chờ đối chiếu thiết kế | Đề §7 yêu cầu cùng thiết kế được thể hiện trong sơ đồ và pseudocode. | Giữ bản nháp kỹ thuật và đối chiếu khi sinh viên cung cấp sơ đồ. |
| AI Critique · [Bản nháp](../reports/ai-critique.md) | Chờ xác nhận cá nhân | Đề §10 yêu cầu phản ánh cá nhân dựa trên thiếu sót thực. | Sinh viên đọc, sửa quan điểm cá nhân và xác nhận. |

## 4. Thống kê audit sơ bộ

| Phạm vi | Số case | VALID | INCOMPLETE | INVALID |
| --- | ---: | ---: | ---: | ---: |
| API-A | 35 | 28 | 7 | 0 |
| API-B | 35 | 17 | 17 | 1 |
| API-C | 37 | 25 | 12 | 0 |
| Tổng | 107 | 70 | 36 | 1 |
| Tỷ lệ trên 107 case | 100% | 65,42% | 33,64% | 0,93% |

Mẫu số là 107 case AI chính có verdict kỹ thuật. Tổng tỷ lệ có thể chênh 0,01 điểm phần trăm do làm tròn. 15 case AI nháp, 12 luồng FR-10 và artifact công cụ được theo dõi qua hồ sơ riêng. [Audit A](AI-A-review.md) · [Audit B](AI-B-review.md) · [Audit C](AI-C-review.md) · [Excel Summary](../cases/test-cases.xlsx)

## 5. Kết luận theo mẫu AI-02

AI hỗ trợ tốt việc phân nhóm dữ liệu, ghi ID ổn định và lập ma trận theo ba API. Nhờ vậy, người rà có thể tìm nhanh case liên quan đến yêu cầu. Điểm yếu xuất hiện khi hợp đồng thiếu chi tiết hoặc khi cần xác nhận tác động sau request. Case schema Checkout cho thấy một mục trong ma trận có thể được đánh dấu dù phép đo chưa quan sát đúng phản hồi. Cách dùng phù hợp là yêu cầu AI nêu nguồn oracle cho từng expected, ghi câu hỏi mở và giữ liên kết đến kết quả chạy. Người kiểm thử cần quyết định phạm vi, rà lại các giả định, bổ sung case của mình và kiểm tra bằng chứng trước khi chốt.

## 6. Disclosure và xác nhận của sinh viên

Codex tạo bản đầu của 107 case, đề xuất audit và chỉnh sửa, soạn 15 case nháp, hỗ trợ scripts, workflow, generator và báo cáo. Excel ghi 0 verdict audit chính thức và 0 case tự viết đã xác minh. Header, hostname, ảnh và kết quả thực thi được lấy từ hồ sơ chạy thực tế. Yêu cầu sơ đồ tự vẽ đang chờ. Khi có phần sinh viên đã thực hiện, điền đoạn disclosure của mẫu AI-02 với mục đã sửa, edge case đã bổ sung và phần tự viết. [Nguồn audit](../cases/test-cases.xlsx) · [Bằng chứng thực thi](../reports/execution.md) · [Mẫu chữ ký và disclosure](<../../docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf>)

| Xác nhận | Điền từ sinh viên |
| --- | --- |
| Họ tên, lớp, giảng viên | |
| Ngày xác nhận | |
| Chữ ký | |
