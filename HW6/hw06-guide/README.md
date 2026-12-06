# Lộ trình HW06 · F01, F07, F17

Tài liệu này chỉ đường đến sản phẩm của bài. [Phạm vi](../Scope_API.md) xác định ba API và các câu hỏi còn mở. [Checklist](../hw06-work/checklist.md) ghi trạng thái có bằng chứng.

| Bước | Sản phẩm chính | Điều kiện hoàn thành |
| --- | --- | --- |
| 1. Sinh bằng AI | `hw06-work/cases/` | ≥35 case/API, từng case có mục tiêu, oracle và coverage. |
| 2. Audit | `hw06-work/audit/` | Sinh viên xác nhận verdict, lý do và sửa từng case. |
| 3. Bổ sung | `hw06-work/cases/AI-supplement.md` và hồ sơ human extension | 5 case/API do sinh viên xem xét, viết hoặc sửa và giải thích AI bỏ sót. |
| 4. Thực thi | `hw06-work/postman/`, `hw06-work/reports/newman/` | Chạy trên SUT thử, mọi request có header MSSV, có HTML và summary. |
| 5. Bug | `hw06-work/reports/bugs.md` | Chỉ lỗi có oracle và bằng chứng thật; issue có ảnh. |
| 6. CI/CD | `hw06-work/reports/ci-cd.md` | Có workflow và hai commit/run mẫu, ảnh và link. |
| 7. Generator | `hw06-work/generator/` | Pseudocode, thiết kế; sơ đồ cuối do sinh viên tự quyết định và tự vẽ. |
| 8. Nộp | `hw06-work/reports/` | Báo cáo Markdown, Excel, AI audit, critique và commit log; sinh viên tự xuất PDF và tạo ZIP cuối. |

Không dùng trạng thái trong checklist thay cho bằng chứng. Nếu oracle còn thiếu, đánh dấu `INCOMPLETE`/`Blocked` và nêu rõ điều kiện cần bổ sung.
