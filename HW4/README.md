# HW04 - Chạy kiểm thử cục bộ

Hướng dẫn này dùng cho smoke và kiểm tra điều kiện đầu ở S02. Xem [biên bản S02](docs/planning/s02-environment.md) để biết kết quả đã quan sát.

## Chuẩn bị bản sao SUT

Dùng Node 22.13 trở lên trong dòng Node 22, npm và Git. Từ gốc repo `eshop-sut`, tạo worktree riêng ở baseline S01. Nếu đường dẫn đã tồn tại, kiểm lại SHA bằng `git -C $env:SUT_DIR rev-parse HEAD` trước khi dùng.

```powershell
$env:SUT_DIR = Join-Path $env:LOCALAPPDATA 'HW04/sut-s02'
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
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $env:LOCALAPPDATA 'HW04/playwright-browsers'
npm.cmd ci
npx.cmd playwright install chromium firefox webkit
$env:STUDENT_ID = Read-Host 'Nhập MSSV'
$browser = 'chromium'
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$evidence = Join-Path $env:LOCALAPPDATA 'HW04/s02-run'
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path $evidence "$runId-$browser"
npm.cmd run test:smoke -- --project=$browser
npx.cmd playwright show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

Thay `$browser` bằng `firefox` hoặc `webkit` để chạy engine tương ứng. Mở HTML và kiểm dòng `Run by: {StudentID}`, timestamp ISO và attachment `moi-truong-smoke`. Nếu Firefox trên Windows bị crash trước khi mở được trang, có thể chạy project Firefox trong Ubuntu WSL. Chuẩn bị bản sao SUT cùng SHA, Node và lockfile trên Linux, chạy ba dịch vụ bằng các lệnh trên trong WSL, rồi chạy `npm ci`, `npx playwright install firefox` và `npm run test:smoke -- --project=firefox` ở `HW4/` với các biến môi trường tương ứng của shell. Dùng thư mục bằng chứng riêng cho mỗi lượt. [Cài browser của Playwright](https://playwright.dev/docs/browsers) · [Mở HTML report](https://playwright.dev/docs/test-reporters#html-reporter)

## Kiểm điều kiện đầu của các FR

Trỏ `SUT_DIR` tới đúng detached worktree đang phục vụ backend. Dùng tài khoản demo trong hướng dẫn SUT để đặt bốn biến môi trường `S02_DEMO_USER_EMAIL`, `S02_DEMO_USER_PASSWORD`, `S02_DEMO_ADMIN_EMAIL` và `S02_DEMO_ADMIN_PASSWORD`. Đặt thêm `STUDENT_ID` và thư mục report như ở phần smoke. Chạy `npm run test:s02:preconditions`.

Fixture dùng giá và trạng thái trong `automation/data/s02-preconditions.json`. Chỉ chạy trên database của worktree riêng. Để kiểm tra tái lập, dừng và khởi động lại **backend của worktree** để reseed, đợi dịch vụ sẵn sàng và chạy lại với thư mục report khác. Đối chiếu attachment `dieu-kien-dau` giữa hai lượt và giữ cả kết quả Fail quan sát được. Các lượt S02 được lưu riêng với ma trận chín lượt chính thức.

Báo cáo S02 chứa MSSV. Giữ report, log, dữ liệu chạy và credential cục bộ ngoài Git.
