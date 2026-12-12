# S01 - Phạm vi, nguồn chấm và baseline

Đối chiếu ngày 12/12/2026 (UTC+07:00). **Trạng thái nghiệm thu S01: đạt phần phạm vi, baseline, metadata sinh viên và quyền repo. Hạn Moodle đầy đủ và việc đọc bài giảng automation của môn còn chờ xác nhận.** Kết quả ghi nhận đến từ tài liệu, Git, metadata GitHub và xác nhận của sinh viên trong phiên S01.

## Tiền điều kiện và quyết định đã có căn cứ

| Tiền điều kiện | Bằng chứng đã kiểm tra |
| --- | --- |
| Đề, mẫu audit và tài liệu hỗ trợ | Đọc đề HW04, mẫu AI-02 và đối chiếu slide quản lý bug/test case trong `HW4/docs/`. Dùng đề §§4–6 cho phạm vi và quy trình, §§8–12 cho AI/audit/Git và §§14–17 cho gói nộp, rubric và quy định. |
| Đọc được hồ sơ HW02 | Ref local `origin/test/phuc`, commit `235938f9a84430adbd320e8f86f6515974e796ee`. Đã đọc bảng “Scope and selected features” trong `HW02_MAIN_REPORT.md`. |
| Baseline SUT có thể truy xuất | Chọn `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3` theo chiến lược đã duyệt. Có README, AGENTS, API spec, setup guide và các lockfile của backend, storefront và Admin tại SHA này. Diff phần SUT từ baseline tới HEAD khi bắt đầu S01 rỗng. |
| Repo làm việc | `eshop-sut`, nhánh `hw4/phuc`, thư mục bài `HW4/`. HEAD đầu S01 là `5e50fc9b9f62203578233c6b0819461035c3b142`. Index và phần file đã được Git theo dõi sạch. Bốn PDF nguồn có sẵn ở trạng thái untracked. |

| Pool | Phạm vi web đối chiếu với đề HW04 §§4–5 | Bằng chứng HW02 tại `235938f9` |
| --- | --- | --- |
| A | **FR-03 - Quên mật khẩu và đặt lại mật khẩu**, storefront | Hàng Pool A, nền tảng Web. Báo cáo Domain và BVA ở `reports/test-results/FR-03/`. |
| B | **FR-09 - Mã giảm giá**, checkout trên storefront | Hàng Pool B, nền tảng Web/API. Báo cáo Domain và BVA ở `reports/test-results/FR-09/`. Ca API của HW02 là nguồn thiết kế, phần tính điểm HW04 theo hành vi web. |
| C | **FR-14 - Quản lý danh mục**, Web Admin | Hàng Pool C, nền tảng Web Admin/API. Báo cáo Domain và BVA ở `reports/test-results/FR-14/`. Phạm vi có oracle rõ là Thêm/Xem/Xóa và tên bắt buộc. |

Dòng Pool D trong HW02 là FR-03 mobile. Bảng trên lấy FR-03 từ dòng Pool A dành cho web theo §5 của đề. Sinh viên xác nhận FR-03, FR-09 và FR-14 không trùng với thành viên khác trong nhóm. Dùng `README.md` ở baseline làm oracle nghiệp vụ, `api_specification.md` để tra hợp đồng API và `AGENTS.md` cùng lockfile để đối chiếu quy ước chạy. Mã nguồn baseline được dùng để ghi khả năng quan sát và giới hạn của giao diện. Các kết quả HW02 là dữ liệu lịch sử.

## Nguồn automation và repo nộp dự kiến

Đã đối chiếu các nội dung multi-browser, HTML report, checkpoints/assertions và data-driven trong tài liệu trình bày/demo Playwright của workspace môn học, gồm `presentation/docs/playwright-slide-FB.md` và các kịch bản `02-checkpoints-assertions.md`, `03-data-driven-testing.md` trong `demo-testing-program/tools/playwright/video-scripts/`. Đây là tài liệu tham khảo tại chỗ. §6 yêu cầu đọc bài giảng automation có liên quan của môn trước khi bắt đầu. Hồ sơ chưa có tên hoặc link bài giảng phù hợp kèm xác nhận sinh viên đã đọc.

