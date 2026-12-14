# Hướng dẫn quay Task 2 · FR-17

**Bắt đầu tại đây** · [Lời thuyết minh](Demo_Script.md) · [Đối chiếu bản sửa](Human_Review_Demo.md) · [Checklist quay](Recording_Checklist.md)

Mục tiêu là quay một video YouTube **Unlisted**, dài **ít nhất 5 phút**, có giọng thật của bạn bằng tiếng Việt. Dùng một lần chạy FR-17 để theo dõi hai ca từ dữ liệu đến kết quả. Ca 002 giải thích lỗi trong script do AI tạo. Ca 012 minh họa cách kiểm tra một lỗi của ứng dụng. Video Agent Skill ở mục 7 là phần riêng.

## 1. Chuẩn bị trước khi bấm quay

Mở thư mục dự án trong VS Code. Mở PowerShell và chuyển đến `HW4`. Các lệnh dưới đây đều chạy tại đó.

```powershell
Set-Location 'D:\HK7\Tester\eshop-sut\HW4'
node --version
Get-NetTCPConnection -State Listen | Where-Object LocalPort -In 3000,5173,5174
```

Nếu thấy cổng đang dùng, kiểm tra cửa sổ server cũ của mình và dừng bằng `Ctrl+C` trước khi chạy. Runner tự khởi động backend với SQLite tạm ở cổng 3000, web ở 5173 và admin ở 5174. Tránh chạy hai bộ test cùng lúc.

Mở sẵn các tab theo thứ tự sau. Phóng to chữ để đọc được khi xem lại video.

