# Ma trận truy vết HW04

Ma trận ghi tiêu chí và bằng chứng dự kiến. S01 đã có bằng chứng đối chiếu tài liệu và Git theo phần trạng thái bên dưới. S07 đã có bằng chứng chạy đa trình duyệt. Video và hồ sơ nộp còn mở. Xem [mã yêu cầu và nguồn](requirements-analysis.md) và [lộ trình S01–S12](implementation-roadmap.md).

## Trạng thái thực hiện S01

Ngày 12/12/2026, [bảng nghiệm thu S01](s01-scope-baseline.md#rà-soát-nghiệm-thu-s01) lưu kết quả rà soát. Trạng thái của mỗi yêu cầu dưới đây áp dụng cho phần công việc S01.

| Yêu cầu | Đã xác minh | Phần còn mở |
| --- | --- | --- |
| R01 | FR-03/A, FR-09/B, FR-14/C khớp báo cáo HW02 tại `235938f9` và Pool A–C của đề. Sinh viên xác nhận không trùng trong nhóm. FR-14 dùng Thêm/Xem/Xóa theo README và xác nhận của sinh viên. | Đưa bảng phạm vi và nguồn HW02 vào báo cáo chính. |
| R02 | Đối chiếu yêu cầu AI-first và tài liệu tham khảo Playwright. Sinh viên xác nhận môn không có bài giảng automation để đối chiếu theo §6. | Spec, JSON và kiểm thử ở các bước sau. |
| R10 | Kiểm được mốc prompt, xác nhận sinh viên và hai bản sao đính kèm trong nhật ký AI cục bộ. | Sinh viên rà soát artifact, điền verdict/fix và hoàn thiện Appendix A. |
| R12 | Xác minh baseline, nhánh remote, repo công khai và Issues đang bật. Sinh viên xác nhận quyền đưa nhánh lên repo và đăng Issue. | Link tới bản nộp và 8 commit thay đổi test-script cần được kiểm ở các bước thực hiện. Xem tiến độ mới nhất ở bảng S07. |
| R14 | Đối chiếu quy cách ZIP và Moodle theo đề. Sinh viên xác nhận hạn nộp 12:00 trưa ngày 14/12/2026 theo giờ Việt Nam (UTC+07:00) và sẽ tự nộp. | Bằng chứng nộp phát sinh ở S12. |
| R16 | Đối chiếu Playwright và HTML reporter trong chiến lược với công cụ đề cho phép. Ghi Codex đã hỗ trợ S01. | Minh chứng năng lực Bloom-AI và khai báo đầy đủ công cụ theo thực tế ở các bước sau. |

## Trạng thái thực hiện S02

Kết quả đối chiếu kỹ thuật và lượt sinh viên tự chạy đều đã được xác minh trong [bảng nghiệm thu S02](s02-environment.md#rà-soát-nghiệm-thu-s02).

| Yêu cầu | Đã xác minh trong S02 | Phần còn mở |
| --- | --- | --- |
| R03 | JSON riêng cung cấp số sản phẩm seed, ngưỡng và tổng giỏ, số danh mục. Probe dùng assertion trạng thái UI, cấu trúc danh sách, giá trị request/HTTP và hậu điều kiện lượt dùng. | Kiểm JSON, ≥12 ca và ≥3 pattern assertion trên suite của từng FR ở các bước sau. |
| R04 | Smoke Pass trên Chromium và WebKit ở Windows, Firefox ở Ubuntu WSL. | Cần đủ chín lượt chính thức theo cặp FR × browser ở S07. |
| R05 | Đợt rà soát kỹ thuật kiểm năm HTML report, gồm bản sao Chromium. Sinh viên đã tự chạy và mở một report Chromium riêng. File gốc khớp ảnh đã gửi về MSSV, timestamp ISO, 1 Pass và attachment 5 sản phẩm demo. | Sinh viên tự thực thi các lượt chính thức ở S07. |
| F03-1, F09-1–F09-2, F14-1 | Đã thử được form bước 2, giỏ đúng ngưỡng và lượt dùng, danh sách 0/1/3. Hai lượt probe tái lập có 3 Pass và 2 Fail. Fail tại ngưỡng FR-09 có bằng chứng request, phản hồi và đối chiếu oracle. | Các probe mới xác minh điều kiện đầu. Các ca nghiệp vụ và triage chính thức theo lộ trình. |
| R10, R16 | Có nhật ký prompt S02 và rà soát, khóa phiên bản Playwright và bằng chứng thực thi cục bộ. | Sinh viên ghi verdict, sửa đổi và hoàn thiện Appendix A. |
| R12 | Hai commit ứng viên tại local `8e2f5ef5`, `8fa9254d` có diff thực trong `.spec.js`. Commit lưu trữ `44adb556` không có diff spec. | `origin/hw4/phuc` hiện có 0/8 ứng viên. C01–C09 là các cơ hội cho suite nghiệp vụ. Kiểm lại đếm SHA trên nhánh công khai, báo cáo HTML và Git log khi nộp. |

## Trạng thái thực hiện S03

| Yêu cầu | Đã có ở bước thiết kế | Phần còn mở |
| --- | --- | --- |
| R01, R02 | Đã truy vết từng ID và ca nguồn tại `235938f9` hoặc lý do bổ sung trong JSON. Có 42 ca chính, 4 dự phòng, 9 hoãn và 12 ca chính dự kiến khả thi mỗi FR. | Sinh viên đã xác nhận bản thiết kế trước rà soát. A15–A17 giữ Blocked. Kết quả tại đích của A23–A25 xem ở S04. |
| R03, F03-1–F14-2 | Ba tệp JSON hợp lệ, mỗi FR có ba nhóm assertion dự kiến, điều kiện đầu và tín hiệu tới đích. BVA và phép tính tiền đã đối chiếu theo README. | Đăng ký ca vào spec ở S04–S06, kiểm chất lượng assertion và ghi kết quả thực thi. |
| R06 | Có map API → UI, biên, ca trùng, ca loại hoặc chờ và nguyên nhân đã quan sát. Oracle tách khỏi dữ liệu S02 và quan sát thủ công A15–A17. | Cần ghi căn cứ và sửa đổi thực tế theo từng artifact. |
| R10, R16 | Có nhật ký S03, nhật ký rà soát và bảng theo artifact của mẫu AI-02. | Sinh viên điền Verdict, Reasoning, Student Fix và hoàn thiện Appendix A. |
| R12 | S03 thêm dữ liệu và tài liệu thiết kế. Hai commit ứng viên spec trước đó vẫn được ghi ở S02. | Số commit test-script chưa tăng. Các mốc C01–C09 vẫn ở S04–S06. |

Xem [biên bản thiết kế S03](s03-case-design.md) để kiểm nguồn, oracle và giới hạn của từng FR.

## Trạng thái thực hiện S04

| Yêu cầu | Đã xác minh trong S04 | Phần còn mở |
| --- | --- | --- |
| R02, F03-1–F03-4 | Hai spec FR-03, 12 ID đã tới mục tiêu trên Chromium, 5 Pass và 7 Fail ở oracle. Rà soát phân biệt phản hồi vì email chưa đăng ký và trường đích chặn submit. | A06–A17 giữ giới hạn theo từng ca trong JSON. A15–A17 có chứng cứ thủ công Blocked. Luồng reset hợp lệ và các nhánh OTP bị chặn còn mở. |
| R03 | Input và expected đọc từ `fr-03.json`. Kiểm trạng thái, thuộc tính/giá trị và hậu điều kiện submit, gồm sự kiện `invalid` của đúng trường. Tài khoản fixture được dọn sau kiểm. | Các FR khác tiếp tục theo kế hoạch. |
| R04, R05 | Báo cáo batch kỹ thuật do Codex chạy trên Chromium, kiểm file HTML mở được và hiển thị MSSV cùng timestamp ISO. `--list` phát hiện 12 ID mỗi engine. | Ba lượt chính thức FR-03 và ma trận chín lượt chung ở S07. |
| R06, R10, R16 | Ba vòng C01–C03 và lần rà soát có diff, HTML, nhật ký Codex và biên bản tách Fail tại mục tiêu khỏi Blocked. | Phần đánh giá cá nhân, Student Fix, tổng hợp Appendix A và issue chính thức theo hồ sơ nộp. |
| R12 | Bốn SHA sửa spec FR-03 `4ae4d67a`, `9679bec7`, `b664a58e`, `68beebde`. Cùng hai ứng viên S02, có 6 ứng viên cục bộ. | Ref theo dõi `origin/hw4/phuc` chưa có sáu SHA này tại lần rà soát S04. Kiểm lại trên nhánh công khai và tiếp tục các mốc C04–C09. |

Xem [biên bản thực hiện và rà soát S04](s04-fr-03.md#rà-soát-s04).

## Trạng thái thực hiện S05

| Yêu cầu | Đã xác minh trong S05 | Phần còn mở |
| --- | --- | --- |
| R02, F09-1–F09-2 | Hai lượt Chromium cùng có 15 ID tới đích. B01 tái hiện sai lệch công thức phần trăm, B04/B07 tái hiện lỗi đúng ngưỡng. B12 xác minh cửa đăng nhập qua giỏ, B15 xác minh hai đơn UI và lượt 0→1→2. | B16 dự phòng. Quy tắc làm tròn và sát mốc hết hạn vẫn mở. |
| R03 | Hai spec lấy ID, fixture, đầu vào và oracle từ JSON. Bảng quyết định ghi C1–C5, tổng và công thức. Sau rà soát có thêm đối chiếu tiền giữa phản hồi và UI cho ca chấp nhận, cùng hậu điều kiện số đơn/lượt dùng. | Các FR khác tiếp tục theo kế hoạch. |
| R04, R05 | Đã mở HTML kỹ thuật Chromium, xác minh MSSV và ISO. `--list` có 15 ID trên mỗi engine. | Chín lượt chính thức ở S07. |
| R06, R10, R16 | Ba vòng C04–C06 và lần rà soát có diff, HTML, kết quả và nhật ký Codex. | Review cá nhân, Student Fix, Appendix A và triage chính thức theo hồ sơ nộp. |
| R12 | FR-09 có thêm `c269903e`, `fa6c0c44`, `bf31310c`, `5d6e82b2`. Tổng 10 ứng viên cục bộ, gồm 8 commit spec nghiệp vụ và 2 ứng viên smoke/probe S02. | Ref theo dõi `origin/hw4/phuc` chưa có các SHA này tại lần rà soát S05. Kiểm lại ngưỡng trên nhánh công khai khi chốt bài. |

Xem [biên bản và bảng quyết định FR-09](s05-fr-09.md) và [kết quả rà soát](s05-fr-09.md#rà-soát-s05).

## Trạng thái thực hiện S06

| Yêu cầu | Đã xác minh trong S06 | Phần còn mở |
| --- | --- | --- |
| R01, R02, F14-1–F14-2 | Cùng 12 ID thực thi tới hành vi đích trong hai lượt rà soát Chromium. Q02 áp dụng Thêm/Xem/Xóa, tên bắt buộc theo README. Bảng 0/1/3, tên hợp lệ và xóa theo ID có bằng chứng UI. C-FR14-08 Fail với dòng tên rỗng trước và sau reload. | Khoảng trắng, tên trùng và xóa khi có sản phẩm liên kết vẫn cần oracle. |
| R03 | Hai spec sinh ca từ JSON. Ba pattern gồm trạng thái/hành vi, giá trị ID/tên/số dòng và hậu điều kiện. Lần rà soát kiểm riêng bảng và phản hồi sau reload, giữ nguyên JSON. | 13/14 là ca dự phòng. |
| R04, R05 | Đã mở hai HTML Chromium có MSSV và timestamp ISO. Mỗi HTML có 12 annotation `fr14-target`, 11 Pass, 1 Fail. `--list` tìm 12 ID ở mỗi project. | Chín lượt trên ba engine ở S07. |
| R06, R10, R16 | Có diff C07–C09 và lần rà soát, log, HTML, nhật ký Codex và bằng chứng phân biệt lỗi script với sai lệch SUT. | Triage/Issue ở S08. Appendix A, disclosure và phần review cá nhân theo đề còn mở. |
| R12 | Ba mốc S06 và lần rà soát `2af7c1f3` đều sửa spec. Cộng dồn có 12 commit spec nghiệp vụ và 2 ứng viên S02 ở local. | Ref theo dõi `origin/hw4/phuc` còn thiếu cả 14 SHA. Kiểm lại ngưỡng tám SHA ở nhánh nộp công khai. |

Xem [biên bản rà soát FR-14](s06-fr-14.md#rà-soát-s06) và [chỉ mục lượt chạy rà soát](../../reports/local/s06-review/run-index.json).

## Trạng thái thực hiện S07

| Yêu cầu | Đã xác minh | Phần còn mở |
| --- | --- | --- |
| R04, R05 | 9/9 cặp đã có HTML gốc. Mỗi engine có 12 ID FR-03, 15 ID FR-09 và 12 ID FR-14 đến mục tiêu. Đã đối chiếu MSSV, ISO, engine, ID, attachment và stdout. | Codex chạy theo yêu cầu. Sinh viên tự chạy và xác minh cá nhân còn mở. |
| R06 | 117 lượt tới đích, 84 Pass, 33 Fail. Các lượt bị ảnh hưởng bởi HTTP 304 hoặc mất phiên sau điều hướng được lưu riêng. | Phân loại và xác nhận lỗi ở S08. |
| R12, R13 | Có HTML, log trích xuất, dữ liệu, SHA và ma trận theo ID. Thêm `a26c2c31` sửa spec, tổng 13 commit spec nghiệp vụ cục bộ. | Cần đối chiếu nhánh nộp công khai khi chốt bài. |

[Biên bản và giới hạn S07](s07-browser-runs.md) · [Ma trận thực tế và liên kết chín report](../../reports/run-index.md)

## Truy vết năm dòng chấm điểm

| Criteria theo §15 | Điểm | Bước | Điều kiện kiểm chứng và bằng chứng |
| --- | ---: | --- | --- |
| Task 1 - Feature A | 25 | S01–S04, S07–S08, S11–S12 | FR-03 có ≥12 ID web khác nhau thực thi tới mục tiêu trên mỗi browser theo ngưỡng kiểm tra của kế hoạch. Đối chiếu `fr-03.json`, ≥3 assertion pattern trong spec, phân tích khoảng trống OTP/bước 2, AI Audit, diff do sinh viên chỉnh và 3 HTML report có MSSV + ISO. Bug kèm Markdown, screenshot và Issue nếu xác nhận được. |
| Task 1 - Feature B | 25 | S01–S03, S05, S07–S08, S11–S12 | FR-09 có cùng ngưỡng về ca, pattern và report. Đối chiếu `fr-09.json`, điều kiện C1–C5, hai công thức, tổng giỏ quan sát và fixture lượt dùng. Có audit/diff, triage và bug nếu có. |
| Task 1 - Feature C | 25 | S01–S03, S06–S08, S11–S12 | FR-14 có cùng ngưỡng về ca, pattern và report. Đối chiếu `fr-14.json`, các hành vi Thêm/Xem/Xóa, tên bắt buộc, hậu điều kiện sau tải lại và quyết định hoặc giới hạn về Sửa. Có audit/diff, triage và bug nếu có. |
| Task 2 — Demo video | 15 | S10–S12 | Một link YouTube Unlisted mở được khi đăng xuất, ≥5 phút, giọng chính sinh viên bằng tiếng Việt, face-cam hoặc đủ hai lệnh, một script chạy đầu-cuối đa browser, HTML report từ lượt chạy và ít nhất một sửa đổi thực của sinh viên. Gắn mốc thời gian video với case ID, report và diff. |
| Agent Skills | 10 | S09–S12 | Có `SKILL.md` nạp được, một phiên dùng thật trên **toàn bộ một FR**, minh chứng tạo/cập nhật data và spec, human review, thực thi đa browser và HTML report. Link demo chỉ đến toàn bộ quy trình và mở được ngoài phiên đăng nhập. |

Đối chiếu thêm các điều kiện chung R10–R14 và R16 trước khi tự chấm. Giữ bảng điểm chính thức trong README theo [checklist](final-submission-checklist.md). R15 phát sinh nếu sinh viên được mời bảo vệ.

## Truy vết yêu cầu và điều kiện chấm

| Yêu cầu | Bước | Tiêu chí nghiệm thu và bằng chứng cần có | Tiêu chí điểm |
| --- | --- | --- | --- |
| R01 | S01, S03 | FR-03/A, FR-09/B và FR-14/C đúng báo cáo HW02 tại `235938f9`. Sinh viên xác nhận nhóm. Báo cáo có bảng chọn FR, kèm nguồn HW02. | Task 1 A/B/C |
| R02 | S01, S03–S06 | Log nhiều lượt AI trên từng FR, đọc bài giảng và có ≥12 ID testcase web riêng từng FR với script thực thi tương ứng. | Task 1 A/B/C |
| R03 | S02–S06 | Có JSON ngoài spec, liên kết ID rõ, kiểm tra ít nhất ba pattern về trạng thái, giá trị và hậu điều kiện mỗi FR. | Task 1 A/B/C |
| R04 | S02, S07, S11–S12 | Ma trận 3 × 3 có đủ chín cặp, một lượt được chọn mỗi cặp, tập ca và phiên bản nhất quán, report mở được cùng attachment. Run index có log và người chạy. | Task 1 A/B/C |
| R05 | S02, S07, S12 | Mở cả chín report, đọc `Run by: {StudentID}` với MSSV thực, ISO timestamp, FR, browser và so khớp run index. | Task 1 A/B/C |
| R06 | S03–S08, S11 | Main report có quy trình, review, diff hoặc reference sửa thật, nguyên nhân/gap và danh mục ca chưa tự động hóa hoặc bị chặn. | Task 1 A/B/C |
| R07 | S08, S11–S12 | Từng fail được triage. Từng bug xác nhận có Markdown, GitHub Issue, ảnh thật và liên kết tới ID ca/run. | Task 1 A/B/C |
| R08 | S10, S12 | Link video Unlisted ≥5 phút, giọng sinh viên tiếng Việt, xác thực tác giả, một script chạy đầu-cuối trên ba browser, mở HTML và có giải thích ít nhất một sửa AI. | Task 2, 15 điểm |
| R09 | S09–S10, S12 | `SKILL.md`, log lần dùng trên một FR hoàn chỉnh, link demo YouTube chỉ ra từ đầu vào đến review, ba browser và HTML thật. | Agent Skills, 10 điểm |
| R10 | S01, S03–S06, S09, S11–S12 | Main report đính Appendix A. Bản MD/PDF của audit có danh mục tương tác và bảng artifact đối chiếu bằng ID, verdict, căn cứ, bản sửa, thống kê, kết luận, disclosure và chữ ký. | Điều kiện chung |
| R11 | S11 | AI Critique MD/PDF, một đoạn 200–300 từ với sai sót cụ thể, lý do và bài học từ audit thật. | Điều kiện chung |
| R12 | S01, S04–S08, S11–S12 | ≥8 SHA riêng còn truy cập được từ nhánh nộp public, mỗi SHA có diff chức năng ở file spec và bằng chứng kiểm tra. Git log dạng text dẫn tới SHA và đường dẫn. Repo public có scripts, data, HTML. | Điều kiện chung |
| R13 | S08, S10–S12 | ZIP có đủ nội dung §14, ba cặp MD/PDF, README thống kê và tự chấm, reports và links. Mở thử bản đã giải nén. | Điều kiện chung |
| R14 | S01, S11–S12 | Đúng định dạng tên, điểm khớp README, trạng thái Moodle trước hạn, nguồn prompt của chính sinh viên. | Điều kiện chung |
| R15 | S11–S12 | Chuẩn bị gói trình bày 5–7 phút và biết tái chạy/chỉ bằng chứng. Tham dự khi được mời. | Điều kiện khi được chọn |
| R16 | S01–S06, S09, S11 | G9.2 thể hiện qua thiết kế/chạy, G9.3 qua triage và critique, G9.4 qua nhiều lượt prompt, quyết định và diff review thật, khai tool và viết quy trình dạng văn bản. | Điều kiện chung |

## Danh mục ca web sau thiết kế S03

Bản ghi JSON là nguồn thống nhất cho các ID. Mỗi ca ghi rule, ca HW02 hoặc lý do bổ sung, dữ liệu, oracle và dấu hiệu tới hành vi đích. Kết quả HW02 và probe S02 dùng để đánh giá đường đi. Một ID chạy trên ba browser vẫn là một ca.

| FR | Nhóm ca chính | Dự phòng và giới hạn | Dữ liệu và bước triển khai |
| --- | --- | --- | --- |
| FR-03 / A | A01–A05 kiểm điểm vào, email, điều hướng và chỉ báo. A18–A21 kiểm bắt buộc hoặc sự hiện diện của trường. A23 kiểm che mật khẩu. A24–A25 kiểm chỉ dẫn và vị trí phản hồi trên form theo F03-4. | 12 ca chính dự kiến khả thi sau rà soát. A15–A17 Blocked do form dừng trước khi xét OTP. A22 dự phòng còn điều kiện. A06–A14 hoãn tới khi điều kiện đầu hoặc tín hiệu lỗi đủ rõ. | [fr-03.json](../../automation/data/fr-03.json), S04 / C01–C03 |
| FR-09 / B | B01–B02 kiểm tiền giảm và thành tiền. B03–B08 là sáu giá trị biên. B09–B12 kiểm các điều kiện mã/khách. B13–B15 kiểm lượt dùng. | 15 ca chính đã tới mục tiêu ở S05, gồm B10/B14/B15. B16 dự phòng. B04/B07 giữ oracle chấp nhận ở đúng ngưỡng. | [fr-09.json](../../automation/data/fr-09.json), S05 / C04–C06 |
| FR-14 / C | C-FR14-01 đến 03 kiểm danh sách 3/0/1. C-FR14-04 đến 08 và 12 kiểm Thêm, dữ liệu tên và chiều 0→1. C-FR14-09 đến 11 kiểm Xóa và hậu điều kiện. | 12 ca chính tới đích trên Chromium, 11 Pass và 1 Fail. C-FR14-13/14 dự phòng. Oracle khoảng trắng, tên trùng và xóa danh mục có liên kết vẫn cần xác nhận. | [fr-14.json](../../automation/data/fr-14.json) · [S06 / C07–C09](s06-fr-14.md) |

## Ma trận evidence thực thi

| Suite | Chromium | Firefox | WebKit | Kiểm tra |
| --- | --- | --- | --- | --- |
| FR-03 | `html/<run-id>/fr-03/chromium/` | `html/<run-id>/fr-03/firefox/` | `html/<run-id>/fr-03/webkit/` | Mỗi cặp có ≥12 ca từ nhóm A sau khi chốt |
| FR-09 | `html/<run-id>/fr-09/chromium/` | `html/<run-id>/fr-09/firefox/` | `html/<run-id>/fr-09/webkit/` | Mỗi cặp có ≥12 ca từ nhóm B sau khi chốt |
| FR-14 | `html/<run-id>/fr-14/chromium/` | `html/<run-id>/fr-14/firefox/` | `html/<run-id>/fr-14/webkit/` | Mỗi cặp có ≥12 ca từ nhóm C sau khi chốt |

Đường dẫn tính từ `reports/`. Mỗi cặp có một lượt được đánh dấu để đưa vào thống kê chính thức. Ghi một lần ở cấp lượt thông tin MSSV, timestamp ISO, lệnh, mã thoát, browser/version, đường dẫn report, SUT SHA, suite SHA, bộ dữ liệu và kết quả kiểm điều kiện đầu. Ở cấp ca dùng khóa `FR + case ID + browser + run ID` và ghi trạng thái, có tới mục tiêu hay chưa, lý do/ảnh/Issue nếu có. Link từ Issue ghi ngược về FR, ca và run đã phát hiện lỗi. Ghi nơi tập ca không đạt ngưỡng và đối chiếu thống kê theo [checklist](final-submission-checklist.md).
