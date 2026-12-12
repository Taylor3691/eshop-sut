# S07 · Kết quả thực thi trên ba trình duyệt

Codex khởi chạy Playwright Test 1.66.0 trên Windows với Node v22.20.0 theo yêu cầu của sinh viên. Trường `Run by` trên HTML dùng MSSV đã cung cấp. Chromium và WebKit chạy trên Windows. Firefox chạy trong Ubuntu 24.04.2 LTS trên WSL qua Playwright Server, chuyển tiếp loopback tới cùng SUT trên Windows. Mỗi lượt có một worker, 0 retry và context mới cho từng ca. Thời gian ở bảng là UTC, cộng 7 giờ để đối chiếu giờ Việt Nam.

## Các lượt được chọn

| FR | Engine và phiên bản | Bắt đầu (ISO) | Suite | Đến đích | Pass | Fail | Mã thoát | Bằng chứng |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| FR-03 | chromium 160.0.8195.19 | 2026-12-12T14:47:40.289Z | `85d94e04` | 12 | 5 | 7 | 1 | [HTML](html/20261212T144409857Z/fr-03/chromium/index.html) · [Log](evidence/s07/fr-03-chromium.txt) |
| FR-03 | firefox 162.0 | 2026-12-12T14:44:12.974Z | `85d94e04` | 12 | 5 | 7 | 1 | [HTML](html/20261212T144409857Z/fr-03/firefox/index.html) · [Log](evidence/s07/fr-03-firefox.txt) |
| FR-03 | webkit 27.2 | 2026-12-12T14:49:37.599Z | `56c4d72e` | 12 | 5 | 7 | 1 | [HTML](html/20261212T144409857Z/fr-03/webkit/index.html) · [Log](evidence/s07/fr-03-webkit.txt) |
| FR-14 | chromium 160.0.8195.19 | 2026-12-12T14:49:11.207Z | `56c4d72e` | 12 | 11 | 1 | 1 | [HTML](html/20261212T144409857Z/fr-14/chromium/index.html) · [Log](evidence/s07/fr-14-chromium.txt) |
| FR-14 | webkit 27.2 | 2026-12-12T14:51:25.650Z | `56c4d72e` | 12 | 11 | 1 | 1 | [HTML](html/20261212T144409857Z/fr-14/webkit/index.html) · [Log](evidence/s07/fr-14-webkit.txt) |
| FR-14 | firefox 162.0 | 2026-12-12T14:51:57.893Z | `56c4d72e` | 12 | 11 | 1 | 1 | [HTML](html/20261212T145156288Z/fr-14/firefox/index.html) · [Log](evidence/s07/fr-14-firefox.txt) |
| FR-09 | chromium 160.0.8195.19 | 2026-12-12T14:55:49.256Z | `e4f98313` | 15 | 12 | 3 | 1 | [HTML](html/20261212T145511938Z/fr-09/chromium/index.html) · [Log](evidence/s07/fr-09-chromium.txt) |
| FR-09 | firefox 162.0 | 2026-12-12T14:56:17.323Z | `e4f98313` | 15 | 12 | 3 | 1 | [HTML](html/20261212T145511938Z/fr-09/firefox/index.html) · [Log](evidence/s07/fr-09-firefox.txt) |
| FR-09 | webkit 27.2 | 2026-12-12T14:55:13.491Z | `e4f98313` | 15 | 12 | 3 | 1 | [HTML](html/20261212T145511938Z/fr-09/webkit/index.html) · [Log](evidence/s07/fr-09-webkit.txt) |

Mỗi dòng trỏ đến một thư mục HTML gốc có attachment. Mã lượt gồm tên thư mục thời gian, FR và engine. Log trích nguyên các dòng kết quả từ stdout, kèm lệnh chạy. [Chỉ mục chi tiết](evidence/s07/results.json) lưu trạng thái từng ca, test ID của Playwright, tên attachment và SHA-256 của HTML cùng stdout đầy đủ. Log gốc và ảnh chụp trang tổng quan do Codex lưu cục bộ theo [biên bản S07](../docs/planning/s07-browser-runs.md).

