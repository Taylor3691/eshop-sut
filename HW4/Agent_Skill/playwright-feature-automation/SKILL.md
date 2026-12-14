---
name: playwright-feature-automation
description: Tạo và rà soát mã kiểm thử Playwright dựa trên dữ liệu từ đặc tả và test case Markdown. Dùng khi cần chuẩn bị script cho một tính năng web trên nhiều trình duyệt.
---

# Tự động hóa một tính năng bằng Playwright

Dùng skill này cho từng tính năng web. Cung cấp mã tính năng, đặc tả hiện hành, các test case Markdown đã chọn, mã số sinh viên và nơi lưu mã đầu ra. Với repository HW04 này, ví dụ là `FR17`, `HW4/Test_Cases/F17`, `HW4/data/fr17.json` và `HW4/tests/fr17.spec.js`. Lấy đặc tả và test case làm căn cứ xác định kết quả mong đợi; đọc mã giao diện/API để xác định cách thao tác và quan sát kết quả.

## Tạo và rà soát bộ kiểm thử cho tính năng

1. Đọc toàn bộ test case đã chọn và đặc tả tính năng. Lập bảng ánh xạ ID với tình huống kiểm thử, bao gồm ca hợp lệ, không hợp lệ và ca biên. Nêu rõ điểm không khớp hoặc ca chưa thể tự động hóa; không âm thầm bỏ ID nào.
2. Khảo sát mã giao diện và bộ khung kiểm thử hiện có trước khi chọn locator. Lưu dữ liệu đầu vào và kết quả mong đợi của từng ca trong file JSON hoặc CSV riêng; không đặt mảng dữ liệu từng ca trực tiếp trong Playwright spec. Tạo một Playwright test có tên chứa ID cho mỗi test case. Dùng thao tác giao diện cho hành vi cần kiểm tra; có thể gọi API để tạo dữ liệu tiền điều kiện trong script.
3. Dùng ít nhất ba kiểu assertion có ý nghĩa trong bộ kiểm thử tính năng, chẳng hạn URL/trạng thái, nội dung/số lượng phần tử hiển thị và phản hồi/dữ liệu. Không để việc thiếu request, hết thời gian chờ hoặc khác biệt định dạng hiển thị tạo ra kết quả pass sai. Ưu tiên locator ổn định và chờ theo điều kiện thay cho thời gian chờ cố định. Tách biệt dữ liệu có thể thay đổi giữa các lần chạy và trình duyệt.
4. Cấu hình hoặc dùng các project Playwright hiện có để script có thể chạy trên ba trình duyệt của bài HW04: Chrome, Edge và Firefox. Nếu lưu script demo ngoài `testDir` của cấu hình hiện tại, tạo cấu hình riêng trỏ đến đúng file và chuẩn bị lệnh chạy để sinh viên tự thực thi sau khi rà soát mã. Không chạy test, tạo/sửa HTML report, kết quả JSON hay ảnh minh chứng trong phạm vi skill này.
5. Rà soát tĩnh sự khớp nhau giữa test case, dữ liệu, locator và assertion. Chỉ sửa mã khi có căn cứ từ đặc tả hoặc mã SUT. Nêu rõ những điểm chưa thể xác minh nếu chưa chạy thật và bàn giao danh sách file cùng lệnh chạy cho sinh viên. Sinh viên tự rà soát lần cuối, chạy Playwright, kiểm tra report và ghi nhận lỗi SUT.

## Công cụ đối chiếu mã đầu ra

Từ thư mục gốc repository, chạy `node HW4/Agent_Skill/playwright-feature-automation/scripts/verify-feature.mjs --feature=FR17 --root=HW4` để đối chiếu ID test case Markdown với dữ liệu JSON và kiểm tra file spec tham chiếu dữ liệu đó. Có thể truyền `--data-file` và `--spec-file` cho sản phẩm demo lưu ở vị trí khác. Công cụ chỉ đọc mã, không chạy test hay kiểm tra report; nó không thay thế bước rà soát của sinh viên.
