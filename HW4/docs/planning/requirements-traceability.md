# Ma trận truy vết HW04

Ma trận ghi tiêu chí và bằng chứng dự kiến. S01 đã có bằng chứng đối chiếu tài liệu và Git theo phần trạng thái bên dưới. Các lượt chạy, video và hồ sơ nộp còn chờ bằng chứng thực hiện. Xem [mã yêu cầu và nguồn](requirements-analysis.md) và [lộ trình S01–S12](implementation-roadmap.md).

## Trạng thái thực hiện S01

Ngày 12/12/2026, [bảng nghiệm thu S01](s01-scope-baseline.md#rà-soát-nghiệm-thu-s01) lưu kết quả rà soát. Trạng thái của mỗi yêu cầu dưới đây áp dụng cho phần công việc S01.

| Yêu cầu | Đã xác minh | Phần còn mở |
| --- | --- | --- |
| R01 | FR-03/A, FR-09/B, FR-14/C khớp báo cáo HW02 tại `235938f9` và Pool A–C của đề. Sinh viên xác nhận không trùng trong nhóm. FR-14 dùng Thêm/Xem/Xóa theo README và xác nhận của sinh viên. | Đưa bảng phạm vi và nguồn HW02 vào báo cáo chính. |
| R02 | Đối chiếu yêu cầu AI-first và tài liệu tham khảo Playwright. Sinh viên xác nhận môn không có bài giảng automation để đối chiếu theo §6. | Spec, JSON và kiểm thử ở các bước sau. |
| R10 | Kiểm được mốc prompt, xác nhận sinh viên và hai bản sao đính kèm trong nhật ký AI cục bộ. | Sinh viên rà soát artifact, điền verdict/fix và hoàn thiện Appendix A. |
| R12 | Xác minh baseline, nhánh remote, repo công khai và Issues đang bật. Sinh viên xác nhận quyền đưa nhánh lên repo và đăng Issue. | Link tới bản nộp và 8 commit thay đổi test-script cần được kiểm ở các bước thực hiện. Xem tiến độ mới nhất ở bảng S02. |
| R14 | Đối chiếu quy cách ZIP và Moodle theo đề. Sinh viên xác nhận hạn nộp 12:00 trưa ngày 14/12/2026 theo giờ Việt Nam (UTC+07:00) và sẽ tự nộp. | Bằng chứng nộp phát sinh ở S12. |
| R16 | Đối chiếu Playwright và HTML reporter trong chiến lược với công cụ đề cho phép. Ghi Codex đã hỗ trợ S01. | Minh chứng năng lực Bloom-AI và khai báo đầy đủ công cụ theo thực tế ở các bước sau. |

## Trạng thái thực hiện S02

Kết quả đối chiếu sau khi sửa nằm trong [bảng nghiệm thu S02](s02-environment.md#rà-soát-nghiệm-thu-s02). Phần kỹ thuật đạt, checkpoint của sinh viên còn mở.

| Yêu cầu | Đã xác minh trong S02 | Phần còn mở |
| --- | --- | --- |
| R03 | JSON riêng cung cấp số sản phẩm seed, ngưỡng và tổng giỏ, số danh mục. Probe dùng assertion trạng thái UI, cấu trúc danh sách, giá trị request/HTTP và hậu điều kiện lượt dùng. | Kiểm JSON, ≥12 ca và ≥3 pattern assertion trên suite của từng FR ở các bước sau. |
| R04 | Smoke Pass trên Chromium và WebKit ở Windows, Firefox ở Ubuntu WSL. | Cần đủ chín lượt chính thức theo cặp FR × browser ở S07. |
| R05 | Đã mở năm HTML report của đợt rà soát, gồm bản sao Chromium. Tất cả có dòng MSSV, ISO và attachment tương ứng. Chỉ mục ghi Codex là người chạy kỹ thuật. | Sinh viên tự chạy smoke, mở HTML, xác nhận demo và tự thực thi các lượt chính thức. |
| F03-1, F09-1–F09-2, F14-1 | Đã thử được form bước 2, giỏ đúng ngưỡng và lượt dùng, danh sách 0/1/3. Hai lượt probe tái lập có 3 Pass và 2 Fail. Fail tại ngưỡng FR-09 có bằng chứng request, phản hồi và đối chiếu oracle. | Các probe mới xác minh điều kiện đầu. Các ca nghiệp vụ và triage chính thức theo lộ trình. |
| R10, R16 | Có nhật ký prompt S02 và rà soát, khóa phiên bản Playwright và bằng chứng thực thi cục bộ. | Sinh viên ghi verdict, sửa đổi và hoàn thiện Appendix A. |
| R12 | Hai commit ứng viên tại local `8e2f5ef5`, `8fa9254d` có diff thực trong `.spec.js`. Commit lưu trữ `44adb556` không có diff spec. | `origin/hw4/phuc` hiện có 0/8 ứng viên. C01–C09 là các cơ hội cho suite nghiệp vụ. Kiểm lại đếm SHA trên nhánh công khai, báo cáo HTML và Git log khi nộp. |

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

## Danh mục ca web dự kiến

ID có tiền tố `A`, `B`, `C` tương ứng FR-03, FR-09, FR-14. Cột HW02 là ID gốc hoặc ca phát triển thêm từ ý tưởng HW02. Ở S03, chốt oracle, chi tiết điều kiện đầu và dữ liệu JSON. Cùng một kịch bản và oracle chạy trên ba browser vẫn là một ca. Ca mới cần kiểm tra hành vi riêng và có lý do bổ sung.

### FR-03 – Pool A (S04, C01–C03, 25 điểm)

| ID | Rule | Ca HW02 | Kỳ vọng web |
| --- | --- | --- | --- |
| A01 | F03-1 | TC-FORGOT-001 | Email demo đã đăng ký chuyển sang bước nhập mã và hiển thị OTP đúng 6 chữ số. |
| A02 | F03-1 | TC-FORGOT-002 | Email chưa đăng ký không tiếp tục được luồng reset có mã hợp lệ. Nội dung thông báo phụ thuộc oracle đã chốt. |
| A03 | F03-1 | TC-FORGOT-003 | Kiểm validation định dạng tại form. Kiểm loại trường email theo FR-22 và xác định phản hồi quan sát được từ tầng nào để phân biệt với email chưa đăng ký ở A02. |
| A04 | F03-1 | TC-FORGOT-004 | “Quay lại đăng nhập” đưa người dùng về trang đăng nhập. |
| A05 | F03-1 | TC-UI-IND-001 | Chỉ báo phản ánh đúng bước hiện tại, ở cả bước yêu cầu mã và bước đặt lại. |
| A06 | F03-2 | TC-FORGOT-005 | Mật khẩu mới hợp lệ dài 8 ký tự được lưu, đăng nhập thành công bằng mật khẩu mới. |
| A07 | F03-2 | TC-FORGOT-006 | Mật khẩu hợp lệ dài 9 ký tự được chấp nhận. |
| A08 | F03-2 | TC-FORGOT-007 | Mật khẩu dài 7 ký tự bị từ chối, trạng thái đổi mật khẩu không thành công. |
| A09 | F03-2 | TC-FORGOT-008 | Thiếu chữ hoa bị từ chối. |
| A10 | F03-2 | TC-FORGOT-009 | Thiếu chữ thường bị từ chối. |
| A11 | F03-2 | TC-FORGOT-010 | Thiếu chữ số bị từ chối. |
| A12 | F03-2 | TC-FORGOT-011 | Thiếu ký tự đặc biệt hợp lệ bị từ chối. |
| A13 | F03-2 | TC-FORGOT-013 | Xác nhận không khớp bị từ chối khi có trường xác nhận. Nếu trường bị thiếu, ghi Blocked cho hành vi đối chiếu và kiểm riêng sự hiện diện của trường ở A19. |
| A14 | F03-3 | TC-FORGOT-014 | Mã nhập sai dù đúng định dạng bị từ chối. |
| A15 | F03-3 | TC-FORGOT-015 | OTP dài 5 chữ số bị từ chối hoặc UI ngăn gửi. |
| A16 | F03-3 | TC-FORGOT-016 | OTP dài 7 chữ số không được chấp nhận như mã hợp lệ. Khi UI giới hạn độ dài, ghi rõ giá trị thực đã vào ô. |
| A17 | F03-3 | TC-FORGOT-017 | OTP có ký tự không phải số không được chấp nhận. |

**Ca dự phòng.** A18 kiểm trường email rỗng ở bước 1 (`TC-BVA-TRANS-002`). A19 kiểm sự hiện diện và kiểu password của trường xác nhận (FR-03/FR-22). A20 và A21 kiểm lần lượt trường OTP và mật khẩu mới là đầu vào bắt buộc ở bước 2 (FR-03). Với A20/A21, dùng trạng thái của trường tương ứng để quy kết nguyên nhân. Còn một rule FR-03 về liên kết OTP với email. Ghi kết quả rà soát oracle, khả năng quan sát từ UI và khoảng trống chưa xác minh ở S03/S08. Thời hạn/vô hiệu hóa theo SEC-07 là nội dung tham khảo.

### FR-09 – Pool B (S05, C04–C06, 25 điểm)

| ID | Rule | Ca HW02 | Kỳ vọng web |
| --- | --- | --- | --- |
| B01 | F09-2 | TC-COUPON-001 | SAVE10 hợp lệ cho tổng đơn rõ ràng trên ngưỡng, hiển thị tiền giảm 10% và thành tiền đúng. |
| B02 | F09-2 | TC-COUPON-002 | BIGBUY hợp lệ cho tổng đơn rõ ràng trên ngưỡng, hiển thị giảm 50.000 ₫ và thành tiền đúng. |
| B03 | F09-1 | TC-BVA-COUPON-001 | SAVE10 dưới ngưỡng 1 ₫ bị từ chối. |
| B04 | F09-1 | TC-BVA-COUPON-002 | SAVE10 đúng 300.000 ₫ được chấp nhận. |
| B05 | F09-1 | TC-BVA-COUPON-003 | SAVE10 trên ngưỡng 1 ₫ được chấp nhận. Chỉ đo điều kiện hợp lệ ở biên này khi quy tắc làm tròn chưa rõ. |
| B06 | F09-1 | TC-BVA-COUPON-004 | BIGBUY dưới ngưỡng 1 ₫ bị từ chối. |
| B07 | F09-1 | TC-BVA-COUPON-005 | BIGBUY đúng 500.000 ₫ được chấp nhận. |
| B08 | F09-1 | TC-BVA-COUPON-006 | BIGBUY trên ngưỡng 1 ₫ được chấp nhận. |
| B09 | F09-1 | TC-COUPON-006 | Mã không tồn tại bị từ chối. |
| B10 | F09-1 | TC-COUPON-007 | Mã mẫu inactive bị từ chối khi các điều kiện khác đạt. |
| B11 | F09-1 | TC-COUPON-008 | Mã EXPIRED bị từ chối dù giỏ đủ ngưỡng. |
| B12 | F09-1 | TC-COUPON-009 | Khách chưa đăng nhập không áp dụng được mã qua luồng checkout thông thường. |
| B13 | F09-1 | TC-COUPON-010 | Người dùng đã dùng đủ một lượt không được giảm tiền ở đơn tiếp theo với mã giới hạn một lượt. |
| B14 | F09-1 | TC-BVA-COUPON-010 | Người dùng đã dùng một lượt vẫn còn đủ điều kiện cho lượt thứ hai của mã giới hạn hai lượt. |
| B15 | F09-1, F09-2 | TC-BVA-COUPON-011, TC-COUPON-017 | Sau hai đơn thành công sử dụng mã hai lượt, đơn tiếp theo không được giảm với mã đó. |

Các ca từ chối kiểm tổng đơn chưa giảm nếu UI checkout vẫn truy cập được. Với B12, phân biệt khách bị chặn ở cửa vào checkout với khách vào được nhưng không thể áp dụng mã. Ghi đúng điểm bị chặn. B16 dự phòng theo `TC-COUPON-013`, kiểm không có giảm giá khi để mã trống nếu chốt được oracle UI. Các quy tắc chuẩn hóa chữ hoa/thường, làm tròn và biên thời gian chờ xác nhận theo Q03.

### FR-14 – Pool C (S06, C07–C09, 25 điểm)

| ID | Rule | Ca HW02 | Kỳ vọng web Admin |
| --- | --- | --- | --- |
| C-FR14-01 | F14-1 | TC-CAT-013, chuyển thành UI | Bảng nhiều danh mục hiển thị đúng ID và tên fixture đã chuẩn bị. |
| C-FR14-02 | F14-1 | TC-BVA-CAT-013, chuyển thành UI | Với fixture rỗng, bảng đã tải nhưng không có dòng dữ liệu. |
| C-FR14-03 | F14-1 | TC-BVA-CAT-014, chuyển thành UI | Với đúng một danh mục, bảng hiển thị duy nhất dòng đó. |
| C-FR14-04 | F14-1 | TC-CAT-001, chuyển thành UI | Thêm tên hợp lệ trong danh sách đang có dữ liệu, bảng xuất hiện đúng một dòng mới phù hợp. |
| C-FR14-05 | F14-1 | TC-CAT-002, chuyển thành UI | Tên tiếng Việt có dấu sau khi tạo được hiển thị nguyên vẹn cả sau tải lại. |
| C-FR14-06 | F14-1 | TC-CAT-003, chuyển thành UI | Tên hợp lệ một ký tự được thêm. |
| C-FR14-07 | F14-1 | TC-BVA-CAT-003, chuyển thành UI | Tên hợp lệ hai ký tự được thêm. |
| C-FR14-08 | F14-1 | TC-CAT-024 | Tên là chuỗi rỗng không tạo danh mục hoặc bản ghi trống sau tải lại. |
| C-FR14-09 | F14-2 | TC-CAT-019, chuyển thành UI | Danh mục đích không có sản phẩm liên kết biến mất và vẫn vắng mặt sau tải lại. |
| C-FR14-10 | F14-2 | TC-CAT-025, biến thể | Khi xóa một mục giữa nhiều dòng, ID và tên của các dòng đối chứng được bảo toàn. |
| C-FR14-11 | F14-1, F14-2 | TC-BVA-CAT-013/014, biến thể | Xóa danh mục cuối chuyển bảng từ một dòng về không dòng dữ liệu. |
| C-FR14-12 | F14-1 | TC-BVA-CAT-013/014, biến thể | Thêm vào danh sách đang rỗng chuyển bảng từ không dòng lên đúng một dòng dữ liệu. |

C-FR14-13 dự phòng cho tên có dấu câu thông thường từ `TC-CAT-002`. C-FR14-14 dự phòng cho luồng thêm lại danh mục fixture đã xóa, phát triển từ `TC-CAT-025`. Chỉ chọn nếu oracle và hành vi quan sát phân biệt được với ca đã chốt. Theo Q02, phạm vi web gồm Thêm/Xem/Xóa. Tên chỉ có dấu cách (`TC-CAT-006`) và xóa mục có liên kết (`TC-CAT-020`) cần xác nhận oracle trước khi đưa vào suite.

## Ma trận evidence thực thi

| Suite | Chromium | Firefox | WebKit | Kiểm tra |
| --- | --- | --- | --- | --- |
| FR-03 | `html/<run-id>/fr-03/chromium/` | `html/<run-id>/fr-03/firefox/` | `html/<run-id>/fr-03/webkit/` | Mỗi cặp có ≥12 ca từ nhóm A sau khi chốt |
| FR-09 | `html/<run-id>/fr-09/chromium/` | `html/<run-id>/fr-09/firefox/` | `html/<run-id>/fr-09/webkit/` | Mỗi cặp có ≥12 ca từ nhóm B sau khi chốt |
| FR-14 | `html/<run-id>/fr-14/chromium/` | `html/<run-id>/fr-14/firefox/` | `html/<run-id>/fr-14/webkit/` | Mỗi cặp có ≥12 ca từ nhóm C sau khi chốt |

Đường dẫn tính từ `reports/`. Mỗi cặp có một lượt được đánh dấu để đưa vào thống kê chính thức. Ghi một lần ở cấp lượt thông tin MSSV, timestamp ISO, lệnh, mã thoát, browser/version, đường dẫn report, SUT SHA, suite SHA, bộ dữ liệu và kết quả kiểm điều kiện đầu. Ở cấp ca dùng khóa `FR + case ID + browser + run ID` và ghi trạng thái, có tới mục tiêu hay chưa, lý do/ảnh/Issue nếu có. Link từ Issue ghi ngược về FR, ca và run đã phát hiện lỗi. Ghi nơi tập ca không đạt ngưỡng và đối chiếu thống kê theo [checklist](final-submission-checklist.md).
