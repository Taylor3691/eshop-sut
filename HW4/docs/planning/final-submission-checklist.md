# Checklist nộp bài HW04

Đánh dấu từng mục sau khi mở được bằng chứng của chính sinh viên. Điền link, SHA, số liệu, thời lượng và điểm từ bản chốt. Xem [lộ trình](implementation-roadmap.md) và [ma trận truy vết](requirements-traceability.md) để tìm bước kiểm chứng.

## Rubric cần chép vào README

Giữ tiêu đề cột và các dòng điểm theo §15. Điền `Self-Assessed Grade` dựa trên chất lượng và độ đầy đủ của bằng chứng ở từng hàng.

| No. | Criteria | Grade | Self-Assessed Grade |
| --- | --- | ---: | ---: |
| 1 | Task 1 - Feature A | 25 | |
| 1 | Task 1 - Feature B | 25 | |
| 1 | Task 1 - Feature C | 25 | |
| 2 | Task 2 — Demo video | 15 | |
| 3 | Agent Skills | 10 | |
| | Total | 100 | |

## Task 1 – Ba tính năng, 75 điểm

- [ ] Dùng năm dòng trong [ma trận rubric](requirements-traceability.md#truy-vết-năm-dòng-chấm-điểm) để tự chấm riêng A/B/C, Task 2 và Agent Skills. Với A/B/C, kiểm ≥12 ID web khác nhau thực thi tới hành vi đích ở mỗi browser, ba pattern mỗi FR theo kế hoạch, JSON riêng, ba report mỗi FR và review/gap có căn cứ. Ghi quyết định hoặc giới hạn Q02 ở FR-14. Kiểm lại ngưỡng trong report và run index ngoài việc thấy ID được liệt kê.
- [ ] Chốt ba FR dựa trên HW02 và xác nhận trong nhóm. Trong báo cáo, ghi rõ mã FR, Pool, phiên bản SUT, ID và nguồn ca HW02 hoặc lý do thiết kế mới.
- [ ] Mở cả chín thư mục HTML report từ bản ZIP giải nén. Mỗi cặp FR × Chromium/Firefox/WebKit có đúng một lượt được chọn. So `Run by: {StudentID}`, timestamp ISO, lệnh, phiên bản, run ID, ID ca và attachment với run index. Khi giữ report của SHA cũ, kiểm diff liên quan theo quy tắc S07.
- [ ] Đối chiếu lại một ca theo chuỗi FR → ID → dữ liệu → spec → report → Issue nếu có. Lặp tương tự cho ba FR và lấy mẫu ca pass/fail/blocked theo trạng thái thực tế.
- [ ] Kiểm log chứng minh sinh viên dùng AI theo nhiều lượt, có review theo từng artifact, diff thay đổi thật, lý do, và ca chưa tự động hóa kèm nguyên nhân. Trình bày rõ điểm AI bỏ sót và biện pháp sửa trong main report.
- [ ] Đối chiếu từng bug Markdown với Issue, screenshot, oracle và kết quả run. Nếu có lỗi thật, mở từng Issue để thấy ảnh được gắn và đường dẫn về ID ca/run. Nếu không có bug xác nhận, bảng triage và số liệu thể hiện kết quả đó.
- [ ] Kiểm repo public từ phiên đăng xuất. Có thể clone/tải đúng nhánh bài để mở script, data và đủ thư mục report. Từ nhánh public, kiểm ≥8 SHA riêng và diff có ý nghĩa ở spec. File `reports/git-log.txt` có phạm vi lịch sử, SHA, message, tên file, ID ca và kết quả kiểm tra. Các SHA vẫn tới được từ commit bài nộp.

## Task 2 – Demo video, 15 điểm

- [ ] Video YouTube Unlisted, ≥5 phút. Test link ở phiên đăng xuất và nghe được giọng sinh viên thuyết minh tiếng Việt.
- [ ] Có face-cam hoặc terminal hiển thị cả `whoami` và `hostname`.
- [ ] Thấy script thực thi đầu-cuối trên cả ba browser. Mở report vừa tạo, chỉ ra `Run by: {StudentID}`, thời gian, trạng thái thực và mối liên hệ với dữ liệu.
- [ ] Giải thích ít nhất một chỉnh sửa thật sinh viên đã thực hiện sau khi review kết quả AI. Ghi các mốc thời gian xác thực tác giả, chạy ba browser, mở report và giải thích diff. Đặt link trong README/báo cáo.

## Agent Skills – 10 điểm

- [ ] `skills/eshop-web-automation/SKILL.md` có cách gọi, đầu vào/đầu ra và các bước tái sử dụng để tạo, review và duy trì test data-driven multi-browser.
- [ ] Có link YouTube demo riêng theo Q06. Kiểm một phiên gọi skill với toàn bộ tập ca của FR đã chọn. Video cho thấy prompt/đầu vào, đầu ra, quyết định review, chạy đa browser, mở report và cách duy trì suite. So khớp mốc thời gian với session, report và diff ở S09. Link mở được khi đăng xuất.

## Báo cáo, phụ lục và số liệu

- [ ] `reports/main-report.md` và `reports/main-report.pdf` có phạm vi, công cụ, setup, ma trận/test results theo từng FR, review/gap AI, ca chưa tự động hóa, bug links khi có và link demo. Mở ba cặp Markdown/PDF để kiểm font tiếng Việt, ký hiệu đồng, bảng, phân trang, link và nội dung tương ứng.
- [ ] Báo cáo chính có mục Appendix A. Bản MD dẫn tương đối đến `ai-audit.md` đi kèm. Bản PDF đính nội dung phụ lục để đọc được sau khi tải. ZIP có riêng `reports/ai-audit.md` và `reports/ai-audit.pdf`. Ghi tuyên bố theo §9, giữ “I use AI tools for the following tasks,” và liệt kê toàn bộ sử dụng thực tế, gồm lập và rà kế hoạch nếu dùng trong bài. Khai công cụ AI, Playwright và HTML reporter đã sử dụng. Đề cung cấp “I do not use any AI help in this exercise.” cho trường hợp không dùng AI.
- [ ] **AI-02 §1 Student Information.** Điền các trường gốc `Student name (printed)`, `Student ID`, `Class / Cohort`, `Assignment ID`, `Assignment date`, `AI tool(s) used` và lựa chọn `Yes`/`No`.
- [ ] **AI-02 §§2–3 Audit Table.** Giữ `(1) Prompt + Tool`, `(2) AI Output`, `(3) Verdict`, `(4) Reasoning (ISTQB)`, `(5) Student Fix`. Mỗi tương tác có ID, tên tool, ngày/giờ và prompt nguyên văn, kèm output nguyên văn hoặc screenshot được gắn nhãn theo mẫu. Mỗi artifact có một dòng dẫn đến tất cả các tương tác liên quan, verdict `VALID` / `INVALID` / `INCOMPLETE`, căn cứ cụ thể từ slide/ISTQB/RFC và phần sửa được đánh dấu khi có. Đi thử cả hai chiều từ tương tác đến artifact và từ artifact về bản gốc. Thay các dòng ví dụ bằng dữ liệu thực.
- [ ] **AI-02 §§4–5.** Điền `Summary of AI Accuracy` với số lượng và tỷ lệ VALID/INVALID/INCOMPLETE. Kiểm tổng số khớp số artifact. Viết `Conclusion — When should AI be used (or not)?` dài 80–150 từ về mô hình quan sát được và bài học trong bài.
- [ ] **AI-02 §6 Mandatory Disclosure (paste verbatim).** Dùng disclosure theo mẫu và điền phần trong ngoặc vuông đúng sự thật, giữ nguyên câu chữ cố định. Trong block `Signature`, điền `Student name (printed):`, `Student ID:`, `Class / Cohort:`, `Course:`, `Instructor:`, `Date:`, `Signature:`.

> “[Test cases / script / dataset / report] was initially generated by [AI tool name]; I reviewed and modified [section X], added [edge cases Y, Z]; [section W] was written entirely by me. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category.”

- [ ] `reports/ai-critique.md` và `reports/ai-critique.pdf` chứa một đoạn tiếng Việt 200–300 từ, có ví dụ thật về thiếu/sai/thiên lệch, nguyên nhân và nguyên tắc sử dụng AI rút ra. Đếm từ trước khi xuất.
- [ ] README có số FR, số ca automated, executed, passed, failed, browser runs, bugs và link video. Kiểm các số đối chiếu được với run index và các HTML đã chọn theo quy ước dưới đây.
- [ ] README có link repo public, link bộ report, video bài, video skill và bằng chứng bug nếu có. Tự chấm ở từng dòng rubric và cộng đúng tổng. Khi được mời bảo vệ, chuẩn bị giải thích trong 5–7 phút về một ca mỗi FR, dữ liệu, kết quả thật, một human fix và cách sử dụng skill.

### Quy ước đối soát số liệu

- `Automated` là số ID web riêng đã có spec/dữ liệu và được đưa vào danh sách chốt. `Executed` dùng cho số lượt ca × browser có kết quả tại hành vi đích, bằng Pass + Fail theo bảng phân tích. Ghi thêm số ID đã tới đích ít nhất một lần để phân biệt số ca với số lượt.
- Mỗi lượt ca có đúng một trạng thái phân tích. Ghi Blocked, Skipped, Interrupted và Not Run riêng với kết quả tại đích. Nếu HTML báo Fail vì precondition, giữ cả trạng thái gốc và lý do quy về Blocked. Có thể thêm tổng hợp theo ID và nêu quy tắc quy đổi từ ba browser.
- Chỉ đếm các cặp chính thức được chọn. Khi một cặp chạy lại, ghi run ID thay thế và loại lượt cũ khỏi thống kê. Đếm bug xác nhận theo từng lỗi duy nhất đã báo, độc lập với số ca hoặc browser gặp lỗi đó.

## Gói ZIP, quyền truy cập và Moodle

| Cần có trong ZIP | Kiểm chứng trước khi tải lên |
| --- | --- |
| `README.md` | Bảng tự chấm, test summary và các link mở được. |
| Main report MD/PDF | Có automation report, review/gap analysis và Appendix A tra được ở cả hai bản. |
| AI Audit và AI Critique MD/PDF | Đủ bốn file, phụ lục theo AI-02 và critique đúng độ dài. |
| `reports/html/` và `reports/run-index.md` | Chín report chính thức, toàn bộ thư mục phụ trợ, kèm đường dẫn đến screenshot/traces được chọn. |
| `reports/git-log.txt` | Đọc được dưới dạng văn bản và đối chiếu ≥8 script commits từ lịch sử public. |
| `reports/bug-report.md`, Issue links và ảnh nếu có | Số lỗi và evidence khớp hồ sơ. Giữ bảng triage kể cả khi chưa có bug xác nhận. |
| Link GitHub public và YouTube Unlisted | Mở thử khi đăng xuất. Link repo dẫn tới bản bài nộp và chứa scripts/data/reports. Link video bài và video skill dễ tìm. |
| `skills/eshop-web-automation/` | Skill và các tham chiếu bắt buộc có mặt, đủ để xem và dùng lại. |

- [ ] Tên ZIP đúng `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip`. Điểm ba chữ số `000`–`100` khớp tổng README. Ví dụ tên đề dùng là `25127001_HW04_AI_Automation_090.zip`.
- [ ] Giải nén sang thư mục trống. Kiểm đủ tài liệu bắt buộc, kích thước tải lên, quyền truy cập và link. Thử tái tạo một lượt mẫu từ bản clone public bằng README, tách khỏi evidence đã gói. Đề §17 quy định thiếu tài liệu bắt buộc bị 0 điểm, cấm nộp muộn và cấm sao chép giữa sinh viên, kể cả prompt.
- [ ] Rà tài liệu công khai và attachment để chỉ chứa dữ liệu test phù hợp. Giữ bằng chứng gốc của lần chạy và bản ghi hình tự thực hiện, gắn chính xác người chạy/giọng nói, phiên bản và thời gian thực.
- [ ] Tải ZIP lên Moodle trước hạn đã xác nhận, kiểm trạng thái nộp và file thực nhận, lưu biên nhận và thời gian.

## Rủi ro cần xử lý trước khi tự chấm tối đa

| Rủi ro | Dấu hiệu cần kiểm | Bước xử lý |
| --- | --- | --- |
| Thiếu ca web có oracle rõ do dùng ca API HW02 hoặc chọn ca ngoài phạm vi đã chốt | Một FR dưới 12 case ID đủ điều kiện, hoặc test phát sinh từ yêu cầu chưa xác nhận | S03–S06, áp dụng phạm vi Thêm/Xem/Xóa của Q02 và chốt ca dự phòng có oracle độc lập. |
| Sai trạng thái fixture do reseed hoặc dùng chung tài khoản | Tổng giỏ/lượt dùng sai, ca phụ thuộc lần chạy trước, hoặc OTP không cùng điều kiện đầu | S02, S04–S07, tái tạo fixture và chạy lại lượt bị ảnh hưởng. |
| HTML thiếu thông tin quy trách nhiệm, lỗi trình duyệt hoặc thiếu attachment | Thiếu cặp, report trống, title thiếu MSSV/ISO hoặc mở lỗi sau giải nén | S02, S07, S12, xác minh từng run và mở lại bản gói. |
| AI Audit thiếu prompt/output, sửa không chứng minh được hoặc demo thiếu review thật | Không truy được từ đoạn video tới diff, tương tác hay artefact | S03–S11, duy trì log từ đầu và lấy chính thay đổi được sinh viên xác nhận. |
| Commit không đủ hoặc link cần quyền truy cập | Ít hơn tám diff spec có nội dung hoặc link yêu cầu đăng nhập | S04–S06 và S11–S12, kiểm tra SHA và quyền qua phiên đăng xuất. |
| Hạn/định dạng nộp chưa được kiểm tra | Chưa rõ hạn Moodle, thiếu file hoặc tên ZIP sai | Chốt Q01 ở S01, chạy kiểm tra ZIP và nộp ở S12. |

[Phân tích yêu cầu](requirements-analysis.md) · [Chiến lược kỹ thuật](technical-strategy.md) · [Lộ trình](implementation-roadmap.md) · [Ma trận truy vết](requirements-traceability.md)
