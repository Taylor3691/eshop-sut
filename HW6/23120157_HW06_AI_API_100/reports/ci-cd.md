# Step 06 · CI/CD cho API EShop

Pipeline `HW06 Phuc API suite` chạy toàn bộ collection kỹ thuật của Step 04 trên EShop thử nghiệm. Lệnh Newman giữ nguyên assertion theo oracle. CI dùng cùng cách tổng hợp theo ID case với lần chạy local. [Workflow](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/.github/workflows/api-tests.yml) · [Runner Python](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/postman/run_ci.py) · [Kết quả Step 04](execution.md)

## Cấu hình

| Mục | Cách thực hiện |
| --- | --- |
| Kích hoạt | Push có thay đổi workflow, backend hoặc Postman. Mỗi bản workflow giới hạn vào nhánh tương ứng là `hw6/phuc` hoặc `hw6/phuc-ci-demo`. Có khai báo `workflow_dispatch` để sử dụng khi workflow có trên nhánh mặc định. |
| Runner và phiên bản | Ubuntu 24.04, Node.js 22.20.0, Newman 6.2.3, htmlextra 1.23.1. Ba GitHub Actions tham chiếu commit SHA. Backend cài bằng `npm ci` theo lockfile. |
| SUT | Sao chép mã backend từ SHA của run. Khởi động trên `127.0.0.1:3000` với thư mục và SQLite riêng. Đợi catalog sẵn sàng, thêm hai sản phẩm fixture và nạp tài khoản Admin thử qua SQLite riêng. |
| Header | `HW06_PHUC_STUDENT_ID` là tên secret cho run có nhận diện. Workflow trên `hw6/phuc` dùng `diagnostic-unattributed` nếu thiếu secret. Workflow demo yêu cầu có secret. Header được gắn ở collection-level và kiểm tra từ bản ghi request thực. |
| Exit status | Assertion lỗi trả nguyên mã thoát Newman. Lỗi thiết lập hoặc kiểm tra bằng chứng trả mã lỗi của runner. |
| Bằng chứng | Job luôn thử upload artifact với HTML Newman, `newman.log` chứa tổng hợp mã case đã loại dữ liệu riêng, và `results.json`. Raw JSON và environment nằm trong thư mục tạm của lượt chạy. |

## Kết quả trên SUT gốc

| Nơi chạy · ngày 06/12/2026 | Thời gian chạy Newman (ICT) | Nhận diện | Request đã xác minh | Pass | Fail | Blocked | Not Run |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| GitHub Actions | 10:17:16–10:18:55 | Mã thử `diagnostic-unattributed` | 659/659 | 72 | 37 | 8 | 2 |
| Local | 10:15:55–10:18:36 | MSSV thật `attributable-local` | 659/659 | 72 | 37 | 8 | 2 |

Hai run khớp trạng thái ở cả 119 ID. Newman trả mã `1` với 54 assertion lỗi ở mỗi run. GitHub ghi job `failure` và bước upload artifact `success`. Runner local dùng SQLite riêng và hash của database làm việc được xác minh vẫn khớp trước và sau. [Kết quả GitHub theo ID](../evidence/ci/github-results.json) · [Kết quả local theo ID](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/evidence/ci/local-results.json)

