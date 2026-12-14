# Ghi nhận lượt kiểm chứng FR-17 trước khi thu hẹp phạm vi skill

Ngày 2026-12-11, phiên bản trước của skill [`playwright-feature-automation`](Agent_Skill/playwright-feature-automation/SKILL.md) đã được kiểm tra bằng dữ liệu và SUT thật của FR-17. **Skill hiện tại chỉ tạo và rà soát mã; các lượt chạy dưới đây là ghi nhận lịch sử, không phải bước skill yêu cầu AI thực hiện.**

| Bước | Kết quả |
|---|---|
| Kiểm tra cấu trúc bằng `quick_validate.py` của `skill-creator` | `Skill is valid!` |
| Đối chiếu test case Markdown ↔ JSON ↔ script | Đủ 15 ID FR-17; không thiếu/trùng |
| Chạy `node scripts/run-all.mjs --feature=FR17 --artifact-root=.skill-demo-run` | Chrome, Edge, Firefox; mỗi browser 15 ca, 11 pass, 4 fail, 0 skipped |
| Kiểm tra report sau lượt chạy cũ | Cả ba browser có đủ 15 kết quả và HTML report có MSSV 23120117 cùng ISO timestamp |
| Chạy thử `--headed` trên `TC-FR17-001` Chrome tại `.skill-demo-run/headed-smoke` | 1 pass; lệnh Playwright ở chế độ hiện trình duyệt chạy thành công |

Ba lượt đầy đủ bắt đầu lúc `2026-12-11T15:11:46.851Z`, `2026-12-11T15:12:14.124Z` và `2026-12-11T15:12:44.492Z`, theo manifest sinh ra từ lần chạy. Lệnh tổng trả mã `1` vì bốn ca fail lặp lại trên mỗi browser: `TC-FR17-007`, `008`, `009`, `012`. Các sai khác này đã được ghi trong [bug report](Bug_Report.md). Backend dùng SQLite tạm. Đầu ra demo nằm trong `HW4/.skill-demo-run` và được Git bỏ qua để không ghi đè hoặc trộn với minh chứng Task 1; khi quay, bạn có thể chạy lại đúng các lệnh trong [kịch bản video skill](Agent_Skill_Demo_Script.md).

Việc kiểm tra trên không thay thế bước sinh viên tự rà soát skill và kết quả. Helper hiện tại chỉ đối chiếu test case với dữ liệu và spec; không kiểm tra report. Video minh họa mục 7 chưa được quay hoặc đăng YouTube.
