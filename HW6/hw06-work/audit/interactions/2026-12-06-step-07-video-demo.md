# Nhật ký AI · Step 07 · Video demo

**Công cụ** Codex, Agent Skill của repo, Python, Chrome, computer-use, OBS Studio và FFmpeg.

**Ngày** 06/12/2026 ICT (UTC+07:00).

**Prompt gốc**

> thực hiện prompt 07, hãy sử dụng computer use để thực hiện quay video demo, tương tác chậm rãi cho giống với người thật

Người dùng chọn lưu video cục bộ. Codex đọc API spec §1.2, FR-02 và quy tắc của Agent Skill, rồi sinh riêng 8 case Login có ID `VD-001` đến `VD-008`. Bộ 11 case ở lần demo trước được giữ trong các tệp `api-a-cases.*`.

OBS ghi riêng cửa sổ trang demo trên loopback. Codex thao tác qua computer-use, dừng ở từng màn để đọc đặc tả, coverage và case. Nút xuất gọi hàm kiểm tra và render của helper thật, tạo `video-login-cases.md`. Bản MP4 được kiểm tra khung đầu, các chuyển cảnh và đoạn hiển thị expected cùng oracle. [Video và đầu ra](../../generator/demo/README.md)

Chưa tìm thấy sơ đồ tự vẽ do sinh viên cung cấp trong workspace. Pseudocode giữ nguồn gốc bản nháp AI và bổ sung đối chiếu với ví dụ Login. [Pseudocode](../../generator/pseudocode.md) · [Mức độ sẵn sàng](../../reports/submission-readiness.md)

## Đăng video lên YouTube

Ngày 06/12/2026, người dùng yêu cầu đăng bản MP4 lên kênh YouTube của mình ở chế độ **Không công khai** và ghi link vào tài liệu. Codex tải video qua YouTube Studio bằng computer-use, kiểm tra chế độ trong danh sách video của kênh và xác nhận video phát được trong Chrome ẩn danh khi chưa đăng nhập. [Video YouTube](https://youtu.be/Bbkeu_LAoBE) · [Tài liệu demo](../../generator/demo/README.md)
