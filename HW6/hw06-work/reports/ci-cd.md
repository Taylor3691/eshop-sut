# Step 06 · CI/CD cho API EShop

Pipeline `HW06 Phuc API suite` chạy toàn bộ collection kỹ thuật của Step 04 trên EShop thử nghiệm. Lệnh Newman giữ nguyên assertion theo oracle. CI dùng cùng cách tổng hợp theo ID case với lần chạy local. [Workflow](../../../.github/workflows/api-tests.yml) · [Runner Python](../postman/run_ci.py) · [Kết quả Step 04](execution.md)

## Cấu hình

| Mục | Cách thực hiện |
| --- | --- |
| Kích hoạt | Push có thay đổi workflow, backend hoặc Postman trên `hw6/phuc`. Có khai báo `workflow_dispatch` để sử dụng khi workflow có trên nhánh mặc định. Job giới hạn chạy trên `hw6/phuc`. |
| Runner và phiên bản | Ubuntu 24.04, Node.js 22.20.0, Newman 6.2.3, htmlextra 1.23.1. Ba GitHub Actions tham chiếu commit SHA. Backend cài bằng `npm ci` theo lockfile. |
| SUT | Sao chép mã backend từ SHA của run. Khởi động trên `127.0.0.1:3000` với thư mục và SQLite riêng. Đợi catalog sẵn sàng, thêm hai sản phẩm fixture và nạp tài khoản Admin thử qua SQLite riêng. |
| Header | `HW06_PHUC_STUDENT_ID` là tên secret có thể cấu hình cho run có nhận diện. Khi thiếu secret, run GitHub dùng mã thử và gắn `diagnostic-unattributed`. Header được gắn ở collection-level và kiểm tra từ bản ghi request thực. |
| Exit status | Assertion lỗi trả nguyên mã thoát Newman. Lỗi thiết lập hoặc kiểm tra bằng chứng trả mã lỗi của runner. |
| Bằng chứng | Job luôn thử upload artifact với HTML Newman, `newman.log` chứa tổng hợp mã case đã loại dữ liệu riêng, và `results.json`. Raw JSON và environment nằm trong thư mục tạm của lượt chạy. |

## Kết quả đã xác minh

| Nơi chạy · ngày 06/12/2026 | Thời gian chạy Newman (ICT) | Nhận diện | Request đã xác minh | Pass | Fail | Blocked | Not Run |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| GitHub Actions | 10:17:16–10:18:55 | Mã thử `diagnostic-unattributed` | 659/659 | 72 | 37 | 8 | 2 |
| Local | 10:15:55–10:18:36 | MSSV thật `attributable-local` | 659/659 | 72 | 37 | 8 | 2 |

Hai run khớp trạng thái ở cả 119 ID. Newman trả mã `1` với 54 assertion lỗi ở mỗi run. GitHub ghi job `failure` và bước upload artifact `success`. Runner local dùng SQLite riêng và hash của database làm việc được xác minh vẫn khớp trước và sau. [Kết quả GitHub theo ID](../evidence/ci/github-results.json) · [Kết quả local theo ID](../evidence/ci/local-results.json)

- Commit chạy trên GitHub `42bb6066a9a8113449a93935cb08cc9f0f62e75a`. [Commit](https://github.com/Taylor3691/eshop-sut/commit/42bb6066a9a8113449a93935cb08cc9f0f62e75a) · [Run 47602434597](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597) · [Ảnh trang run](../evidence/ci/github-actions-47602434597.png)
- Artifact `hw06-phuc-newman-47602434597-1` đã tải xuống và kiểm tra có đủ HTML, log và JSON. GitHub giữ bản tải xuống trong 30 ngày. Repo lưu bản đã tải để đối chiếu sau đó. [Artifact](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597/artifacts/15966514997) · [HTML](../evidence/ci/github-newman.html) · [Log](../evidence/ci/github-newman.log)
- GitHub cảnh báo ba action v4 được chạy bằng Node.js 24 trên runner. Phiên bản Node dùng cho backend và Newman vẫn là 22.20.0 theo bước setup.

## Hai run mẫu theo đề

| Run cần nộp | Trạng thái | Căn cứ |
| --- | --- | --- |
| Tất cả case Pass | Chưa có baseline hợp lệ | Kết quả Step 04 trên bản SUT hiện tại có 37 Fail và Step 05 xác minh 7 bug. Suite còn các case Blocked và Not Run. |
| Đúng một case Fail | Chưa có run mẫu | Run minh họa cần xuất phát từ một baseline toàn Pass. Suite hiện tại đã có nhiều case Fail trước khi thay đổi bất kỳ fixture nào. |

Mã backend đang kiểm thử giống `main` tại `13e4a5c` đối với các tệp khởi động, dữ liệu và lockfile. Giữ các lỗi SUT theo `AGENTS.md` và giữ oracle của suite. [Báo cáo 7 bug](bugs.md)
