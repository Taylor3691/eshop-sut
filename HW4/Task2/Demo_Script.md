# Kịch bản thuyết minh · Quản lý mã giảm giá FR-17

**Thời lượng dự kiến 7–8 phút** · [Lệnh chạy và mở report](Demo_Guide.md) · [Git diff và cách kiểm chứng](Human_Review_Demo.md) · [Checklist](Recording_Checklist.md)

Phần chữ nghiêng là thao tác. Phần trích dẫn là lời gợi ý bằng tiếng Việt. Thay tên, tự kiểm chứng bản sửa và diễn đạt bằng lời của bạn. Từ lúc chạy Playwright, chuyển cảnh theo tên trình duyệt trong terminal. Các mốc giờ có thể xê dịch.

## 00:00–00:25 · Giới thiệu

*Bắt đầu ghi toàn màn hình. Nếu không dùng face-cam, gõ lần lượt `whoami` và `hostname`. Giữ kết quả trên màn hình vài giây.*

> Em chào thầy cô. Em là [họ tên], mã số sinh viên 23120117. Đây là bài HW04 về kiểm thử tự động trên EShop. Trên màn hình là tài khoản và máy em dùng để chạy bài. Hôm nay em sẽ trình bày chức năng quản lý mã giảm giá ở trang quản trị.

## 00:25–01:05 · Đặt câu hỏi kiểm thử

*Mở [TC-FR17-002](../Test_Cases/F17/TC-FR17-002.md), rồi chuyển đến mảng `cases` trong [fr17.json](../data/fr17.json). Chỉ vào hai ID 002 và 012.*

> Em chọn hai ví dụ trong bộ 15 ca kiểm thử. Với ca 002, quản trị viên tạo một mã giảm cố định 50 nghìn đồng. Sau khi bấm Tạo mã, em muốn kiểm tra mã có xuất hiện đúng một lần và bảng có ghi đúng số tiền hay không.
>
> Với ca 012, em đặt số tiền giảm bằng 0. Đây là giá trị biên bị loại vì mức giảm phải dương. Nếu hệ thống vẫn cho tạo mã, em cần biết yêu cầu đã được xử lý thế nào và mã đó có xuất hiện trên giao diện hay không.

## 01:05–01:50 · Từ JSON đến thao tác trình duyệt

*Trong [fr17.spec.js](../tests/fr17.spec.js), lần lượt chỉ vào `couponFor`, vòng lặp `for (const item of data.cases)`, `openCoupons` và `submitCoupon`.*

> Em tách dữ liệu kiểm thử ra một file JSON. Mỗi dòng trong danh sách có mã ca, tình huống và những giá trị cần thay đổi so với dữ liệu chung. Hàm couponFor tạo bản sao dữ liệu mặc định rồi áp dụng đầu vào của từng ca. Với ca 012, giới hạn sử dụng thực tế là hai lần theo JSON. Tài liệu ca gốc ghi năm lần. Giá trị em đang kiểm tra ở đây vẫn là số tiền giảm bằng 0.
>
> Playwright tạo một bài kiểm tra cho từng ID. Script đăng nhập, mở trang quản lý mã giảm giá, điền biểu mẫu và theo dõi phản hồi khi bấm Tạo mã. Em có thể đối chiếu phản hồi đó với dòng dữ liệu hiển thị trong bảng.

## 01:50–02:35 · Lỗi trong script AI và cách sửa

*Chạy lệnh bên dưới ở terminal thứ hai. Dừng ở dòng bị xóa và hai dòng thêm liên quan đến `displayedDiscount`.*

```powershell
git --no-pager show e37ac952 -- tests/fr17.spec.js
```

> Đây là một lỗi trong kịch bản ban đầu do AI tạo. Dòng màu đỏ tìm chuỗi năm chữ số 50000 viết liền. Trong khi đó, giao diện có thể chèn dấu phẩy vào giữa số 50 và ba số 0. Mắt mình đọc được đúng 50 nghìn đồng, nhưng phép tìm chuỗi lại báo sai.
>
> Trong bản sửa, script đọc nội dung ô số tiền, giữ lại các chữ số và chuyển kết quả thành số trước khi so sánh bằng. Cách này phù hợp với số tiền nguyên dương của ca 002. Nếu muốn kiểm tra cả dấu âm hoặc phần thập phân thì phải xử lý riêng. Sau khi chạy, em sẽ mở đúng ca 002 để đối chiếu kết quả.

## 02:35–03:30 · Khởi chạy và quan sát Chrome

*Quay về terminal trong `HW4`. Chạy lệnh một lần. Giữ khung hình để thấy tên trình duyệt và thao tác thật.*

```powershell
node scripts/run-all.mjs --feature=FR17 --headed --artifact-root=.task2-demo
```

> Em đang chạy riêng FR-17. Tham số headed giúp mình nhìn thấy cửa sổ trình duyệt. Kết quả của lần quay được lưu trong thư mục riêng. Bộ chạy khởi động ứng dụng với cơ sở dữ liệu tạm rồi mở Chrome.
>
> Có thể thấy Playwright đăng nhập vào trang quản trị và mở chức năng Mã giảm giá. Hai ca đầu lần lượt tạo mã giảm theo phần trăm và theo số tiền cố định. Với ca hợp lệ, script kiểm tra phản hồi tạo mã, tìm đúng một dòng trong bảng và đối chiếu loại mã cùng các giá trị đã nhập.

