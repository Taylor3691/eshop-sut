# Nhật ký AI · Step 03 · Audit và mở rộng test case

**Công cụ** Codex, Python, Git và Artifact Tool cho Excel.

**Thời điểm ghi nhận** 05/12/2026, 17:28–17:37 ICT (UTC+07:00).

**Prompt gốc**

> thực hiện prompt 03

**Prompt áp dụng** [Prompt 03](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/03-audit-extension.md). Rà theo ID nguồn và mã TC từ Step 02. Đối chiếu assertion, cách dựng fixture, bằng chứng và phạm vi FR/SEC.

**Nguồn chính** [Đề §6.2–3](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf) · [API spec](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) · [Oracle EShop](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md) · [Phương thức cấp JWT của SUT](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/backend/server.js#L51).

| Đầu ra | Kết quả thực tế |
| --- | --- |
| [API-A](../AI-A-review.md) | 28 VALID, 7 INCOMPLETE. JWT hết hạn còn chờ fixture. |
| [API-B](../AI-B-review.md) | 17 VALID, 17 INCOMPLETE, 1 INVALID. Rà 12 luồng FR-10 và bổ sung cách chấm các nhánh total_amount. |
| [API-C](../AI-C-review.md) | 25 VALID, 12 INCOMPLETE. Làm rõ rollback toàn lô, cách đọc lại dữ liệu và báo cáo nhập. |
| [Case tự viết A](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-A-human-extension.md) · [B](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-B-human-extension.md) · [C](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/AI-C-human-extension.md) | Mỗi API có 5 ô nhận hồ sơ. Số case do sinh viên tự viết được xác minh là 0 cho mỗi API. |
| [Excel nháp kỹ thuật](../../cases/test-cases.xlsx) | 107 case chính và 12 luồng bổ trợ. 101 case chính sẵn sàng chuẩn bị chạy theo oracle và bản sửa sơ bộ. Các cột audit sinh viên chưa có dữ liệu. Actual và evidence chờ lần chạy thật. |

**Xác minh** So khớp 107 ID với JSON gốc và tệp TC. Kiểm tra công thức tổng hợp bằng cách nhập thử rồi xóa dữ liệu kiểm tra. Render các sheet, mở lại XLSX và xác nhận tổng chung 107 case, 0 audit sinh viên, 0 case sinh viên và chưa có kết quả chạy.
