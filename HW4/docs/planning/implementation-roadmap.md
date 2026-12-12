# Lộ trình thực hiện HW04

Ngân sách dự kiến 10 giờ theo đề. Đặt các mốc dựa trên hạn Moodle do sinh viên xác nhận. Mỗi bước chỉ chốt khi kiểm tra được tiêu chí tương ứng. Nếu phải sửa suite hoặc fixture sau khi đã chạy, quay lại lượt bị ảnh hưởng, tạo run ID mới và cập nhật gói bằng chứng theo SHA thực tế.

| Bước | Phụ thuộc | Phút dự kiến | Kết quả chính |
| --- | --- | ---: | --- |
| S01 | Kế hoạch | 25 | Chốt phạm vi, thông tin, nguồn và kênh nộp |
| S02 | S01 | 55 | Môi trường local, fixture và thử reporter |
| S03 | S01–S02 | 65 | Thiết kế ca, oracle, truy vết và audit |
| S04 | S03 | 60 | Suite FR-03 và C01–C03 |
| S05 | S03–S04 | 65 | Suite FR-09 và C04–C06 |
| S06 | S03–S05 | 55 | Suite FR-14 và C07–C08 |
| S07 | S04–S06 | 65 | Chín lượt thật và HTML reports |
| S08 | S07 | 35 | Triage, bug Markdown và Issues nếu có |
| S09 | S03–S08 | 35 | Agent Skill và lần sử dụng thử trên một FR |
| S10 | S07–S09 | 45 | Hai video Unlisted |
| S11 | S07–S10 | 60 | Báo cáo, phụ lục, Git log và tự chấm |
| S12 | S01, S11 | 35 | Rà ZIP, kiểm tra link, nộp Moodle |
| **Tổng** | | **600** | |

## S01 – Chốt phạm vi và nguồn chấm

- **Mục tiêu và liên hệ.** Xác nhận lựa chọn, nguồn oracle và điều kiện nộp. R01, R12, R14, R16. Task 1 (A, B, C).
- **Tiền điều kiện.** Bộ PDF, quyền đọc ref HW02 và bản SUT hiện có.
- **Hoạt động.** Đối chiếu PDF, `HW02_MAIN_REPORT.md`, README SUT và tài liệu bài giảng automation. Chốt ba FR, vị trí repo bài, baseline SUT và đánh giá Q01–Q08. Ghi câu hỏi FR-14 về thao tác Sửa và danh sách chính sách đang cần xác nhận.
- **Bàn giao.** Bảng chọn FR, bằng chứng đối chiếu HW02, nguồn trích dẫn, hạn/MSSV được xác nhận, repo dự kiến và danh sách câu hỏi.
- **Chấp nhận và kiểm chứng.** Các FR khớp Pool A–C và HW02. Moodle, nhóm và quyền repo được đối chiếu. Câu hỏi có người xử lý, hạn chốt và phương án nếu chưa có phản hồi.
- **Sinh viên.** Xác minh MSSV, hạn Moodle và múi giờ, sự phân công trong nhóm, quyền repo/Issues và liên hệ TA khi cần.
- **Git.** Commit kế hoạch riêng. Lưu SHA baseline để audit commit HW04.

## S02 – Chuẩn bị SUT, Playwright và report mẫu

- **Mục tiêu và liên hệ.** Xác lập môi trường lặp lại được trước khi mở rộng suite. R03–R05, R12, R16. Task 1 (A, B, C).
- **Tiền điều kiện.** S01 và Node tương thích lockfile.
- **Hoạt động.** Dùng bản sao SUT có thể reset. Cài ba thành phần, ghi phiên bản, pin Playwright và tải ba engine. Smoke các luồng storefront/Admin, thử tạo report từ ca smoke thật, kiểm tra đoạn `Run by: {StudentID}` và timestamp ISO. Xác minh dữ liệu seed, cơ chế tạo tài khoản, sản phẩm fixture và trạng thái 0/1/n danh mục.
- **Bàn giao.** Package/lockfile, cấu hình runner, hướng dẫn chạy local và biên bản smoke có điều kiện đầu, phiên bản và điều kiện reset.
- **Chấp nhận và kiểm chứng.** Backend, storefront và Admin đều đáp ứng. Ba engine khởi chạy. HTML report kiểm chứng hiển thị MSSV và timestamp, mở được sau khi sao chép cả thư mục. Fixture phục hồi được để chạy lại.
- **Sinh viên.** Tự chạy smoke, mở report, xác minh đúng môi trường demo và dữ liệu test.
- **Git.** Commit setup nếu có thay đổi. Chỉ kiểm C01–C08 ở S04–S06 cho ngưỡng tám script commits.

