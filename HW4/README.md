# HW04 - Chạy kiểm thử cục bộ

Hướng dẫn này dùng cho smoke và kiểm tra điều kiện đầu ở S02. Xem [biên bản S02](docs/planning/s02-environment.md) để biết kết quả đã quan sát.

## Chuẩn bị bản sao SUT

Dùng Node 22.13 trở lên trong dòng Node 22, npm và Git. Từ gốc repo `eshop-sut`, tạo worktree riêng ở baseline S01. Nếu đường dẫn đã tồn tại, kiểm lại SHA bằng `git -C $env:SUT_DIR rev-parse HEAD` trước khi dùng.

```powershell
New-Item -ItemType Directory -Path 'HW4/.local' -Force | Out-Null
$env:SUT_DIR = Join-Path (Get-Location).Path 'HW4/.local/sut-s02'
git worktree add --detach $env:SUT_DIR aff1bb8f7638e7925c808c69affa2fbef0ecd0e3
```

Trong ba terminal, vào lần lượt các thư mục dưới worktree, chạy `npm ci` một lần cho mỗi phần rồi chạy lệnh tương ứng. Dùng `npm.cmd` trên PowerShell nếu cần.

| Thư mục | Lệnh |
| --- | --- |
| `backend` | `node server.js` |
| `frontend-web` | `npm run dev -- --host localhost --port 5173 --strictPort` |
| `frontend-admin` | `npm run dev -- --host localhost --port 5174 --strictPort` |

Backend reseed cơ sở dữ liệu khi khởi động. Chờ log seed và thử `http://localhost:3000/api/products`, `http://localhost:5173/` và `http://localhost:5174/` trước khi chạy. Mỗi trình duyệt chạy với các dịch vụ trên cùng môi trường hệ điều hành và cùng baseline.

## Smoke và báo cáo HTML

Từ thư mục `HW4/`, cài package và các browser. Đặt MSSV bằng biến môi trường, sau đó chọn trình duyệt và thư mục report riêng cho lượt chạy. `PLAYWRIGHT_BROWSERS_PATH` dưới đây dùng cùng một cache khi cài và chạy trên Windows.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location).Path '.local/playwright-browsers'
npm.cmd ci
npx.cmd playwright install chromium firefox webkit
$env:STUDENT_ID = Read-Host 'Nhập MSSV'
$browser = 'chromium'
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$evidence = Join-Path (Get-Location).Path 'reports/local/s02'
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path $evidence "$runId-$browser"
npm.cmd run test:smoke -- --project=$browser
npx.cmd playwright show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

