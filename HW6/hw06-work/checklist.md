# Tiến độ HW06 · Võ Hoàng Danh

| Mục | Tình trạng | Bằng chứng / việc còn lại |
| --- | --- | --- |
| Chọn ba API Pool A/B/C | Đã lập phạm vi | [Scope_API](../Scope_API.md); sinh viên xác nhận không trùng bộ ba của nhóm. |
| Bước 1: ≥35 case AI/API | Đã tạo | [F01](cases/AI-A-generated.md), [F07](cases/AI-B-generated.md), [F17](cases/AI-C-generated.md): 35 case mỗi API, có ma trận coverage. |
| Bước 2: Audit | AI đã đề xuất; sinh viên cần chốt | [A](audit/AI-A-review.md), [B](audit/AI-B-review.md), [C](audit/AI-C-review.md); ba CSV human review có kết quả chạy, chờ verdict và lý do do sinh viên xác nhận. |
| Bước 3: ≥5 case sinh viên/API | Chờ sinh viên rà và sửa | [15 case AI gợi ý](cases/AI-supplement.md) đã chạy; sinh viên tự chọn, sửa hoặc viết lại và giải thích phần AI bỏ sót. |
| Bước 4: Postman/Newman + MSSV + HTML | Đã chạy trên SUT gốc | [Collection](postman/eshop.postman_collection.json), [HTML](reports/newman/all.html), [JSON](reports/newman/results.json): 651/651 request có MSSV, 48 Pass và 72 Fail trên 120 case. [Ảnh collection mới](evidence/postman/collection-imported-120.jpg), [Console MSSV](evidence/postman/F01-invalid-email-and-header.png) và ảnh Test Results từng API có trong [báo cáo thực thi](reports/execution.md). |
| Bước 5: Bug report và Issues | Có báo cáo và ảnh đại diện | [Báo cáo lỗi](reports/bugs.md), Issues [#261](https://github.com/Taylor3691/eshop-sut/issues/261)–[#266](https://github.com/Taylor3691/eshop-sut/issues/266). Cần rà các nhóm lỗi bổ sung và ảnh từng issue mới nếu tạo. |
| CI/CD hai commit/run | Đã chạy thật trên nhánh demo | [Run đỏ](https://github.com/Taylor3691/eshop-sut/actions/runs/47677214125): 1 assertion Fail; [run xanh](https://github.com/Taylor3691/eshop-sut/actions/runs/47677362196): tất cả đạt. [Hai ảnh Actions](reports/ci-cd.md) đã lưu. |
| Generator + sơ đồ tự vẽ | Có Mermaid gợi ý và pseudocode | [Mermaid](generator/diagram-draft.md), [pseudocode](generator/pseudocode.md); sơ đồ cuối do sinh viên tự quyết định và vẽ. |
| Báo cáo, Excel, AI Audit, AI Critique | Có bản Markdown và Excel | [Báo cáo chính](reports/main-report.md), [Excel](reports/Excel_cases.xlsx), [AI Audit](audit/AI-audit-report.md), [AI Critique](reports/ai-critique-draft.md). Sinh viên xác nhận nội dung cá nhân và tự xuất PDF. |
| Commit log và ZIP Moodle | Đang cập nhật | [Commit log](reports/commit-log.txt); sinh viên tự chốt điểm tự đánh giá, xuất PDF và đóng gói ZIP. |
