# HW04 · Kiểm thử tự động EShop

**Võ Hoàng Danh** · MSSV **23120117** · Lớp **CQ2023/31** · Kiểm thử phần mềm

[Đọc báo cáo chính](Main_report/Main_Report.md) · [Xem video Task 2](https://youtu.be/_3A6BMD_EFw) · [Tra cứu 11 lỗi](Bug_Report/Bug_Report.md) · [Kết quả từng ca](Supporting_Materials/Test_Results.md)

## Kết quả kiểm thử

Ba tính năng được chọn là FR-01; FR-07; FR-17. Ba tính năng này có **42 ca đã tự động hóa và 42 ca đã thực thi**. Trên mỗi trình duyệt, cùng 20 ca đạt và 22 ca trượt. Chạy cả bộ trên ba trình duyệt cho **126 lượt thực thi**, gồm 60 lượt đạt, 66 lượt trượt và 0 lượt bỏ qua. Các lượt trượt được đối chiếu theo hành vi và bằng chứng để xác định **11 lỗi riêng biệt**.

| Tính năng | Tự động hóa | Đã chạy | Đạt mỗi trình duyệt | Trượt mỗi trình duyệt | Lượt chạy trình duyệt | Lỗi |
|---|---:|---:|---:|---:|---:|---:|
| FR-01 · Đăng ký tài khoản | 15 | 15 | 8 | 7 | 3 | 1 |
| FR-07 · Giỏ hàng | 12 | 12 | 1 | 11 | 3 | 6 |
| FR-17 · Quản lý mã giảm giá | 15 | 15 | 11 | 4 | 3 | 4 |
| **Tổng** | **42** | **42** | **20** | **22** | **9** | **11** |

## Báo cáo Playwright

Mỗi ô mở báo cáo ngày 14/12/2026 và ghi số ca đạt / trượt. Giữ thư mục `data/` cạnh từng file `index.html` để xem ảnh và ngữ cảnh lỗi. Lần chạy này đã tắt Trace.

| Tính năng | Google Chrome | Microsoft Edge | Mozilla Firefox |
|---|---|---|---|
| FR-01 | [8 / 7](HTML_Reports/FR01/chrome/index.html) | [8 / 7](HTML_Reports/FR01/edge/index.html) | [8 / 7](HTML_Reports/FR01/firefox/index.html) |
| FR-07 | [1 / 11](HTML_Reports/FR07/chrome/index.html) | [1 / 11](HTML_Reports/FR07/edge/index.html) | [1 / 11](HTML_Reports/FR07/firefox/index.html) |
| FR-17 | [11 / 4](HTML_Reports/FR17/chrome/index.html) | [11 / 4](HTML_Reports/FR17/edge/index.html) | [11 / 4](HTML_Reports/FR17/firefox/index.html) |

## Tài liệu và video

| Thành phần | Liên kết |
|---|---|
| Kho mã công khai | [Taylor3691/eshop-sut · DANH/HW4](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4) · [Mã kiểm thử](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4/HW4/tests) · [Dữ liệu](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4/HW4/data) · [Báo cáo trên GitHub](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4/HW4/reports) |
| Báo cáo và phân tích | [Main Report](Main_report/Main_Report.md) · [Bug Report](Bug_Report/Bug_Report.md) · [Git Commit Log](Git_Commit_Log.txt) |
| Task 2 | [Video YouTube về FR-17](https://youtu.be/_3A6BMD_EFw) |
| Agent Skill | [SKILL.md](Agent_Skill/playwright-feature-automation/SKILL.md) · [Bản demo](Agent_Skill/Demo/README.md)  |
| Video YouTube Agent Skill | [Video Demo Agent SKill](https://youtu.be/Yusv-kbyHeY) |
| Sử dụng AI | [AI Critique](AI_Critique/AI_Critique.md) · [AI Audit Report](AI_Audit_Report/AI_Audit_Report.md) |
| Minh chứng thực thi | [Danh sách lượt chạy](Supporting_Materials/Results/run-manifest.json) · [Bảng đối chiếu 42 ca](Supporting_Materials/Test_Results.md) |


## Bảng tự đánh giá theo mục 15

| STT | Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
|---|---|---:|---:|
| 1 | Task 1 – Feature A · FR-01 | 25 | 25 |
| 1 | Task 1 – Feature B · FR-07 | 25 | 25 |
| 1 | Task 1 – Feature C · FR-17 | 25 | 25 |
| 2 | Task 2 – Demo video | 15 | 15 |
| 3 | Agent Skills | 10 | 10 |
| | **Tổng** | **100** | **100** |
