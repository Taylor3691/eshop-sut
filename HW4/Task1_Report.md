# Báo cáo Task 1 — AI-generated automation scripts

**MSSV:** 23120117 · **SUT:** EShop web · **Các tính năng từ HW02:** FR-01 (Pool A), FR-07 (Pool B), FR-17 (Pool C) · **Công cụ:** Codex, Playwright Test, Playwright HTML reporter.

## 1. Phạm vi và cách thực hiện

Các test case Domain Testing và Boundary Value Analysis đã được chọn và chuyển vào [`Test_Cases`](Test_Cases): 15 ca FR-01, 12 ca FR-07, 15 ca FR-17. Mỗi ca có một ID `TC-FRxx-nnn` và được ánh xạ vào bộ dữ liệu JSON cùng tên ở [`data`](data). Cả 42 ca đã được chuyển thành Playwright scripts trong [`tests`](tests). 16 ca nguồn không chọn nằm ngoài phạm vi 42 ca đã thống nhất; **không có ca nào trong 42 ca được chọn bị bỏ tự động hóa**.

Quá trình hướng dẫn AI được chia thành các bước: đọc yêu cầu và đặc tả hiện hành, chọn ca theo phân lớp tương đương/giá trị biên, tách dữ liệu khỏi script, dựng bộ chạy cô lập, viết từng feature, chạy từng trình duyệt, xem kết quả và sửa assertion/selector, rồi chạy lại đầy đủ. Prompt và phản hồi chat được lưu trong [`AI_Audit_Report.md`](AI_Audit_Report.md). Các lần sửa script có lịch sử Git riêng.

Các file [`fr01.json`](data/fr01.json), [`fr07.json`](data/fr07.json), [`fr17.json`](data/fr17.json) chứa dữ liệu theo ca. Script đọc file bằng `fs`; không nhúng mảng dữ liệu ca kiểm thử trực tiếp trong `.spec.js`. Bộ test dùng nhiều kiểu assertion: trạng thái/độ dài và giá trị Boolean (`toBe`, `toHaveLength`, `toBeTruthy`), URL (`toHaveURL`), nội dung DOM (`toContainText`, `toHaveText`), số lượng phần tử (`toHaveCount`), trạng thái hiển thị (`toBeVisible`) và phản hồi HTTP. Dùng `expect.soft` ở những ca cần ghi nhận nhiều thiếu sót UI cùng lúc.

## 2. Môi trường và minh chứng chạy thật

[`scripts/run-all.mjs`](scripts/run-all.mjs) khởi chạy backend với bản SQLite tạm, frontend khách hàng và frontend quản trị ở `127.0.0.1`; sau đó chạy lần lượt Chrome, Edge và Firefox cho mỗi feature. Dữ liệu tạo trong quá trình chạy không ghi vào DB theo dõi của repo. Số liệu dưới đây lấy từ [9 kết quả JSON](results), [run manifest](results/run-manifest.json) và [9 HTML reports](reports), không phải kết quả giả lập.

| Feature | Số ca tự động hóa/đã chạy | Chrome | Edge | Firefox | Tổng pass/fail |
|---|---:|---:|---:|---:|---:|
| FR-01 | 15/15 | 8/7 | 8/7 | 8/7 | 24/21 |
| FR-07 | 12/12 | 1/11 | 1/11 | 1/11 | 3/33 |
| FR-17 | 15/15 | 11/4 | 11/4 | 11/4 | 33/12 |
| **Tổng** | **42/42** | **20/22** | **20/22** | **20/22** | **60/66** |

Có **9 lượt feature × browser**, **126 lần thực thi**, **60 pass**, **66 fail**, **0 skipped**. Các fail phản ánh hành vi SUT so với ca kiểm thử; một số ca phụ thuộc cùng một lỗi nền nên 66 fail không tương đương 66 lỗi khác nhau. Mỗi HTML report chứa `Run by: 23120117` và ISO timestamp trong tiêu đề. Có thể mở riêng: [FR-01 Chrome](reports/FR01/chrome/index.html), [FR-01 Edge](reports/FR01/edge/index.html), [FR-01 Firefox](reports/FR01/firefox/index.html); [FR-07 Chrome](reports/FR07/chrome/index.html), [FR-07 Edge](reports/FR07/edge/index.html), [FR-07 Firefox](reports/FR07/firefox/index.html); [FR-17 Chrome](reports/FR17/chrome/index.html), [FR-17 Edge](reports/FR17/edge/index.html), [FR-17 Firefox](reports/FR17/firefox/index.html). [Console log](results/full-run-console.log) và [log lần chạy lại FR-17](results/fr17-rerun.log) giữ dấu vết của hai đợt chạy cuối.

