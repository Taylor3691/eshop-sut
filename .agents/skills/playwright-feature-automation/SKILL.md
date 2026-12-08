---
name: playwright-feature-automation
description: Tự động hóa test case của một tính năng bằng Playwright và TypeScript theo S1–S7, từ chọn ca, tách test data và viết Page Object đến chạy Chromium, Firefox, WebKit, phân loại lỗi và lập bug report. Dùng khi thêm hoặc rà soát một bộ test tính năng dựa trên đặc tả hoặc test case thủ công.
---

# Tự động hóa kiểm thử tính năng với Playwright

Lấy tên hoặc mã tính năng, tài liệu yêu cầu, test case gốc và tiêu chí nghiệm thu từ yêu cầu hiện tại. Đọc hướng dẫn repo, cấu hình Playwright, fixture, helper và một spec đại diện trước khi viết. Trong repo này, dùng `automation/data/`, `automation/pages/` và `automation/tests/` cho dữ liệu, Page Object và spec. Ghi đầy đủ đường dẫn tương đối từ gốc repo khi giao việc cho AI.

Giữ thay đổi trong phạm vi kiểm thử. Đọc mã ứng dụng để tìm locator, hiểu luồng và chẩn đoán, giữ nguyên mã hệ thống đang kiểm thử. Dùng môi trường và tài khoản test. Tái sử dụng fixture reset/seed và helper đăng nhập UI hoặc API. Tạo trạng thái cần thiết trước mỗi test, đọc trạng thái lưu trữ ở chế độ chỉ đọc khi xác minh nếu có thể. Với kho dữ liệu dùng chung, giữ cơ chế chạy tuần tự hoặc cô lập dữ liệu của repo. Lấy locale và múi giờ từ cấu hình chung và yêu cầu kiểm thử.

## S1 — Chọn test case

- Lập bảng ID gốc, nhóm, lý do chọn và cách quan sát kết quả. Chọn ca điển hình, ca âm, giá trị biên và rủi ro riêng của tính năng. Xác định các ca bắt buộc từ tiêu chí nghiệm thu, kể cả ca đòi fixture có định dạng hoặc byte đặc biệt.
- Ghi ca chưa tự động hóa cùng lý do, chẳng hạn expected mơ hồ, điều kiện tiên quyết chưa có hoặc đánh giá thị giác thiếu tiêu chí đo. Nếu đặc tả cho phép nhiều kết quả cụ thể, ghi rõ tập giá trị hợp lệ và cách kiểm tra. Kết thúc bước này với danh sách đã rà soát trước khi viết code.

## S2 — Tách dữ liệu và giá trị mong đợi

- Đặt input, trạng thái chuẩn bị và expected trong JSON hoặc CSV riêng. Mỗi ca có ID và tiêu đề truy ngược về tài liệu gốc. Dùng dữ liệu nền chung và ghi phần khác biệt cho mỗi ca khi phù hợp. Biểu diễn chuỗi lặp dài bằng `{ "char": "a", "times": N }` với số lần lấy từ test case, kể cả ở expected.
- Chuyển đặc tả thành giá trị assert được như chuỗi, số, mã HTTP, tập giá trị hợp lệ hoặc trạng thái dữ liệu cụ thể. Với thông báo chỉ quy định ý nghĩa, dùng mẫu khớp đúng trường và lý do lỗi trong vùng thông báo tương ứng. Chỉ dùng boolean khi nó mô tả trạng thái đo được, ví dụ nút bị vô hiệu hóa. Giữ expected theo đặc tả khi hành vi hiện tại sai.
- Khi định dạng là một phần đầu vào, kiểm tra byte của fixture sau khi ghi hoặc di chuyển. Với tệp phân cách, kiểm quoting, dấu thoát, xuống dòng trong trường và CRLF theo từng ca. Phân biệt số dòng dữ liệu với số dòng vật lý có tính header.

## S3 — Viết Page Object

- Đối chiếu giao diện thật với toàn bộ input và expected ở S2 để có đủ thao tác và locator. Ưu tiên `getByRole`, `getByLabel`, `getByPlaceholder` hoặc `getByText` trong vùng phù hợp. Tránh class CSS trình bày, đường dẫn DOM và thứ tự phần tử dễ thay đổi.
- Đăng ký `waitForResponse` trước thao tác kích hoạt khi cần chờ API, lọc theo request tương ứng. Dùng web-first assertions hoặc tín hiệu ứng dụng để đợi UI cập nhật, tránh `waitForTimeout`. Page Object cung cấp thao tác và locator. Spec lấy expected từ dữ liệu.

