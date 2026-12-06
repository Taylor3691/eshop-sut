# Checklist thực hiện HW06-AI

Cập nhật ngày 06/12/2026 trên nhánh `hw6/phuc`. Đánh dấu từng mục khi có tệp, commit, kết quả chạy hoặc xác nhận tương ứng. [Đề HW06](<../2026.HW06.API Testing_En.pdf>) · [Lộ trình](../hw06-guide/ROADMAP.md)

Agent tiếp tục phần độc lập khi một mục thiếu bằng chứng, cập nhật checklist và commit sau mỗi công đoạn. [Prompt chạy toàn bộ](../hw06-guide/prompts/00-run-all.md)

| API | Pool | Yêu cầu | Endpoint |
| --- | --- | --- | --- |
| API-A | A | FR-02 · Đăng nhập và khóa tài khoản | `POST /api/login` |
| API-B | B | FR-08 · Checkout | `POST /api/checkout` |
| API-C | C | FR-16 · Import sản phẩm | `POST /api/admin/import-products` |

## 01. Chốt phạm vi và thiết lập hồ sơ

- [x] Đọc đề và rà tài liệu quản lý test case, bug report hiện có trong workspace. [Nhật ký rà soát](audit/interactions/2026-12-05-step-01-scope-review.md)
- [x] Xác nhận đúng một API backend mỗi Pool A/B/C, đối chiếu method/path với API spec và khai báo route của SUT. [Phạm vi](scope.md)
- [x] Đối chiếu với hai bộ lựa chọn đã biết và kiểm tra bộ có thể đối chiếu từ ref Git cục bộ. Không phát hiện trùng trong các lựa chọn này. [Kết quả đối chiếu](scope.md#đối-chiếu-lựa-chọn-api)
- [x] Ghi FR/SEC, actor, đầu vào, nguồn oracle, lý do chọn và các điểm hợp đồng cần làm rõ. [Phạm vi](scope.md)
- [x] Ghi coverage dự kiến, luồng FR-10 và quy tắc hủy. Ghi riêng endpoint setup và kiểm tra hậu điều kiện. [Phạm vi](scope.md)
- [x] Xác minh bản SUT tham chiếu và Node.js/npm trên máy. Ghi môi trường dự kiến, dữ liệu thử riêng, Postman + Newman và header `X-Student-Id`. [Phạm vi](scope.md)
- [x] Lưu các lượt tương tác AI có thật, gồm phần thiết lập và rà lại phạm vi. [Nhật ký thiết lập](audit/interactions/2026-12-04-step-01-codex.md) · [Nhật ký rà soát](audit/interactions/2026-12-05-step-01-scope-review.md)
- [x] Lưu hồ sơ thiết lập trong repo `eshop-sut`, nhánh `hw6/phuc` tách từ `main`. Commit thiết lập `9484b2f`.
- [ ] Có xác nhận sinh viên đã đọc lại bài giảng API testing theo đề §6.
- [ ] Đối chiếu với cả nhóm khi có danh sách đầy đủ các bộ ba đã chọn.
- [ ] Ghi thời điểm nộp từ trang bài tập HW06 sau khi truy cập được. [Moodle FIT-HCMUS](https://courses.fit.hcmus.edu.vn/login/index.php)

## 02. Sinh test case bằng AI · §6.1

- [x] API-A · Hoàn thành lượt Contract cho `POST /api/login`, lưu đầu ra và nhật ký. [Hợp đồng](cases/AI-A-generated.md) · [Coverage](cases/AI-A-coverage.md) · [Nhật ký](audit/interactions/2026-12-04-step-02-api-a-contract.md)
- [x] API-A · Đối chiếu Contract với API spec và FR-02 rồi thực hiện Domain. Ghi các điểm chưa đủ oracle.

- [x] API-A đạt **35 case AI**. [Bộ case](cases/AI-A-generated.md) · [Coverage](cases/AI-A-coverage.md) · [Nhật ký](audit/interactions/2026-12-05-step-02-api-a-generation.md)
- [x] API-B đạt **35 case AI**. [Bộ case](cases/AI-B-generated.md) · [Coverage](cases/AI-B-coverage.md) · [Nhật ký](audit/interactions/2026-12-05-step-02-api-b-generation.md)
- [x] API-C đạt **37 case AI**. [Bộ case](cases/AI-C-generated.md) · [Coverage](cases/AI-C-coverage.md) · [Nhật ký](audit/interactions/2026-12-05-step-02-api-c-generation.md)
- [x] Dẫn AI qua từng kỹ thuật. Lập ma trận cho phân lớp đầu vào và biên, chuyển trạng thái, bảo mật và schema response. Liên kết case với FR/SEC và oracle, ghi rõ các điểm đặc tả còn mơ hồ.
- [x] Lưu bản AI sinh ban đầu và nhật ký từng lượt. Truy vết theo ID case và tạo commit generate cho từng API sau khi rà soát.

- [x] Ghi luồng FR-10 với ID riêng ngoài số case checkout. [Luồng và quy tắc hủy](cases/AI-B-fr10-flows.md)
- [x] Xuất 107 tệp Markdown theo mẫu HW06, giữ ID nguồn trong mỗi case và nối từ mục lục từng API. [Mẫu](cases/test-case-template.md) · [Login](cases/AI-A-generated.md#test-case) · [Checkout](cases/AI-B-generated.md#test-case) · [Import Products](cases/AI-C-generated.md#test-case)

## 03. Audit, bổ sung và lập Excel · §6.2–3

- [x] Chuẩn bị mẫu test case Markdown theo tài liệu quản lý test case trên GitHub, có trường phù hợp cho cả ba API. [Mẫu test case](cases/test-case-template.md)
- [x] Rà sơ bộ API-A bằng AI cho 35 case, có verdict, oracle, nhận định và sửa đề xuất. [Audit A](audit/AI-A-review.md)
- [x] Rà sơ bộ API-B bằng AI cho 35 case, đối chiếu FR-08 và các luồng FR-10 bổ trợ. [Audit B](audit/AI-B-review.md)
- [x] Rà sơ bộ API-C bằng AI cho 37 case, đối chiếu FR-12 và FR-16. [Audit C](audit/AI-C-review.md)
- [x] Chuẩn bị hồ sơ nhận case tự viết, ghi số thực có 0/5 cho từng API. [API-A](cases/AI-A-human-extension.md) · [API-B](cases/AI-B-human-extension.md) · [API-C](cases/AI-C-human-extension.md)
- [x] Tạo Excel nháp kỹ thuật với 107 case, 12 luồng FR-10 riêng, 101 case sẵn sàng chuẩn bị chạy và các ô nhập audit, actual, evidence, issue. [Workbook](cases/test-cases.xlsx)
- [x] Lưu công đoạn rà sơ bộ và chuẩn bị hồ sơ mở rộng bằng commit riêng theo API. [Nhật ký](audit/interactions/2026-12-05-step-03-audit-extension.md)
- [x] Chuẩn bị bảng làm việc cho audit chính thức và câu hỏi tìm khoảng trống theo từng API. [Hướng dẫn rà](audit/step-03-review-guide.md)
- [x] Soạn 15 case nháp do AI bổ sung, đối chiếu với bộ gốc và lưu riêng theo nguồn. [Mục lục case AI bổ sung](cases/AI-supplement.md)
- [ ] Nhập audit chính thức của sinh viên cho API-A, gồm verdict, lý do và bản sửa với case sai hoặc thiếu.
- [ ] Nhập audit chính thức của sinh viên cho API-B, gồm verdict, lý do và bản sửa với case sai hoặc thiếu.
- [ ] Nhập audit chính thức của sinh viên cho API-C, gồm verdict, lý do và bản sửa với case sai hoặc thiếu.
- [ ] Sinh viên tự viết ít nhất 5 case API-A mà AI bỏ sót và giải thích lý do từng case.
- [ ] Sinh viên tự viết ít nhất 5 case API-B mà AI bỏ sót và giải thích lý do từng case.
- [ ] Sinh viên tự viết ít nhất 5 case API-C mà AI bỏ sót và giải thích lý do từng case.
- [ ] Chốt suite chính thức và đồng bộ Excel sau khi có audit và phần mở rộng do sinh viên thực hiện.

## 04. Thực thi Postman và Newman · §6.4, §8, §11

- [x] Dựng backend và SQLite thử nghiệm riêng, kiểm tra `baseUrl` và ghi cách chạy lại. [Báo cáo thực thi](reports/execution.md)
- [x] Tạo collection Postman từ workbook nháp sau rà sơ bộ. Xác minh MSSV thực qua `X-Student-Id` trên 1.190/1.190 request, kể cả setup và request phụ. [Collection](postman/eshop.postman_collection.json) · [Environment mẫu](postman/eshop.postman_environment.json)
- [x] Chạy API-A và các chuỗi khóa tài khoản. Kết quả 30 Pass, 4 Fail, 1 Blocked. Commit `1690dcd`. [HTML API-A](reports/newman/API-A.html)
- [x] Chạy API-B và đối chiếu giỏ hàng, đơn hàng. Kết quả 13 Pass, 18 Fail, 3 Blocked, 1 Not Run. Commit `6234b9f`. [HTML API-B](reports/newman/API-B.html)
- [x] Chạy API-C và đối chiếu quyền, kết quả nhập và dữ liệu trước/sau. Kết quả 19 Pass, 14 Fail, 3 Blocked, 1 Not Run. Commit `8666a3a`. [HTML API-C](reports/newman/API-C.html)
- [x] Chạy toàn suite, gồm FR-10. Xác minh địa chỉ `127.0.0.1:3000`, lưu HTML từng API, toàn suite và commit thực thi theo từng API. [HTML toàn suite](reports/newman/all.html) · [Kết quả theo ID](reports/newman/results.json)
- [x] Cập nhật actual, trạng thái, liên kết bằng chứng và số liệu tổng hợp trong Excel cho đủ 107 case API và 12 luồng FR-10. [Workbook](cases/test-cases.xlsx)
- [x] Ghi lệnh chạy, tính năng Postman đã dùng, kết quả và nhật ký tương tác AI. [Báo cáo](reports/execution.md) · [Nhật ký](audit/interactions/2026-12-05-step-04-execution.md)
- [x] Chụp Chrome DevTools Console hiển thị nguyên văn stdout Newman của `TC-LOGIN-001` từ lần chạy toàn bộ. Ảnh cho thấy header ở cả request đăng ký thử và request đăng nhập. [Bằng chứng header](reports/execution.md#bằng-chứng-header)

## 05. Báo cáo lỗi · §6.5

- [x] Đối chiếu 37 case Fail và rà lý do 8 Blocked, 2 Not Run theo oracle, request thực và hậu kiểm. [Triage](reports/bugs.md)
- [x] Ghi 7 lỗi SUT đã xác nhận theo mã bug, nguồn case, steps, expected/actual và bằng chứng. Ghi rõ chưa có case do sinh viên tự viết trong lần chạy. [Báo cáo bug](reports/bugs.md)
- [x] Đối chiếu issue mở và đóng để tránh trùng. Tạo 2 issue mới theo mẫu trong tài liệu, đính kèm ảnh Newman, liên kết lại 5 issue hiện hữu và lưu ảnh của cả 7 trang issue. [Ảnh bằng chứng](evidence/issues/)
- [x] Đối chiếu 7 mã bug và URL giữa Excel, báo cáo và GitHub. Lưu commit Step 05. [Workbook](cases/test-cases.xlsx) · [Nhật ký](audit/interactions/2026-12-06-step-05-bug-reporting.md)

## 06. Tích hợp CI/CD · §6

- [x] Tạo workflow và chạy toàn bộ collection trên GitHub Actions. Xác minh 659/659 request dùng mã thử trên GitHub và MSSV thật trong run local. [Báo cáo CI/CD](reports/ci-cd.md)
- [x] Xác minh commit, run, ảnh và artifact đã upload dù Newman trả mã lỗi. [Run GitHub](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597) · [Ảnh](evidence/ci/github-actions-47602434597.png)
- [x] Hai run trên nhánh demo dùng secret MSSV được cho phép. Đối chiếu header trên 669/669 request mỗi run và xóa secret tạm sau xác minh. [Báo cáo CI/CD](reports/ci-cd.md#hai-run-mẫu-theo-đề)
- [x] Lưu commit `5c4335b` và run mẫu có cả 111 case trong collection Pass. [Run Pass](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) · [Ảnh](evidence/ci/demo-green.png)
- [x] Lưu commit `31e3a1f` và run mẫu có đúng một case Fail là `TC-CHECKOUT-005`. Bổ sung ảnh, HTML, log và kết quả của cả hai run vào báo cáo. [Run 1 Fail](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074) · [Ảnh](evidence/ci/demo-red.png)

## 07. Thiết kế AI test generator · §7, §11

- [ ] Sinh viên quyết định thiết kế generator nhận API spec và tự động tạo test case, có bước kiểm tra coverage và xử lý điểm mơ hồ.
- [ ] Nộp sơ đồ do sinh viên tự vẽ dạng PNG hoặc Mermaid và pseudocode `.md` hoặc `.py` khớp sơ đồ. Lưu commit thiết kế.
- [x] Triển khai Agent Skill tái sử dụng và kiểm tra với demo 11 case cho `POST /api/login`. [Skill](generator/agent-skill/eshop-api-test-generator/SKILL.md) · [Demo](generator/demo/api-a-cases.md) · [Nhật ký](audit/interactions/2026-12-05-step-07-agent-skill.md)
- [x] Có bản nháp pseudocode của triển khai để đối chiếu khi có sơ đồ. [Pseudocode](generator/pseudocode.md)
- [x] Quay bằng OBS và computer-use, xác minh 8 case `POST /api/login` rồi xuất Markdown ngay trong demo. Lưu video MP4 cục bộ theo lựa chọn của người dùng. [Demo và đầu ra](generator/demo/README.md)
- [x] Đăng video demo lên YouTube ở chế độ **Không công khai** và ghi link vào tài liệu demo. [Video YouTube](https://youtu.be/Bbkeu_LAoBE)

## 08. Audit AI, đóng gói và nộp bài · §9–17

- [x] Tạo AI Audit Report có khai báo §9, prompt và đầu ra theo nhật ký, rồi xuất cả Markdown và PDF. Ghi các lượt chỉ có ngày hoặc tóm tắt. [Markdown](audit/ai-audit-report.md) · [PDF](audit/ai-audit-report.pdf)
- [ ] Bổ sung các giờ hoặc prompt gốc còn thiếu nếu tìm lại được. Sinh viên điền thông tin, disclosure và chữ ký với nội dung đã tự rà và sửa. [AI Audit Report](audit/ai-audit-report.md)
- [x] Dự thảo AI Critique một đoạn 200–300 từ dựa trên bằng chứng, xuất Markdown và PDF. [Markdown](reports/ai-critique.md) · [PDF](reports/ai-critique.pdf)
- [ ] Sinh viên sửa và xác nhận phần AI Critique cá nhân. [Bản nháp](reports/ai-critique.md)
- [x] Xuất báo cáo chính bằng Markdown và PDF, kèm phụ lục AI Audit, kết quả theo từng API và tài liệu tham khảo. [Markdown](reports/main-report.md) · [PDF](reports/main-report.pdf)
- [x] Tạo README có rubric 30/30/30/10 và số liệu đối chiếu từ Excel, Newman và bug report. Tổng tự chấm 100 theo yêu cầu đã ghi. [README](README.md)
- [ ] Sinh viên xác nhận điểm riêng từng tiêu chí rubric. [Bảng tự chấm](README.md#bảng-tự-chấm-15)
- [x] Xuất Git commit log dạng text và xác minh repo GitHub công khai có collection, scripts và báo cáo thực thi trên nhánh bài làm. [Git log](git-commit-log.txt) · [Repo](https://github.com/Taylor3691/eshop-sut)
- [x] Đối chiếu từng mục §14. Kiểm tra PDF, Excel, collection JSON, HTML Newman, ảnh hiện có, links Issues và CI. Ghi phần thiếu sơ đồ tự vẽ và các mục chờ. [Mức độ sẵn sàng](reports/submission-readiness.md)
- [ ] Đóng gói `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip` với điểm ba chữ số từ `000` đến `100`, kiểm tra ZIP và nộp Moodle. Ngoài phạm vi yêu cầu Step 08 hiện tại.
- [ ] Nếu được chọn bảo vệ, chuẩn bị giải thích phạm vi, cách sửa test case AI, bằng chứng chạy và thiết kế generator trong 5–7 phút.
