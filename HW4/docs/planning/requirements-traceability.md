# Ma trận truy vết HW04

Các dòng dưới đây là kế hoạch kiểm chứng. Khi thực hiện, cập nhật ID run, kết quả, SHA, file evidence và link thực ở `reports/run-index.md` hoặc báo cáo liên quan. Xem [mã yêu cầu và nguồn](requirements-analysis.md) và [lộ trình S01–S12](implementation-roadmap.md).

## Truy vết yêu cầu và điều kiện chấm

| Yêu cầu | Bước | Tiêu chí nghiệm thu và bằng chứng cần có | Tiêu chí điểm |
| --- | --- | --- | --- |
| R01 | S01, S03 | FR-03/A, FR-09/B và FR-14/C đúng báo cáo HW02 tại `235938f9`. Sinh viên xác nhận nhóm. Báo cáo có bảng chọn FR, kèm nguồn HW02. | Task 1 A/B/C |
| R02 | S01, S03–S06 | Log nhiều lượt AI trên từng FR, đọc bài giảng và có ≥12 ID testcase web riêng từng FR với script thực thi tương ứng. | Task 1 A/B/C |
| R03 | S02–S06 | Có JSON ngoài spec, liên kết ID rõ, kiểm tra ít nhất ba pattern về trạng thái, giá trị và hậu điều kiện mỗi FR. | Task 1 A/B/C |
| R04 | S02, S07 | Ma trận 3 × 3 có đủ chín cặp và HTML report riêng từ trình chạy đã khai báo. | Task 1 A/B/C |
| R05 | S02, S07, S12 | Mở cả chín report, đọc `Run by: {StudentID}` với MSSV thực, ISO timestamp, FR, browser và so khớp run index. | Task 1 A/B/C |
| R06 | S03–S08, S11 | Main report có quy trình, review, diff hoặc reference sửa thật, nguyên nhân/gap và danh mục ca chưa tự động hóa hoặc bị chặn. | Task 1 A/B/C |
| R07 | S08, S11–S12 | Từng fail được triage. Từng bug xác nhận có Markdown, GitHub Issue, ảnh thật và liên kết tới ID ca/run. | Task 1 A/B/C |
| R08 | S10, S12 | Link video Unlisted ≥5 phút, giọng sinh viên tiếng Việt, xác thực tác giả, một script chạy đầu-cuối trên ba browser, mở HTML và có giải thích ít nhất một sửa AI. | Task 2, 15 điểm |
| R09 | S09–S10, S12 | `SKILL.md`, log lần dùng trên một FR hoàn chỉnh, link demo YouTube chỉ ra từ đầu vào đến review, ba browser và HTML thật. | Agent Skills, 10 điểm |
| R10 | S03–S06, S09, S11 | Appendix A, MD/PDF, log theo tương tác, bảng theo artifact, verdict, căn cứ, bản sửa, thống kê và disclosure/chữ ký mẫu. | Điều kiện chung |
| R11 | S11 | AI Critique MD/PDF, một đoạn 200–300 từ với sai sót cụ thể, lý do và bài học từ audit thật. | Điều kiện chung |
| R12 | S01, S04–S07, S11–S12 | ≥8 SHA có diff được đếm trong `.spec.js`, Git log văn bản, repo public có scripts/data/HTML. | Điều kiện chung |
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
| A03 | F03-1 | TC-FORGOT-003 | Email sai định dạng không chuyển bước. |
| A04 | F03-1 | TC-FORGOT-004 | “Quay lại đăng nhập” đưa người dùng về trang đăng nhập. |
| A05 | F03-1 | TC-UI-IND-001 | Chỉ báo phản ánh đúng bước hiện tại, ở cả bước yêu cầu mã và bước đặt lại. |
| A06 | F03-2 | TC-FORGOT-005 | Mật khẩu mới hợp lệ dài 8 ký tự được lưu, đăng nhập thành công bằng mật khẩu mới. |
| A07 | F03-2 | TC-FORGOT-006 | Mật khẩu hợp lệ dài 9 ký tự được chấp nhận. |
| A08 | F03-2 | TC-FORGOT-007 | Mật khẩu dài 7 ký tự bị từ chối, trạng thái đổi mật khẩu không thành công. |
| A09 | F03-2 | TC-FORGOT-008 | Thiếu chữ hoa bị từ chối. |
| A10 | F03-2 | TC-FORGOT-009 | Thiếu chữ thường bị từ chối. |
| A11 | F03-2 | TC-FORGOT-010 | Thiếu chữ số bị từ chối. |
| A12 | F03-2 | TC-FORGOT-011 | Thiếu ký tự đặc biệt hợp lệ bị từ chối. |
| A13 | F03-2 | TC-FORGOT-013 | Xác nhận không khớp bị từ chối. |
| A14 | F03-3 | TC-FORGOT-014 | Mã nhập sai dù đúng định dạng bị từ chối. |
| A15 | F03-3 | TC-FORGOT-015 | OTP dài 5 chữ số bị từ chối hoặc UI ngăn gửi. |
| A16 | F03-3 | TC-FORGOT-016 | OTP dài 7 chữ số không được chấp nhận như mã hợp lệ. Khi UI giới hạn độ dài, ghi rõ giá trị thực đã vào ô. |
| A17 | F03-3 | TC-FORGOT-017 | OTP có ký tự không phải số không được chấp nhận. |

