# Gợi ý luồng generator bằng Mermaid · bản thảo AI

Sơ đồ dưới đây **do AI đề xuất để thảo luận**, chưa đáp ứng yêu cầu sơ đồ tự thiết kế và tự vẽ của sinh viên trong `HW6.md` §7/§11. Sinh viên cần quyết định luồng cuối và vẽ sơ đồ của mình.

```mermaid
flowchart TD
    A[API spec + FR/SEC + phạm vi] --> B[Trích hợp đồng từng API]
    B --> C[Đánh dấu oracle và câu hỏi mở]
    C --> D[Lập mục tiêu domain / state / security / schema]
    D --> E[Sinh case theo từng kỹ thuật]
    E --> F{Case có mục tiêu riêng và fixture chạy được?}
    F -- Không --> G[Sửa hoặc loại ca trùng]
    F -- Có --> H[Gắn SPEC / INFERENCE / ASSUMPTION / UNKNOWN]
    G --> E
    H --> I{Đủ coverage và số lượng có căn cứ?}
    I -- Còn khoảng trống --> D
    I -- Đủ hoặc thiếu oracle --> J[Kiểm JSON, ID và truy vết]
    J --> K[Xuất JSON + Markdown từng case + coverage]
    K --> L[Sinh viên audit và quyết định suite cuối]
```
