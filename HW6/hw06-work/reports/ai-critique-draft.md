# AI Critique · bản nháp để sinh viên chỉnh sửa

AI tạo đủ case cho ba API, nhưng vài kỳ vọng thiếu căn cứ. Chẳng hạn đặc tả giỏ hàng chỉ đưa body mẫu, không quy định rõ mọi trường nào bắt buộc hay API phải xử lý giá do client gửi ra sao. Nếu biến mỗi ví dụ thành quy tắc cứng, tôi có thể báo lỗi sai. Một số case cũng cần nhiều bước kiểm tra trạng thái, trong khi collection hiện chỉ gửi request hoặc mới kiểm mã HTTP. Vì vậy 56 case được ghi là “Observed”, không tính là đạt.

Lượt chạy cho thấy: đăng ký nhận email và mật khẩu không hợp lệ, thêm lại sản phẩm tạo hai dòng giỏ, user thường tạo được coupon của Admin. Tuy nhiên, 44 assertion thất bại không đồng nghĩa 44 lỗi độc lập. Tôi phải xem lại yêu cầu FR, request, phản hồi và mã nguồn để gom các case cùng nguyên nhân. Với case âm tính, mã HTTP 200 chưa đủ chứng minh dữ liệu đã bị thay đổi; cần kiểm trạng thái trước và sau. Hai case token hết hạn ban đầu chưa chạy; tôi tạo JWT đã hết hạn thật, chạy lại và cả hai case đều đạt.

Nguyên tắc tôi rút ra là yêu cầu AI ghi rõ nguồn cho từng kỳ vọng, phân biệt điều đặc tả nói với giả định, rồi chạy và kiểm chứng trên SUT. Tôi sẽ tự xem lại 15 case AI gợi ý, chỉnh những case có ích và bổ sung lý do lựa chọn. Báo cáo cuối chỉ ghi điều đã có bằng chứng.

*Bản này do AI soạn. Sinh viên cần sửa bằng nhận xét và trải nghiệm của mình trước khi nộp.*