- Commit chạy trên GitHub `42bb6066a9a8113449a93935cb08cc9f0f62e75a`. [Commit](https://github.com/Taylor3691/eshop-sut/commit/42bb6066a9a8113449a93935cb08cc9f0f62e75a) · [Run 47602434597](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597) · [Ảnh trang run](../evidence/ci/github-actions-47602434597.png)
- Artifact `hw06-phuc-newman-47602434597-1` đã tải xuống và kiểm tra có đủ HTML, log và JSON. GitHub giữ bản tải xuống trong 30 ngày. Repo lưu bản đã tải để đối chiếu sau đó. [Artifact](https://github.com/Taylor3691/eshop-sut/actions/runs/47602434597/artifacts/15966514997) · [HTML](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/evidence/ci/github-newman.html) · [Log](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/evidence/ci/github-newman.log)
- GitHub cảnh báo ba action v4 được chạy bằng Node.js 24 trên runner. Phiên bản Node dùng cho backend và Newman vẫn là 22.20.0 theo bước setup.

## Hai run mẫu theo đề

Hai commit chạy trên nhánh `hw6/phuc-ci-demo` với đúng collection và assertions của Step 04. Baseline sửa bộ đếm và thời hạn khóa đăng nhập, tính tổng tiền từ giá catalog, dọn giỏ sau checkout, kiểm tra và ghi lô import nguyên tử, đồng thời chặn người mua hủy đơn đang giao. [Workflow demo theo SHA](https://github.com/Taylor3691/eshop-sut/blob/5c4335b174ddd960874060a6ff64fe760b2d9027/.github/workflows/api-tests.yml)

| Run · ngày 06/12/2026 | Commit | Khung giờ Newman (ICT) | Header đã xác minh | Pass | Fail | Kết quả Actions |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Toàn bộ collection Pass | [`5c4335b`](https://github.com/Taylor3691/eshop-sut/commit/5c4335b174ddd960874060a6ff64fe760b2d9027) | 10:42:55–10:44:34 | 669/669 | 111 | 0 | [Success · run 47604618969](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969) |
| Đúng một case Fail | [`31e3a1f`](https://github.com/Taylor3691/eshop-sut/commit/31e3a1fd38e42e8ef83d1632e26f295319089597) | 10:43:21–10:45:01 | 669/669 | 110 | 1 | [Failure · run 47604656074](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074) |

Commit thứ hai tạo một hồi quy có kiểm soát, làm mất dấu tiếng Việt khi lưu địa chỉ checkout. `TC-CHECKOUT-005` là fixture checkout duy nhất có địa chỉ tiếng Việt có dấu. Request vẫn trả HTTP 200 và tạo đơn có tổng 100.000, nhưng assertion kiểm tra hậu điều kiện địa chỉ của đơn bị lỗi. Run xanh có 0/1.445 assertion lỗi và exit `0`. Run đỏ có 1/1.445 assertion lỗi và exit `1`. So sánh từng ID xác nhận `TC-CHECKOUT-005` là điểm khác duy nhất giữa hai run. [Test case gốc](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/cases/checkout/TC-CHECKOUT-005.md) · [Thay đổi kiểm soát](https://github.com/Taylor3691/eshop-sut/commit/31e3a1fd38e42e8ef83d1632e26f295319089597)

Phạm vi chạy gồm **100 test case API và 11 luồng FR-10**. Trong workbook, sáu mục `Blocked` và hai mục `Not Run` nằm ngoài collection ở cả hai lần chạy. Cả hai run dùng MSSV thật qua secret Actions tạm và được ghi nhận với chế độ `attributable-ci`. Secret đã được xóa sau xác minh. [Phân loại các mục còn mở](bugs.md#case-chưa-có-verdict-nghiệp-vụ)

| Run | Ảnh trang GitHub | Kết quả theo ID | Artifact lưu trên GitHub |
| --- | --- | --- | --- |
| Toàn bộ collection Pass | [Ảnh](../evidence/ci/demo-green.png) | [JSON](../evidence/ci/demo-green-results.json) | [Artifact 15968448733](https://github.com/Taylor3691/eshop-sut/actions/runs/47604618969/artifacts/15968448733) |
| Đúng một case Fail | [Ảnh](../evidence/ci/demo-red.png) | [JSON](../evidence/ci/demo-red-results.json) | [Artifact 15968652727](https://github.com/Taylor3691/eshop-sut/actions/runs/47604656074/artifacts/15968652727) |

## Đối chiếu baseline có sẵn

Run ban đầu trên `hw6/phuc` dùng mã backend giống `main` tại `13e4a5c` đối với các tệp khởi động, dữ liệu và lockfile. [Báo cáo 7 bug](bugs.md)

Commit xanh có sẵn `77e9610` của nhánh `ci-demo` được đối chiếu riêng. Run gốc của commit đó dùng Products, Order Detail và Admin Order Status. Khi chạy lại commit này trên SQLite riêng với collection Login, Checkout, Import Products và FR-10 của bài, Newman vẫn ghi 37 Fail. [Run gốc của ứng viên](https://github.com/Taylor3691/eshop-sut/actions/runs/47480261045)
