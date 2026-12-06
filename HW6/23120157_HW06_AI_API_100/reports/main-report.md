# HW06-AI · Kiểm thử API EShop

**Nguyễn Hữu Phúc · MSSV 23120157**

**Kiểm thử phần mềm - CQ2023/31**

**Báo cáo thực hiện · 06/12/2026 · Nhánh `hw6/phuc`**

Bộ kiểm thử bao phủ ba API backend. AI sinh 107 case chính. Newman ghi 98 case chính có kết quả nghiệp vụ, gồm 62 Pass và 36 Fail. Khi tính thêm 12 luồng FR-10 bổ trợ, kết quả toàn suite là 72 Pass, 37 Fail, 8 Blocked và 2 Not Run. Rà soát kết quả xác nhận 7 lỗi duy nhất. [Test summary Excel](../cases/test-cases.xlsx) · [Kết quả chạy theo ID](newman/results.json) · [Báo cáo lỗi](bugs.md)

## 1. Phạm vi và quy trình thiết kế

Chọn một API mỗi Pool A, B và C sau khi đối chiếu phương thức, đường dẫn, yêu cầu hệ thống và hai bộ ba đã biết. Đặc tả API cung cấp hợp đồng HTTP. FR/SEC trong README EShop cung cấp hành vi kỳ vọng. Khi tài liệu thiếu phản hồi cụ thể, ma trận ghi câu hỏi mở và workbook giữ trạng thái thích hợp. [Hồ sơ phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) · [Đặc tả API](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [FR/SEC của EShop](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md)

| Pool | API | Mục tiêu chính |
| --- | --- | --- |
| A | `POST /api/login` | FR-02 · Kết quả đăng nhập, biên bộ đếm, khóa và mở khóa tài khoản. |
| B | `POST /api/checkout` | FR-08 · Tổng tiền từ giỏ, lưu đơn, dọn giỏ. FR-10 bổ trợ kiểm tra chuyển trạng thái và hủy. |
| C | `POST /api/admin/import-products` | FR-16 và FR-12 · Quyền Admin, dữ liệu sản phẩm, tính nhất quán của cả lô và báo cáo nhập. |

Mỗi API đi qua sáu lượt Contract, Domain, State, Security, Schema và Coverage. Lượt Contract xác định nguồn oracle. Các lượt tiếp theo tạo case có ID, fixture, kỳ vọng và tham chiếu yêu cầu. Lượt Coverage đối chiếu ID và mục tiêu. Codex rà từng case theo `VALID`, `INCOMPLETE` hoặc `INVALID`, ghi lý do và đề xuất chỉnh sửa. Bộ 15 case mở rộng do Codex soạn gồm 5 case mỗi API, đều ở trạng thái `Not Run`. [Template test case](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/test-case-template.md) · [Hồ sơ case bổ sung](../cases/ai-extension-review.md)

## 2. Kết quả theo API

| Phạm vi | Case trong bảng | Có kết quả | Pass | Fail | Blocked | Not Run |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Login | 35 | 34 | 30 | 4 | 1 | 0 |
| Checkout | 35 | 31 | 13 | 18 | 3 | 1 |
| Import Products | 37 | 33 | 19 | 14 | 3 | 1 |
| Ba API chính | **107** | **98** | **62** | **36** | **7** | **2** |
| FR-10 bổ trợ | 12 | 11 | 10 | 1 | 1 | 0 |
| Toàn suite | **119** | **109** | **72** | **37** | **8** | **2** |

«Có kết quả» là Pass + Fail trong lần chạy toàn suite. Hai case checkout đã gửi request nhưng bị chặn ở điều kiện tiên quyết hoặc hậu kiểm. Tổng 54 assertion lỗi thuộc 37 case Fail. Ba lần chạy riêng dùng để đối chiếu và không cộng dồn. [Newman toàn suite](newman/all.html) · [Workbook](../cases/test-cases.xlsx) · [Báo cáo thực thi](execution.md)

### API-A · Login

35 case bao phủ phân lớp thông tin đăng nhập, các biên của bộ đếm và khóa tài khoản, trạng thái sau một chuỗi đăng nhập và cấu trúc phản hồi. Rà kỹ thuật ghi 28 VALID, 7 INCOMPLETE. Với case thiếu mã lỗi có căn cứ, assertion dựa trên hành vi quan sát được và yêu cầu FR-02. Vẫn còn một mục bị chặn cần fixture phù hợp. Các kết quả Fail tập trung ở thời điểm khóa và thời hạn khóa. [Các case và ma trận](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-generated.md) · [Audit Login](../audit/AI-A-review.md) · [Newman Login](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-A.html) · [Issue #243](https://github.com/Taylor3691/eshop-sut/issues/243)

### API-B · Checkout và các luồng FR-10

35 case bao phủ dữ liệu giỏ, địa chỉ, tổng tiền, điều kiện đăng nhập và trạng thái trước/sau checkout. Rà kỹ thuật ghi 17 VALID, 17 INCOMPLETE, 1 INVALID. `TC-CHECKOUT-035` quan sát lịch sử đơn theo FR-11, nên được giữ làm hậu kiểm bổ trợ và bài kiểm thử schema Checkout vẫn cần hợp đồng phản hồi từ §4.3. Suite kỹ thuật dùng kết quả đơn và giỏ làm hậu điều kiện. Triage xác nhận bất nhất ở tổng tiền, giỏ sau checkout và quy tắc hủy trong FR-10. [Các case](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-generated.md) · [Audit Checkout](../audit/AI-B-review.md) · [12 luồng FR-10](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-fr10-flows.md) · [Newman Checkout](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-B.html) · [Issues #239](https://github.com/Taylor3691/eshop-sut/issues/239), [#240](https://github.com/Taylor3691/eshop-sut/issues/240), [#259](https://github.com/Taylor3691/eshop-sut/issues/259)

### API-C · Import Products

37 case bao phủ quyền Admin, dạng dữ liệu lô, giá, dữ liệu nhiều dòng và hậu kiểm catalog. Rà kỹ thuật ghi 25 VALID, 12 INCOMPLETE. Với lô lỗi, bài kiểm thử đối chiếu catalog trước và sau theo FR-16 để kiểm tra tính nguyên tử. Các trường hợp phụ thuộc vào báo cáo nhập vẫn cần đường truy cập được xác nhận. Triage xác nhận ba lỗi về kiểm tra giá, ghi một phần lô và xử lý dòng sai cấu trúc. [Các case](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-generated.md) · [Audit Import](../audit/AI-C-review.md) · [Newman Import](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-C.html) · [Issues #61](https://github.com/Taylor3691/eshop-sut/issues/61), [#63](https://github.com/Taylor3691/eshop-sut/issues/63), [#260](https://github.com/Taylor3691/eshop-sut/issues/260)

## 3. Công cụ thực thi và bằng chứng

Lần chạy local dùng bản backend tham chiếu `13e4a5c`, bản sao SQLite và các tài khoản/dữ liệu thử tách riêng. Newman xác minh 1.190/1.190 request qua bốn lần chạy mang đúng một `X-Student-Id`. Hostname của cả bốn lần là `127.0.0.1:3000`. Ảnh Chrome DevTools ghi lại đoạn console Newman của lần toàn suite, hiển thị hai request cùng header và HTTP 200. Ảnh gốc chứa MSSV được đính kèm trong thư mục bằng chứng. [Ảnh console Newman](../evidence/header/newman-console.private.jpg) [Bảng số liệu và bằng chứng](execution.md#bằng-chứng-header) · [JSON Newman](newman/results.json)

Các tính năng dùng thực tế gồm collection Postman v2.1 chia thư mục theo API và case, collection variables, environment, pre-request script gắn header, `pm.test` để kiểm tra phản hồi và hậu điều kiện, `pm.execution.setNextRequest` cho chuỗi có trạng thái và Newman CLI với báo cáo JSON/HTML. Dữ liệu case nằm trong collection, dùng environment mẫu để cấu hình lần chạy. HTML htmlextra dùng chế độ bỏ dữ liệu nhạy cảm. [Collection](../postman/eshop.postman_collection.json) · [Environment mẫu](../postman/eshop.postman_environment.json) · [Tính năng và cách chạy](execution.md#tính-năng-postman-đã-dùng)

Triage đọc 37 kết quả Fail và nhóm theo hành vi, đối chiếu yêu cầu, kiểm tra dữ liệu sau giao dịch và tra các issue hiện hữu. Bảy lỗi được nối với bảy issue và ảnh bằng chứng. Hai issue mới là #259 và #260. [Báo cáo Markdown và chỉ mục ảnh](bugs.md)

## 4. CI/CD

Workflow GitHub Actions cài backend theo lockfile trên Ubuntu, chuẩn bị SQLite và dữ liệu thử, chạy Newman, xác minh header theo request rồi tải artifact cả khi assertion thất bại. Lần CI trên SUT gốc khớp trạng thái 119 ID với lần local. Lần CI gốc dùng mã thử nhận diện của workflow. Hai run demo dùng nhận diện sinh viên qua secret tạm và đều kiểm tra được 669/669 request. [Workflow](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/.github/workflows/api-tests.yml) · [Runner](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/postman/run_ci.py) · [Báo cáo CI/CD](ci-cd.md)

| Run | Commit | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| SUT gốc | `42bb606` | 72 Pass, 37 Fail | [Run 47602434597](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597) · [Ảnh](../evidence/ci/github-actions-47602434597.png) |
| Baseline demo | `5c4335b` | 111 Pass, 0 Fail | [Run 47604618969](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) · [Ảnh](../evidence/ci/demo-green.png) |
| Demo hồi quy | `31e3a1f` | 110 Pass, 1 Fail | [Run 47604656074](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074) · [Ảnh](../evidence/ci/demo-red.png) |

Hai run demo gửi 100 case API và 11 luồng FR-10. `TC-CHECKOUT-005` là ID duy nhất đổi verdict giữa hai run vì kiểm tra địa chỉ tiếng Việt sau khi lưu đơn. Sáu Blocked và hai Not Run ở ngoài collection thực thi. [Kết quả demo xanh](../evidence/ci/demo-green-results.json) · [Kết quả demo đỏ](../evidence/ci/demo-red-results.json)

## 5. Generator và demo

Agent Skill nhận đặc tả API, endpoint, yêu cầu nghiệp vụ và số case mục tiêu. Codex trích hợp đồng, lập kế hoạch coverage và sinh case có nguồn oracle. Helper Python kiểm tra định dạng, ID và mục tiêu coverage, rồi chuyển JSON thành Markdown. Quy trình ghi câu hỏi mở khi đặc tả chưa đủ để xác định kỳ vọng. Lượt demo ban đầu sinh 11 case Login. Video demo trình bày thao tác xuất 8 case sang Markdown. Pseudocode và sơ đồ do Codex soạn mô tả quy trình. [Agent Skill](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/SKILL.md) · [Pseudocode](../generator/pseudocode.md) · [Sơ đồ Mermaid](../generator/diagram-ai-reference.mmd) · [Video demo](https://youtu.be/Bbkeu_LAoBE)

## 6. Truy vết kết quả

- Hồ sơ phạm vi ghi căn cứ chọn ba API và vai trò bổ trợ của FR-10. [Phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md)
- `TC-CHECKOUT-035` minh họa cách phát hiện khoảng trống kiểm thử schema khi dùng dữ liệu từ endpoint lịch sử. [Rà kỹ thuật Checkout](../audit/AI-B-review.md)
- Kết quả chạy và báo cáo lỗi liên kết test case, assertion và issue theo ID. [Báo cáo lỗi](bugs.md) · [Báo cáo thực thi](execution.md)
- Báo cáo CI ghi các run mẫu. Pseudocode mô tả các bước xác minh coverage, oracle và ID. [CI/CD](ci-cd.md) · [Pseudocode](../generator/pseudocode.md)

Repo công khai chứa collection, scripts và báo cáo chạy trên nhánh `hw6/phuc`. Git log ghi lại các commit thực tế. README tổng hợp số liệu và điểm do sinh viên cung cấp. [Repo GitHub](https://github.com/Taylor3691/eshop-sut) · [Hồ sơ HW06 trên GitHub](https://github.com/Taylor3691/eshop-sut/tree/hw6/phuc/HW6/hw06-work) · [Git log](../git-commit-log.txt) · [README HW06](../README.md) · [Đối chiếu §14](../README.md#đối-chiếu-yêu-cầu-nộp-bài)

Tài liệu sử dụng gồm đề HW06, AI-02, slides quản lý test case và bug của môn học, đặc tả EShop, và ISTQB CTFL v4.0.1 §4.2 về kỹ thuật hộp đen và §5.5 về quản lý lỗi. [Đề HW06](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf) · [AI-02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/%5BAI-02%5D%20-%20FIT%40HCMUS%20-%20AI%20Audit%20Report_En.docx.pdf) · [Slide test case](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/03%20-%20github_testcase_management.pptx.pdf) · [Slide bug](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/03%20-%20github_bug_management.pptx.pdf) · [ISTQB CTFL](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)

## Phụ lục A · AI Audit Report

**Hồ sơ theo §9, tham chiếu mẫu AI-02 · 06/12/2026**

### 1. Thông tin và khai báo sử dụng AI

| Mục | Giá trị |
| --- | --- |
| Bài tập | HW06-AI · API Testing |
| Môn | Kiểm thử phần mềm |
| Lớp | CQ2023/31 |
| Họ tên | Nguyễn Hữu Phúc |
| MSSV | 23120157 |
| AI đã dùng | Có. OpenAI Codex và Agent Skill `eshop-api-test-generator` chạy trong Codex. |
| Công cụ kiểm thử | Postman collection v2.1, Newman và htmlextra. |
| Công cụ hỗ trợ | Git, GitHub CLI/Actions, PowerShell, Node.js, Python, Artifact Tool, PyMuPDF, Chrome, OBS Studio, FFmpeg và computer-use theo từng nhật ký. Step 08 dùng thêm openpyxl, Markdown-It và Chrome để đối chiếu, xuất PDF. |

> I use AI tools for the following tasks,

- Đề xuất và rà phạm vi ba API. Đọc hợp đồng, lập ma trận coverage và sinh các case AI.
- Rà kỹ thuật case và oracle, đề xuất bản sửa, soạn 15 case mở rộng và chuẩn bị workbook.
- Tạo collection, scripts, workflow, hỗ trợ thực thi và tổng hợp từ kết quả Newman thật, đối chiếu bug và issue.
- Làm Agent Skill, soạn pseudocode kỹ thuật, hỗ trợ ghi demo và chuẩn bị báo cáo, AI Critique, hồ sơ audit.

[Đề §8–11](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf) · [Mẫu AI-02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/%5BAI-02%5D%20-%20FIT%40HCMUS%20-%20AI%20Audit%20Report_En.docx.pdf)

### 2. Nhật ký tương tác có nguồn

Múi giờ ICT (UTC+07:00). Dấu ngoặc kép trích lời có trong nhật ký. Các lượt kỹ thuật Contract, Domain, State, Security, Schema và Coverage ghi theo khung giờ của phiên tương ứng. Nếu nhật ký chỉ có ngày hoặc tóm tắt, bảng giữ mức chi tiết đó. Cột đầu ra dẫn đến tài liệu thực tế hoặc bản thô đã lưu. [Thư mục nhật ký](../audit/interactions/)

| Nhật ký và thời điểm | Prompt đã lưu | Đầu ra và bằng chứng |
| --- | --- | --- |
| [01 · Đề xuất](../audit/interactions/2026-12-04-step-01-codex.md#1-đề-xuất-bộ-ba-api), chưa lưu giờ riêng | “chọn 3 API ngoài những API sau để không bị trùng” cùng hai bộ ba trong nhật ký. | Đề xuất Login, Checkout và Import Products. |
| [01 · Pool C](../audit/interactions/2026-12-04-step-01-codex.md#2-kiểm-tra-phương-án-pool-c-cho-web-khách-hàng), chưa lưu giờ riêng | “pool C hãy chọn api khác, tôi không muốn chọn của admin, hãy chọn của web” | Đề xuất phương án Categories và ghi nhận giao diện thực tế gọi endpoint. |
| [01 · Chốt phạm vi](../audit/interactions/2026-12-04-step-01-codex.md#3-chốt-lựa-chọn-và-thực-hiện-prompt-01), 04/12 10:01–10:03 | Chỉ định ba endpoint rồi yêu cầu “chọn 3 API này, bắt đầu thực hiện prompt 01-scope.md”. | [Phạm vi](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) với ba API đã chốt, FR/SEC và mục cần làm rõ. |
| [02 · Contract A](../audit/interactions/2026-12-04-step-02-api-a-contract.md), 04/12 10:44 | “thực hiện prompt 02, sau mỗi step thực hiện checklist và commit” | [Hợp đồng Login](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-generated.md), câu hỏi mở và ma trận. |
| [07 · Agent Skill](../audit/interactions/2026-12-05-step-07-agent-skill.md), 05/12 08:54–08:57 | “tạo agent skill cho HW6” và yêu cầu §7 được nhắc trong nhật ký. | [Skill](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/SKILL.md), [pseudocode](../generator/pseudocode.md), [bộ demo 11 case](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/demo/api-a-cases.md). |
| [01 · Rà lại](../audit/interactions/2026-12-05-step-01-scope-review.md), 05/12 09:27–09:29 | “thực hiện prompt 01-scope, kiểm tra những phần đã thực hiện và thực hiện những phần chưa thực hiện, checklist đầy đủ” | [Phạm vi cập nhật](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/scope.md) và [checklist](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/checklist.md). |
| [02 · Sinh A](../audit/interactions/2026-12-05-step-02-api-a-generation.md), 05/12 16:51–16:54 | “thực hiện prompt 02-ai-generation” | [35 case JSON](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-A-cases.json), [coverage](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-coverage.md). |
| [02 · Sinh B](../audit/interactions/2026-12-05-step-02-api-b-generation.md), 05/12 16:57–16:58 | “thực hiện prompt 02-ai-generation” | [35 case JSON](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-B-cases.json), [coverage](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-coverage.md). |
| [02 · Sinh C](../audit/interactions/2026-12-05-step-02-api-c-generation.md), 05/12 16:59–17:00 | “thực hiện prompt 02-ai-generation” | [37 case JSON](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/raw/AI-C-cases.json), [coverage](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-coverage.md). |
| [02 · Bố cục](../audit/interactions/2026-12-05-step-02-case-layout.md), 05/12 17:18–17:21 | “tại sao test case không được trình bày theo template mẫu” | [Template](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/test-case-template.md) và 107 tệp Markdown truy vết về ID nguồn. |
| [03 · Audit](../audit/interactions/2026-12-05-step-03-audit-extension.md), 05/12 17:28–17:37 | “thực hiện prompt 03” | [Audit A](../audit/AI-A-review.md), [B](../audit/AI-B-review.md), [C](../audit/AI-C-review.md) và [Excel](../cases/test-cases.xlsx). |
| [03 · Bổ sung](../audit/interactions/2026-12-05-step-03-ai-supplement.md), 05/12 21:28–21:31 | “hãy thực hiện thay tôi phần này” | [15 case AI](../cases/ai-extension-review.md), 5 theo mỗi API và đều Not Run. |
| [04 · Execution](../audit/interactions/2026-12-05-step-04-execution.md), 05/12, Newman 21:51:08–21:56:23 | “thực hiện prompt 04” | [Collection](../postman/eshop.postman_collection.json), [HTML](newman/all.html), [JSON](newman/results.json) và kết quả vào workbook. |
| [05 · Bug](../audit/interactions/2026-12-06-step-05-bug-reporting.md), 06/12 | “thực hiện prompt 05, lưu ý đọc file docs/03_github_bug_management để tạo github issue theo đúng template” | [Báo cáo 7 bug](bugs.md), liên kết issue và chỉ mục ảnh. |
| [06 · CI/CD](../audit/interactions/2026-12-06-step-06-ci-cd.md), 06/12 | “thực hiện prompt 06” | [CI/CD](ci-cd.md) với run SUT gốc và kết quả có thể truy vết theo ID. |
| [06 · Hai run mẫu](../audit/interactions/2026-12-06-step-06-ci-demo.md), 06/12 | “thực hiện các yêu cầu còn lại của prompt 06” | Run [111 Pass](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) và [110 Pass, 1 Fail](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074). |
| [07 · Video](../audit/interactions/2026-12-06-step-07-video-demo.md), 06/12 | “thực hiện prompt 07, hãy sử dụng computer use để thực hiện quay video demo, tương tác chậm rãi cho giống với người thật” | OBS ghi màn hình demo và thao tác xuất [8 case Markdown](../generator/demo/video-login-cases.md). |
| [07 · Đăng video](../audit/interactions/2026-12-06-step-07-video-demo.md#đăng-video-lên-youtube), 06/12 | Nhật ký tóm tắt yêu cầu tải MP4 lên YouTube ở chế độ Không công khai. | [Video YouTube](https://youtu.be/Bbkeu_LAoBE) và [README demo](../generator/demo/README.md). |
| [08 · Tạo thư mục](../audit/interactions/2026-12-06-step-08-submission.md#lượt-tạo-thư-mục), 06/12, chưa lưu giờ riêng | Yêu cầu chỉ tạo thư mục theo MSSV và Grade 100. | Tạo thư mục đúng mẫu và xác minh thư mục rỗng ở cuối lượt. |
| [08 · Báo cáo](../audit/interactions/2026-12-06-step-08-submission.md#lượt-hoàn-thiện-hồ-sơ), 06/12 từ 16:57 | “thực hiện prompt 08, lưu ý không thực hiện đóng zip và nộp bài, thực hiện các phần còn lại” | Báo cáo chính, AI Audit, [AI Critique](ai-critique.md), [README](../README.md), [Git log](../git-commit-log.txt), [đối chiếu §14](../README.md#đối-chiếu-yêu-cầu-nộp-bài) và checklist. |
| [Chuẩn bị thư mục §14](../audit/interactions/2026-12-06-submission-folder-review.md), 06/12 từ 17:13 | Đọc đề và tập hợp các tệp nộp bài. Nguyên văn trong nhật ký. | [README và đối chiếu §14](../README.md#đối-chiếu-yêu-cầu-nộp-bài) dẫn tới hồ sơ cục bộ và bằng chứng. |
| [Đối chiếu hồ sơ](../audit/interactions/2026-12-06-submission-folder-review.md#đối-chiếu-workbook-và-khai-báo), 06/12 từ 20:32 | Rà các phần hồ sơ liên quan đến công việc của sinh viên. Nguyên văn trong nhật ký. | Đối chiếu 107 bản rà kỹ thuật và 15 case AI, cập nhật [bảng tự chấm](../README.md#bảng-tự-chấm-15). |
| [Soạn tài liệu bổ sung](../audit/interactions/2026-12-06-submission-folder-review.md#soạn-tài-liệu-bổ-sung), 06/12 từ 22:07 | “hãy thực hiện những yêu cầu đó thay cho sinh viên” | [15 case AI](../cases/ai-extension-review.md), [sơ đồ tham khảo](../generator/diagram-ai-reference.mmd) và biên tập [AI Critique](ai-critique.md). |
| [Biên tập hồ sơ nộp bài](../audit/interactions/2026-12-06-submission-folder-review.md#biên-tập-hồ-sơ-nộp-bài), 06/12 từ 22:47 | Cập nhật họ tên, MSSV và biên tập văn bản trong thư mục nộp bài. | [README](../README.md) và các báo cáo Markdown/PDF đã đồng bộ thông tin sinh viên và nguồn gốc tài liệu. |

### 3. Artifact, verdict, căn cứ và chỉnh sửa

Ba báo cáo rà kỹ thuật ghi verdict, oracle, lý do và bản sửa đề xuất theo ID. Mỗi ID trỏ về test case Markdown gốc. Workbook ghi các verdict do Codex đề xuất. [Excel](../cases/test-cases.xlsx) · [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)

| Artifact / nguồn | Kết quả rà | Căn cứ | Ghi nhận |
| --- | --- | --- | --- |
| `TC-LOGIN-020` · [Audit A](../audit/AI-A-review.md) | VALID | ISTQB §4.2.2 về giá trị biên. FR-02 quy định ngưỡng khóa sau các lần sai liên tiếp. | Giữ thiết kế hai lần sai với fixture tài khoản có bộ đếm ban đầu bằng 0. |
| `TC-CHECKOUT-035` · [Audit B](../audit/AI-B-review.md) | INVALID | ISTQB §1.4.4 về truy vết. FR-11 và §4.4 mô tả lịch sử đơn. §4.3 chưa đưa schema phản hồi Checkout. | **Chuyển thành hậu kiểm FR-11**, ghi coverage schema Checkout còn mở. |
| `TC-IMPORT-PRODUCTS-013` · [Audit C](../audit/AI-C-review.md) | VALID | ISTQB §4.2.1 về phân lớp tương đương. API spec §6.3 và FR-16 đặt điều kiện về giá và nhất quán dữ liệu. | Giữ hậu kiểm độc lập qua snapshot catalog. |
| Collection, runner và workflow · [Thực thi](execution.md) · [CI/CD](ci-cd.md) | Rà bằng lần chạy thực | Lần chạy xác minh host, nhận diện, số case và hậu điều kiện bằng Newman. | Workbook ghi case bị chặn, thiếu oracle hoặc chưa vào collection. |
| Generator và pseudocode · [Demo](../generator/demo/README.md) | Rà kỹ thuật | Đầu vào, nhánh oracle và kiểm tra coverage đối chiếu với pseudocode. | [Sơ đồ Mermaid do Codex soạn](../generator/diagram-ai-reference.mmd) mô tả quy trình generator. |
| [AI Critique](ai-critique.md) | Đối chiếu bằng chứng | Đặc tả §4.3, FR-08, FR-11 và kết quả Newman. | Đoạn phân tích 245 từ do Codex biên tập từ hai case Checkout. |

### 4. Thống kê audit kỹ thuật

| Phạm vi | Số case | VALID | INCOMPLETE | INVALID |
| --- | ---: | ---: | ---: | ---: |
| API-A | 35 | 28 | 7 | 0 |
| API-B | 35 | 17 | 17 | 1 |
| API-C | 37 | 25 | 12 | 0 |
| Tổng | 107 | 70 | 36 | 1 |
| Tỷ lệ trên 107 case | 100% | 65,42% | 33,64% | 0,93% |

Mẫu số là 107 case AI chính có verdict kỹ thuật. Tổng tỷ lệ chênh 0,01 điểm phần trăm do làm tròn. 15 case AI bổ sung và 12 luồng FR-10 nằm ngoài mẫu số này. [Audit A](../audit/AI-A-review.md) · [Audit B](../audit/AI-B-review.md) · [Audit C](../audit/AI-C-review.md) · [Excel Summary](../cases/test-cases.xlsx)

### 5. Kết luận theo mẫu AI-02

AI hỗ trợ tốt việc phân nhóm dữ liệu, ghi ID ổn định và lập ma trận theo ba API. Nhờ vậy, người rà có thể tìm nhanh case liên quan đến yêu cầu. Điểm yếu xuất hiện khi hợp đồng thiếu chi tiết hoặc khi cần xác nhận tác động sau request. Case schema Checkout cho thấy một mục trong ma trận có thể được đánh dấu dù phép đo chưa quan sát đúng phản hồi. Cách dùng phù hợp là yêu cầu AI nêu nguồn oracle cho từng expected, ghi câu hỏi mở và giữ liên kết đến kết quả chạy. Người kiểm thử cần quyết định phạm vi, rà lại các giả định, bổ sung case của mình và kiểm tra bằng chứng trước khi chốt.

### 6. Khai báo sử dụng AI

Nguyễn Hữu Phúc chọn ba API và cung cấp MSSV cho bằng chứng chạy. OpenAI Codex sinh 107 case, thực hiện rà kỹ thuật và đề xuất bản sửa. Codex cũng soạn 15 case bổ sung, pseudocode, sơ đồ Mermaid và AI Critique, đồng thời hỗ trợ scripts, workflow, generator và biên tập báo cáo. Workbook ghi 0 verdict và 0 case bổ sung có nguồn sinh viên. Header, hostname, ảnh console và kết quả Newman được lấy từ lần chạy thực tế. [Workbook](../cases/test-cases.xlsx) · [Bằng chứng thực thi](execution.md) · [Phụ lục A](main-report.md#phụ-lục-a--ai-audit-report)
