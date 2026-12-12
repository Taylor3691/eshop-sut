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

- [ ] A (25 điểm) có FR-03, ≥12 ca web, ba pattern, dữ liệu JSON riêng, ba report, ghi chú review/gap, link ca/run/bug khi có. B đối chiếu theo FR-09 với các yêu cầu tương tự. C đối chiếu theo FR-14 với các yêu cầu tương tự và có quyết định Q02.
- [ ] Chốt ba FR dựa trên HW02 và xác nhận trong nhóm. Trong báo cáo, ghi rõ mã FR, Pool, phiên bản SUT, ID và nguồn ca HW02 hoặc lý do thiết kế mới.
- [ ] Mở cả chín thư mục HTML report. Với từng FR và Chromium/Firefox/WebKit, kiểm số ID ca, `Run by: {StudentID}` có giá trị thật, ISO timestamp, browser, run ID, tên ca, trạng thái và attachment. Chạy gói từ thư mục giải nén để kiểm tra đường dẫn.
- [ ] Đối chiếu lại một ca theo chuỗi FR → ID → dữ liệu → spec → report → Issue nếu có. Lặp tương tự cho ba FR và lấy mẫu ca pass/fail/blocked theo trạng thái thực tế.
- [ ] Kiểm log chứng minh sinh viên dùng AI theo nhiều lượt, có review theo từng artifact, diff thay đổi thật, lý do, và ca chưa tự động hóa kèm nguyên nhân. Trình bày rõ điểm AI bỏ sót và biện pháp sửa trong main report.
- [ ] Đối chiếu bug Markdown với Issue, screenshot, oracle và kết quả run. Nếu có lỗi thật, mỗi Issue mở được và dẫn đến đúng evidence. Nếu không có bug xác nhận, bảng triage và số liệu thể hiện điều đó.
- [ ] Kiểm repo public từ phiên đăng xuất. Có script, data, bộ HTML report hoàn chỉnh và cách tái lập đúng SHA SUT. Dùng Git diff để xác nhận ít nhất tám commit thực sự sửa file spec. File `reports/git-log.txt` có SHA, message, tên file, phạm vi lịch sử và danh sách commit tính điểm.

## Task 2 – Demo video, 15 điểm

- [ ] Video YouTube Unlisted, ≥5 phút. Test link ở phiên đăng xuất và nghe được giọng sinh viên thuyết minh tiếng Việt.
- [ ] Có face-cam hoặc terminal hiển thị cả `whoami` và `hostname`.
- [ ] Thấy script thực thi đầu-cuối trên cả ba browser. Mở report vừa tạo, chỉ ra `Run by: {StudentID}`, thời gian, trạng thái thực và mối liên hệ với dữ liệu.
- [ ] Giải thích ít nhất một chỉnh sửa thật sinh viên đã thực hiện sau khi review kết quả AI. Ghi timestamp của đoạn này và đặt link trong README/báo cáo.

## Agent Skills – 10 điểm

- [ ] `skills/eshop-web-automation/SKILL.md` có cách gọi, đầu vào/đầu ra và các bước tái sử dụng để tạo, review và duy trì test data-driven multi-browser.
- [ ] Có link YouTube demo riêng theo Q06. Demo cho thấy skill thực sự được gọi và dùng đầu-cuối cho một FR hoàn chỉnh, gồm quyết định review và kết quả chạy thật. Link mở được khi đăng xuất.

## Báo cáo, phụ lục và số liệu

