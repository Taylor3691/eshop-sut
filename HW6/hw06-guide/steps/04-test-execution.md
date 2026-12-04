# Step 04 – Xây collection và thực thi suite

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 04](../prompts/04-test-execution.md)

**Mục tiêu.** Chạy các case có oracle rõ trên EShop thử nghiệm và lưu bằng chứng gắn với đúng sinh viên, SUT và case.

**Phụ thuộc.** Step 03. Dùng scope, Excel và hướng dẫn SUT.

## Thực hiện

1. Chuẩn bị SUT thử nghiệm riêng có thể reseed. Đọc `../AGENTS.md` và `../setup_guide.md`. Xác nhận port, bản SUT và dữ liệu ban đầu trước khi chạy. Backend có thể reset SQLite lúc khởi động, vì vậy giữ nguyên database gốc bằng cách chạy bản thử nghiệm riêng.
2. Tạo Postman collection với ba nhóm case theo API, setup dữ liệu có điều kiện và assertions từ oracle. Ghi trạng thái nếu suite còn là nháp. Dùng `baseUrl` và `studentId` từ cấu hình được phép. Xác minh `X-Student-Id: {StudentID}` trên mọi request, gồm setup, teardown và request phụ. Giữ token và thông tin đăng nhập ngoài file công khai.
3. Áp dụng các tính năng Postman phù hợp thực tế. Thử variables, environments, collection và data-driven run khi hợp với dữ liệu. Cân nhắc workspace, monitor, mock server theo điều kiện. Liệt kê những tính năng đã dùng và mục đích.
4. Agent chạy Newman, xác minh header và chụp console thật từ pre-request script. Lưu HTML do công cụ tạo, đối chiếu hostname và cập nhật actual, pass/fail, evidence theo ID case. Khi chưa có MSSV thật, ghi riêng lần chạy thử harness. Cập nhật checklist, commit execute theo API và chuyển thất bại cần phân loại sang Step 05. [Quy tắc chạy](../prompts/00-run-all.md).

## Kết quả mong đợi

- `hw06-work/postman/eshop.postman_collection.json`, `hw06-work/postman/eshop.postman_environment.json` và dữ liệu chạy trong `hw06-work/postman/data/` nếu dùng.
- `hw06-work/reports/newman/` chứa HTML thật, `hw06-work/reports/execution.md` ghi lệnh chạy, môi trường, tính năng công cụ, số liệu.
- `hw06-work/evidence/header/` chứa ảnh console thật. Cập nhật `hw06-work/cases/test-cases.xlsx`.

## Checklist

- [ ] Mọi request có giá trị header thật, ảnh console có thể kiểm tra được.
- [ ] HTML là output thực tế và hostname khớp deployment.
- [ ] Actual, trạng thái và summary trong Excel khớp output, có commit execute theo API.
- [ ] Có danh sách tính năng đã dùng và lệnh có thể chạy lại.
