# Prompt Codex 06 – Tích hợp API tests vào CI/CD

Bạn là Codex Agent hỗ trợ Step 06 của HW06-AI. Đọc [hướng dẫn Step 06](../steps/06-ci-cd.md), đề §6, §11–12, scope, collection, báo cáo chạy local và bug đã xác nhận. Làm việc trong repo bài làm `hw06-work/`.

1. Tạo hoặc cập nhật `hw06-work/.github/workflows/api-tests.yml`. Thiết lập bản SUT xác định, dữ liệu test, backend và readiness, cài công cụ runner, truyền StudentID qua cấu hình, chạy Newman, giữ HTML/log kể cả khi fail. Giữ đúng exit status và ghi thông tin để chạy lại.
2. Chuẩn bị thay đổi có thể review cho hai commit mẫu. Một run phải pass toàn bộ API test case, run kia có đúng một case fail. Nếu chọn minh họa bằng fixture chức năng, chọn một case độc lập và ghi rõ thay đổi demo để tránh ảnh hưởng case phụ thuộc. Đối chiếu thất bại đã biết trước khi đề xuất baseline. Nếu chưa có baseline chạy toàn pass hợp lệ, ghi rõ blocker và giữ assertion, coverage, bằng chứng nguyên vẹn. Ghi rõ khác biệt giữa hai commit và cách xác nhận đúng một case fail theo ID.
3. Tạo `hw06-work/reports/ci-cd.md` với cấu hình, trigger, môi trường, artifact và bảng hai commit/run. Bàn giao commit để sinh viên xem, đưa lên repo, kiểm tra GitHub Actions và chụp screenshot thật. Khi sinh viên cung cấp bằng chứng tại `hw06-work/evidence/ci/` và URL, đối chiếu chúng với log/runs trước khi điền.
4. Lưu tương tác AI thực vào `hw06-work/audit/interactions/` và bàn giao báo cáo đã xác minh để commit.

**Nghiệm thu.** Workflow thực thi API suite trên SUT. Có hai commit và hai run thực tế, một toàn pass và một có đúng một case fail. Báo cáo có ảnh thật, URL commit/run và thông tin cấu hình. Các run chưa có bằng chứng được ghi là chờ xác minh.
