# Phân tích yêu cầu HW04

Phạm vi đã chốt gồm **FR-03 – Quên mật khẩu và đặt lại mật khẩu (Pool A)**, **FR-09 – Mã giảm giá (Pool B)** và **FR-14 – Quản lý danh mục (Pool C)**. Đây là bài cá nhân, thời lượng tham chiếu 10 giờ. Mọi kết quả thực thi, nhận xét của sinh viên và điểm tự chấm sẽ được điền từ công việc thực tế.

## Nguồn và thứ tự ưu tiên

| Mã nguồn | Tài liệu đã đọc | Cách áp dụng |
| --- | --- | --- |
| N1 | `docs/2026.HW04.Automation Testing_En.pdf`, 8 trang | Quyết định phạm vi, yêu cầu nộp, bằng chứng và điểm. Dùng số mục của đề trong ma trận. |
| N2 | `docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf`, 3 trang | Dùng các trường gốc, bảng theo artifact, thống kê, kết luận, disclosure và chữ ký cho phụ lục audit. |
| N3 | `docs/03 - github_bug_management.pptx.pdf`, 17 trang PDF | Dùng cấu trúc mô tả, evidence, phân loại, triage và liên kết GitHub Issue. |
| N4 | `docs/03 - github_testcase_management.pptx.pdf`, 16 trang PDF | Dùng ID ổn định, truy vết requirement → test case → run → bug, và ghi trạng thái Fail/Blocked có giải thích. |
| N5 | `eshop-sut/README.md`, `api_specification.md`, `setup_guide.md`, `AGENTS.md` và mã nguồn tại `aff1bb8f` | Dùng README làm oracle nghiệp vụ, API spec để hiểu hợp đồng dữ liệu, mã nguồn và lockfile để xác định điều kiện chạy. |
| N6 | Git ref `eshop-sut:origin/test/phuc` tại `235938f9`, gồm `HW02_MAIN_REPORT.md`, `reports/README.md`, phân tích trong `tests/test-summary/` và test case trong `tests/test-cases/` | Xác nhận ba FR trùng HW02 và truy vết ca gốc. Các trạng thái và ảnh của HW02 là lịch sử. |

`docs/` trong thư mục bài `eshop-sut/HW4/` có bốn PDF trên. Đường dẫn `eshop-sut/...` chỉ các tài liệu ở gốc repo SUT. Đặc tả EShop và ca HW02 nằm ở N5–N6. Khi nguồn mâu thuẫn, ưu tiên N1 cho điều kiện chấm và N5 cho nghiệp vụ. Kiểm tra thêm thông báo Moodle và xác nhận với trợ giảng khi khác biệt ảnh hưởng đến chấm điểm.

## Yêu cầu nghiệp vụ trong phạm vi

| Mã | Hành vi kỳ vọng và tiêu chí quan sát | Liên quan |
| --- | --- | --- |
| F03-1 | Email đã đăng ký yêu cầu được OTP ngẫu nhiên đúng 6 chữ số, hiển thị trên web ở bản demo. Quan sát trạng thái chuyển bước, chỉ báo bước và điều hướng “Quay lại đăng nhập”. Tách từ chối email chưa đăng ký, trường rỗng và tính hợp lệ của định dạng email ở form. Căn cứ cho kiểm tra loại trường email là FR-22. | N5 FR-03, FR-22 |
| F03-2 | Mật khẩu mới có ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt theo FR-01. Xác nhận phải khớp. Theo dõi kết quả đổi mật khẩu và đăng nhập bằng mật khẩu mới ở ca thành công. | N5 FR-01, FR-03 |
| F03-3 | OTP sai hoặc sai định dạng không được đổi mật khẩu. OTP thuộc email đã yêu cầu. Theo dõi thời hạn và hiệu lực sau sử dụng như phạm vi tham khảo của SEC-07. Độ dài/định dạng quan sát được qua UI, còn tính ngẫu nhiên cần đánh giá riêng nếu được yêu cầu. | N5 FR-03, SEC-07 |
| F03-4 | Trên form FR-03, nhãn email ở bước 1 có dấu `*` cạnh nhãn và lỗi mật khẩu ở bước 2 hiển thị trên form, phía trên nút submit. Quan sát hai đặc tính UI này riêng với việc chặn submit và quy tắc độ mạnh. | N5 FR-03, FR-22 |
| F09-1 | C1: mã tồn tại và đang hoạt động. C2: còn hạn theo `current_date < expired_at`. C3: tổng đơn `>= min_order_amount`. C4: đã xác thực. C5: lượt dùng của người dùng `< max_uses_per_user`. Dùng bảng quyết định, nhóm ca chỉ đổi một điều kiện để xác định nguyên nhân. | N5 FR-09, FR-08 |
| F09-2 | Với mã phần trăm, tiền giảm bằng tổng đơn nhân tỷ lệ chia 100. Với mã cố định, tiền giảm bằng giá trị mã. Cả hai có thành tiền bằng tổng đơn trừ tiền giảm. Xác minh các số trên UI bằng oracle độc lập và theo dõi lượt dùng khi đặt đơn hợp lệ. | N5 FR-09 |
| F14-1 | Admin xem danh sách và thêm danh mục có tên. Tên rỗng bị từ chối và bảng không có bản ghi mới. Kiểm tra dữ liệu hiển thị sau tải lại. | N5 FR-14, FR-12 |
| F14-2 | Admin xóa đúng danh mục trong dữ liệu kiểm thử, các danh mục khác vẫn có mặt. Kiểm tra bảng sau tải lại và trường hợp xóa danh mục cuối. | N5 FR-14 |

