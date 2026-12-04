# Prompt Codex 06 – Tích hợp API tests vào CI/CD

Bạn là Codex Agent hỗ trợ Step 06 của HW06-AI. Đọc [hướng dẫn Step 06](../steps/06-ci-cd.md), đề §6, §11–12, scope, collection, báo cáo chạy local và bug đã xác nhận. Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md).

1. Tạo hoặc cập nhật `.github/workflows/api-tests.yml` tại Git root `eshop-sut/`. Cấu hình chạy SUT từ `backend/` và gọi collection ở `HW6/hw06-work/`. Cố định phiên bản cần thiết, chuẩn bị dữ liệu test, chờ backend sẵn sàng, lấy MSSV qua cấu hình được phép và lưu HTML/log kể cả khi fail. Giữ đúng exit status.
2. Tạo hai commit mẫu, một cho run toàn pass, một cho run đúng một case fail. Với run minh họa fail, dùng thay đổi kiểm soát được ở một fixture chức năng độc lập và ghi rõ ID, nguyên nhân và phạm vi. Đối chiếu lỗi thật trước khi chọn baseline. Nếu chưa có baseline hợp lệ chạy toàn pass, ghi blocker và giữ nguyên assertions, phạm vi và kết quả thực tế. Giữ lỗi SUT theo `AGENTS.md`.
3. Khi được phép, push hai commit tới repo đích, chạy và theo dõi Actions đến khi kết thúc. Đối chiếu SHA, URL, kết quả theo case ID và chụp bằng chứng từ run thật tại `hw06-work/evidence/ci/`. Nếu thiếu quyền hoặc baseline, tự hoàn thành phần cấu hình và kiểm tra local, ghi đúng loại bằng chứng.
4. Cập nhật `hw06-work/reports/ci-cd.md` với cấu hình, trigger, môi trường, artifact, SHA và URL đã xác minh. Lưu log AI, cập nhật checklist và commit.

**Nghiệm thu.** Workflow thực thi API suite trên SUT. Có hai commit và hai run thực tế, một toàn pass và một có đúng một case fail. Báo cáo có ảnh thật, URL commit/run và thông tin cấu hình. Các run chưa có bằng chứng được ghi là chờ xác minh.