- [ ] `reports/main-report.md` và `reports/main-report.pdf` có phạm vi, công cụ, setup, ma trận/test results theo từng FR, review/gap AI, ca chưa tự động hóa, bug links khi có và link demo. Mở ba cặp Markdown/PDF để kiểm font tiếng Việt, ký hiệu đồng, bảng, phân trang, link và nội dung tương ứng.
- [ ] `reports/ai-audit.md` và `reports/ai-audit.pdf` được đính làm Appendix A. Ghi tuyên bố theo §9, giữ nguyên phần bắt buộc “I use AI tools for the following tasks,” và liệt kê toàn bộ sử dụng thực tế, gồm phiên hoạch định nếu dùng trong bài. §9 cũng cung cấp câu “I do not use any AI help in this exercise.” cho trường hợp không sử dụng AI.
- [ ] **AI-02 §1 Student Information.** Điền các trường gốc `Student name (printed)`, `Student ID`, `Class / Cohort`, `Assignment ID`, `Assignment date`, `AI tool(s) used` và lựa chọn `Yes`/`No`.
- [ ] **AI-02 §§2–3 Audit Table.** Giữ `(1) Prompt + Tool`, `(2) AI Output`, `(3) Verdict`, `(4) Reasoning (ISTQB)`, `(5) Student Fix`. Có tên tool, ngày/giờ và prompt nguyên văn cho từng tương tác. Có output nguyên văn hoặc screenshot được gắn nhãn theo mẫu. Thêm một dòng cho mỗi artifact, một trong các verdict `VALID` / `INVALID` / `INCOMPLETE`, căn cứ cụ thể từ slide/ISTQB/RFC và phần chỉnh sửa được đánh dấu khi có. Thay các dòng ví dụ bằng dữ liệu thực.
- [ ] **AI-02 §§4–5.** Điền `Summary of AI Accuracy` với số lượng và tỷ lệ VALID/INVALID/INCOMPLETE. Kiểm tổng số khớp số artifact. Viết `Conclusion — When should AI be used (or not)?` dài 80–150 từ về mô hình quan sát được và bài học trong bài.
- [ ] **AI-02 §6 Signature.** Dùng disclosure theo mẫu và điền nội dung trong ngoặc vuông đúng sự thật. Bảo toàn phần câu chữ cố định. Điền tên, MSSV, lớp, course, giảng viên, ngày và chữ ký của sinh viên trong block `Signature`.

> “[Test cases / script / dataset / report] was initially generated by [AI tool name]; I reviewed and modified [section X], added [edge cases Y, Z]; [section W] was written entirely by me. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category.”

- [ ] `reports/ai-critique.md` và `reports/ai-critique.pdf` chứa một đoạn tiếng Việt 200–300 từ, có ví dụ thật về thiếu/sai/thiên lệch, nguyên nhân và nguyên tắc sử dụng AI rút ra. Đếm từ trước khi xuất.
- [ ] README đếm số FR, số ID automated duy nhất và bảng từng FR/browser với executed, passed, failed, blocked, skipped hoặc not run. Với bảng này, `executed = passed + failed` là số lượt ca có kết quả quyết định pass/fail, còn các trạng thái dang dở ghi riêng. Nếu reporter phân loại khác, giải thích cách quy đổi. Tính riêng tổng ID đã chạy ít nhất một lần và tổng lượt ca × browser, loại lượt thử/diagnostic khỏi tổng chính thức. Đếm bug đã xác nhận theo Issue duy nhất và browser runs theo chín cặp đã chọn. Tất cả số liệu có nguồn trong run index và HTML.
- [ ] README có link repo public, link bộ report, video bài, video skill và bằng chứng bug nếu có. Tự chấm ở từng dòng rubric và cộng đúng tổng. Khi được mời bảo vệ, chuẩn bị giải thích trong 5–7 phút về một ca mỗi FR, dữ liệu, kết quả thật, một human fix và cách sử dụng skill.

## Gói ZIP, quyền truy cập và Moodle

