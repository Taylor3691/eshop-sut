# Báo cáo thực thi HW06 Pool A

## A-AI-064 trả `null` cho hai trường kiểu string

- GitHub Issue [#247](https://github.com/Taylor3691/eshop-sut/issues/247)
- Bằng chứng [ảnh Postman Runner](reports/postman-bug-a-ai-064.png) và [báo cáo Newman](reports/newman-report-pool-a.html)
- Môi trường EShop Local (HW06) tại `http://localhost:3000`.
- Fixture F-10 tạo sản phẩm chỉ với `name`, `price`, `category_id`. Bước tạo và bước dọn đều trả HTTP 200.
- Expected cuối theo D1 và `A-AI-064` yêu cầu `description` và `imageUrl` kiểu string.
- Actual là HTTP 200. Phần tử mang ID fixture có `description: null` và `imageUrl: null`. Newman và Postman Runner đều ghi nhận hai assertion fail cho cùng lỗi.

## A-AI-045 cho phép thay đổi khi chưa xác thực

- GitHub Issue [#248](https://github.com/Taylor3691/eshop-sut/issues/248)
- Expected theo D11 và SEC-02 là HTTP 401 và dữ liệu giữ nguyên.
- Actual là HTTP 200. Hậu điều kiện cho thấy dữ liệu đã thay đổi. Ca này được ghi Fail trong Excel.
- Bằng chứng nằm trong [kết quả Newman bổ sung](reports/newman-run-pool-a-supplemental.json).

## A-AI-046 cho phép thay đổi từ vai trò thiếu quyền

- GitHub Issue [#249](https://github.com/Taylor3691/eshop-sut/issues/249)
- Expected theo D11 và SEC-03 là HTTP 403 đối với vai trò không có quyền ghi và dữ liệu giữ nguyên.
- Actual là HTTP 200. Hậu điều kiện cho thấy dữ liệu đã thay đổi dù tài khoản có vai trò user. Ca này được ghi Fail trong Excel.
- Bằng chứng nằm trong [kết quả Newman bổ sung](reports/newman-run-pool-a-supplemental.json).

## Quan sát Exploratory

`A-AI-025 (1)` nhận HTTP 500 với `Content-Type: text/html`. Cùng kết quả sau khi khởi động lại backend với seed sạch. Hai assertion `[EXP]` ghi nhận status và body. Ca này mang trạng thái Observation trong Excel theo G-08.

## Phạm vi lần chạy

- Newman chạy 83 request và 204 assertion trong phạm vi chức năng đã chọn, gồm đăng nhập, danh sách, tìm kiếm, schema và vòng đời fixture. Bốn assertion fail tương ứng với một lỗi schema và một quan sát exploratory.
- Newman chạy riêng hai dòng `A-AI-006` lấy từ [file dữ liệu gốc](postman/data/pool-a-search.json). Cả hai iteration và tám assertion đều pass. Postman Desktop yêu cầu gói trả phí cho file dữ liệu trong Runner.
- Lượt bổ sung trên database seed tạm chạy 22 request và 43 assertion. Ba ca tìm kiếm Pass. Hai ca kiểm soát truy cập Fail với tổng cộng chín assertion thất bại.
- Workbook hiện ghi 51 Pass, 3 Fail, 1 Observation và 13 Not run. Các ca mô phỏng khai thác và các dòng dữ liệu tương ứng vẫn mang trạng thái Not run.
- [Ảnh Postman Console](reports/postman-console-student-id.png) ghi request thật với `X-Student-Id`. Các lượt Newman đều chạy trên `localhost:3000`.
