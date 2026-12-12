# Chiến lược kỹ thuật HW04

## Hiện trạng và tổ chức repository

- Repo `eshop-sut/` ở nhánh `hw4/phuc`, baseline trước kế hoạch là `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3`. Thư mục bài là `HW4/` bên trong repo. Đề dẫn repo SUT gốc `https://github.com/ttbhanh/eshop-sut`. Ghi URL thực tế, nhánh bài nộp, đường dẫn `HW4/` và SHA có thể truy cập khi nộp.
- Giữ suite và bằng chứng trong `eshop-sut/HW4/`. Khởi chạy SUT từ bản sao làm việc riêng, ví dụ một checkout hoặc worktree tại SHA baseline, nằm ngoài repo bài. Khi triển khai, ghi cách tạo bản sao trong README. Loại DB làm việc, dependency, auth state và file tạm khỏi staging. Xác nhận mô hình repo ở S01 theo Q05.
- SUT có manifest và lockfile riêng cho `backend/`, `frontend-web/`, `frontend-admin/`, `frontend-mobile/`. Nhánh đang mở chưa có suite E2E. `backend/test_profile.js` là probe rời và `npm test` ở backend là placeholder. Tài liệu HW02 sẵn trong ref `origin/test/phuc`. Từ repo SUT, dùng `git show origin/test/phuc:HW02_MAIN_REPORT.md` để đọc trực tiếp từ ref.
- Trên máy hiện có Node `22.20.0` và npm `11.7.0`. Dùng Node 22 tương thích lockfile. Cài bằng `npm ci` ở từng thành phần cần thiết, chạy `node server.js` tại backend, `npm run dev -- --port 5173 --strictPort` tại storefront và `npm run dev -- --port 5174 --strictPort` tại Web Admin. PowerShell có thể dùng `npm.cmd`. Backend ở cổng 3000. Chạy trên bản sao có thể reset và kiểm tra `GET http://localhost:3000/api/products`, storefront và Web Admin trước khi chạy E2E.
- Backend tự reset và seed khi khởi động. Dùng một tiến trình backend cho cả ba thành phần, chờ seed hoàn tất, ghi nhận bản seed/fixture và tránh dùng `run_servers.sh` vì chứa đường dẫn phụ thuộc máy. Giữ phạm vi thay đổi ở bộ test.

## Bộ công cụ và cấu trúc