## S4 — Viết spec theo dữ liệu

- Tạo một test cho mỗi scenario, dùng ID và tiêu đề trong tên test. Import `test` từ fixture chung nếu fixture quản lý reset hoặc thiết lập môi trường. Dùng các trường hành vi có ý nghĩa để điều khiển luồng, tránh rẽ nhánh theo ID ca.
- Chọn assertion theo hợp đồng cần kiểm, ví dụ nội dung hoặc số phần tử trên UI, trạng thái hoặc payload HTTP, và trạng thái lưu trữ. Kiểm trực tiếp đối tượng phải có hoặc phải vắng mặt, kể cả side effect và rollback khi đặc tả yêu cầu. Tạo trạng thái ban đầu phân biệt được với expected để kết quả cũ không làm test pass.
- Dùng assertion thường cho điều kiện tiên quyết như status khi các kiểm tra tiếp theo phụ thuộc vào response thành công. Dùng `expect.soft` cho các kiểm tra độc lập nếu cần thu nhiều bằng chứng trong một lần chạy.

## S5 — Chạy Chromium và phân loại lỗi

- Chạy riêng spec tính năng trên Chromium bằng lệnh của repo. Dùng output, trace, request/response và trạng thái UI hoặc dữ liệu để đối chiếu với đặc tả. Ghi từng ca fail thuộc lỗi script, lỗi ứng dụng hoặc còn thiếu bằng chứng, kèm căn cứ.
- Chỉ sửa nguyên nhân thuộc automation như locator, đồng bộ, fixture hoặc cấu hình chạy, rồi chạy lại ca bị ảnh hưởng. Giữ expected đúng đặc tả khi ứng dụng fail. Nếu môi trường không chạy được trình duyệt, ghi rõ phần chưa chạy và dùng log chạy thật được cung cấp để phân loại.

## S6 — Review và bổ sung

- Lượt đầu chỉ liệt kê phát hiện với vị trí, lý do và đề xuất. Đọc spec cùng data, Page Object, fixture và config chung. Kiểm locator dễ vỡ, regex khớp một phần hoặc quá rộng, kiểm tra phụ thuộc dùng `expect.soft`, fixture bị bỏ qua, locale cục bộ, expected bị lặp trong Page Object, rẽ nhánh theo ID và ca còn thiếu.
- Đối chiếu review AI với các artifact và các spec đang dùng chung hạ tầng. Ghi điểm AI bỏ sót, áp dụng các chỉnh sửa được chọn và chạy lại Chromium. Rà lại các ca mới theo S1–S5.

## S7 — Chạy đa trình duyệt và báo lỗi

- Chạy cùng bộ test trên Chromium, Firefox và WebKit qua các project đã cấu hình. Lưu HTML report và bằng chứng theo từng tính năng và trình duyệt. Nếu cần nhãn người chạy và thời gian ISO, lấy thông tin người chạy từ đầu vào hoặc cấu hình của lượt chạy.
- So sánh số pass/fail/skip lấy từ output thật. Với lỗi riêng một trình duyệt, kiểm trace và đối chiếu request, cache, locale và thời điểm cập nhật UI với đặc tả trước khi kết luận. Nếu sửa script sau khi chạy ma trận, cập nhật kết quả bằng lượt chạy lại tương ứng. Đánh dấu trình duyệt thiếu kết quả là chưa chạy.
- Viết bug report Markdown cho lỗi ứng dụng đã xác nhận. Ghi ID ca, điều kiện và bước tái hiện, expected có nguồn, actual quan sát được, môi trường, trình duyệt bị ảnh hưởng và đường dẫn đến screenshot hoặc trace phù hợp. Tạo GitHub Issue khi nhiệm vụ có yêu cầu đăng và đã xác định đúng repo.

## Ghi lại quá trình và bàn giao

Mỗi prompt giao AI một bước với đầu vào, đường dẫn đầu ra và phạm vi sửa rõ ràng. Rà kết quả trước khi chuyển bước. Khi cần audit AI, lưu nguyên văn prompt và prompt sửa, tóm tắt đầu ra, bằng chứng, quyết định giữ hoặc sửa và đường dẫn artifact. Báo cáo review nêu AI sai hoặc thiếu gì, nguyên nhân và cách kiểm chứng bản sửa. Khi bàn giao, liệt kê phạm vi tự động hóa, ca hoãn cùng lý do, kết quả chạy thực tế theo trình duyệt và bug đã xác nhận.