Các quy tắc theo FR liên quan được dùng khi chúng quyết định hành vi của luồng web đã chọn. Kiểm thử Mobile, API độc lập và FR khác nằm ngoài bộ ca tính điểm của kế hoạch. Chi tiết khoảng trống và oracle chưa rõ được theo dõi dưới đây.

## Yêu cầu triển khai và nộp bài

| Mã | Mức áp dụng | Yêu cầu |
| --- | --- | --- |
| R01 | Bắt buộc | Bài cá nhân trên web EShop, giữ ba FR của HW02, một FR từ mỗi Pool A–C và xác nhận nhóm không trùng lựa chọn. Nếu chưa làm HW02, đề yêu cầu tự khai ba FR và nêu lý do. Trường hợp hiện tại đã có nguồn HW02. N1 §§1, 4–5. |
| R02 | Bắt buộc | AI-first theo nhiều lượt công việc. Dùng AI chuyển ít nhất 12 ca có ý nghĩa mỗi FR thành script, tối thiểu 36 ca toàn bộ. Ca dương, âm và biên đều tính. Đọc bài giảng automation trước khi triển khai. N1 §§2, 6, 8. |
| R03 | Bắt buộc | Data-driven bằng tệp `.json` hoặc `.csv` riêng. Script dùng ít nhất ba assertion pattern khác nhau. Kế hoạch áp dụng cả ba pattern cho từng FR. N1 §6. |
| R04 | Bắt buộc | Mỗi FR chạy trên cả ba browser, ít nhất chín lượt browser tính theo cặp FR × browser. Dùng Playwright hoặc Selenium 4+, HTML reporter của Playwright hoặc Allure. Kế hoạch giữ một HTML report riêng cho mỗi lượt. N1 §§6, 8, 11. |
| R05 | Bắt buộc | Mỗi HTML report hiển thị `Run by: {StudentID}` với MSSV thực và timestamp ISO từ lần chạy thực. Report do reporter xuất từ việc sinh viên chạy thật. Giữ log lệnh, thời điểm và phiên bản để đối chiếu với report. N1 §§6, 11. |
| R06 | Bắt buộc | Sinh viên rà soát mọi đầu ra AI, sửa script, nêu AI sai hoặc bỏ sót gì và vì sao. Báo cáo chính ghi quy trình kiểm thử, review/gap analysis và ca chưa tự động hóa kèm lý do. N1 §§2–3, 6, 14. |
| R07 | Khi có lỗi thật | Đối chiếu fail với oracle, ghi bug trong Markdown và đăng GitHub Issue có screenshot từng lỗi. Nếu không xác nhận được bug thật, ghi đúng kết quả triage. N1 §§6, 14, cùng N3–N4. |
| R08 | Bắt buộc | Video YouTube Unlisted ≥5 phút, giọng sinh viên tiếng Việt. Chạy đầu-cuối ít nhất một script, thể hiện multi-browser và HTML report, giải thích ít nhất một chỉnh sửa thật sau review, kèm face-cam hoặc terminal chạy cả `whoami` và `hostname`. N1 §§6, 11, 14. |
| R09 | Cần để đạt 100 điểm | Agent Skill tái sử dụng quy trình sinh, rà soát, chạy và duy trì test data-driven đa trình duyệt. Nộp skill và link YouTube thể hiện sử dụng đầu-cuối trên một tính năng hoàn chỉnh. N1 §7 gọi đây là khuyến khích, §15 dành 10 điểm. |
| R10 | Bắt buộc | AI Audit Report là phụ lục. N1 yêu cầu nhật ký theo từng tương tác và cho phép dùng mẫu đi kèm. Kế hoạch dùng đầy đủ N2, gồm bảng theo từng artifact, liên kết về các tương tác gốc, verdict, căn cứ và bản sửa. Khai cả bộ chạy test và reporter sử dụng theo §8. N1 §§2, 8–9, 14. |
| R11 | Bắt buộc | AI Critique là một đoạn 200–300 từ, nêu AI sai, thiên lệch hoặc thiếu ở đâu, nguyên nhân và nguyên tắc hợp tác rút ra. Phân biệt với phần kết luận 80–150 từ trong mẫu audit. N1 §§10, 14 và N2 §5. |
| R12 | Bắt buộc | GitHub repo public chứa script, data và HTML reports. Có tối thiểu tám commit có ý nghĩa thực sự thay đổi file test-script của HW04. Nộp Git log dạng văn bản. N1 §§12, 14. |
| R13 | Bắt buộc | Nộp báo cáo chính, AI Audit và AI Critique, mỗi loại có Markdown và PDF. ZIP chứa HTML reports đầy đủ, các link, Git log, bug report/screenshot khi có, và `README.md` có bảng tự chấm, số FR, số ca automated/executed/passed/failed, số browser runs, số bug, link video. N1 §§14–15. |
| R14 | Bắt buộc | ZIP `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip`, điểm ba chữ số từ `000` đến `100`, nộp Moodle đúng hạn. Nộp trễ không được phép. Thiếu tài liệu bắt buộc bị 0 điểm. Sao chép cả prompt giữa sinh viên khiến cả hai bị 0 điểm. N1 §§14, 17. |
| R15 | Khi được mời | 30% sinh viên được chọn ngẫu nhiên để bảo vệ 5–7 phút trong tuần sau hạn. Chuẩn bị giải thích cách làm, dữ liệu, assertion, chẩn đoán fail và sửa AI. N1 §13. |
| R16 | Bắt buộc | Dùng đúng công cụ được phép, khai báo công cụ, trình bày quy trình bằng văn bản và chứng minh Bloom-AI G9.2 Apply, G9.3 Analyse, G9.4 Collaborate qua bài làm và AI Audit. N1 §§2–3, 8–9. |

