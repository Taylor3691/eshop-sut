# Video demo · EShop API Test Generator

Video YouTube dài 1 phút 23 giây và ở chế độ **Không công khai**. [Xem video demo](https://youtu.be/Bbkeu_LAoBE)

Bản ghi có nội dung tiếng Việt trên màn hình, quay cửa sổ demo bằng OBS và điều khiển qua computer-use. Tệp `hw06-agent-skill-demo.mp4` lưu trên máy và được Git bỏ qua.

| Thời điểm | Nội dung |
| --- | --- |
| 00:00 | Đầu vào `POST /api/login`, hợp đồng HTTP §1.2 và oracle FR-02. |
| 00:12 | Kế hoạch coverage gồm Domain, State Transition, Security và Schema. |
| 00:25 | Danh sách 8 case JSON do Codex sinh trong lượt demo. |
| 00:39 | Mở bước xác minh và xuất Markdown. |
| 00:49 | Gọi helper `render_cases.py` để kiểm tra batch và xuất tệp thật. Cuộn đến expected và oracle của case đầu tiên. |

Bước sinh do Codex thực hiện khi đọc đặc tả. Video trình bày đầu vào và đầu ra đó, rồi ghi thao tác xác minh và xuất Markdown trực tiếp. Các ca mang nhãn AI và dùng fixture giữ chỗ. Demo tạo hồ sơ test case, còn kết quả thực thi API được ghi ở Step 04. [JSON demo](video-login-cases.json) · [Markdown xuất trong video](video-login-cases.md) · [Agent Skill](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/SKILL.md)

Để tái tạo Markdown từ JSON demo bằng helper đã dùng, chạy lệnh dưới đây từ thư mục `generator`. Chọn tên output mới cho mỗi lần xuất.

```powershell
python agent-skill/eshop-api-test-generator/scripts/render_cases.py demo/video-login-cases.json --minimum-cases 8 --output demo/video-login-rerender.md
```

[API specification §1.2](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md#12-đăng-nhập) · [Oracle FR-02](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/README.md#fr-02-đăng-nhập--khóa-tài-khoản)
