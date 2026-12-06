# AI Critique · bản nháp để sinh viên chỉnh sửa

AI giúp tôi dựng nhanh bộ case và collection cho ba API, nhưng ban đầu một số kỳ vọng chưa có căn cứ rõ. Ví dụ, đặc tả giỏ hàng chỉ cho body mẫu, chưa nói hết cách xử lý trường thiếu hoặc sai kiểu. Tôi đã chọn quy tắc 4xx cho nhóm dữ liệu này và ghi riêng trong scope để không nhầm với yêu cầu gốc. Một số case ban đầu chỉ quan sát response mà chưa kiểm trạng thái sau thao tác; tôi phải bổ sung bước đọc lại giỏ, danh sách coupon hoặc tài khoản.

Khi chạy trên SUT gốc, 120 case cho 48 Pass và 72 Fail. Tôi không thể coi 72 Fail là 72 lỗi riêng. Nhiều case cùng thất bại vì một nguyên nhân, như thiếu validation khi đăng ký, thiếu kiểm quyền Admin hoặc giỏ hàng tạo dòng trùng. Tôi đối chiếu lại FR, API spec, request và mã nguồn trước khi gom lỗi. Hai case token hết hạn cũng cần JWT thực sự hết hạn, có chữ ký đúng; token giả sẽ kiểm một tình huống khác.

Bài học của tôi là yêu cầu AI nêu nguồn cho từng oracle, tách quy tắc được đặc tả khỏi quyết định bổ sung, rồi chạy kiểm thử thật và nhìn hậu điều kiện. 15 case bổ sung hiện vẫn là gợi ý AI; tôi cần tự chọn và chỉnh chúng trước khi nhận là phần mình tự làm. Báo cáo chỉ nên ghi kết quả có request, assertion và ảnh đối chiếu được.

*Nội dung này do AI soạn; sinh viên cần sửa bằng nhận xét cá nhân trước khi nộp.*
