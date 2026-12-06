# Tiến độ HW06 · Võ Hoàng Danh

| Mục | Tình trạng | Bằng chứng / việc còn lại |
| --- | --- | --- |
| Chọn ba API Pool A/B/C | Đã lập phạm vi | [Scope_API](../Scope_API.md); cần xác nhận không trùng bộ ba của nhóm. |
| Bước 1: ≥35 case AI/API | Đã tạo | [A](cases/AI-A-generated.md) 43, [B](cases/AI-B-generated.md) 39, [C](cases/AI-C-generated.md) 47; có 3 ma trận coverage. |
| Bước 2: Audit | AI đã đề xuất, sinh viên chưa chốt | [A](audit/AI-A-review.md), [B](audit/AI-B-review.md), [C](audit/AI-C-review.md); CSV human review có kết quả chạy nhưng chưa có verdict/lý do của sinh viên. |
| Bước 3: ≥5 case sinh viên/API | Chưa đạt | Có [15 case AI gợi ý](cases/AI-supplement.md), chưa chạy; hồ sơ sinh viên hiện 0/5 mỗi API. Sinh viên xem xét và sửa/chọn case. |
| Bước 4: Postman/Newman + header MSSV + HTML | Đã chạy cục bộ, có ảnh console một phần | [Collection](postman/eshop.postman_collection.json), [HTML](reports/newman/all.html), [kết quả](reports/newman/results.json): 611/611 request có MSSV, 29 Pass, 44 Fail, 56 Observed, 0 Blocked. Có [ảnh Postman](evidence/postman/) cho F01/F07/F17; hai JWT hết hạn thật được tạo trong environment riêng. |
| Bước 5: Bug report và GitHub Issues có ảnh | Báo cáo Markdown và ảnh F01 có; Issues chưa có | [6 nhóm lỗi](reports/bugs.md). BUG-01/02 có ảnh Postman; cần ảnh tái hiện các nhóm còn lại, hậu điều kiện và Issues. |
| CI/CD hai commit/run | Workflow đã có, hai run demo chưa hoàn tất | `.github/workflows/hw6-api.yml`; SUT đang có 44 Fail, chưa thể có full-suite xanh trung thực. |
| Generator + sơ đồ tự vẽ | Có bản thảo AI, sinh viên chưa vẽ | [Mermaid gợi ý](generator/diagram-draft.md), [pseudocode](generator/pseudocode.md). Sơ đồ cuối do sinh viên tự thiết kế/vẽ. |
| Báo cáo chính MD/PDF, Excel, AI Audit, AI Critique | Có bản nháp và Excel | [Báo cáo](reports/main-report.md), [Excel](reports/Excel_cases.xlsx), [AI Audit](audit/AI-audit-report.md), [AI Critique](reports/ai-critique-draft.md). Audit/critique cần sinh viên xác nhận; AI log cần lịch sử chat đầy đủ. |
| Commit log và ZIP nộp Moodle | Có commit log, ZIP chưa có | Commit theo bước đã tạo cục bộ; cần đủ ảnh, liên kết và hoàn thiện các mục còn thiếu trước khi đóng gói. |