## Kết quả từng ID

### FR-03

[Dữ liệu đầu vào](../automation/data/fr-03.json) · [Spec](../automation/specs/fr-03/)

| ID | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| A01 | Fail | Fail | Fail |
| A02 | Pass | Pass | Pass |
| A03 | Fail | Fail | Fail |
| A04 | Fail | Fail | Fail |
| A05 | Fail | Fail | Fail |
| A18 | Pass | Pass | Pass |
| A19 | Fail | Fail | Fail |
| A20 | Pass | Pass | Pass |
| A21 | Pass | Pass | Pass |
| A23 | Pass | Pass | Pass |
| A24 | Fail | Fail | Fail |
| A25 | Fail | Fail | Fail |

### FR-09

[Dữ liệu đầu vào](../automation/data/fr-09.json) · [Spec](../automation/specs/fr-09/)

| ID | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| B01 | Fail | Fail | Fail |
| B02 | Pass | Pass | Pass |
| B03 | Pass | Pass | Pass |
| B04 | Fail | Fail | Fail |
| B05 | Pass | Pass | Pass |
| B06 | Pass | Pass | Pass |
| B07 | Fail | Fail | Fail |
| B08 | Pass | Pass | Pass |
| B09 | Pass | Pass | Pass |
| B10 | Pass | Pass | Pass |
| B11 | Pass | Pass | Pass |
| B12 | Pass | Pass | Pass |
| B13 | Pass | Pass | Pass |
| B14 | Pass | Pass | Pass |
| B15 | Pass | Pass | Pass |

### FR-14

[Dữ liệu đầu vào](../automation/data/fr-14.json) · [Spec](../automation/specs/fr-14/)

| ID | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| C-FR14-01 | Pass | Pass | Pass |
| C-FR14-02 | Pass | Pass | Pass |
| C-FR14-03 | Pass | Pass | Pass |
| C-FR14-04 | Pass | Pass | Pass |
| C-FR14-05 | Pass | Pass | Pass |
| C-FR14-06 | Pass | Pass | Pass |
| C-FR14-07 | Pass | Pass | Pass |
| C-FR14-08 | Fail | Fail | Fail |
| C-FR14-09 | Pass | Pass | Pass |
| C-FR14-10 | Pass | Pass | Pass |
| C-FR14-11 | Pass | Pass | Pass |
| C-FR14-12 | Pass | Pass | Pass |

## Phiên bản và điều kiện đầu

- SUT `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3`. Backend, storefront và Web Admin chạy từ worktree riêng. Dữ liệu được seed khi khởi động. Fixture xác minh backend đọc đúng database trước khi thay dữ liệu.
- Suite `85d94e048f33006d250433659dbc6531988351d2` và `56c4d72e326fbce6ce0d91ba682d27181e73c7a9`. Lệnh `git diff --name-only 85d94e04 56c4d72e` chỉ trả về `HW4/automation/support/fr-14.js`. FR-03 giữ nguyên spec, dữ liệu, helper liên quan và cấu hình. FR-14 dùng bản sau sửa trên cả ba engine. So với `56c4d72e`, phiên bản `e4f98313` chỉ sửa `automation/support/fr-09.js`. Cả ba lượt FR-09 được chọn đều dùng bản này.
- FR-03 dùng tài khoản thử tách biệt. A15–A17 bị chặn tại kiểm tra mật khẩu trong S03 và nằm ngoài tập tự động. FR-09 dựng tổng giỏ, tài khoản và lịch sử theo từng ca. FR-14 đăng nhập Admin demo, dựng danh mục theo JSON và khôi phục bảng sau mỗi ca.
- Mỗi ca trong bảng có annotation tới hành vi đích. Fail ghi nhận sai lệch khi kiểm tra. Một sai lệch có thể xuất hiện trên nhiều ca và trình duyệt.