1. [Ca 002](../Test_Cases/F17/TC-FR17-002.md) và [dữ liệu JSON](../data/fr17.json). Cuộn đến `cases` để phần thông tin đăng nhập nằm ngoài khung hình.
2. [Script FR-17](../tests/fr17.spec.js). Đánh dấu các từ khóa `couponFor`, `openCoupons`, `submitCoupon` và `displayedDiscount`.
3. [Cấu hình Playwright](../playwright.config.js), phần `projects`. Mở thêm một terminal tại `HW4` để xem Git diff.
4. [Ca 012](../Test_Cases/F17/TC-FR17-012.md), [Bug Report](../Bug_Report.md) và [Issue #89](https://github.com/Taylor3691/eshop-sut/issues/89).

Chọn chế độ ghi **toàn màn hình** để thấy các cửa sổ Playwright mở lần lượt. Thu thử 10 giây, nghe lại micro và tắt thông báo cá nhân.

## 2. Quay minh chứng và bản sửa

Nếu dùng terminal làm minh chứng tác giả, thực hiện hai lệnh sau ngay trong lúc quay và dừng vài giây để thấy kết quả. Có thể dùng face-cam thay cho hai lệnh này.

```powershell
whoami
hostname
```

Giới thiệu ca 002 rồi mở bản sửa trên terminal thứ hai.

```powershell
git --no-pager show e37ac952 -- tests/fr17.spec.js
```

Đối chiếu số `50000` với chuỗi hiển thị `50,000 ₫` theo [hướng dẫn human review](Human_Review_Demo.md).

## 3. Chạy trực tiếp trên ba trình duyệt

Quay lại terminal đầu tiên. Giữ nguyên tham số `--artifact-root` để tách toàn bộ report, JSON, ảnh và trace khỏi Task 1.

```powershell
node scripts/run-all.mjs --feature=FR17 --headed --artifact-root=.task2-demo
```

Quan sát lần lượt `Running FR17 on chrome`, `edge`, `firefox`. Mỗi trình duyệt chạy 15 ca. Để Playwright thao tác, kể cả khi có dòng đỏ. Đợi PowerShell trả lại dấu nhắc sau Firefox. Khi đó chạy tiếp để kiểm tra cả ba mốc thời gian.

```powershell
(Get-Content -Raw .task2-demo/results/run-manifest.json | ConvertFrom-Json).runs |
    Format-Table browser, startedAt, endedAt, exitCode
```

Lệnh chạy lại sẽ thay kết quả demo cũ trong `.task2-demo`. Nếu muốn giữ lần tập, dùng `--artifact-root=.task2-recording` khi quay và thay `.task2-demo` bằng `.task2-recording` trong các lệnh xem kết quả bên dưới.

## 4. Mở các report vừa sinh

Dùng ba lệnh này trong PowerShell để mở các file HTML bằng trình duyệt mặc định. Tên **Project** trong report cho biết Playwright đã chạy trên trình duyệt nào.

```powershell
Invoke-Item .task2-demo/reports/FR17/chrome/index.html
Invoke-Item .task2-demo/reports/FR17/edge/index.html
Invoke-Item .task2-demo/reports/FR17/firefox/index.html
```

1. Chuyển lần lượt qua ba tab. Chỉ vào **Project**, **All**, **Passed**, **Failed**, dòng `Run by: 23120117` và thời gian ISO. Đối chiếu với `startedAt` để chắc chắn đang quay đúng lượt mới.
2. Ở tab Chrome, chọn **All**, nhập `TC-FR17-002` vào ô tìm kiếm, mở kết quả và chỉ vào **Test Steps**. Quay lại danh sách, xóa bộ lọc cũ và tìm `TC-FR17-012`.
3. Ở ca 012, đọc lỗi **Expected / Received** rồi mở **Screenshots → accepted-invalid-coupon**. Phóng to dòng mã `BVA17DV0_CHROME`. Chuyển sang Issue #89 để đối chiếu.
4. Nếu cần xem trace hoặc liên kết cục bộ bị chặn, phục vụ report qua HTTP bằng lệnh sau. Nhấn `Ctrl+C` sau khi xem. Đổi `chrome` thành `edge` hoặc `firefox` để xem report khác.

```powershell
npx playwright show-report .task2-demo/reports/FR17/chrome --host 127.0.0.1 --port 9323
```

## 5. Mốc tham chiếu từ lần tập ngày 13/12/2026

| Report | Tổng | Đạt | Thất bại | Bỏ qua | Thời gian theo runner |
|---|---:|---:|---:|---:|---:|
| [Chrome](../.task2-demo/reports/FR17/chrome/index.html) | 15 | 11 | 4 | 0 | 46 giây |
| [Edge](../.task2-demo/reports/FR17/edge/index.html) | 15 | 11 | 4 | 0 | 56 giây |
| [Firefox](../.task2-demo/reports/FR17/firefox/index.html) | 15 | 11 | 4 | 0 | 105 giây |
| **Tổng** | **45** | **33** | **12** | **0** | **3 phút 27 giây** |

Thời gian lấy từ [manifest](../.task2-demo/results/run-manifest.json), gồm thời gian mở tiến trình Playwright và xuất report. Cả ba trình duyệt đều đạt ca 002 và thất bại ở các ca 007, 008, 009, 012. Đây là bốn ca thất bại lặp lại trên ba trình duyệt. Hãy đọc số liệu của lần quay nếu kết quả thay đổi.

## Khi gặp trục trặc

| Dấu hiệu | Cách xử lý |
|---|---|
| Mã thoát 1 | Xem các ca thất bại. Trong lần tập, cả ba lượt đều hoàn tất và ghi nhận bốn lỗi kiểm tra mỗi lượt. Mã thoát riêng lẻ chưa đủ để kết luận nguyên nhân. |
| Thiếu report mới, lỗi khởi động hoặc hàng loạt timeout | Kiểm tra dòng lỗi đầu tiên, các cổng và trình duyệt. Chỉ quay lại khi cả ba report có mốc thời gian mới. |
| Chuyển màn hình quá nhanh | Giữ trọn lượt chạy. Khi kết thúc, dùng **Test Steps**, ảnh và trace để dừng ở thao tác cần giải thích. |
| Ca 012 cho kết quả khác | Đọc phản hồi và ảnh của lần hiện tại. Nếu hành vi không còn tái hiện, nói rõ đây là lỗi từng được ghi nhận ở Issue #89. |
