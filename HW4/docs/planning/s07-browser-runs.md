# S07 · Biên bản chạy đa trình duyệt

Ngày 12/12/2026, Codex thực hiện theo yêu cầu của sinh viên trên nhánh `hw4/phuc`. Phạm vi là ba suite đã kiểm ở S04–S06. [Chỉ mục kết quả và HTML](../../reports/run-index.md) · [Dữ liệu từng ca](../../reports/evidence/s07/results.json) · [Đề HW04 §§6, 11–12](../2026.HW04.Automation%20Testing_En.pdf)

## Điều kiện và quyết định

- Đã đối chiếu các thay đổi FR-03 có sẵn với bản đã duyệt. Commit `a26c2c31` chốt truy vết A23 và che dữ liệu form sau assertion. Các trường kỳ vọng giữ nguyên. Đầu vào nằm trong ba JSON tại [automation/data](../../automation/data/). `--list` đăng ký 117 lượt trong sáu spec.
- Kiểm HTML thử phát hiện tiêu đề bước `Fill` lưu cả mật khẩu demo. Commit `85d94e04` che giá trị nhập ở sự kiện kết thúc bước, trước khi reporter xuất HTML. Locator và kết quả assertion vẫn được lưu. Nhãn report gồm MSSV, timestamp ISO, FR và engine. Đã chạy thử C-FR14-01 trên Chromium và Firefox trước khi chọn bộ chính thức.
- Đã sao lưu SQLite trước khi khởi động backend, dùng worktree `.local/sut-s02` ở baseline `aff1bb8f`. Kiểm API sản phẩm và hai frontend. Các lượt chạy tuần tự vì cùng dùng database fixture. Môi trường kiểm thử và cách đặt biến demo theo [README](../../README.md).
- Firefox Windows từng lỗi đồ họa ở S02. S07 dùng Firefox WSL với Playwright Server cùng phiên bản, kết nối từ runner Windows qua `PW_TEST_CONNECT_WS_ENDPOINT` và `PW_TEST_CONNECT_EXPOSE_NETWORK=<loopback>`. Browser truy cập cùng các cổng local, runner kiểm tra đúng file SQLite bằng guard S02.
- Tại `85d94e04`, chín ca ghi của FR-14 Firefox gặp HTTP 304 khi tải lại. Script đòi HTTP 200 để đọc JSON nên chưa kiểm được trạng thái lưu. [HTML chẩn đoán](../../reports/local/s07/20261212T144409857Z/firefox-304/index.html) · [Log gốc](../../reports/local/s07/20261212T144409857Z/fr-14-firefox.log). Lượt này được loại khỏi thống kê. Commit `56c4d72e` chuyển tiếp yêu cầu thật với routing một lần để trình duyệt bỏ cache khi reload. Giữ kiểm HTTP 200, ID, tên và số dòng. Thay đổi chỉ tác động helper FR-14. FR-03 WebKit và cả ba lượt FR-14 được chọn dùng SHA này. Tệp `sha.txt` cục bộ của đợt đầu ghi SHA khi bắt đầu đợt. Xem SHA từng lượt trong chỉ mục.
- [Lượt WebKit đầu của FR-09](../../reports/local/s07/20261212T144409857Z/fr-09-initial/webkit/index.html) có B01 và B15 dừng ở màn đăng nhập trước checkout. Hai ca này là Blocked trong lượt cũ. AuthContext khôi phục người dùng bất đồng bộ khi mở lại trang chủ. Commit `212309a0` đợi nút Thoát sau điều hướng với các ca có tài khoản. Giữ nguyên đường đi khách và mọi oracle. [Đợt kiểm tiếp theo](../../reports/local/s07/20261212T145241159Z/html/fr-09/webkit/index.html) xác định B02/B03/B10/B11 bị chặn khi khôi phục phiên WebKit. Form đăng nhập đã tự điều hướng về trang chủ. Commit `e4f98313` kiểm URL và nút Thoát ngay trên trang đích, bỏ lần tải lại dư thừa sau đăng nhập. Chạy lại toàn bộ FR-09 trên ba engine và lưu [các lượt cũ](../../reports/local/s07/20261212T144409857Z/fr-09-initial/) để đối chiếu.
- Các thư mục HTML được lưu nguyên byte cùng attachment. Git dùng thuộc tính `binary` riêng trong `reports/html/` để bảo toàn xuống dòng khi checkout. Log đầy đủ, ảnh trang tổng quan và nhật ký AI nằm trong `reports/local/` của repo. [Thư mục đợt đầu](../../reports/local/s07/20261212T144409857Z/) · [Nhật ký AI](../../reports/local/ai-audit/transcript-s07.json)