## S03 – Thiết kế ca, oracle và AI Audit

- **Mục tiêu và liên hệ.** Chốt tối thiểu 12 ca web phân biệt cho từng FR, có oracle và nền dữ liệu khả thi. R01–R03, R06, R10, R16, F03-1–F14-2. Task 1 (A, B, C).
- **Tiền điều kiện.** S01–S02, ca nguồn HW02, hướng dẫn môn học và các câu hỏi về oracle.
- **Hoạt động.** Dùng nhóm ứng viên ở ma trận. Đi từ yêu cầu → partition/BVA/bảng quyết định → ID → assertion → JSON. Duyệt từng oracle với N5. Ghi ca API gốc được chuyển thành UI, ca trùng bị gộp, ca bổ sung được thiết kế mới và ca không chuyển được kèm lý do. Bắt đầu log AI với prompt/output gốc, gắn ID, thời gian thật và quyết định do sinh viên thực hiện.
- **Bàn giao.** Danh sách ca chốt theo FR, mẫu JSON, liên kết ID HW02, danh sách ca dự phòng và log tương tác thực.
- **Chấp nhận và kiểm chứng.** Bảng có ít nhất 12 ID riêng mỗi FR, mỗi ID có oracle quan sát, dữ liệu có thể tạo, và ba assertion pattern được phân bổ mỗi FR. Duyệt ca theo nhánh nghiệp vụ, loại ca API độc lập khỏi bộ tính điểm.
- **Sinh viên.** Xác nhận ca nào có oracle rõ, duyệt điều kiện đầu, kiểm tra map HW02, chốt các quyết định còn mở với TA.
- **Git.** Có thể commit tài liệu/thiết kế. Chỉ commit thực sự sửa spec mới tính vào ngưỡng R12.

## S04 – Tạo và review suite FR-03

- **Mục tiêu và liên hệ.** Đủ ca qua UI cho hai bước, OTP và xác thực mật khẩu mới. F03-1–F03-3, R02–R06, R10, R12, R16. Task 1 - Feature A.
- **Tiền điều kiện.** S03, tài khoản và OTP demo hoạt động đủ để chuẩn bị ca.
- **Hoạt động.** Làm ba vòng AI-first theo C01–C03. Tách bước 1, đổi mật khẩu hợp lệ và validation âm/biên. Điền JSON và bổ sung assertion cho hậu điều kiện. Dùng tài khoản tách biệt để chạy lại từng ca trước khi chạy batch Chromium.
- **Bàn giao.** Spec FR-03, `fr-03.json`, diff review và phần audit cho FR-03.
- **Chấp nhận và kiểm chứng.** Playwright liệt kê ≥12 ID khác nhau, chạy được nhóm ca qua UI, mỗi nhóm có dữ liệu và assertion tương ứng. Phân tích lỗi điều kiện đầu nếu ca bước 2 bị chặn và chọn ca dự phòng có oracle độc lập khi phù hợp.
- **Sinh viên.** Duyệt prompt từng nhóm, mã OTP từ UI, hiệu lực đăng nhập sau reset và phần code sửa thực tế.
- **Git.** C01, C02, C03.

## S05 – Tạo và review suite FR-09

- **Mục tiêu và liên hệ.** Đủ ca qua UI cho C1–C5, biên tổng đơn, công thức và lượt dùng. F09-1–F09-2, R02–R06, R10, R12, R16. Task 1 - Feature B.
- **Tiền điều kiện.** S03–S04, fixture sản phẩm/mã và người dùng độc lập.
- **Hoạt động.** Làm ba vòng AI-first theo C04–C06. Thiết lập giỏ theo giá và số lượng fixture, chạy các ca phần trăm/cố định và ngưỡng dưới/tại/trên. Dùng trạng thái độc lập cho mã không tồn tại, inactive, hết hạn, khách chưa đăng nhập và ca lượt dùng. Tính tiền giảm từ input và so sánh UI bằng các số kỳ vọng từ JSON.
- **Bàn giao.** Spec FR-09, `fr-09.json`, mô tả fixture, diff review và audit.
- **Chấp nhận và kiểm chứng.** Chromium liệt kê ≥12 ID và chạy các nhóm ca. Bảng quyết định có trạng thái từng điều kiện. Checkpoint đi qua giá biên và đọc kết quả từng mã từ UI. Các ca đo số lượt dùng có điều kiện bắt đầu xác minh được.
- **Sinh viên.** Kiểm tra giỏ xuất phát, công thức độc lập, trạng thái login và trạng thái được tạo sau đặt hàng.
- **Git.** C04, C05, C06.