Thay `$browser` bằng `firefox` hoặc `webkit` để chạy engine tương ứng. Mở HTML và kiểm dòng `Run by: {StudentID}`, timestamp ISO và attachment `moi-truong-smoke`. Khi để trống `PLAYWRIGHT_HTML_OUTPUT_DIR`, runner lưu HTML và dữ liệu chạy trong thư mục mới dưới `reports/local/runs/`. Nếu đặt đường dẫn tùy chỉnh, dùng thư mục riêng cho từng lượt, ví dụ `reports/local/s02/<run-id>` hoặc `reports/html/<run-id>`. [Cài browser của Playwright](https://playwright.dev/docs/browsers) · [Mở HTML report](https://playwright.dev/docs/test-reporters#html-reporter)

Nếu Firefox trên Windows crash trước khi mở trang, dùng [script Firefox WSL](automation/smoke/run-firefox-wsl.sh) với môi trường Ubuntu đã cấu hình ở S02. Script dùng runtime WSL và ghi HTML, log, mã thoát trực tiếp vào một thư mục mới trong `reports/local/s02/`. Chạy từ PowerShell ở `HW4/` sau khi đặt `STUDENT_ID`.

```powershell
$launcher = (Resolve-Path -LiteralPath 'automation/smoke/run-firefox-wsl.sh').Path
$linuxLauncher = (wsl.exe -d Ubuntu --exec wslpath -a "$launcher").Trim()
$env:STUDENT_ID | wsl.exe -d Ubuntu --exec bash "$linuxLauncher"
```

## Kiểm điều kiện đầu của các FR

Trỏ `SUT_DIR` tới đúng detached worktree đang phục vụ backend. Dùng tài khoản demo trong hướng dẫn SUT để đặt bốn biến môi trường `S02_DEMO_USER_EMAIL`, `S02_DEMO_USER_PASSWORD`, `S02_DEMO_ADMIN_EMAIL` và `S02_DEMO_ADMIN_PASSWORD`. Đặt thêm `STUDENT_ID` và thư mục report như ở phần smoke. Chạy `npm run test:s02:preconditions`.

Fixture dùng `automation/data/s02-preconditions.json`. Runner kiểm tra SHA và xác minh dịch vụ cổng 3000 đọc đúng database dưới `HW4/.local/` trước khi thay dữ liệu. Chạy tuần tự, một lượt probe tại một thời điểm trên worktree này. Trước mỗi lượt, dừng và khởi động lại **backend của worktree** để reseed, đợi `GET /api/products` trả đúng 5 sản phẩm, rồi chọn thư mục report mới. Probe FR-03 và FR-09 thay đổi dữ liệu demo trong phiên, nên cần reseed kể cả khi lượt trước dừng giữa chừng. Đối chiếu attachment `dieu-kien-dau` giữa hai lượt và giữ cả kết quả Fail quan sát được.

Để xác nhận cá nhân ở S02, sinh viên tự chạy smoke theo các lệnh ở trên, mở HTML và kiểm `Run by`, timestamp ISO và attachment `moi-truong-smoke` có 5 sản phẩm demo. Ghi thời điểm, browser và đường dẫn report của chính lượt đó vào biên bản S02. Các lượt kỹ thuật S02 được lưu riêng với ma trận chín lượt chính thức.

Báo cáo S02, log và bản xuất AI Audit nằm dưới [`reports/local/`](reports/local/). Thư mục này được Git bỏ qua vì chứa MSSV và dữ liệu cục bộ. Bằng chứng nộp bài có thể dùng `reports/html/` theo lộ trình.

## Chạy suite FR-03 trên Chromium ở S04

Giữ backend và storefront của detached worktree đang chạy. Từ `HW4/`, dùng cùng Node, cache trình duyệt và dữ liệu demo như S02. Các ca cần OTP tạo tài khoản riêng trong database đã xác minh và dọn tài khoản do ca tạo. Ca ở bước 1 chỉ cần form tải sẽ chạy độc lập với việc tạo tài khoản.

```powershell
$env:SUT_DIR = Join-Path (Get-Location).Path '.local/sut-s02'
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location).Path '.local/playwright-browsers'
$env:STUDENT_ID = Read-Host 'Nhập MSSV thực gồm 8 chữ số'
if ($env:STUDENT_ID -notmatch '^\d{8}$') { throw 'MSSV phải gồm đúng 8 chữ số.' }
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path (Get-Location).Path "reports/local/s04/$runId/html"
npx.cmd playwright test automation/specs/fr-03 --project=chromium
npx.cmd playwright show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

Tên test bắt đầu bằng ID của bản ghi trong `automation/data/fr-03.json`. Chú thích `fr03-target` cho biết script đã tới mục tiêu. Giữ Fail quan sát được và kiểm riêng ca thất bại ở điều kiện đầu. Các report thử lưu cục bộ vì ảnh hoặc error context có thể chứa dữ liệu phiên demo. [Biên bản S04](docs/planning/s04-fr-03.md)

## Chạy suite FR-09 trên Chromium ở S05

Khởi động backend và storefront từ detached worktree. Từ `HW4/`, đặt `SUT_DIR`, `PLAYWRIGHT_BROWSERS_PATH` và `STUDENT_ID` như phần S04. Chọn thư mục riêng cho lượt FR-09.

```powershell
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path (Get-Location).Path "reports/local/s05/$runId/html"
npx.cmd playwright test automation/specs/fr-09 --project=chromium
npx.cmd playwright show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

Fixture ghi dữ liệu vào SQLite của đúng worktree đã xác minh. Chạy mỗi lượt một lần trên worktree riêng, không dùng song song với suite khác đang thay dữ liệu. Các ca chỉ dùng checkout UI và dọn tài khoản, sản phẩm, mã riêng cùng đơn/lượt dùng do fixture tạo. Kiểm `fr09-target`, attachment về tiền và lịch sử lượt dùng trong HTML để quy kết kết quả. [Biên bản S05](docs/planning/s05-fr-09.md)

## Chạy suite FR-14 trên Chromium ở S06

Khởi động backend và Web Admin từ detached worktree. Từ `HW4/`, đặt `SUT_DIR`, `PLAYWRIGHT_BROWSERS_PATH`, `STUDENT_ID` như phần S04 và đặt `S02_DEMO_ADMIN_EMAIL`, `S02_DEMO_ADMIN_PASSWORD` như phần S02. Chạy tuần tự vì các ca thay thế rồi khôi phục bảng danh mục của worktree kiểm thử.

```powershell
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path (Get-Location).Path "reports/local/s06/$runId/html"
npx.cmd playwright test automation/specs/fr-14 --project=chromium
npx.cmd playwright show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

Xem annotation `fr14-target` và attachment ID/tên trước và sau thao tác. Trên baseline của S06, C-FR14-08 Fail vì Web Admin lưu tên rỗng sau tải lại. Giữ nguyên oracle và đối chiếu attachment nếu kết quả khác. [Biên bản S06](docs/planning/s06-fr-14.md)
