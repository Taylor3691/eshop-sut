# S02 - Môi trường, smoke và điều kiện đầu

Kiểm tra và rà soát ngày 12/12/2026 trên baseline SUT `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3`. S01 đã chốt phạm vi, baseline và metadata. **S02 đã đạt tiêu chí kỹ thuật và checkpoint sinh viên tự chạy smoke, mở HTML và đối chiếu dữ liệu demo.**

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
| Sinh viên tự chạy smoke, mở report và xác nhận dữ liệu demo | Đạt. Sinh viên gửi đường dẫn và ảnh report của lượt Chromium lúc 15:48 ngày 12/12/2026 (UTC+07:00). |
| R03–R05 và R12 ở cấp bài nộp | Có runner, JSON fixture mẫu và reporter đã kiểm. Chín lượt chính thức, suite FR và các mốc C01–C09 vẫn ở các bước sau. Commit S02 có spec smoke và probe điều kiện đầu, còn các mốc commit nghiệp vụ đang ở 0/8. |

Prompt S02 lúc `2026-12-12T03:50:42.991Z` và các phản hồi hiển thị tới thời điểm chụp được lưu trong [nhật ký AI](../../reports/local/ai-audit/transcript-s02.json). Các bằng chứng có MSSV nằm trong `reports/local/` và được Git bỏ qua. Rà soát của sinh viên và bug report chính thức cần được ghi riêng khi phát sinh.

## Rà soát nghiệm thu S02

Đã đối chiếu từng tiêu chí S02 với đề HW04 §§2, 5–6, 8–12 và 14, mẫu AI-02, README SUT và traceability. Commit `8fa9254d` sửa fixture và script kiểm thử. [Chỉ mục lượt rà soát](../../reports/local/s02/review-20261212T053341020Z/run-index.json) ghi người chạy, baseline, phiên bản, log, mã thoát, đường dẫn report và attachment trích từ report gốc.

| Tiêu chí | Kết quả và bằng chứng |
| --- | --- |
| Baseline, runner, reset | Đạt. Windows dùng detached worktree ở đúng SHA, Node 22.20.0, npm 11.7.0 và Playwright 1.66.0 từ lockfile. Đã đối chiếu blob của `server.js`, `database.js` và ba lockfile SUT giữa snapshot WSL và SHA. Backend, storefront, Web Admin đáp ứng trước khi chạy. `backend-1.log` và `backend-2.log` đều ghi reseed. |
| Smoke ba engine | Đạt kỹ thuật. Một Pass mỗi engine. Số sản phẩm phải bằng 5 theo JSON seed. Storefront hiển thị danh sách và điểm vào FR-03, Web Admin hiển thị form đăng nhập. [Chromium](../../reports/local/s02/review-20261212T053341020Z/smoke-chromium/index.html) · [Firefox WSL](../../reports/local/s02/firefox-wsl-20261212T053518Z.IT028x/html/index.html) · [WebKit](../../reports/local/s02/review-20261212T053341020Z/smoke-webkit/index.html) |
| HTML có MSSV, timestamp ISO và mở được sau sao chép | Đạt kỹ thuật. Đã mở bản sao thư mục Chromium cùng bốn report còn lại của đợt rà soát. Trình duyệt hiển thị tiêu đề có đúng MSSV, timestamp ISO và attachment trên cả năm report. [Bản sao Chromium](../../reports/local/s02/review-20261212T053341020Z/smoke-chromium-copy/index.html) · [Kết quả kiểm HTML](../../reports/local/s02/review-20261212T053341020Z/report-render-verification.json) |
| Điều kiện đầu FR-03, FR-09, FR-14 và tái lập | Đạt. Hai lượt sau hai lần reseed có cùng kết quả **3 Pass, 2 Fail**, mã thoát `1` mỗi lượt và cùng nội dung attachment. FR-03 vào bước 2 và thao tác được với hai ô nhập đang có. FR-09 dựng giỏ 300.000 ₫, 500.000 ₫ và 600.000 ₫, ca trên ngưỡng ghi nhận lượt dùng từ 0 lên 1. FR-14 API và UI khớp danh sách 0, 1 và 3 danh mục. [Lượt 1](../../reports/local/s02/review-20261212T053341020Z/fixture-1/index.html) · [Lượt 2](../../reports/local/s02/review-20261212T053341020Z/fixture-2/index.html) |
| Cô lập dữ liệu | Đạt trong cấu hình chạy tuần tự. Probe kiểm thêm dấu tạm trong database qua API trước khi thao tác. Kiểm riêng với phản hồi mô phỏng từ backend khác cho thấy hàm từ chối và dọn dấu tạm. [Kết quả kiểm guard](../../reports/local/s02/review-20261212T053341020Z/fixture-guard.json) |
| Sinh viên tự chạy, mở HTML và xác nhận demo | Đạt. Sinh viên gửi ảnh HTML của lượt mình chạy. Codex đã đối chiếu ảnh với file HTML gốc trong repo. Chromium `160.0.8195.19`, Node `22.20.0`, 1 Pass, 0 Fail, đúng MSSV, timestamp `2026-12-12T08:48:04.530Z`, attachment `moi-truong-smoke` ghi 5 sản phẩm. [HTML gốc](../../reports/local/s02/student-20261212T084803535Z-chromium/index.html) · [Kết quả đối chiếu](../../reports/local/s02/student-20261212T084803535Z-chromium-verification.json) |