## S06 – Tạo và review suite FR-14

- **Mục tiêu và liên hệ.** Đủ ca qua giao diện Admin cho Thêm/Xem/Xóa và tên bắt buộc. F14-1–F14-2, R02–R06, R10, R12, R16. Task 1 - Feature C.
- **Tiền điều kiện.** S03–S05, role Admin demo và quyết định hiện có cho Q02.
- **Hoạt động.** Làm hai vòng AI-first theo C07–C08. Dùng danh mục fixture cho danh sách 0/1/n, tạo với tên thường/Unicode/biên 1–2 ký tự, từ chối tên rỗng, xóa đúng dòng và kiểm tra sau tải lại. Kiểm tra ca dự phòng nếu chuẩn bị trạng thái danh sách rỗng gặp vấn đề.
- **Bàn giao.** Spec FR-14, `fr-14.json`, quyết định phạm vi Sửa, diff review và audit.
- **Chấp nhận và kiểm chứng.** Chromium liệt kê ≥12 ID với hành vi UI phân biệt. Run thử chứng minh khả năng tái tạo trạng thái 0/1/n và xác minh đúng danh mục bị tác động. Kỳ vọng nào chưa có căn cứ giữ ở danh sách chờ xác nhận.
- **Sinh viên.** Duyệt mapping từ ca HW02 sang UI, oracle tên rỗng, phạm vi Sửa và mọi thay đổi script.
- **Git.** C07, C08.

## S07 – Chạy chính thức trên ba browser

- **Mục tiêu và liên hệ.** Thu đủ kết quả thật, quy về từng FR/browser/ID. R04–R06, R12, R13. Task 1 (A, B, C).
- **Tiền điều kiện.** S04–S06, SHA suite, SUT và fixture đã chốt, có MSSV thực.
- **Hoạt động.** Chạy 3 × 3 lượt riêng, lưu mã thoát và report vào thư mục theo run ID. Ghi ISO timestamp và soi HTML, screenshot, trace nếu có. Kiểm đếm từng test theo ID ở từng report. Ghi rõ lượt chẩn đoán, lượt chạy lại và bản được chọn cho ZIP.
- **Bàn giao.** Chín thư mục HTML có attachment, run index, dữ liệu đầu vào, log và bảng trạng thái.
- **Chấp nhận và kiểm chứng.** Chín cặp FR/browser có chín report mở được, đều hiện người chạy và ISO timestamp. Đối chiếu mục tiêu ≥12 ca mỗi FR trên mỗi browser. Với ca gián đoạn hoặc lỗi môi trường, ghi rõ và chạy lại sau khi khôi phục.
- **Sinh viên.** Tự chạy, xác minh thời gian/môi trường, đối chiếu report với terminal và lưu screenshot gốc.
- **Git.** Commit bộ report được chọn sau review evidence. Nếu spec thay đổi để xử lý lỗi test, ghi commit thực và chạy lại lượt liên quan.

## S08 – Triage fail và ghi bug

- **Mục tiêu và liên hệ.** Ghi đúng lỗi SUT đã xác nhận. R06–R07, R13. Task 1 (A, B, C).
- **Tiền điều kiện.** S07 với fail, hoặc run index đầy đủ nếu suite không phát hiện fail thực.
- **Hoạt động.** Đối chiếu fail với oracle. Tái kiểm tra thủ công trong SUT local, phân biệt với lỗi fixture/môi trường và ca thiếu oracle. Với lỗi nghiệp vụ đã xác nhận, tạo một record Markdown và một GitHub Issue kèm ảnh. Ghi môi trường, test ID, bước thao tác, expected, actual, screenshot, mức ảnh hưởng, link report và danh mục lỗi trùng. Khi sửa script, cập nhật S07 và đính đúng evidence của lần chạy mới.
- **Bàn giao.** Bảng triage, `bug-report.md`, ảnh hợp lệ và URL Issue nếu có.
- **Chấp nhận và kiểm chứng.** Mỗi fail có phân loại hoặc trạng thái chờ xác nhận. Mỗi bug được báo có bằng chứng thực và link hai chiều. Nếu không có bug xác nhận, báo cáo ghi số thật và giải thích ca còn mở.
- **Sinh viên.** Xác nhận từng bug, rà soát ảnh và tự đăng Issue lên repo được chọn.
- **Git.** Commit bug report và evidence được duyệt nếu có.

