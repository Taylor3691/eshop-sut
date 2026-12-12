# S02 - Môi trường, smoke và điều kiện đầu

Kiểm tra ngày 12/12/2026 trên baseline SUT `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3`. S01 đã chốt phạm vi, baseline và metadata. **Đã xác minh phần kỹ thuật của S02. Sinh viên còn cần tự chạy smoke và mở report để xác nhận.**

## Thiết lập và kết quả smoke

- Detached worktree Windows đặt tại `HW4/.local/sut-s02/`. Cài backend, storefront và Web Admin bằng lockfile. Kiểm tra HTTP 200 trên cổng 3000, 5173 và 5174. Dữ liệu SQLite làm việc nằm trong worktree riêng.
- Node `22.20.0`, npm Windows `11.7.0` và Playwright Test `1.66.0`. Tệp cấu hình có ba project, một worker và 0 retry. Cài lại package HW04 bằng `npm ci` từ lockfile thành công. [Cấu hình browser của Playwright](https://playwright.dev/docs/browsers)
- Firefox headless và headed trên Windows 11 build 26300 crash ở bước mở trang trắng. Log chẩn đoán ghi `RenderCompositorSWGL failed mapping default framebuffer`. Dùng Firefox cùng phiên bản Playwright trong Ubuntu 24.04.2 LTS trên WSL, cài phụ thuộc `libdbus-glib-1-2` vào thư mục cục bộ của phiên và chạy với bản SUT xuất từ cùng SHA. Ba dịch vụ trong WSL đều trả HTTP 200. [Sự cố đồ họa Firefox đã được ghi nhận trên Playwright](https://github.com/microsoft/playwright/issues/41347)

| Browser | Phiên bản và môi trường | Kết quả | Report cục bộ |
| --- | --- | --- | --- |
| Chromium | `160.0.8195.19`, Windows | 1 Pass | `smoke-chromium/` |
| Firefox | `162.0`, Ubuntu WSL | 1 Pass | `smoke-firefox-wsl/` |
| WebKit | `27.2`, Windows | 1 Pass | `smoke-webkit/` |

Các đường dẫn report tính từ [`HW4/reports/local/s02/`](../../reports/local/s02/). Mỗi lượt đối chiếu API trả 5 sản phẩm, danh sách storefront, điểm vào yêu cầu OTP và màn hình đăng nhập Admin. Đã mở cả ba HTML report trong trình duyệt, kiểm dòng `Run by: {StudentID}`, timestamp ISO và attachment `moi-truong-smoke`. Một lượt kiểm được thực hiện với cả thư mục report Chromium đã sao chép sang `smoke-chromium-copy/`. Kết quả kiểm reporter nằm ở `report-render-verification.json`. Report lỗi Firefox Windows được lưu riêng tại `smoke-firefox/`. [Cấu hình HTML reporter](https://playwright.dev/docs/test-reporters#html-reporter)

[Lượt smoke chạy lại theo yêu cầu sinh viên](../../reports/local/s02/s02-rerun-20261212041608679/run-index.json) có 3 Pass. Mở báo cáo [Chromium](../../reports/local/s02/s02-rerun-20261212041608679/smoke-chromium/index.html), [Firefox WSL](../../reports/local/s02/s02-rerun-20261212041608679/smoke-firefox-wsl/index.html) hoặc [WebKit](../../reports/local/s02/s02-rerun-20261212041608679/smoke-webkit/index.html).

Sau khi chuyển nơi lưu, Codex chạy smoke trực tiếp từ repo và kiểm tra cả ba HTML report được tạo bên trong `HW4/reports/local/`. Kết quả kỹ thuật là 1 Pass trên mỗi engine. [Chromium](../../reports/local/runs/2026-12-12T04-32-25-280Z/html/index.html) · [Firefox WSL](../../reports/local/s02/firefox-wsl-20261212T042929Z.th7rVB/html/index.html) · [WebKit](../../reports/local/runs/2026-12-12T04-32-34-104Z/html/index.html)

## Điều kiện đầu và tái lập

Chạy `npm run test:s02:preconditions` trên Chromium hai lần, khởi động lại backend để seed mới trước mỗi lần. Đối chiếu attachment `dieu-kien-dau` trong `fixture-verify-1/` và `fixture-verify-2/`. Hai lượt có cùng quan sát và cùng kết quả tổng **3 Pass, 2 Fail**.

| Nhóm | Điều kiện đầu đã thử | Quan sát ở cả hai lượt |
| --- | --- | --- |
| FR-03 | Dùng tài khoản demo đã đăng ký và yêu cầu OTP qua UI. | Pass cho mục đích chuẩn bị. Đã thấy thông báo OTP và nút đặt lại mật khẩu ở bước 2. |
| FR-09, biên `SAVE10` | Giỏ qua UI đúng 300.000 ₫, lượt dùng ban đầu bằng 0. | Đã tới thao tác áp dụng mã. Fail tại oracle vì HTTP 400 thay vì 200 dù tổng giỏ bằng ngưỡng. |
| FR-09, biên `BIGBUY` | Giỏ qua UI đúng 500.000 ₫, lượt dùng ban đầu bằng 0. | Đã tới thao tác áp dụng mã. Fail tại oracle vì HTTP 400 thay vì 200 dù tổng giỏ bằng ngưỡng. |
| FR-09, lượt dùng | Giỏ qua UI 600.000 ₫, `BIGBUY`, lượt dùng ban đầu bằng 0. | Áp dụng mã HTTP 200, Web báo thanh toán thành công, lượt dùng tăng từ 0 lên 1. |
| FR-14 | Web Admin đăng nhập demo, nạp lần lượt 0, 1 và 3 danh mục trong worktree riêng. | HTTP 200 trong ba trạng thái. Số dòng bảng bằng 0, 1 và 3. Danh mục seed được phục hồi sau ca. |

Hai kết quả FR-09 tại biên thuộc cùng nhóm quan sát về điều kiện `>= min_order_amount`. Giữ oracle HTTP 200 và kết quả Fail đến bước triage. Đợt kiểm S02 ghi nhận khả năng vào bước 2 FR-03, chưa xác minh toàn bộ chính sách OTP hoặc reset. Những lỗi trong lần thử ban đầu của fixture ở thao tác giỏ hàng hoặc đọc Playwright Response được lưu riêng và đã sửa ở bộ kiểm thử. Lần chạy cuối kiểm lại dữ liệu sản phẩm qua API trước khi thao tác giỏ, và tách xác nhận tải danh mục trên UI khỏi việc đọc dữ liệu kiểm điều kiện đầu.

## Bằng chứng và nghiệm thu

| Hạng mục | Trạng thái |
| --- | --- |
| SUT độc lập, package, lockfile, runner và [hướng dẫn chạy](../../README.md) | Đã có và đã kiểm tra tự động. |
| Smoke trên ba engine, report có metadata và mở được bản sao | Đã xác minh bằng lượt chạy kỹ thuật do Codex khởi chạy. MSSV đối chiếu từ bản ghi cục bộ của sinh viên. |
| Bảng điều kiện đầu và hai lượt dựng lại fixture | Đã xác minh qua các lượt thực thi nêu trên. Hai ca Fail ở sát ngưỡng giữ nguyên để xử lý theo lộ trình. |
| Sinh viên tự chạy smoke, mở report và xác nhận dữ liệu demo | Chờ sinh viên làm và ghi nhận. |
| R03–R05 và R12 ở cấp bài nộp | Có runner, JSON fixture mẫu và reporter đã kiểm. Chín lượt chính thức, suite FR và các mốc C01–C09 vẫn ở các bước sau. Commit S02 có spec smoke và probe điều kiện đầu, còn các mốc commit nghiệp vụ đang ở 0/8. |

Prompt S02 lúc `2026-12-12T03:50:42.991Z` và các phản hồi hiển thị tới thời điểm chụp được lưu trong [nhật ký AI](../../reports/local/ai-audit/transcript-s02.json). Các bằng chứng có MSSV nằm trong `reports/local/` và được Git bỏ qua. Rà soát của sinh viên, bug report chính thức và kết quả S03 chưa phát sinh.