*Để màn hình chạy vài giây. Khi terminal hiện phần tổng kết Chrome, đọc số pass và fail thực tế.*

## 03:30–04:25 · Chuyển sang Edge

*Đợi dòng `Running FR17 on edge`. Chỉ rõ đây là lượt thứ hai. Nếu cửa sổ đổi quá nhanh, để dành phần giải thích chi tiết cho report.*

> Bây giờ cùng bộ dữ liệu và cùng kịch bản được chạy trên Edge. Mỗi mã có thêm tên trình duyệt ở cuối. Ví dụ, ca 002 dùng hậu tố CHROME trong lượt trước và EDGE trong lượt này. Nhờ vậy, mã đã tạo trên Chrome không làm ca tạo mới trên Edge thất bại vì trùng mã.
>
> Có một ca riêng để kiểm tra mã trùng. Script tạo mã làm điều kiện ban đầu, thử gửi lại cùng mã, rồi kiểm tra lần thứ hai bị từ chối và bảng vẫn chỉ có một dòng. Với ca xóa, script cũng tạo sẵn một mã, bấm Xóa và xác nhận dòng đó đã biến mất.

## 04:25–06:10 · Quan sát Firefox và giải thích ca biên

*Đợi dòng `Running FR17 on firefox`. Nói từng đoạn khi nhóm ca tương ứng xuất hiện. Có thể bỏ đoạn cuối nếu Firefox hoàn tất sớm.*

> Đây là lượt thứ ba trên Firefox. Mỗi ca có cùng ID trên cả ba trình duyệt. Khi xem report, em sẽ dùng ID để kiểm tra xem các trình duyệt có thất bại ở cùng một tình huống hay không.
>
> Với trường bắt buộc bị bỏ trống, trình duyệt có thể chặn biểu mẫu ngay trước khi gửi. Vì thế, script kiểm tra trạng thái của trường và xem có phản hồi tạo mã hay không. Nếu chỉ dựa vào việc chưa thấy phản hồi, mình có thể nhầm một lần chờ quá hạn với việc ứng dụng đã từ chối dữ liệu.

*Khi đến nhóm ca 007–009, dừng để người xem thấy tên các ca. Khi thấy 012, tiếp tục.*

> Ba tình huống ở đây liên quan đến đơn hàng tối thiểu bị bỏ trống, giá trị đơn hàng tối thiểu âm và giới hạn lượt dùng bị bỏ trống. Đến ca 012, dữ liệu thay đổi là mức giảm bằng 0. Nếu ứng dụng trả về thành công, script tìm dòng mã vừa tạo rồi chụp riêng dòng đó trước khi kiểm tra kỳ vọng từ chối.
>
> Điều em muốn xem trong report là ảnh có đúng mã của ca đang xét hay không, mức giảm hiển thị là bao nhiêu và phép kiểm tra nào đã thất bại. Ba thông tin này giúp giải thích kết quả cụ thể hơn so với việc chỉ đếm số dòng màu đỏ.

## 06:10–06:55 · Đọc ba HTML report

*Chờ Firefox kết thúc. Dùng [các lệnh ở bước 4](Demo_Guide.md) để mở ba report mới. Chuyển qua ba tab, chỉ tên project, MSSV và giờ chạy. Tìm 002 trong tab Chrome rồi mở Test Steps.*

> Đây là ba báo cáo Playwright vừa tạo. Mỗi báo cáo ghi tên trình duyệt, mã số sinh viên của em và thời điểm bắt đầu lượt chạy. Em đang mở ca 002 trên Chrome. Ở phần Test Steps có bước tìm dòng mã, kiểm tra loại mã và so sánh các giá trị. Kết quả ca này là [đọc trạng thái thực tế]. Em cũng đối chiếu cùng ID trên Edge và Firefox.

*Nếu ba report khớp lần tập, có thể nói tiếp như sau.*

> Mỗi trình duyệt chạy 15 ca, có 11 ca đạt và 4 ca thất bại. Như vậy có 45 lượt thực thi, trong đó 33 lượt đạt và 12 lượt thất bại. Bốn ID thất bại lặp lại trên cả ba trình duyệt.

## 06:55–07:45 · Giải thích ca 012 và kết luận

*Mở `TC-FR17-012` trong report Chrome. Nếu tái hiện đúng lỗi, chỉ vào Expected, Received và Screenshots → accepted-invalid-coupon. Mở [Issue #89](https://github.com/Taylor3691/eshop-sut/issues/89).*

> Thông báo ở đây yêu cầu backend từ chối đầu vào không hợp lệ. Script kỳ vọng response.ok trả về false, nhưng thực tế nhận được true. Trên ảnh, mã BVA17DV0 có hậu tố Chrome đã xuất hiện trong bảng với số tiền giảm bằng 0. Lỗi này đã được ghi nhận ở Issue 89.
>
> Qua hai ca, em rút ra một điều khi rà soát kiểm thử do AI tạo. Nếu một phép kiểm tra thất bại, cần quay lại dữ liệu đầu vào, cách giao diện hiển thị và phản hồi của ứng dụng. Ở ca 002, việc sửa cách so sánh giúp đánh giá đúng số tiền. Ở ca 012, bằng chứng cho thấy ứng dụng đã chấp nhận giá trị ngoài miền hợp lệ. Em xin kết thúc phần trình bày.

*Nếu lần quay cho kết quả khác, thay phần nhận định bằng kết quả vừa quan sát. Kiểm tra bản ghi dài ít nhất 5 phút trước khi đăng.*