## Cách kiểm tra và tái chạy

Từ `HW4/`, sau khi khởi động ba dịch vụ và đặt biến môi trường theo README, chọn một FR, một engine và thư mục mới cho từng lệnh. Với Firefox, chạy `node node_modules/@playwright/test/cli.js run-server --host 127.0.0.1 --port 19743 --path /hw4s07` từ thư mục dự án trong WSL với Node, cache và thư viện của S02. Đặt endpoint tương ứng `ws://127.0.0.1:19743/hw4s07` và phạm vi loopback trong phiên PowerShell dành riêng cho Firefox.

```powershell
$feature = 'fr-03'
$engine = 'chromium'
$runId = [DateTimeOffset]::UtcNow.ToString('yyyyMMddTHHmmssfffZ')
$env:HW4_REPORT_LABEL = "$($feature.ToUpper()) | $engine"
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path $PWD "reports/local/s07/$runId/$feature/$engine"
node node_modules/@playwright/test/cli.js test "automation/specs/$feature" "--project=$engine"
$LASTEXITCODE
node node_modules/@playwright/test/cli.js show-report $env:PLAYWRIGHT_HTML_OUTPUT_DIR
```

## Kiểm chứng và giới hạn

- Đã mở từng HTML được chọn bằng `show-report` và Chromium, kiểm tiêu đề và từng ID hiển thị. Đã so trạng thái từng ID với stdout, kiểm annotation tới đích, giải mã các attachment JSON và kiểm tệp đính kèm bên ngoài. Kiểm tra chuỗi trong nội dung giải nén và snapshot không phát hiện giá trị OTP trong thông báo, mật khẩu fixture, token đăng nhập hay giá trị nhập trong tiêu đề bước Fill theo các mẫu đã rà.
- Các lượt được chọn có 39 ID riêng và 117 lượt tới mục tiêu. Mỗi engine có 28 Pass và 11 Fail. FR-03 có A01, A03, A04, A05, A19, A24, A25 Fail. FR-09 có B01, B04, B07 Fail. FR-14 có C-FR14-08 Fail. Không có ca Skip hay Flaky ghi trong bộ đã chọn. Các lần chạy lại thủ công giữa các phiên bản được lưu riêng. 33 lượt Fail còn cần đối chiếu ở S08 để xác định số lỗi duy nhất.
- Các thư mục lượt thay thế [FR-14 Firefox](../../reports/local/s07/20261212T145156288Z/) và [FR-09](../../reports/local/s07/20261212T145511938Z/) có log và SHA trước khi chạy. Ảnh tổng quan của chín report nằm trong thư mục đợt đầu, tên theo `<fr>-<engine>.png`. Bằng chứng cục bộ dùng để kiểm lại trong workspace này.
- Đã đạt phần kỹ thuật R04–R05. Sinh viên đã duyệt S01–S06 trước lượt này. Checkpoint tự chạy S07, xác minh cá nhân và verdict AI-02 của S07 còn mở. Codex đã lưu prompt, các cập nhật và diff thực tế. Các chỉnh sửa helper và cấu hình được ghi riêng với commit sửa spec FR-03.