Repo SUT gốc ghi trong đề là `ttbhanh/eshop-sut`. Remote `origin` của nhánh bài trỏ tới repo nộp dự kiến `Taylor3691/eshop-sut`. Kiểm tra chỉ đọc qua GitHub API và connector cho thấy repo công khai, đã bật Issues và tài khoản kết nối có các cờ quyền `pull`, `push`, `triage`. Sinh viên xác nhận có quyền đưa nhánh lên repo và đăng Issue. `git ls-remote` trả về `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3` cho `refs/heads/hw4/phuc` tại thời điểm kiểm tra. Đường dẫn tới bản bài nộp và artifacts sẽ được kiểm khi bài được công bố. [Metadata GitHub](https://api.github.com/repos/Taylor3691/eshop-sut) · [Nhánh GitHub](https://github.com/Taylor3691/eshop-sut/tree/hw4/phuc)

Đề §14 quy định nộp ZIP qua Moodle với tên `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip` và điểm tự chấm ba chữ số. Sinh viên xác nhận ngày nộp **14/12** và sẽ tự nộp Moodle. Giờ và múi giờ chính xác cần đối chiếu trên trang nộp. Môn **Kiểm thử phần mềm**, lớp **CQ2023/31** và MSSV đã được sinh viên cung cấp. MSSV được giữ trong bản ghi cục bộ để dùng cho metadata, ngoài commit và tệp kế hoạch công khai.

## Những mục còn mở

| Mã | Trạng thái thực tế | Người xác nhận, mốc cần có và ảnh hưởng |
| --- | --- | --- |
| Q01 | **Sinh viên đã xác nhận một phần.** Có ngày nộp 14/12, môn Kiểm thử phần mềm, lớp CQ2023/31, MSSV và xác nhận ba FR không trùng trong nhóm. | Sinh viên tự nộp Moodle và kiểm giờ/múi giờ cùng hướng dẫn bổ sung nếu có. Mã môn chính thức cho Appendix A lấy từ thông tin lớp vì AI-02 in hai mã khác nhau. |
| Q02 | **Đã chốt phạm vi theo sinh viên và README.** FR-14 áp dụng Thêm/Xem/Xóa, với tên bắt buộc. Thao tác Sửa nằm ngoài phạm vi đã chốt. Đề ghi CRUD và API spec có cập nhật. | Dùng README baseline làm oracle ở các bước sau. Ghi quyết định này trong báo cáo chính. Chưa có văn bản của TA trong hồ sơ. |
| Q03 | **Rủi ro fixture đã nhận diện.** Đọc `backend/database.js` tại baseline cho thấy giá thấp nhất trong 5 sản phẩm seed là 4.000.000 ₫, cao hơn ngưỡng cao nhất trong 4 coupon mẫu là 500.000 ₫. Cần xác minh fixture tổng giỏ, mã inactive và lượt dùng. | Sinh viên kiểm fixture ở S02–S03, ghi giới hạn ở S05 nếu nhánh tương ứng chưa chứng minh được. Xác nhận oracle thời gian/làm tròn nếu đưa vào ca. |
| Q04 | **Quan sát tĩnh.** Mã nguồn form FR-03 cho thấy nhãn độ dài OTP khác oracle và chưa thấy trường xác nhận mật khẩu. Khả năng luồng bước 2 bị chặn chưa được kiểm qua UI. | Sinh viên kiểm khả thi ở S02–S04. Nếu còn thiếu ca đủ điều kiện, giữ trạng thái Blocked và xác nhận với TA cách xử lý baseline. |
| Q05 | **Đã kiểm metadata và sinh viên xác nhận quyền.** Repo dự kiến công khai, có Issues, quyền đưa nhánh lên repo và đăng Issue đã được sinh viên xác nhận. | Sinh viên kiểm link bài nộp thực tế khi công bố ở S12, cùng quy định repo/fork nếu Moodle có hướng dẫn thêm. |
| Q06 | **Quyết định kế hoạch.** Dùng hai link Unlisted để trình bày riêng Task 2 và lần dùng Agent Skill. | Sinh viên xác nhận nội dung và quyền truy cập video tại S09–S10. |
| Q07 | **Rủi ro môi trường đã nhận diện.** AGENTS nêu backend tự reset và seed khi khởi động. | Sinh viên dùng bản sao riêng và xác minh điều kiện seed ở S02. |
| Q08 | **Chờ chạy thật.** Ba browser, mẫu HTML có MSSV và ISO timestamp, attachment và gói nộp cần bằng chứng thực thi. | Sinh viên kiểm ở S02, S07 và S12 theo lộ trình. |
| R02 | **Chờ xác nhận học liệu.** Đã đối chiếu tài liệu tham khảo Playwright và slide GitHub. Chưa có bằng chứng sinh viên đã đọc bài giảng automation có liên quan của môn. | Sinh viên xác nhận đã đọc và ghi nguồn bài giảng trước khi triển khai automation theo §6. |

Đã đối chiếu câu hỏi về sự khác biệt giữa nhãn CRUD trong HW04 và phạm vi web FR-14 với sinh viên. Quyết định áp dụng README được ghi tại Q02. Nếu có hướng dẫn chấm bổ sung từ TA, dẫn nguồn đó cạnh quyết định.

## Nhật ký AI và kiểm chứng

Dùng Codex hỗ trợ đối chiếu đề, lập hồ sơ S01 và cập nhật truy vết. Transcript gốc ghi prompt S01 lúc **2026-12-12T03:18:36.528Z** và xác nhận của sinh viên lúc **2026-12-12T03:23:29.434Z**. Bản xuất cục bộ tại `%LOCALAPPDATA%/HW04/ai-audit/transcript-s01.json` giữ nội dung tin nhắn người dùng và phản hồi hiển thị của Codex tới thời điểm chụp. Hai tệp `planning-prompt-original.txt` và `planning-prompt-resubmitted.txt` cùng thư mục là bản sao nguyên văn từ tệp đính kèm. Dùng bản xuất và diff kế hoạch để lập Appendix A theo N2. Verdict, reasoning, Student Fix và chữ ký còn chờ sinh viên rà soát.

| Kiểm tra chỉ đọc hoặc tự động | Kết quả quan sát |
| --- | --- |
| `git status --short --branch --untracked-files=all`, kiểm index và HEAD | Xác định đúng repo và nhánh. Bốn PDF nguồn được giữ riêng khỏi staging. |
| `git show 235938f9:HW02_MAIN_REPORT.md` và các đường dẫn báo cáo HW02 | Cả ba lựa chọn khớp FR, Pool và phạm vi web. Việc không trùng trong nhóm do sinh viên xác nhận, xem Q01. |
| `git diff --quiet aff1bb8f 5e50fc9b -- AGENTS.md README.md api_specification.md setup_guide.md backend frontend-web frontend-admin frontend-mobile` | Mã thoát 0. Các đường dẫn SUT được kiểm giữ nguyên giữa hai SHA. |
| API GitHub, `git ls-remote` | Có kết quả chỉ đọc cho cấu hình, quyền tài khoản kết nối và SHA nhánh remote. Xác nhận quyền của sinh viên được ghi ở Q05. |
| `git ls-files -- 'HW4/**/*.spec.js' 'HW4/**/*.spec.ts'` | Chưa có spec HW04 được Git theo dõi trong phạm vi kiểm tra. S01 tạo 0 commit test-script. |

## Rà soát nghiệm thu S01

Đã đối chiếu commit triển khai `d9715e7c8ef0aeef05ec754a2265ce8d8b277f47` với tiêu chí S01, đề HW04 §§4–6, 8–12, 14 và mẫu AI-02.

Prompt rà soát lúc `2026-12-12T03:42:40.297Z` và phản hồi hiển thị tới thời điểm chụp được lưu tại `%LOCALAPPDATA%/HW04/ai-audit/transcript-s01-review.json`. Giữ bản xuất S01 ban đầu để truy vết các xác nhận của sinh viên.

| Tiêu chí | Kết quả rà soát | Bằng chứng hoặc việc cần xác nhận |
| --- | --- | --- |
| Ba FR web khớp HW02 và ba Pool A–C (R01) | **Đạt.** Đã kiểm tra tài liệu. | Bảng phạm vi ở trên, `HW02_MAIN_REPORT.md` và các báo cáo HW02 tại `235938f9`. |
| Phân công nhóm và MSSV cho metadata (R01, R05) | **Đạt phần xác nhận.** | Sinh viên xác nhận ba FR không trùng và cung cấp MSSV trong transcript S01. Report thật thuộc S02 trở đi. |
| Baseline, oracle và quyết định FR-14 (R01, R16) | **Đạt.** Phạm vi S01 đã được ghi và thống nhất trong kế hoạch. | SHA `aff1bb8f`, không có diff phần SUT trước/sau commit S01. Sinh viên chốt Thêm/Xem/Xóa theo README. Chưa có xác nhận riêng của TA trong hồ sơ. |
| Nguồn ghi hạn nộp (R14) | **Đạt một phần.** Có ngày 14/12 do sinh viên xác nhận. | Sinh viên còn cần đối chiếu giờ và múi giờ hiển thị trên Moodle, sau đó tự nộp. Mã môn cần đối chiếu khi hoàn thiện Appendix A. |
| Repo dự kiến và quyền đăng Issue (R12) | **Đạt phần chuẩn bị S01.** | Kiểm lại repo công khai, bật Issues và nhánh remote. Sinh viên xác nhận quyền push và đăng Issue. Link bài nộp và 8 commit test-script được kiểm ở các bước tương ứng. |
| Đọc bài giảng automation của môn (R02) | **Chờ sinh viên xác nhận.** | Đã xem tài liệu tham khảo. Cần tên hoặc link bài giảng có liên quan và xác nhận đã đọc trước khi bắt đầu automation theo §6. |
| Khởi tạo nhật ký AI và trạng thái rà soát (R10, R16) | **Đạt phần lưu nguồn.** | Đã mở bản xuất S01, kiểm hai mốc tin nhắn và đối chiếu hai bản sao prompt với tệp gốc. Verdict, Student Fix, chữ ký và minh chứng Bloom-AI còn chờ các bước liên quan. |

**Các chỉnh sửa sau rà soát.** Đồng bộ trạng thái Q02 và phạm vi Sửa của FR-14 giữa lộ trình, ma trận và checklist. Ghi rõ mức nghiệm thu của từng mục S01 và phân biệt metadata GitHub với bằng chứng đã công bố bài. Cách gọi học liệu bám theo §6, dùng “bài giảng automation có liên quan của môn”.

**Phạm vi kiểm chứng.** Diff từ baseline tới commit S01 và HEAD trước rà soát không có thay đổi ở SUT. Git chưa có spec HW04, dữ liệu kiểm thử, cấu hình Playwright hay HTML report. Chất lượng code, coverage, assertion, data-driven, flaky behavior và lỗi SUT lúc chạy thuộc các bước thực thi. Các ứng viên trong ma trận truy vết vẫn là thiết kế. Tiến độ commit test-script là **0/8**.

**Sẵn sàng cho S02.** Đã có baseline, phạm vi và MSSV trong bản ghi cục bộ. Việc đọc bài giảng liên quan cần xác nhận trước khi bắt đầu automation. Hạn chính xác vẫn là mục S01 còn mở. Lộ trình dừng tại S01.

[Lộ trình](implementation-roadmap.md#s01--chốt-phạm-vi-và-nguồn-chấm) · [Ma trận truy vết](requirements-traceability.md#trạng-thái-thực-hiện-s01) · [Phân tích yêu cầu](requirements-analysis.md)