### Phát hiện và xử lý

- **Automation.** Smoke trước đây chỉ yêu cầu danh sách sản phẩm có phần tử. Probe ghi nhận HTTP nhưng thiếu payload áp dụng mã từ UI. Guard database xác minh detached worktree nhưng chưa chứng minh backend đang đọc file đó trước khi sửa danh mục. Đã dùng số lượng seed từ JSON, đối chiếu mã và tổng tiền gửi thực tế, giữ lỗi phản hồi, kiểm tên danh mục qua API và UI, xác minh backend bằng dấu tạm rồi dọn trong `finally`. Script WSL kiểm MSSV trước khi chạy dịch vụ, phát hiện tiến trình chết lúc chờ và lưu mã thoát của lượt đã khởi động.
- **SUT.** `SAVE10` tại 300.000 ₫ và `BIGBUY` tại 500.000 ₫ còn hạn, đang hoạt động, chưa dùng, gửi đúng mã và đúng tổng tiền từ checkout. Cả hai trả HTTP 400 với thông báo đơn hàng chưa đủ giá trị tối thiểu. README FR-09 C3 yêu cầu `>=`. Baseline `backend/server.js` dùng `>`. `BIGBUY` tại 600.000 ₫ trả HTTP 200 và ghi một lượt dùng. Giữ nguyên oracle HTTP 200 cho hai ca biên và giữ cả hai Fail. Đây là hai bằng chứng cho cùng một sai lệch điều kiện ngưỡng. Triage chính thức, ảnh và Issue thuộc bước được giao trong lộ trình.
- **Data-driven và độ tin cậy.** Số sản phẩm, dữ liệu coupon và cấu hình số lượng danh mục ở JSON riêng. Các probe dùng assertion trạng thái UI, cấu trúc hoặc số lượng danh sách, giá trị request/HTTP và hậu điều kiện lượt dùng. Hai lượt cho kết quả nhất quán với một worker, không retry. Locator đi qua phần tử cha hoặc cột bảng vẫn phụ thuộc cấu trúc DOM baseline. Backend cần reseed giữa các lượt do OTP, đơn hàng và lượt dùng phát sinh trong database demo. Firefox Windows vẫn có lỗi môi trường đã ghi nhận, nên phần xác minh Firefox dùng WSL.
- **Phạm vi chấm điểm.** Các probe chứng minh khả năng dựng điều kiện đầu. FR-03 còn oracle OTP và reset, FR-09 còn các điều kiện và công thức, FR-14 còn thao tác Thêm/Xóa và validation. Chưa có 12 ca mỗi FR, chín lượt nộp chính thức hay human review của sinh viên cho kết quả này. Git cục bộ có hai commit ứng viên thay đổi `.spec.js`, `8e2f5ef5` và `8fa9254d`. Ref `origin/hw4/phuc` hiện có 0 commit trong hai ứng viên. Các mốc C01–C09 tiếp tục áp dụng khi phát triển suite.

Lượt sinh viên tự chạy thuộc checkpoint S02. Chín lượt chính thức dành cho suite nghiệp vụ ở S07. Prompt rà soát lúc `2026-12-12T05:30:23.307Z` và các cập nhật Codex hiển thị tới thời điểm chụp nằm trong [nhật ký AI rà soát](../../reports/local/ai-audit/transcript-s02-review.json). Sinh viên còn cần điền Verdict, Reasoning và Student Fix theo kết quả rà soát thực tế. Phần thiết kế dùng kết quả kỹ thuật này được ghi tại [S03](s03-case-design.md).
