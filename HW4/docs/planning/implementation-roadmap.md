# Lộ trình thực hiện HW04

Ngân sách dự kiến 10 giờ theo đề. Các bước có thể giao nhau khi đã có đầu vào cần thiết. Mỗi bước chỉ chốt khi kiểm tra được tiêu chí tương ứng. Thời gian dự phòng ưu tiên fixture, ca bị chặn và các lượt chạy lại. Đặt mốc hoàn thiện ZIP đủ sớm để kiểm bản tải lên trước hạn Moodle.

| Bước | Phụ thuộc | Phút dự kiến | Kết quả chính |
| --- | --- | ---: | --- |
| S01 | Kế hoạch | 20 | Đã chốt phạm vi, baseline, hạn nộp và tình trạng học liệu |
| S02 | Baseline, thông tin chạy và kết quả đối chiếu học liệu từ S01 | 50 | Đã nghiệm thu phần kỹ thuật và checkpoint sinh viên tự chạy, mở HTML và xác nhận demo |
| S03 | S01, kết quả thử các nhánh ở S02 để chốt | 55 | Cả ba FR có 12 ca chính dự kiến khả thi. S04 đã kiểm 12 ca FR-03, A15–A17 vẫn Blocked |
| S04 | S03 | 60 | FR-03 đạt phần kỹ thuật sau rà soát Chromium với 12 ca tới đích, 5 Pass, 7 Fail |
| S05 | S03 | 65 | FR-09 đạt phần kỹ thuật sau rà soát Chromium với 15 ca tới đích, 12 Pass, 3 Fail mỗi lần |
| S06 | S03 | 55 | FR-14 đạt phần kỹ thuật sau rà soát Chromium, mỗi lượt 12 ca tới đích, 11 Pass, 1 Fail |
| S07 | S04–S06 | 65 | Đã kiểm 9 HTML, 117 lượt tới đích, 84 Pass và 33 Fail. Chờ phần sinh viên tự chạy. |
| S08 | Có fail để triage, chốt sau S07 | 30 | Triage, bug Markdown và Issues nếu có |
| S09 | S03 và một FR đã qua S04, S05 hoặc S06 | 30 | Agent Skill và lần dùng thử trên toàn bộ một FR |
| S10 | S07, S09 | 45 | Hai video Unlisted |
| S11 | Chốt sau S07–S10 | 55 | Báo cáo, phụ lục, Git log và tự chấm |
| S12 | S01, S11 | 30 | Rà ZIP, kiểm tra link, nộp Moodle |
| Dự phòng | S02–S12 | 40 | Xử lý lỗi setup, coverage hoặc chạy lại |
| **Tổng** | | **600** | |

## S01 – Chốt phạm vi và nguồn chấm