Chọn Playwright Test, JavaScript, JSON và Playwright HTML reporter. Một package test dùng chung cho storefront và Admin, ba browser projects `chromium`, `firefox`, `webkit`. Pin dependency bằng lockfile, cài ba engine bằng `npx playwright install chromium firefox webkit` và ghi phiên bản browser khi chạy thật. Dùng Codex theo từng lượt thiết kế, dựng ca và rà soát. Dùng công cụ xuất Markdown sang PDF có font tiếng Việt và kiểm tra bản xuất trước khi nộp. [Browsers](https://playwright.dev/docs/browsers) · [Projects](https://playwright.dev/docs/test-projects) · [Reporters](https://playwright.dev/docs/test-reporters)

```text
HW4/
  README.md
  package.json
  package-lock.json
  playwright.config.js
  docs/planning/
  automation/
    specs/fr-03/
    specs/fr-09/
    specs/fr-14/
    data/fr-03.json
    data/fr-09.json
    data/fr-14.json
    support/
  reports/
    main-report.md
    main-report.pdf
    ai-audit.md
    ai-audit.pdf
    ai-critique.md
    ai-critique.pdf
    bug-report.md
    git-log.txt
    run-index.md
    html/<run-id>/<fr>/<browser>/
    evidence/
  skills/eshop-web-automation/SKILL.md
```

Đây là cấu trúc dự kiến tính từ thư mục bài `eshop-sut/HW4/`. Chạy các lệnh Playwright tại thư mục này. `automation/support/` chỉ chứa phần dùng lại thực sự như đăng nhập, chuẩn bị dữ liệu và thao tác chung qua UI. `run-index.md` lập danh mục ca, run, report và phiên bản. `reports/` giữ bộ bằng chứng chính thức, gồm toàn bộ thư mục HTML và attachment tương ứng. Bản thô của các lượt thử, bộ nhớ đệm browser, token, dữ liệu cá nhân và bản DB làm việc nằm ngoài bộ bằng chứng public.

## Thiết kế test và dữ liệu

- Mỗi ca có ID HW04 ổn định, FR/rule, ID ca gốc HW02 hoặc lý do bổ sung, điều kiện đầu, dữ liệu đầu vào, kết quả mong đợi và assertion. Dùng một bản ghi JSON cho một ca độc lập, để spec đăng ký mỗi ca như một test có ID và title đọc được trong reporter. Giữ browser, URL và thiết lập runner riêng với dữ liệu nghiệp vụ. Tạo OTP động từ UI của tài khoản demo trong lần chạy. Dùng biến môi trường cho thông tin chạy hoặc credential cục bộ.
- Ưu tiên UI web cho hành vi chấm điểm. Dùng health check và fixture cục bộ để chuẩn bị các trạng thái khó dựng, với điều kiện setup được xác minh trước test. Điều chỉnh bộ fixture thử nghiệm khi cần để đạt ngưỡng giá, mã inactive hoặc dữ liệu rỗng. Giữ nguyên sản phẩm và business logic đang được kiểm thử. Dùng dữ liệu nguồn để tính kết quả mong đợi độc lập với kết quả hệ thống.
- Chạy từng lượt với `workers: 1`, `retries: 0` và không dừng sớm khi fail. Browser context mới từng ca, email và tên fixture riêng, điều kiện lượt dùng riêng cho từng user. Chạy không theo thứ tự cố định giữa các ca. Khi phải reset seed, xử lý ở ranh giới giữa các lượt FR × browser. Ghi cách dọn fixture do test tạo và cách tái tạo trạng thái ở lần chạy lại. [Configuration](https://playwright.dev/docs/test-configuration)
- Ưu tiên locator theo role, label và placeholder khi có. Giới hạn scope tới form, khu vực thông báo hoặc đúng dòng bảng. Dùng web-first assertions và chờ trạng thái đã quan sát, tránh `waitForTimeout`, selector theo chỉ số và các assert chỉ kiểm tra HTTP 200 hoặc chỉ kiểm tra có text. Với thông báo native, kiểm tra hiệu ứng như giữ nguyên bước, khóa nút hoặc thiếu bản ghi mới.

| FR | Ba assertion pattern dự kiến | Cô lập và dự phòng |
| --- | --- | --- |
| FR-03 | Kiểm tra hiển thị/chuyển bước hoặc `toHaveURL`. Kiểm tra giá trị hoặc định dạng OTP. Xác minh hậu điều kiện từ chối đầu vào hoặc đăng nhập sau reset. | Tạo tài khoản mới mỗi ca đổi mật khẩu. Lấy mã từ đúng phiên demo. Nếu bước 1 ngăn bước 2, kiểm tra ca độc lập thực sự khả thi và ghi Blocked cho ca bị ngăn. |
| FR-09 | Kiểm tra trạng thái chấp nhận/từ chối. So sánh số tiền giảm và thành tiền với oracle. Xác minh hậu điều kiện về lượt dùng hoặc giỏ sau thao tác. | Chọn sản phẩm fixture để tạo tổng giỏ thật qua UI. Mặc định mỗi ca có người dùng mới và mã riêng khi cần. Dùng ngày cách xa mốc hết hạn cho run chính. |
| FR-14 | Kiểm tra nội dung đúng dòng. So sánh số lượng bản ghi. Xác minh hiện diện/vắng mặt sau tải lại hoặc kiểm tra các dòng đối chứng. | Dùng danh mục riêng từng ca, bộ trạng thái 0/1/n bản ghi, xóa đúng fixture. Chờ tải danh sách hoàn tất khi xác minh trạng thái rỗng. Dữ liệu xóa danh mục có sản phẩm chờ xác nhận oracle. |

Trong FR-03, tách ca kiểm tra định dạng OTP và sự hiện diện của trường xác nhận khỏi helper điều hướng tới bước 2. Khi xử lý ca âm, chỉ công nhận pass nếu quan sát được hệ thống từ chối đúng điều kiện đang kiểm tra. Nếu kiểm tra điều kiện khác chặn sớm, ghi rõ nguyên nhân và dùng ca dự phòng có mục tiêu quan sát độc lập.

## Chạy, lưu và xác minh

1. Sinh viên đặt MSSV thực, tạo `run-id`, giữ SHA của suite và SHA của SUT, phiên bản Node/browser, OS và phiên bản fixture. Ghi thời điểm chạy ISO 8601 từ đồng hồ máy. Mỗi lệnh chọn một thư mục spec và một project, ví dụ `npx playwright test automation/specs/fr-03/ --project=chromium`. Điều phối đủ chín cặp, giữ mã thoát của từng lần và tiếp tục cặp kế tiếp dù có assertion fail.
2. Tạo một HTML report riêng mỗi cặp. Truyền `PLAYWRIGHT_HTML_OUTPUT_DIR` để cố định đường dẫn và `PLAYWRIGHT_HTML_TITLE` hoặc tùy chọn `title` để hiển thị `Run by: {StudentID}`, timestamp ISO, FR và browser. Giữ artifact cùng lượt. Dùng JSON reporter bổ sung nếu cần tính thống kê và giữ nguyên thư mục report sau khi chạy. Mở từng report bằng `npx playwright show-report <report-directory>` để kiểm tra tiêu đề và attachment. [Playwright HTML reporter](https://playwright.dev/docs/test-reporters#html-reporter)
3. Kiểm tra đủ bộ ca đã chốt trong từng report. Mục tiêu tối thiểu là 36 ca khác nhau và 108 lượt ca × browser nếu ba FR đều chạy đủ 12 ca trên ba browser. Khi có Blocked/Skipped/Interrupted, ghi rõ trạng thái và khắc phục hoặc bổ sung ca web độc lập để đạt ngưỡng. Con số 108 là mốc đối chiếu từ ma trận, lấy tổng thực tế từ run chính thức.
4. Phân loại từng fail theo oracle, lỗi app, lỗi test, fixture, môi trường hoặc chờ xác nhận. Sinh viên xác minh trước khi tạo Issue. Lưu screenshot thực theo test ID và browser, chỉ đưa bằng chứng đã rà soát nội dung nhạy cảm. Liên kết Issue ↔ bug Markdown ↔ test case/run ID. Giữ nguyên kết quả lần chạy thất bại và phân biệt lượt chẩn đoán với lượt chính thức.

## Quy trình làm việc với AI và Agent Skill

Mỗi FR có các lượt tách theo quyết định thực tế: đưa đặc tả và ca HW02, yêu cầu đề xuất phân vùng/biên, duyệt oracle, yêu cầu thiết kế data JSON và script theo nhóm ca, review bằng diff, chạy thử do sinh viên thực hiện, rồi chỉnh locator/assertion/fixture từ bằng chứng. Log tool, ngày/giờ, prompt và output ngay khi phát sinh, gồm phiên lập kế hoạch này nếu dùng trong bài. Gắn commit hoặc diff cho phần human fix và giữ dấu vết bản AI ban đầu. Không xác nhận sẵn rằng AI sẽ mắc một lỗi cụ thể.

Agent Skill dự kiến chỉ cần `SKILL.md`, tham chiếu rõ đầu vào (FR, oracle, ca có sẵn, URL local, ma trận browser), đầu ra (ca/dữ liệu/spec/kế hoạch review), điều kiện dừng khi oracle mơ hồ và checkpoint sinh viên quyết định. Hướng dẫn tái sử dụng theo thứ tự thiết kế → sinh data/spec → review → sinh viên thực thi → bảo trì theo kết quả. Dùng một FR hoàn chỉnh để kiểm tra skill ở S09, lưu transcript và làm demo thật, ưu tiên FR-14 nếu oracle được chốt và fixture ổn định. S10 quay video của bài và video skill, mỗi video có trọng tâm chấm riêng.

[Phân tích yêu cầu](requirements-analysis.md) · [Lộ trình](implementation-roadmap.md) · [Ma trận truy vết](requirements-traceability.md) · [Checklist nộp bài](final-submission-checklist.md)