## S09 – Xây dựng và dùng thử Agent Skill

- **Mục tiêu và liên hệ.** Đáp ứng 10 điểm Agent Skills bằng skill tái sử dụng và lần dùng thật. R09–R10, R16.
- **Tiền điều kiện.** Workflow của S03–S08 đã có ví dụ thực từ một FR hoàn chỉnh.
- **Hoạt động.** Soạn `SKILL.md` gọn, mô tả trigger, đầu vào, chuyển ca thành JSON/spec, ba assertion pattern, review và cập nhật khi điều kiện thay đổi. Nạp skill trong một phiên làm việc mới, dùng trên toàn bộ một FR, lưu prompt/output, review/diff và link run. Dùng workspace thử riêng nếu việc trình diễn làm thay đổi suite đã chốt.
- **Bàn giao.** Skill, hướng dẫn sử dụng, log lần áp dụng và bằng chứng chạy làm tư liệu video.
- **Chấp nhận và kiểm chứng.** Một phiên mới nạp được skill và đi từ một FR đến dataset/spec đã được sinh viên duyệt, chạy ba browser và mở report thật. Ghi kết quả, giới hạn và hành động bảo trì nếu phát sinh.
- **Sinh viên.** Nạp, chạy, đánh giá output và xác minh điểm bắt đầu/kết thúc của demo.
- **Git.** Commit skill và hướng dẫn sau khi thử.

## S10 – Ghi và kiểm tra video

- **Mục tiêu và liên hệ.** Đáp ứng Task 2 (15 điểm) và phần trình diễn Agent Skills. R08–R09, R13.
- **Tiền điều kiện.** S07–S09, có ít nhất một thay đổi AI được sinh viên thực hiện và giải thích được.
- **Hoạt động.** Video bài 5–7 phút theo kịch bản: giới thiệu FR/ID/dữ liệu → chứng minh tác giả → giải thích diff thật → chạy một script đầu-cuối trên cả ba browser → mở HTML report và đọc kết quả. Video skill minh họa gọi skill trên một FR đầy đủ, duyệt kết quả, chạy và mở report. Upload Unlisted và kiểm lại link ở phiên đăng xuất.
- **Bàn giao.** Hai link YouTube, kịch bản ghi mốc thời gian và ghi chú diễn giải nếu cần.
- **Chấp nhận và kiểm chứng.** Video bài ≥5 phút, giọng tiếng Việt của sinh viên, face-cam hoặc cả hai lệnh `whoami` và `hostname`, có chạy thật, browser, report và ít nhất một sửa đổi thật. Link video skill mở được và thể hiện dùng skill đầu-cuối trên một FR.
- **Sinh viên.** Tự ghi hình, thuyết minh, xác thực tác giả, upload và thử link.
- **Git.** Commit link trong README/báo cáo ở S11.

## S11 – Hoàn thiện hồ sơ và tự chấm

- **Mục tiêu và liên hệ.** Đóng gói báo cáo, audit, critique, Git log và bảng tự chấm. R06, R10–R16. Áp dụng toàn bộ rubric.
- **Tiền điều kiện.** S07–S10, bằng chứng thật và dữ liệu phân loại đã chốt.
- **Hoạt động.** Viết/cập nhật báo cáo chính theo từng FR, run và gap thực tế. Điền audit đầy đủ theo N2, một đoạn AI Critique 200–300 từ. Xuất và soát Markdown/PDF. Đếm các chỉ số từ run index, xác minh ≥8 commit có diff thực trong file spec và xuất Git log. Điền điểm theo nguồn chứng cứ, chuẩn bị ví dụ để giải thích ở buổi bảo vệ.
- **Bàn giao.** Ba cặp Markdown/PDF, README, Git log, link GitHub và video, evidence index, bảng tự chấm.
- **Chấp nhận và kiểm chứng.** Số liệu khớp chín báo cáo, PDF đọc được tiếng Việt, mọi item rubric có evidence và bảng điểm cộng đúng. Ghi phạm vi Git log, SHA sinh ra evidence và SHA head nộp bài nếu khác.
- **Sinh viên.** Ký audit, xác nhận verdict/corrections, đếm từ, phê duyệt tự chấm, quyết định bản public và chuẩn bị bảo vệ.
- **Git.** Commit hồ sơ sau kiểm tra. Dùng phạm vi Git log ghi rõ để lần nộp truy được lịch sử script.

