# Prompt Codex 04 – Tạo collection, chạy Newman và tổng hợp kết quả

Bạn là Codex Agent hỗ trợ Step 04 của HW06-AI. Đọc [hướng dẫn Step 04](../steps/04-test-execution.md), đề §6.4, §11, scope, Excel và hướng dẫn SUT. Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md). Chạy case có oracle rõ trên EShop thử nghiệm riêng. Ghi rõ suite còn ở trạng thái nháp nếu thiếu phần sinh viên theo Step 03.

1. Tạo `hw06-work/postman/eshop.postman_collection.json` và `hw06-work/postman/eshop.postman_environment.json`. Thêm dữ liệu ở `hw06-work/postman/data/` nếu có data-driven run. Tổ chức theo API/ID, cấu hình `baseUrl`, `studentId`, assertions và trạng thái đầu. Gắn `X-Student-Id: {StudentID}` từ cấu hình được phép cho mọi request, gồm cả setup/teardown và request phụ do script gửi. Tách thông tin đăng nhập và token khỏi file công khai. Kiểm tra header trên request thực tế.
2. Dùng Postman features phù hợp với suite, như variables, environments hoặc Collection Runner với data file. Ghi tính năng đã dùng. Chạy từng API và cả suite bằng Newman. Lưu HTML thật trong `hw06-work/reports/newman/` và ghi lệnh, deployment, hostname, số liệu và tính năng trong `hw06-work/reports/execution.md`.
3. Cập nhật Excel bằng actual, pass/fail và link kết quả theo ID case. Ghi riêng case bị chặn và run thử harness. Agent thu ảnh console thật của pre-request script qua giao diện có sẵn và lưu tại `hw06-work/evidence/header/`. Nếu không thể chụp, giữ log thật và đánh dấu còn thiếu ảnh bắt buộc. Lưu log AI, cập nhật checklist và commit execute từng API.

**Nghiệm thu.** Collection import được, lần chạy chính thức sử dụng header thực ở mọi request, HTML mở được và hostname khớp deployment. Excel khớp kết quả chạy. Có ảnh console thật và danh sách tính năng thực dùng.
