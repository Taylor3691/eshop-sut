# Báo cáo thực thi HW06 Pool A

## A-AI-064 trả `null` cho hai trường kiểu string

- GitHub Issue [#247](https://github.com/Taylor3691/eshop-sut/issues/247)
- Bằng chứng [ảnh Postman Runner](reports/postman-bug-a-ai-064.png) và [báo cáo Newman](reports/newman-report-pool-a.html)
- Môi trường EShop Local (HW06) tại `http://localhost:3000`.
- Fixture F-10 tạo sản phẩm chỉ với `name`, `price`, `category_id`. Bước tạo và bước dọn đều trả HTTP 200.
- Expected cuối theo D1 và `A-AI-064` yêu cầu `description` và `imageUrl` kiểu string.
- Actual là HTTP 200. Phần tử mang ID fixture có `description: null` và `imageUrl: null`. Newman và Postman Runner đều ghi nhận hai assertion fail cho cùng lỗi.

## Quan sát Exploratory

`A-AI-025 (1)` nhận HTTP 500 với `Content-Type: text/html`. Cùng kết quả sau khi khởi động lại backend với seed sạch. Hai assertion `[EXP]` ghi nhận status và body. Ca này mang trạng thái Observation trong Excel theo G-08.

## Phạm vi lần chạy

- Newman chạy 83 request và 204 assertion trong phạm vi chức năng đã chọn, gồm đăng nhập, danh sách, tìm kiếm, schema và vòng đời fixture. Bốn assertion fail tương ứng với một lỗi schema và một quan sát exploratory.
- Newman chạy riêng hai dòng `A-AI-006` lấy từ [file dữ liệu gốc](postman/data/pool-a-search.json). Cả hai iteration và tám assertion đều pass. Postman Desktop yêu cầu gói trả phí cho file dữ liệu trong Runner.
- Workbook ghi 48 Pass, 1 Fail, 1 Observation và 18 Not run. Phạm vi này bỏ qua các request mô phỏng khai thác và các dòng dữ liệu tương ứng.
- [Ảnh Postman Console](reports/postman-console-student-id.png) ghi request thật với `X-Student-Id`. Cả hai báo cáo Newman chỉ có host `localhost:3000`.
