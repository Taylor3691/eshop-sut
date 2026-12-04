# Step 01 – Chốt phạm vi và thiết lập hồ sơ

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 01](../prompts/01-scope.md)

**Mục tiêu.** Xác lập ba API backend đã được sinh viên đối chiếu với nhóm và xác định tài liệu làm test oracle.

**Đầu vào.** Đề §1–5, §8–9, §12–13, §16–17, bài giảng về API testing, tài liệu SUT tại gốc repo và thông tin lựa chọn của nhóm.

## Thực hiện

1. Sinh viên đọc lại bài giảng API testing, xem hạn nộp ở link Moodle và xác nhận bộ ba với nhóm. Chọn một method/path cho mỗi Pool A, B, C dựa trên FR mà API thực hiện.
2. Ghi mỗi API bằng ID `API-A/B/C`, method/path, chức năng, FR, SEC liên quan, loại dữ liệu/trạng thái, nhóm người dùng, nguồn API contract và test oracle. Ghi riêng endpoint chỉ dùng để chuẩn bị dữ liệu hoặc kiểm tra hậu điều kiện.
3. Kiểm tra suite dự kiến có thể minh họa state transitions và security. Ghi rõ nơi áp dụng FR-10 và các nhánh hủy. Nếu một kỹ thuật thiếu căn cứ ở API cụ thể, ghi lý do và xem lại độ phù hợp của bộ ba trước khi chốt.
4. Thống nhất đường dẫn repo bài làm, bản SUT và deployment thử nghiệm dự kiến, công cụ Postman + Newman, và biến `studentId` riêng cho môi trường chạy. Nếu README, API spec hoặc setup guide khác nhau, ghi lại khác biệt và nguồn để giải quyết trước khi đặt assertion.
5. Mở log AI. Mỗi tương tác có công cụ, thời điểm, prompt, output và liên kết đến artifact. Ghi cả phiên chuẩn bị này nếu dùng đầu ra của nó trong bài. Ghi chú quy định làm bài cá nhân, nộp đúng hạn và dùng prompt của chính mình.

## Kết quả mong đợi

`hw06-work/scope.md` lưu method/path và đối chiếu đặc tả. `hw06-work/audit/interactions/` lưu tương tác AI thực tế. Repo bài làm được xác nhận và có commit cho bước thiết lập.

## Checklist

- [ ] Đã đọc bài giảng, kiểm tra hạn nộp, xác nhận bộ ba API với nhóm.
- [ ] Có đúng một API backend mỗi Pool A/B/C, có method/path và đối chiếu FR/SEC.
- [ ] Có đường dẫn làm bài, bản SUT/môi trường dự kiến và nguồn oracle.
- [ ] Đã mở log AI và lưu tương tác thật ban đầu.