**S01 đã chốt ngày 12/12/2026.** [Bảng nghiệm thu S01](s01-scope-baseline.md#rà-soát-nghiệm-thu-s01) ghi bằng chứng theo từng tiêu chí. Sinh viên xác nhận hạn nộp **12:00 trưa ngày 14/12/2026 theo giờ Việt Nam (UTC+07:00)**, sẽ tự nộp Moodle và xác nhận môn không có bài giảng automation. Mã môn cho Appendix A sẽ đối chiếu khi hoàn thiện phụ lục.

- **Mục tiêu và liên hệ.** Xác nhận lựa chọn, nguồn oracle và điều kiện nộp. R01, R12, R14, R16. Task 1 (A, B, C).
- **Tiền điều kiện.** Bộ PDF, quyền đọc ref HW02 và bản SUT hiện có.
- **Hoạt động.** Đối chiếu PDF, `HW02_MAIN_REPORT.md`, README SUT và bài giảng automation có liên quan. Chốt ba FR, vị trí repo bài, baseline SUT và đánh giá Q01–Q08. Ghi quyết định phạm vi FR-14 cùng nguồn và các chính sách còn cần xác nhận.
- **Bàn giao.** Bảng chọn FR, bằng chứng đối chiếu HW02, nguồn trích dẫn, hạn/MSSV được xác nhận, repo dự kiến và danh sách câu hỏi.
- **Chấp nhận và kiểm chứng.** Các FR khớp Pool A–C và HW02. Có nguồn ghi hạn Moodle, xác nhận nhóm và MSSV cho metadata. Quyền repo hoặc câu trả lời TA còn mở được ghi cùng người phụ trách, thời điểm cần quyết định và phần việc đang phụ thuộc. Khởi tạo nhật ký AI ngay nếu dùng AI từ bước này.
- **Sinh viên.** Xác minh MSSV, hạn Moodle và múi giờ, sự phân công trong nhóm, quyền repo/Issues và liên hệ TA khi cần.
- **Git.** Commit kế hoạch riêng. Lưu SHA baseline để audit commit HW04.

## S02 – Chuẩn bị SUT, Playwright và report mẫu

**Đã nghiệm thu ngày 12/12/2026.** Chromium, Firefox WSL và WebKit mỗi engine có một smoke Pass ở lượt kỹ thuật. Bản sao HTML mở được, hai lượt dựng fixture sau reseed đều có 3 Pass và 2 Fail. Hai ca coupon đúng ngưỡng vẫn giữ oracle HTTP 200, kết quả thực tế HTTP 400. Sinh viên đã tự chạy Chromium lúc 15:48 (UTC+07:00), mở HTML và gửi bằng chứng 1 Pass cùng attachment có 5 sản phẩm. [Bảng nghiệm thu S02](s02-environment.md#rà-soát-nghiệm-thu-s02)

- **Mục tiêu và liên hệ.** Xác lập môi trường lặp lại được trước khi mở rộng suite. R03–R05, R12, R16. Task 1 (A, B, C).
- **Tiền điều kiện.** S01 và Node tương thích lockfile.
- **Hoạt động.** Dùng bản sao SUT có thể reset. Cài ba thành phần, ghi phiên bản, pin Playwright và tải ba engine. Đi thử đường đi tới từng nhóm hành vi của ba FR. Chạy một ca smoke thật mỗi engine, kiểm tiêu đề có MSSV và timestamp ISO. Giữ các kết quả smoke riêng với chín lượt chính thức.
- **Bàn giao.** Package/lockfile, cấu hình runner, hướng dẫn chạy local và biên bản smoke có điều kiện đầu, phiên bản và điều kiện reset.
- **Chấp nhận và kiểm chứng.** Backend, storefront và Admin đều đáp ứng. Ba engine đều có kết quả smoke. Một report mẫu mở được sau khi sao chép cả thư mục. Có bảng điều kiện đầu đã thử cho nhóm OTP/bước 2, giỏ đúng ngưỡng và lượt dùng ở FR-09, danh sách 0/1/n ở FR-14. Tái lập một fixture có trạng thái hai lần và so điều kiện đầu.
- **Sinh viên.** Tự chạy smoke, mở report, xác minh đúng môi trường demo và dữ liệu test.
- **Git.** Commit setup nếu có thay đổi. Kiểm các diff spec ở C01–C09 và C10 nếu phát sinh để đối chiếu ngưỡng tám script commits.

## S03 – Thiết kế ca, oracle và AI Audit

**Rà soát ngày 12/12/2026.** Có 42 ca chính, 4 dự phòng và 9 hoãn, kèm JSON truy vết HW02, oracle, dấu hiệu tới đích và nhật ký AI cục bộ. Mỗi FR có 12 ca chính dự kiến khả thi. A15–A17 giữ trạng thái Blocked tại kiểm tra mật khẩu mới. A23–A25 được thêm vào thiết kế theo FR-22 và đã tới mục tiêu trong lượt kỹ thuật S04. Phạm vi reset/OTP bị chặn vẫn theo dõi ở Q04. [Thiết kế và kết quả S03](s03-case-design.md)

- **Mục tiêu và liên hệ.** Chốt tối thiểu 12 ca web phân biệt cho từng FR, có oracle và nền dữ liệu khả thi. R01–R03, R06, R10, R16, F03-1–F14-2. Task 1 (A, B, C).
- **Tiền điều kiện.** S01–S02, ca nguồn HW02, hướng dẫn môn học và các câu hỏi về oracle.
- **Hoạt động.** Dùng nhóm ứng viên ở ma trận. Đi từ yêu cầu → partition/BVA/bảng quyết định → ID → assertion → JSON. Duyệt từng oracle với N5. Ghi ca API gốc được chuyển thành UI, ca trùng bị gộp, ca bổ sung được thiết kế mới và ca không chuyển được kèm lý do. Bắt đầu log AI với prompt/output gốc, gắn ID, thời gian thật và quyết định do sinh viên thực hiện.
- **Bàn giao.** Danh sách ca chốt theo FR, mẫu JSON, liên kết ID HW02, danh sách ca dự phòng và log tương tác thực.
- **Chấp nhận và kiểm chứng.** Bảng cho từng FR có ≥12 ID phân biệt dự kiến khả thi dựa trên các đường đi đã thử, ca dự phòng, ba assertion pattern, điều kiện đầu và dấu hiệu xác định đã tới hành vi đích. Ghi ca trùng/ngoài UI/bị chặn và lý do. Nếu chưa đủ ca khả thi, dùng dự phòng hoặc hỏi TA về giới hạn baseline. Tiếp tục phần có oracle rõ và giữ rủi ro coverage ở trạng thái mở.
- **Sinh viên.** Xác nhận ca nào có oracle rõ, duyệt điều kiện đầu, kiểm tra map HW02, chốt các quyết định còn mở với TA.
- **Git.** Có thể commit tài liệu/thiết kế. Chỉ commit thực sự sửa spec mới tính vào ngưỡng R12.

## S04 – Tạo và review suite FR-03

**Đạt phần kỹ thuật sau rà soát ngày 12/12/2026.** Tập Chromium có 12 ca tới mục tiêu, 5 Pass và 7 Fail tại oracle. Rà soát đã siết kiểm email chưa đăng ký, chặn submit đúng trường và phản hồi hiển thị. A15–A17 và luồng reset thiếu điều kiện đầu được ghi riêng. HTML chính thức và review cá nhân của sinh viên tiếp tục được ghi theo thực tế. [Biên bản rà soát S04](s04-fr-03.md#rà-soát-s04)

- **Mục tiêu và liên hệ.** Đủ ca qua UI cho hai bước, OTP và xác thực mật khẩu mới. F03-1–F03-4, R02–R06, R10, R12, R16. Task 1 - Feature A.
- **Tiền điều kiện.** S03, tài khoản và OTP demo hoạt động đủ để chuẩn bị ca.
- **Hoạt động.** Làm ba vòng AI-first theo C01–C03. Tách bước 1, đổi mật khẩu hợp lệ và validation âm/biên. Điền JSON và bổ sung assertion cho hậu điều kiện. Dùng tài khoản tách biệt để chạy lại từng ca trước khi chạy batch Chromium.
- **Bàn giao.** Spec FR-03, `fr-03.json`, diff review và phần audit cho FR-03.
- **Chấp nhận và kiểm chứng.** Đối chiếu ≥12 ID mục tiêu với kết quả chạy thử Chromium, gồm assert đã tới mục tiêu hoặc lỗi SUT trực tiếp ở chính mục tiêu. Ghi riêng ca step 2 không tới mục tiêu và thay bằng ứng viên đã duyệt khi khả thi. Kiểm ba assertion pattern theo ID trong ma trận.
- **Sinh viên.** Duyệt output AI trước khi dùng, kiểm precondition, chạy ca dương và ca âm, đọc diff, ghi verdict và lý do sửa vào audit. Xác nhận rằng lỗi ở bước trước không được tính thành pass của assertion bước sau.
- **Git.** C01, C02, C03.

## S05 – Tạo và review suite FR-09

**Đạt phần kỹ thuật sau rà soát ngày 12/12/2026.** Hai vòng Chromium cùng có 15 ca tới mục tiêu, 12 Pass và 3 Fail. Các sửa đổi làm rõ dữ liệu request/UI và hậu điều kiện đơn/lượt dùng. B01 ghi sai lệch công thức phần trăm, B04/B07 ghi HTTP 400 đúng ngưỡng. B15 ghi lượt 0→1→2 từ hai đơn UI. Có HTML, dữ liệu, bảng quyết định và nhật ký. Lượt chính thức và review cá nhân còn theo hồ sơ nộp. [Biên bản rà soát S05](s05-fr-09.md#rà-soát-s05)

- **Mục tiêu và liên hệ.** Đủ ca qua UI cho C1–C5, biên tổng đơn, công thức và lượt dùng. F09-1–F09-2, R02–R06, R10, R12, R16. Task 1 - Feature B.
- **Tiền điều kiện.** S03, fixture sản phẩm/mã và người dùng độc lập.
- **Hoạt động.** Làm ba vòng AI-first theo C04–C06. Thiết lập giỏ theo giá và số lượng fixture, chạy các ca phần trăm/cố định và ngưỡng dưới/tại/trên. Dùng trạng thái độc lập cho mã không tồn tại, inactive, hết hạn, khách chưa đăng nhập và ca lượt dùng. Tính tiền giảm từ input và so sánh UI bằng các số kỳ vọng từ JSON.
- **Bàn giao.** Spec FR-09, `fr-09.json`, mô tả fixture, diff review và audit.
- **Chấp nhận và kiểm chứng.** Chromium có ≥12 ID mục tiêu với bằng chứng đã tới hành vi đích. Bảng quyết định ghi C1–C5, tiền trước giảm, tiền giảm và tiền cuối theo ca thích hợp. Với giới hạn lượt, xác minh trạng thái bắt đầu và nguồn tạo lượt. Kiểm ba assertion pattern theo ID.
- **Sinh viên.** Duyệt output AI và diff, tự kiểm tổng giỏ và công thức, xác nhận trạng thái login/lượt dùng, chạy ca đại diện và ghi verdict trước commit.
- **Git.** C04, C05, C06.

## S06 – Tạo và review suite FR-14

**Đạt phần kỹ thuật sau rà soát ngày 12/12/2026.** Hai lượt Chromium có cùng 12 ca tới mục tiêu, 11 Pass và 1 Fail. Ca C-FR14-08 ghi HTTP 200 và dòng tên rỗng cả trước lẫn sau tải lại. Oracle giữ nguyên. Fixture được khôi phục. Có diff, nhật ký và HTML mới cho lần rà soát. Hồ sơ cá nhân và chín lượt chính thức còn mở. S07 chưa bắt đầu. [Biên bản rà soát S06](s06-fr-14.md#rà-soát-s06)

- **Mục tiêu và liên hệ.** Đủ ca qua giao diện Admin cho Thêm/Xem/Xóa và tên bắt buộc. F14-1–F14-2, R02–R06, R10, R12, R16. Task 1 - Feature C.
- **Tiền điều kiện.** S03, tài khoản Admin demo và phạm vi Thêm/Xem/Xóa đã chốt ở Q02.
- **Hoạt động.** Làm theo ba nhóm C07–C09. Dùng danh mục fixture cho danh sách 0/1/n, tạo với tên thường/Unicode/biên 1–2 ký tự, từ chối tên rỗng, xóa đúng dòng và kiểm tra sau tải lại. Kiểm tra ca dự phòng nếu chuẩn bị trạng thái danh sách rỗng gặp vấn đề.
- **Bàn giao.** Spec FR-14, `fr-14.json`, quyết định phạm vi Sửa, diff review và audit.
- **Chấp nhận và kiểm chứng.** Chromium có ≥12 ID mục tiêu với hành vi UI phân biệt. Run thử chứng minh khả năng tái tạo trạng thái 0/1/n và xác minh đúng danh mục bị tác động, có ba assertion pattern theo ID. Ghi quyết định Q02 hoặc điểm còn thiếu bằng chứng.
- **Sinh viên.** Duyệt output AI, mapping HW02, oracle tên rỗng và phạm vi Sửa. Kiểm diff, chạy ca đại diện và ghi verdict trước commit.
- **Git.** C07 `1926776a`, C08 `9d96fe1f`, C09 `b97c7c09` và rà soát `2af7c1f3`. Mỗi SHA thay đổi spec FR-14.

## S07 – Chạy chính thức trên ba browser

**Đã hoàn tất phần kỹ thuật ngày 12/12/2026.** Codex chạy 39 ID trên Chromium, Firefox và WebKit. Cả chín cặp đạt ngưỡng 12 ID tới mục tiêu. Đã thay lượt FR-14 Firefox và ba lượt FR-09 sau khi sửa helper. Mỗi cặp có một HTML được chọn. Checkpoint sinh viên tự chạy và đối chiếu cá nhân còn mở. S08 chưa bắt đầu. [Biên bản S07](s07-browser-runs.md) · [Chỉ mục](../../reports/run-index.md)

- **Mục tiêu và liên hệ.** Thu đủ kết quả thật, quy về từng FR/browser/ID. R04–R06, R12, R13. Task 1 (A, B, C).
- **Tiền điều kiện.** S04–S06, SHA suite, SUT và fixture đã chốt, có MSSV thực.
- **Hoạt động.** Chốt suite SHA, SUT SHA, fixture và các ID đã duyệt. Chạy 3 × 3 lượt riêng. Ghi lệnh, mã thoát, timestamp ISO và report theo run ID. Kiểm từng ca và attachment. Áp dụng quy tắc chọn bằng chứng ở [chiến lược kỹ thuật](technical-strategy.md) khi chạy lại hoặc đổi SHA.
- **Bàn giao.** Chín thư mục HTML có attachment, run index, dữ liệu đầu vào, log và bảng trạng thái.
- **Chấp nhận và kiểm chứng.** Chín cặp có chín report đã chọn, đều hiện người chạy và ISO timestamp. So khớp các ID đã tới hành vi đích với ngưỡng ≥12 ca mỗi FR trên mỗi browser. Với ca gián đoạn hoặc lỗi môi trường, phục hồi và chạy lại hoặc ghi thiếu hụt còn mở. Lưu run index và log để kiểm được tập ca, phiên bản và thống kê.
- **Sinh viên.** Tự chạy, xác minh thời gian/môi trường, đối chiếu report với terminal và lưu screenshot gốc.
- **Git.** Commit bộ report được chọn sau review evidence. Nếu spec thay đổi để xử lý lỗi test, ghi commit thực và chạy lại lượt liên quan.

## S08 – Triage fail và ghi bug

- **Mục tiêu và liên hệ.** Ghi đúng lỗi SUT đã xác nhận. R06–R07, R13. Task 1 (A, B, C).
- **Tiền điều kiện.** Có kết quả cần triage từ S04–S07. Chốt bảng sau bộ report chính thức S07. Dùng quyền đăng Issue đã xác nhận nếu phát hiện bug.
- **Hoạt động.** Đối chiếu fail với oracle. Tái kiểm tra thủ công trong SUT local, phân biệt với lỗi fixture/môi trường và ca thiếu oracle. Với lỗi nghiệp vụ đã xác nhận, tạo một record Markdown và một GitHub Issue kèm ảnh. Ghi môi trường, test ID, bước thao tác, expected, actual, screenshot, mức ảnh hưởng, link report và danh mục lỗi trùng. Khi sửa script, cập nhật S07 và đính đúng evidence của lần chạy mới.
- **Bàn giao.** Bảng triage, `bug-report.md`, ảnh hợp lệ và URL Issue nếu có.
- **Chấp nhận và kiểm chứng.** Mỗi fail/blocked có phân loại hoặc lý do chờ xác nhận. Mỗi bug được báo có tiêu đề, môi trường, bước thực hiện, expected/actual, impact, severity/priority, ảnh thật trong Issue và link hai chiều. Nếu không có bug xác nhận, báo cáo ghi số thật và giải thích ca còn mở. Nếu có sửa spec hợp lệ ở bước này, áp dụng C10 và quay lại S07 cho lượt chịu ảnh hưởng.
- **Sinh viên.** Xác nhận từng bug, rà soát ảnh và tự đăng Issue lên repo được chọn.
- **Git.** Commit bug report và evidence được duyệt nếu có.

## S09 – Xây dựng và dùng thử Agent Skill

- **Mục tiêu và liên hệ.** Đáp ứng 10 điểm Agent Skills bằng skill tái sử dụng và lần dùng thật. R09–R10, R16.
- **Tiền điều kiện.** S03 và ít nhất một FR đã chốt tập ca tại S04, S05 hoặc S06. Có thể soạn skill sớm và chọn FR đầu tiên đủ điều kiện để chạy thử.
- **Hoạt động.** Soạn `SKILL.md` gọn, mô tả trigger, đầu vào, chuyển ca thành JSON/spec, ba assertion pattern, review và cập nhật khi điều kiện thay đổi. Nạp skill trong một phiên làm việc mới, dùng trên toàn bộ một FR, lưu prompt/output, review/diff và link run. Dùng workspace thử riêng nếu việc trình diễn làm thay đổi suite đã chốt.
- **Bàn giao.** Skill, hướng dẫn sử dụng, log lần áp dụng và bằng chứng chạy làm tư liệu video.
- **Chấp nhận và kiểm chứng.** Một phiên mới nạp được skill và áp dụng cho cả tập ca đã chọn của một FR, có dataset/spec được sinh viên duyệt, log lệnh, ba browser và report thật. Ghi session ID hoặc đường dẫn transcript, diff và run ID. Các lượt demo skill lưu riêng với bộ chính thức, trừ khi chúng đáp ứng đầy đủ điều kiện chọn ở S07.
- **Sinh viên.** Nạp, chạy, đánh giá output và xác minh điểm bắt đầu/kết thúc của demo.
- **Git.** Commit skill và hướng dẫn sau khi thử.

## S10 – Ghi và kiểm tra video

- **Mục tiêu và liên hệ.** Đáp ứng Task 2 (15 điểm) và phần trình diễn Agent Skills. R08–R09, R13.
- **Tiền điều kiện.** S07 và S09, có ít nhất một chỉnh sửa sau khi sinh viên review script do AI tạo.
- **Hoạt động.** Video bài ít nhất 5 phút, gồm FR/ID/dữ liệu, xác thực tác giả, diff thật, một script chạy đầu-cuối trên cả ba browser, HTML report và diễn giải kết quả. Video skill cho thấy gọi skill trên một FR đầy đủ, duyệt kết quả, chạy và mở report. Upload Unlisted và kiểm link ở phiên đăng xuất.
- **Bàn giao.** Hai link YouTube, kịch bản ghi mốc thời gian và ghi chú diễn giải nếu cần.
- **Chấp nhận và kiểm chứng.** Video bài ≥5 phút, giọng tiếng Việt của sinh viên, face-cam hoặc cả hai lệnh `whoami` và `hostname`, có chạy thật, browser, report và ít nhất một sửa đổi thật. Đối chiếu mốc thời gian video với ID ca, diff và report. Link skill mở được và đối chiếu với phiên, tập ca của FR và report đã ghi ở S09.
- **Sinh viên.** Tự ghi hình, thuyết minh, xác thực tác giả, upload và thử link.
- **Git.** Commit link trong README/báo cáo ở S11.

## S11 – Hoàn thiện hồ sơ và tự chấm

- **Mục tiêu và liên hệ.** Đóng gói báo cáo, audit, critique, Git log và bảng tự chấm. R06, R10–R16. Áp dụng toàn bộ rubric.
- **Tiền điều kiện.** S07–S10, bằng chứng thật và dữ liệu phân loại đã chốt.
- **Hoạt động.** Có thể soạn khung sớm. Chốt báo cáo chính theo từng FR, run và gap thực tế, đính Appendix A hai định dạng. Hoàn thiện audit N2 và một đoạn AI Critique 200–300 từ. Xuất/soát Markdown/PDF, đối soát thống kê và tập hợp ≥8 SHA có diff chức năng trong spec. Điền điểm từ bằng chứng của năm dòng rubric.
- **Bàn giao.** Ba cặp Markdown/PDF, README, Git log, link GitHub và video, evidence index, bảng tự chấm.
- **Chấp nhận và kiểm chứng.** Số liệu khớp chín báo cáo, PDF đọc được tiếng Việt và Appendix A có thể tìm/mở ở cả MD/PDF. Mỗi dòng rubric có evidence hoặc thiếu hụt được nêu rõ. Bảng điểm cộng đúng. Ghi phạm vi Git log, SHA chạy và SHA nhánh public. Khi khác SHA, kiểm các thay đổi ảnh hưởng đến cách tái chạy.
- **Sinh viên.** Ký audit, xác nhận verdict/corrections, đếm từ, phê duyệt tự chấm, quyết định bản public và chuẩn bị bảo vệ.
- **Git.** Commit hồ sơ sau kiểm tra. Dùng phạm vi Git log ghi rõ để lần nộp truy được lịch sử script.

## S12 – Rà gói, kiểm tra quyền và nộp Moodle

- **Mục tiêu và liên hệ.** Xác nhận gói hoàn chỉnh, link mở được và nộp đúng hạn. R07–R15. Áp dụng toàn bộ rubric.
- **Tiền điều kiện.** S01, S11, tài khoản Moodle, GitHub và YouTube của sinh viên.
- **Hoạt động.** Công bố bản bài nộp theo quyền của sinh viên. Kiểm repo public từ phiên đăng xuất và bản clone mới. Đặt đúng tên ZIP, giải nén vào thư mục khác, mở Markdown/PDF/HTML đã xuất, thử link repo/video/Issue. Đối chiếu checklist và kích thước upload. Nộp Moodle, mở hoặc tải lại để xác nhận đúng bản.
- **Bàn giao.** ZIP, link public/Unlisted đã kiểm tra và biên nhận hoặc trạng thái Moodle.
- **Chấp nhận và kiểm chứng.** Checklist bắt buộc khớp bản nộp, repo public có đủ file và ≥8 SHA kiểm được, số điểm trong tên file khớp README. Bản tải lại đọc được và Moodle xác nhận thời gian trước hạn.
- **Sinh viên.** Kiểm soát lần công khai/push bài và thao tác nộp. Lưu biên nhận và sẵn sàng bảo vệ nếu được mời.
- **Git.** Ghi SHA release nộp trong hồ sơ. Trạng thái Moodle kiểm tra từ giao diện của sinh viên.

## Checkpoint commit test-script

Tên dưới đây là đề xuất. C01–C09 là chín cơ hội độc lập để có dư địa cho ngưỡng tám commit của đề. C10 là cơ hội bổ sung nếu triage phát hiện lỗi test có bằng chứng. Mỗi commit có một thay đổi hành vi kiểm thử hoặc coverage trong `.spec.js`, kèm JSON hoặc support liên quan nếu cần. Khi ca đích bất khả thi, chọn ca dự phòng thuộc nhóm cùng mục đích và ghi quyết định trong bảng truy vết.

| Commit | Bước | Thay đổi test-script phải thấy trong diff | Conventional Commit |
| --- | --- | --- | --- |
| C01 | S04 | `fr-03/request-otp.spec.js` bao phủ email, bước, điều hướng và dấu bắt buộc (A01–A05, A18, A24) | `test(fr-03): cover password reset entry and navigation` |
| C02 | S04 | `fr-03/reset-password.spec.js` kiểm cấu trúc form bước 2 qua A19/A23. Nếu A06–A07 đủ điều kiện thì kiểm luồng reset hợp lệ và đăng nhập sau đổi mật khẩu. | `test(fr-03): verify password reset form and sign-in flow` |
| C03 | S04 | `fr-03/reset-password.spec.js` kiểm ràng buộc và phản hồi khi submit qua A20/A21/A25. A08–A17 chỉ triển khai theo mức khả thi đã xác minh. | `test(fr-03): verify reset form validation and feedback` |
| C04 | S05 | `fr-09/coupon-checkout.spec.js` kiểm tiền phần trăm/cố định và thành tiền (B01–B02) | `test(fr-09): verify percentage and fixed discounts` |
| C05 | S05 | `fr-09/coupon-checkout.spec.js` kiểm ngưỡng và trạng thái mã (B03–B11) | `test(fr-09): cover order thresholds and coupon availability` |
| C06 | S05 | `fr-09/coupon-eligibility.spec.js` kiểm điều kiện đăng nhập qua UI và giới hạn lượt (B12–B15) | `test(fr-09): cover sign-in and coupon usage limits` |
| C07 | S06 | `fr-14/category-create-list.spec.js` kiểm danh sách 0/1/n và tạo từ trạng thái có dữ liệu hoặc rỗng (C-FR14-01 đến 05, C-FR14-12) | `test(fr-14): cover listing and category creation` |
| C08 | S06 | `fr-14/category-delete.spec.js` kiểm xóa đúng dòng, hậu điều kiện và trạng thái rỗng (C-FR14-09 đến 11) | `test(fr-14): verify category deletion and persistence` |
| C09 | S06 | `fr-14/category-create-list.spec.js` kiểm tên theo biên 0/1/2 ký tự và không thêm bản ghi khi tên rỗng (C-FR14-06 đến 08) | `test(fr-14): cover required name and length boundaries` |
| C10 | S07–S08, dự phòng | Khắc phục false pass hoặc lỗi test được chứng minh khi chạy bằng cách sửa assertion, precondition hoặc hậu điều kiện trực tiếp trong spec. Lưu diff và kết quả kiểm tra lại. | `test(hw4): correct an assertion found during triage` |

Sau mỗi checkpoint, xem diff spec, chạy ca ảnh hưởng và ghi ID, SHA, kết quả thật cùng lý do fail. Từ gốc repo `eshop-sut`, dùng `git log --format="%h %s" --name-status <base-sha>..<submission-ref> -- ":(glob)HW4/automation/specs/**/*.spec.js"` để tìm ứng viên. Dùng `git show <sha> -- <spec-path>` để kiểm diff thật và `git merge-base --is-ancestor <sha> <submission-ref>` để kiểm SHA còn trong nhánh nộp. Xuất Git log dạng văn bản với hai mốc phạm vi, ≥8 SHA, message, đường dẫn spec, ID ca và bằng chứng kiểm tra. Các commit chỉ đổi tài liệu, data, helper, format hoặc cấu hình không đóng góp vào số tám. Giữ các diff này trong lịch sử trên nhánh public. Nếu sau rà soát còn dưới tám, chỉ thêm công việc tăng coverage hoặc sửa chất lượng kiểm thử có căn cứ. Nếu chưa đủ, ghi thiếu hụt khi tự chấm.

[Phân tích yêu cầu](requirements-analysis.md) · [Chiến lược kỹ thuật](technical-strategy.md) · [Ma trận truy vết](requirements-traceability.md) · [Checklist nộp bài](final-submission-checklist.md)