| Cần có trong ZIP | Kiểm chứng trước khi tải lên |
| --- | --- |
| `README.md` | Bảng tự chấm, test summary và các link mở được. |
| Main report MD/PDF | Có automation report và review/gap analysis. |
| AI Audit và AI Critique MD/PDF | Đủ bốn file, phụ lục theo AI-02 và critique đúng độ dài. |
| `reports/html/` và `reports/run-index.md` | Chín report chính thức, toàn bộ thư mục phụ trợ, kèm đường dẫn đến screenshot/traces được chọn. |
| `reports/git-log.txt` | Đọc được dưới dạng văn bản và đối chiếu được tám script commits. |
| `reports/bug-report.md`, Issue links và ảnh nếu có | Số lỗi và evidence khớp hồ sơ. Giữ bảng triage kể cả khi chưa có bug xác nhận. |
| Link GitHub public và YouTube Unlisted | Mở thử khi đăng xuất. Link repo dẫn tới bản bài nộp và chứa scripts/data/reports. Link video bài và video skill dễ tìm. |
| `skills/eshop-web-automation/` | Skill và các tham chiếu bắt buộc có mặt, đủ để xem và dùng lại. |

- [ ] Tên ZIP đúng `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip`. Điểm ba chữ số `000`–`100` khớp tổng README. Ví dụ tên đề dùng là `25127001_HW04_AI_Automation_090.zip`.
- [ ] Giải nén sang thư mục trống. Kiểm đủ tài liệu bắt buộc, đúng nội dung, kích thước tải lên, dữ liệu test, quyền truy cập và link trong ZIP. Đề §17 quy định thiếu tài liệu bắt buộc bị 0 điểm, cấm nộp muộn và cấm sao chép giữa sinh viên, kể cả prompt.
- [ ] Rà tài liệu công khai và attachment để chỉ chứa dữ liệu test phù hợp. Giữ bằng chứng gốc của lần chạy và bản ghi hình tự thực hiện, gắn chính xác người chạy/giọng nói, phiên bản và thời gian thực.
- [ ] Tải ZIP lên Moodle trước hạn đã xác nhận, kiểm trạng thái nộp và file thực nhận, lưu biên nhận và thời gian.

## Rủi ro cần xử lý trước khi tự chấm tối đa

| Rủi ro | Dấu hiệu cần kiểm | Bước xử lý |
| --- | --- | --- |
| Thiếu ca web có oracle rõ do dùng ca API HW02 hoặc vướng phạm vi Sửa | Một FR dưới 12 case ID đủ điều kiện, hoặc test phát sinh từ yêu cầu chưa xác nhận | S03–S06, xử lý Q02 và chốt ca dự phòng có oracle độc lập. |
| Sai trạng thái fixture do reseed hoặc dùng chung tài khoản | Tổng giỏ/lượt dùng sai, ca phụ thuộc lần chạy trước, hoặc OTP không cùng điều kiện đầu | S02, S04–S07, tái tạo fixture và chạy lại lượt bị ảnh hưởng. |
| HTML thiếu thông tin quy trách nhiệm, lỗi trình duyệt hoặc thiếu attachment | Thiếu cặp, report trống, title thiếu MSSV/ISO hoặc mở lỗi sau giải nén | S02, S07, S12, xác minh từng run và mở lại bản gói. |
| AI Audit thiếu prompt/output, sửa không chứng minh được hoặc demo thiếu review thật | Không truy được từ đoạn video tới diff, tương tác hay artefact | S03–S11, duy trì log từ đầu và lấy chính thay đổi được sinh viên xác nhận. |
| Commit không đủ hoặc link cần quyền truy cập | Ít hơn tám diff spec có nội dung hoặc link yêu cầu đăng nhập | S04–S06 và S11–S12, kiểm tra SHA và quyền qua phiên đăng xuất. |
| Hạn/định dạng nộp chưa được kiểm tra | Chưa rõ hạn Moodle, thiếu file hoặc tên ZIP sai | Chốt Q01 ở S01, chạy kiểm tra ZIP và nộp ở S12. |

[Phân tích yêu cầu](requirements-analysis.md) · [Chiến lược kỹ thuật](technical-strategy.md) · [Lộ trình](implementation-roadmap.md) · [Ma trận truy vết](requirements-traceability.md)
