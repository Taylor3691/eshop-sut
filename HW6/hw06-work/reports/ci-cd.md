# CI/CD · hai lượt demo trên nhánh HW6/CI-demo

Workflow `.github/workflows/hw6-api.yml` trên nhánh `HW6/CI-demo` chạy khi push thay đổi backend, collection hoặc workflow. Job checkout, cài backend/Newman, khởi động SUT với SQLite riêng, tạo JWT hết hạn trong environment tạm, chạy **toàn bộ 120 case**, ẩn JWT trong HTML và tải HTML đã lọc làm artifact. `X-Student-Id: 23120117` được gắn cho request chính và request fixture. JWT và Newman JSON gốc không được commit.

| Lượt | Commit | GitHub Actions | Kết quả |
| --- | --- | --- | --- |
| Đỏ | [`1483be97`](https://github.com/Taylor3691/eshop-sut/commit/1483be977391c3f34603ae8d7f292aba20147be1) | [Run 47677214125](https://github.com/Taylor3691/eshop-sut/actions/runs/47677214125) · [ảnh](../evidence/ci/github-actions-red.png) | 632 request, 526 assertion; đúng **1 assertion Fail** ở `TC-REGISTER-047`. |
| Xanh | [`2b18b776`](https://github.com/Taylor3691/eshop-sut/commit/2b18b7765842552872dd3ea3a6611d8fc9b141fb) | [Run 47677362196](https://github.com/Taylor3691/eshop-sut/actions/runs/47677362196) · [ảnh](../evidence/ci/github-actions-green.png) | Workflow **success**; 632 request, 526 assertion, 0 Fail. |

Run đỏ dùng bản SUT demo đã sửa các lỗi khác nhưng còn từ chối mật khẩu hợp lệ chứa cả `@` và `$`; case F01 tương ứng phát hiện lỗi. Commit xanh chỉ sửa điều kiện đăng ký đó, giữ nguyên collection và workflow. Bản sửa backend nằm ở nhánh demo, không được ghi là kết quả của SUT gốc trên `DANH/HW6`. Trước khi push, lượt chạy cục bộ trên bản đỏ cho 119 Pass/1 Fail; bản xanh cho 120 Pass. Hai ảnh do sinh viên chụp từ trang tổng quan Actions chứng minh trạng thái job; số request/assertion và case fail được đối chiếu từ log của chính hai run.