Slide GitHub khuyến nghị template, labels, Projects, milestone, PR, quy trình retest/close, thống kê và CI. Dùng truy vết hai chiều, triage và nội dung Issue phù hợp với HW04. Project board, CI, giả lập mobile và PR sửa ứng dụng là các phần ngoài phạm vi triển khai đề xuất.

## Điểm chính thức

| No. | Criteria | Grade | FR trong kế hoạch |
| --- | --- | ---: | --- |
| 1 | Task 1 - Feature A | 25 | FR-03 |
| 1 | Task 1 - Feature B | 25 | FR-09 |
| 1 | Task 1 - Feature C | 25 | FR-14 |
| 2 | Task 2 — Demo video | 15 | Demo bài |
| 3 | Agent Skills | 10 | Skill và demo sử dụng |
| | Total | 100 | |

Đề công bố điểm ở cấp tính năng và deliverable. Ma trận không tự phân bổ điểm cho từng ca hoặc từng yêu cầu hành chính. Xem [ma trận truy vết](requirements-traceability.md) và [checklist](final-submission-checklist.md).

## Giả định và câu hỏi cần giải quyết

| Mã | Rủi ro hoặc câu hỏi | Cách xử lý và thời điểm |
| --- | --- | --- |
| Q01 | Sinh viên xác nhận hạn nộp 12:00 trưa ngày 14/12/2026 theo giờ Việt Nam (UTC+07:00), lớp, MSSV và ba FR không trùng trong nhóm. N2 in mã môn khác nhau ở phần giới thiệu và khối chữ ký. | Sinh viên tự nộp Moodle. Đối chiếu mã môn chính thức khi hoàn thiện Appendix A. Dùng MSSV đã xác nhận cho metadata ở bước chạy. Xem [hồ sơ S01](s01-scope-baseline.md). |
| Q02 | N1 gọi FR-14 là CRUD. N5 README và Web Admin ở baseline thể hiện Thêm/Xem/Xóa. API spec có cập nhật. Tên trùng, tên toàn khoảng trắng, độ dài tối đa và xóa danh mục có sản phẩm chưa có oracle rõ. | Sinh viên đã chốt phạm vi web theo README, gồm Thêm/Xem/Xóa và tên bắt buộc. Ghi quyết định và giới hạn trong báo cáo chính. Chỉ bổ sung các ca có oracle được xác nhận. |
| Q03 | Seed sản phẩm mặc định đều đắt hơn ngưỡng coupon. Cần dựng giỏ đúng ngưỡng, mã inactive và lịch sử lượt dùng độc lập. Quy ước múi giờ chính xác tại mốc hết hạn và làm tròn tiền chưa rõ. | S02–S03 chứng minh được fixture từ giá sản phẩm và tạo giỏ qua UI, chọn ngày xa mốc và tổng giảm nguyên VND cho ca công thức. Nếu fixture cho một nhánh chưa đạt, đổi sang ca có oracle rõ và ghi nhánh thiếu. |
| Q04 | Sinh viên thấy nhãn OTP ghi 4 số, form thiếu ô xác nhận mật khẩu. A15–A17 Blocked vì kiểm tra mật khẩu mới dừng form trước khi có request đặt lại. | Giữ nguyên oracle. A23–A25 bổ sung ba mục tiêu UI độc lập, đưa tập dự kiến lên 12 ca và còn chờ sinh viên duyệt phần sửa. Giữ mở nhóm reset/OTP bị chặn. Nếu lượt thử sau vẫn dưới ngưỡng, xác nhận với TA cách xử lý giới hạn baseline. [Bằng chứng S03](s03-case-design.md#xác-minh-thủ-công-fr-03) |
| Q05 | Repo dự kiến `Taylor3691/eshop-sut` công khai, đã bật Issues. Sinh viên xác nhận quyền đưa nhánh lên repo và đăng Issue. | Kiểm link bài nộp khi công bố ở S12 và đối chiếu quy định về repo dùng chung/fork nếu có hướng dẫn bổ sung trên Moodle. |
| Q06 | Đề không nói rõ hai demo có thể dùng chung video. | Chọn hai link Unlisted để dễ đối chiếu. Độ dài ≥5 phút, giọng Việt và cách xác thực tác giả là điều kiện Task 2. Demo skill cần thể hiện dùng skill đầu-cuối cho một FR. |
| Q07 | Khác biệt giữa hướng dẫn setup, lockfile và việc tự reseed lúc backend khởi động có thể làm mất trạng thái. | Dùng Node tương thích Vite theo `AGENTS.md`/lockfile và bản sao SUT dành cho kiểm thử. S02 ghi kết quả hai lần dựng lại một fixture quan trọng từ cùng baseline. |
| Q08 | Khả năng chạy đủ ba engine, metadata HTML và kích thước/các attachment của báo cáo cần kiểm chứng. | S02 thử một ca thật mỗi engine và mở report mẫu sau khi sao chép. S07 và S12 xác minh lại bộ report chính thức và khả năng tải gói lên Moodle. |

## Kết quả rà soát kế hoạch

Các chỉnh sửa dưới đây hoàn tất ở mức tài liệu. Cột cuối ghi điều kiện để sinh viên xác minh khi làm bài.

| Mã | Khoảng trống phát hiện | Quyết định và bằng chứng cần có |
| --- | --- | --- |
| G01 | Ma trận gộp điểm theo Task 1 nên khó tự chấm riêng A/B/C. Dễ xem quy ước của kế hoạch như yêu cầu đề. | Bổ sung năm hàng rubric có bước, ngưỡng, bằng chứng và điều kiện chung. Giữ ba assertion pattern **mỗi FR** và hai link video như lựa chọn của kế hoạch. Đối chiếu R01–R16 và bảng rubric ở S11. |
| G02 | Đếm danh mục ứng viên hoặc `--list` có thể che ca trùng, đường đi thiếu UI hoặc false pass do thất bại ở bước trước. FR-14 từng chỉ có đúng 12 ứng viên chính. | Gắn ID dự phòng, yêu cầu kiểm khả thi theo nhánh và kiểm mục tiêu sau mỗi lượt phát triển. Giữ ma trận CA × browser và danh mục ca chưa tự động hóa/bị chặn. Đối chiếu Q02–Q04 và S03–S08. |
| G03 | Các lượt chạy lại từng cặp có thể trộn phiên bản, mất attachment hoặc làm README đếm trùng. | Chốt SHA test/SUT, một lượt được chọn mỗi cặp, điều kiện tái sử dụng report khi đổi phiên bản, thống kê theo khóa ca × browser và kiểm ZIP đã giải nén. S07, S11, S12. |
| G04 | Dễ nhập nhật ký từng tương tác và audit từng artifact thành một bảng thiếu dữ liệu. Báo cáo chính chưa chỉ rõ cách đính Appendix A. | Duy trì hai chỉ mục trong một phụ lục. Duyệt artifact trước khi dùng và ghi diff thật. Đính Appendix A trong báo cáo chính, đồng thời giữ bản MD/PDF để kiểm đủ §14. S03–S06, S09, S11. |
| G05 | Cần kiểm quyền công khai và khả năng tải báo cáo bằng bản clone sạch, cùng ảnh thực cho từng Issue. Một số thực hành quản lý bug trong slide là hướng dẫn hỗ trợ. | Xác minh repo đích từ S01, thêm kiểm một Issue–một bug đã xác nhận và xác minh chín report từ commit public. S08, S12. |
| G06 | Tám checkpoint ban đầu vừa đủ, thiếu phương án khi một diff không đủ ý nghĩa hoặc mất khỏi nhánh public. | Lập chín mốc chức năng, thêm một mốc sửa spec nếu triage phát hiện lỗi test, và xác minh SHA, diff, kết quả chạy cùng lịch sử public. S04–S08, S11–S12. |
| G07 | Trình tự cũ khiến FR-09/FR-14 và phần soạn skill chờ việc không có quan hệ kỹ thuật. Mốc 10 giờ hết dư địa chạy lại. | Gỡ phụ thuộc tuần tự không cần thiết, thử skill khi có FR đủ điều kiện, dành thời gian trong 10 giờ cho xử lý lại và chốt phụ lục sau evidence cuối. Xem S04–S12. |
| G08 | Tiêu chí nộp chưa kiểm từng video, Appendix A và liên kết giữa commit chạy và commit nộp theo cùng một hồ sơ. | Thêm mốc thời gian video, liên kết phiên skill, ghi SHA riêng của bộ test và gói nộp, kiểm quyền ngoài phiên đăng nhập và xác nhận file Moodle đã nhận. S09–S12. |

## Mức sẵn sàng

[Bảng nghiệm thu S01](s01-scope-baseline.md#rà-soát-nghiệm-thu-s01) ghi phạm vi đã chốt, hạn nộp 12:00 trưa ngày 14/12/2026 theo giờ Việt Nam (UTC+07:00) và xác nhận của sinh viên rằng môn không có bài giảng automation. Mã môn cần đối chiếu khi hoàn thiện Appendix A. [Bảng nghiệm thu S02](s02-environment.md#rà-soát-nghiệm-thu-s02) ghi smoke trên ba engine, khả năng dựng fixture và HTML của lượt sinh viên tự chạy Chromium.

[Chiến lược kỹ thuật](technical-strategy.md) · [Lộ trình](implementation-roadmap.md) · [Ma trận truy vết](requirements-traceability.md) · [Checklist nộp bài](final-submission-checklist.md)