## 3. Rà soát đầu ra AI và gap analysis

Bảng này ghi các vấn đề Codex phát hiện và sửa trong quá trình thực hiện. **Sinh viên cần tự đọc, kiểm chứng và xác nhận** các script, kết quả và nhận định trước khi nộp; chưa được xem là đã hoàn tất bước human review của sinh viên.

| Vấn đề trong đầu ra AI / lần chạy đầu | Phát hiện và chỉnh sửa |
|---|---|
| Selector `getByLabel` của FR-01 không tìm được input vì JSX không liên kết `label`/`input`. | Đọc mã giao diện, đổi sang selector phù hợp với cấu trúc thực tế và chạy lại. |
| Ca FR-17 hợp lệ so chuỗi `50000` với `50,000 ₫`, tạo false failure. | Chuẩn hóa giá trị hiển thị về số trước khi so sánh. |
| Ca coupon thiếu phản hồi được AI hiểu là từ chối, có thể false pass. | Kiểm tra trạng thái validation và phản hồi khi mong đợi gọi API. |
| FR-07 đợi nút `+`/`-` không tồn tại đến timeout, chỉ cho lỗi chung. | Assertion kiểm tra sự hiện diện của điều khiển và dùng soft assertion cho các thiếu sót UI độc lập. |
| Cấu hình `title` của HTML reporter chưa đưa MSSV vào tiêu đề thực của report. | Runner ghi metadata vào tiêu đề của **file report vừa được Playwright tạo**, kiểm tra cả 9 report. |
| Môi trường hạn chế khiến Edge/Firefox không khởi động đúng. | Cài browser runtime và chạy suite trong môi trường phù hợp; chỉ báo cáo kết quả của các lần chạy thật cuối cùng. |

FR-01 có 7 fail/trình duyệt. Năm ca mật khẩu hợp lệ bị từ chối xác nhận lỗi mật khẩu. Hai ca email sai định dạng/trùng email cũng fail, nhưng luồng có thể bị chặn trước bởi cùng lỗi kiểm tra mật khẩu; **chưa đủ bằng chứng quy lỗi độc lập cho validation email**. Giao diện đăng ký hiện hành **không có ô xác nhận mật khẩu**, nên không có assertion cho trường đó.

FR-07 có 11 fail/trình duyệt do 6 nhóm sai khác được ghi trong [Bug_Report.md](Bug_Report.md). Ca thiết lập giỏ có số lượng 2 sử dụng hai lần thêm trên trang sản phẩm, vì giao diện thiếu nút tăng/giảm trong giỏ; việc này được ghi rõ trong script và không sửa kỳ vọng của FR-07. Các ca biên 0/1/2 dòng có thể cùng fail vì thiếu nhãn, ảnh hoặc điều khiển.

FR-17 có 4 fail/trình duyệt tương ứng bốn ràng buộc dữ liệu coupon bị bỏ qua. Các ca hợp lệ đã kiểm tra dữ liệu được lưu và hiển thị. Đề gọi FR-17 là CRUD, nhưng đặc tả/giao diện SUT hiện có tập trung vào tạo, xem, xóa và không cung cấp luồng cập nhật; đây là **khoảng trống giữa mô tả bài tập và SUT**, không được tính thành một ca test fail giả.

## 4. Lỗi, mã nguồn và việc còn thuộc phần khác của bài

[Bug report](Bug_Report.md) liệt kê **11 lỗi phân biệt**, liên kết GitHub Issues và ảnh Playwright cho từng lỗi. [AI Critique](AI_Critique.md) là **bản nháp** để sinh viên đọc, chỉnh sửa và xác nhận. [Git commit log](Git_Commit_Log.txt) chỉ rõ ít nhất 8 commit đã thay đổi `.spec.js`. Video có thuyết minh tiếng Việt là **Task 2**; chưa tạo video hoặc PDF theo phạm vi hiện tại.