## S12 – Rà gói, kiểm tra quyền và nộp Moodle

- **Mục tiêu và liên hệ.** Xác nhận gói hoàn chỉnh, link mở được và nộp đúng hạn. R07–R15. Áp dụng toàn bộ rubric.
- **Tiền điều kiện.** S01, S11, tài khoản Moodle, GitHub và YouTube của sinh viên.
- **Hoạt động.** Đặt đúng tên ZIP, giải nén vào thư mục khác, mở Markdown/PDF/HTML đã xuất, thử link repo/video/Issue ở phiên đăng xuất. Đối chiếu checklist và kích thước upload. Sinh viên công khai repo được chọn, nộp ZIP trên Moodle, mở hoặc tải lại để xác nhận đúng bản.
- **Bàn giao.** ZIP, link public/Unlisted đã kiểm tra và biên nhận hoặc trạng thái Moodle.
- **Chấp nhận và kiểm chứng.** Checklist tất cả mục bắt buộc khớp bản nộp, số điểm trong tên file khớp README, bản tải lại đọc được và Moodle xác nhận thời gian trước hạn.
- **Sinh viên.** Kiểm soát lần công khai/push bài và thao tác nộp. Lưu biên nhận và sẵn sàng bảo vệ nếu được mời.
- **Git.** Ghi SHA release nộp trong hồ sơ. Trạng thái Moodle kiểm tra từ giao diện của sinh viên.

## Tám checkpoint commit test-script

Tên dưới đây là đề xuất. Chỉ đánh dấu checkpoint khi diff làm thay đổi hành vi kiểm thử hoặc coverage của file `.spec.js`. Mỗi commit giữ một nhóm logic chạy độc lập, kèm JSON hoặc support liên quan nếu cần.

| Commit | Bước | Thay đổi test-script phải thấy trong diff | Conventional Commit |
| --- | --- | --- | --- |
| C01 | S04 | `fr-03/request-otp.spec.js` bao phủ email, bước và điều hướng | `test(fr-03): cover password reset entry and navigation` |
| C02 | S04 | `fr-03/reset-password.spec.js` thêm luồng reset thành công và hậu điều kiện đăng nhập | `test(fr-03): verify successful reset and sign-in` |
| C03 | S04 | `fr-03/reset-password.spec.js` thêm các nhánh OTP, độ mạnh và xác nhận mật khẩu | `test(fr-03): cover invalid OTP and password boundaries` |
| C04 | S05 | `fr-09/coupon-checkout.spec.js` thêm kiểm tra tiền phần trăm/cố định và thành tiền | `test(fr-09): verify percentage and fixed discounts` |
| C05 | S05 | `fr-09/coupon-checkout.spec.js` thêm điều kiện đủ ngưỡng và trạng thái mã | `test(fr-09): cover order thresholds and coupon availability` |
| C06 | S05 | `fr-09/coupon-eligibility.spec.js` thêm xác thực qua UI và giới hạn lượt | `test(fr-09): cover sign-in and coupon usage limits` |
| C07 | S06 | `fr-14/category-create-list.spec.js` thêm danh sách, tạo và validation tên | `test(fr-14): cover category listing and name validation` |
| C08 | S06 | `fr-14/category-delete.spec.js` thêm xóa đúng dòng, hậu điều kiện và trạng thái rỗng | `test(fr-14): verify category deletion and persistence` |

Tại mỗi checkpoint, xem diff của spec, chạy ca ảnh hưởng, ghi kết quả thật và lý do đối với fail. Cuối bài, từ gốc repo `eshop-sut` dùng `git log --format="%h %s" --name-status <base-sha>..HEAD -- ":(glob)HW4/automation/specs/**/*.spec.js"` để tìm ứng viên, kiểm từng SHA bằng `git show <sha> -- <spec-path>`, rồi xuất lịch sử Git HW04 và bảng SHA C01–C08 vào `HW4/reports/git-log.txt`. Commit setup, báo cáo, kế hoạch và lịch sử SUT không nằm trong tám checkpoint này.

[Phân tích yêu cầu](requirements-analysis.md) · [Chiến lược kỹ thuật](technical-strategy.md) · [Ma trận truy vết](requirements-traceability.md) · [Checklist nộp bài](final-submission-checklist.md)
