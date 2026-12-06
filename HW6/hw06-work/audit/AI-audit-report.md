# AI Audit Report · nhật ký hiện có

> I use AI tools for the following tasks,

**Công cụ:** Codex. **Vai trò:** đọc đặc tả, sinh case theo từng kỹ thuật, lập ma trận, đề xuất audit, viết collection/scripts, phân tích kết quả Newman, soạn báo cáo và gợi ý sơ đồ. Tất cả nội dung AI tạo cần sinh viên kiểm tra và chỉnh trước khi nộp. Nhật ký dưới đây ghi những tương tác có văn bản prompt trong chat hiện tại; chưa phải bản xuất đầy đủ mọi lần tương tác trước đó.

| Ngày giờ GMT+7 | Prompt người dùng | Đầu ra AI có thể đối chiếu |
| --- | --- | --- |
| 06/12/2026, thời điểm chính xác xem lịch sử chat | “HIện tại tôi đã xóa bộ testcase này rồi, bạn hãy thực hiện sử dụng API_skills.md kết hợp với file Scope_API.md để thực hiện tạ lại các bộ testcase theo như yêu cầu 1, lưu ý cần phải thỏa được các yêu cầu về cấu trúc thư mucj và những phần ở trên mà tôi và bạn đã trao đổi. Sau đó thì thực hiện tiếp những phần yêu cầu tiếp theo của HW6.md. Tới phần chụp screenshot mà bạn dự định dùng computeruse thì hãy dừng lại và đợi xác nhận của tôi” | 105 case AI trong `cases/{register,cart,coupon}`, 15 case AI gợi ý trong `cases/ai-supplement`, coverage, audit AI, collection và báo cáo. |
| Xem lịch sử chat để xác nhận ngày giờ | “Bạn hãy cứ bổ sung vào sau đó bạn hãy thông báo về các case đó ở khung kết quả chay để tôi biết vào xem xét và chỉnh sửa lại cho phù hợp nè” | 15 case AI đề xuất, mỗi API 5, có ID và file riêng trong `cases/AI-supplement.md`. |
| 06/12/2026, thời điểm chính xác xem lịch sử chat | “2 Blocked bạn có thể tự xử lý được hay không, hay phải cần tôi hỗ trợ để lấy token bị hết hạn hay gì đó để chạy được vậy” | Tạo hai JWT đã hết hạn và có chữ ký hợp lệ trong environment runtime; `TC-CART-010` và `TC-COUPON-007` đều Pass trong lượt Newman 120 case, 651/651 request có MSSV. |
| 06/12/2026, thời điểm chính xác xem lịch sử chat | “Rồi oke giờ hãy thực hiện tiếp tất cả những gì mà tôi và bạn đã vừa trao đổi ở trên đi nào” | Hoàn thiện 105 case AI và 15 case AI gợi ý thành collection 120 case; chạy đối chứng trên SUT gốc, cập nhật HTML, JSON, Excel và báo cáo; tạo nhánh demo cùng hai run CI. |
| 06/12/2026, thời điểm chính xác xem lịch sử chat | “Từ chối dữ liệu không hợp lệ bằng 4xx (khuyến nghị)” | Ghi quyết định oracle F07 đối với body thiếu/sai kiểu vào `Scope_API.md`, triển khai assertion 4xx và không đổi giỏ. |

**Quy trình AI đã dùng:** (1) tách FR/API/SEC và điểm thiếu oracle bằng `Scope_API.md`; (2) sinh từng nhóm domain, state, security, schema theo `.agents/skills/API_skills.md`; (3) kiểm ID, count, coverage; (4) gắn nhãn audit sơ bộ; (5) chuyển 120 case sang collection; (6) chạy Newman thật và phân tích các assertion Fail; (7) dùng cùng full suite cho CI demo đỏ/xanh; (8) ghi rõ phần cần người học xác nhận. Script định dạng không tự chứng minh case đúng.

**Đầu ra cần người học audit:** `audit/AI-A-review.md`, `AI-B-review.md`, `AI-C-review.md` là đánh giá AI; ba CSV trong `cases/human-review/` chờ người học quyết định VALID/INVALID/INCOMPLETE, lý do và sửa. `cases/AI-supplement.md` là gợi ý AI, không ghi là case tự nghĩ của sinh viên. `generator/diagram-draft.md` và `reports/ai-critique-draft.md` cũng là bản AI đề xuất.

**Còn thiếu để hoàn chỉnh phụ lục:** xuất lịch sử chat đầy đủ để ghi ngày giờ, prompt và đầu ra của **mỗi tương tác** theo HW6 §9; sinh viên tự sửa nội dung nhận xét, audit và phần mở rộng. Không điền giờ hoặc đầu ra không có bằng chứng.
