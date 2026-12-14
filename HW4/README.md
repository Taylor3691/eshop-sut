# HW04 — Automation Testing, MSSV 23120117

Task 1 dùng Playwright cho ba tính năng đã chọn trong HW02: FR-01, FR-07, FR-17. [Báo cáo chính](Task1_Report.md), [bug report](Bug_Report.md), [AI Audit Report](AI_Audit_Report.md), [AI Critique bản nháp](AI_Critique.md) và [Git commit log](Git_Commit_Log.txt) ở cùng thư mục. Mục 7 có [Agent Skill bằng tiếng Việt](Agent_Skill/playwright-feature-automation/SKILL.md), [kiểm chứng chạy thử](Agent_Skill_Verification.md) và [kịch bản quay video skill](Agent_Skill_Demo_Script.md) riêng. [Public GitHub repository, nhánh `DANH/HW4`](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4).

## Test summary

| Chỉ số | Kết quả |
|---|---:|
| Features | 3 |
| Test cases tự động hóa / đã chạy | 42 / 42 |
| Browser runs | 9 (Chrome, Edge, Firefox cho mỗi feature) |
| Lần thực thi test case | 126 |
| Passed / failed / skipped | 60 / 66 / 0 |
| Lỗi phân biệt đã ghi nhận | 11 |
| Video Task 2 | Chưa thực hiện |
| Video minh họa Agent Skill | Chưa quay; đã chuẩn bị kịch bản riêng |

Các [HTML reports](reports) và [kết quả JSON](results) là đầu ra Playwright từ SUT chạy thật. Mỗi report có MSSV và ISO timestamp. Xem [run manifest](results/run-manifest.json) để biết thời điểm chạy từng cặp feature/browser.

## Chạy lại

Tại thư mục repo, cài dependencies cho backend và hai frontend theo package lock của từng ứng dụng, rồi tại `HW4` chạy `npm ci`, `npx playwright install firefox`, `npm run test:all`. Runner tự mở backend bằng DB tạm và hai Vite server. Có thể giới hạn bằng `node scripts/run-all.mjs --feature=FR01 --browser=chrome`; thêm `--headed` để thấy cửa sổ trình duyệt và `--artifact-root=.skill-demo-run` để tách report demo khỏi report Task 1. Exit code `1` nghĩa là test case phát hiện sai khác của SUT. Máy cần Chrome, Edge, Firefox và Node.js tương thích Playwright.

## Bảng tự đánh giá theo mục 15 của đề

| STT trong đề | Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
|---|---|---:|---|
| 1 | Task 1 — Feature A (FR-01) | 25 | Sinh viên điền sau khi rà soát |
| 1 | Task 1 — Feature B (FR-07) | 25 | Sinh viên điền sau khi rà soát |
| 1 | Task 1 — Feature C (FR-17) | 25 | Sinh viên điền sau khi rà soát |
| 2 | Task 2 — Demo video | 15 | Chưa thực hiện |
| 3 | Agent Skills | 10 | Skill đã tạo/kiểm chứng; chờ video minh họa và sinh viên tự đánh giá |
| | **Tổng** | **100** | Sinh viên điền sau khi rà soát |

Hiện chưa tạo PDF theo yêu cầu của sinh viên. Các mục PDF, video và gói ZIP sẽ được xử lý khi chuẩn bị nộp bài, ngoài phạm vi Task 1 hiện tại.