FR-03 còn quy tắc liên kết OTP với email và SEC-07 tham khảo về thời hạn/vô hiệu hóa. Ghi phạm vi có thể xác minh và giới hạn trong S03/S08. Nếu bước xác thực mật khẩu chặn các ca định dạng OTP, cân nhắc bốn ca dự phòng có oracle UI độc lập. Email rỗng không chuyển bước (từ `TC-BVA-TRANS-002`). Bước 2 hiển thị trường xác nhận kiểu password (bổ sung theo FR-03/FR-22). Bỏ trống mã OTP hoặc bỏ trống mật khẩu mới đều không hoàn tất được luồng (hai ca mới kiểm tra hai trường bắt buộc khác nhau). Tại S03, chốt ID riêng, điều kiện đầu và cách quan sát cho mỗi ca được chọn.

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

Các ca từ chối giữ tổng đơn chưa giảm theo oracle, nếu UI checkout vẫn truy cập được. Liên kết `TC-COUPON-013` làm ứng viên dự phòng cho nút áp dụng khi bỏ trống mã, nếu xác nhận được oracle UI. Các quy tắc chuẩn hóa chữ hoa/thường, làm tròn và biên thời gian chờ xác nhận theo Q03.

### FR-14 – Pool C (S06, C07–C08, 25 điểm)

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

Dùng tên có dấu câu thông thường từ `TC-CAT-002` hoặc ca thêm lại một danh mục fixture đã xóa, phát triển từ `TC-CAT-025`, làm ca dự phòng. Tên chỉ có dấu cách từ `TC-CAT-006` và xóa mục có liên kết từ `TC-CAT-020` là ứng viên sau khi xác nhận oracle. Giữ mục Sửa của HW02 trong gap analysis theo Q02 với quyết định của TA, nếu có.

## Ma trận evidence thực thi

| Suite | Chromium | Firefox | WebKit | Kiểm tra |
| --- | --- | --- | --- | --- |
| FR-03 | `html/<run-id>/fr-03/chromium/` | `html/<run-id>/fr-03/firefox/` | `html/<run-id>/fr-03/webkit/` | Mỗi cặp có ≥12 ca từ nhóm A sau khi chốt |
| FR-09 | `html/<run-id>/fr-09/chromium/` | `html/<run-id>/fr-09/firefox/` | `html/<run-id>/fr-09/webkit/` | Mỗi cặp có ≥12 ca từ nhóm B sau khi chốt |
| FR-14 | `html/<run-id>/fr-14/chromium/` | `html/<run-id>/fr-14/firefox/` | `html/<run-id>/fr-14/webkit/` | Mỗi cặp có ≥12 ca từ nhóm C sau khi chốt |

Đường dẫn tính từ `reports/`. Với mỗi dòng run index thực tế, dùng `FR + case ID + browser + run ID` làm khóa, điền ISO timestamp, MSSV, SUT SHA, suite SHA, trạng thái và ID Issue nếu có. Link từ Issue ghi ngược về FR, ca và run đã phát hiện lỗi. Phạm vi công bố theo [checklist](final-submission-checklist.md).
