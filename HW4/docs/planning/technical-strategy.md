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
- Dùng UI web cho hành vi đích. Health check và fixture chỉ chuẩn bị điều kiện đầu. Xác minh tổng giỏ thực ở các biên hoặc danh sách 0/1/n sau khi fixture sẵn sàng. Dùng dữ liệu nguồn để tính giá trị kỳ vọng độc lập với kết quả SUT. Kiểm điều kiện đầu trước bằng UI hay trạng thái dữ liệu phù hợp. Nếu phải bổ sung fixture ngoài luồng UI, ghi cách dựng và kiểm kết quả để người khác tái lập.
- Chạy từng lượt với `workers: 1`, `retries: 0` và không dừng sớm khi fail. Browser context mới từng ca, email và tên fixture riêng, điều kiện lượt dùng riêng cho từng user. Chạy không theo thứ tự cố định giữa các ca. Khi phải reset seed, xử lý ở ranh giới giữa các lượt FR × browser. Ghi cách dọn fixture do test tạo và cách tái tạo trạng thái ở lần chạy lại. [Configuration](https://playwright.dev/docs/test-configuration)
- Ưu tiên locator theo role, label và placeholder khi có. Giới hạn scope tới form, khu vực thông báo hoặc đúng dòng bảng. Dùng web-first assertions và chờ trạng thái đã quan sát, tránh `waitForTimeout`, selector theo chỉ số và các assert chỉ kiểm tra HTTP 200 hoặc chỉ kiểm tra có text. Với thông báo native, kiểm tra hiệu ứng như giữ nguyên bước, khóa nút hoặc thiếu bản ghi mới.

| FR | Ba assertion pattern dự kiến | Cô lập và dự phòng |
| --- | --- | --- |
| FR-03 | Kiểm tra hiển thị/chuyển bước hoặc `toHaveURL`. Kiểm tra giá trị hoặc định dạng OTP. Xác minh hậu điều kiện từ chối đầu vào hoặc đăng nhập sau reset. | Tạo tài khoản mới mỗi ca đổi mật khẩu. Lấy mã từ đúng phiên demo. Nếu bước 1 ngăn bước 2, kiểm tra ca độc lập thực sự khả thi và ghi Blocked cho ca bị ngăn. |
| FR-09 | Kiểm tra trạng thái chấp nhận/từ chối. So sánh số tiền giảm và thành tiền với oracle. Xác minh hậu điều kiện về lượt dùng hoặc giỏ sau thao tác. | Chọn sản phẩm fixture để tạo tổng giỏ thật qua UI. Mặc định mỗi ca có người dùng mới và mã riêng khi cần. Dùng ngày cách xa mốc hết hạn cho run chính. |
| FR-14 | Kiểm tra nội dung đúng dòng. So sánh số lượng bản ghi. Xác minh hiện diện/vắng mặt sau tải lại hoặc kiểm tra các dòng đối chứng. | Dùng danh mục riêng từng ca, bộ trạng thái 0/1/n bản ghi, xóa đúng fixture. Chờ tải danh sách hoàn tất khi xác minh trạng thái rỗng. Dữ liệu xóa danh mục có sản phẩm chờ xác nhận oracle. |

Trong FR-03, tách ca kiểm tra định dạng OTP và sự hiện diện của trường xác nhận khỏi thao tác chuẩn bị bước 2. Áp dụng cùng nguyên tắc với FR-09 và FR-14 khi trạng thái đầu bị sai.

- **Kiểm khả thi trước khi nhân rộng.** Sinh viên đi thử từng nhánh phụ thuộc qua UI, sau đó dùng `npx playwright test --list` để so tên/ID đã đăng ký với danh sách ca đã chốt. Dùng lần chạy thật để xác minh mỗi ca có đi được tới hành vi đích. [Playwright CLI](https://playwright.dev/docs/test-cli)
- **Kiểm quy kết kết quả.** Ca âm chỉ Pass khi quan sát được việc từ chối đúng điều kiện. Khi lỗi xảy ra tại chính hành vi đang kiểm, ghi Fail cùng observed/expected. Khi bị chặn trước hành vi đích do lỗi bước trước, ghi Blocked và liên kết đến lỗi gốc nếu có. Nếu reporter ghi assertion fail ở precondition, giữ nguyên trạng thái thô và ghi Blocked ở bảng phân tích.
- **Kiểm ngưỡng coverage.** Mục tiêu kế hoạch là ≥12 ID web có hành vi đích được kiểm trên từng browser của từng FR. Nếu một nhánh không thể chạy đến mục tiêu, thử một ứng viên độc lập đã duyệt. Giữ nguyên danh mục ca thiếu và báo đúng số liệu nếu hết dự phòng.

## Chạy, lưu và xác minh

1. Sinh viên đặt MSSV thực, tạo `run-id`, ghi SHA suite/SUT, phiên bản Node/Playwright/browser, OS, fixture, lệnh và thời điểm bắt đầu ISO 8601 có múi giờ. Mỗi lệnh chọn một thư mục spec và một project, ví dụ `npx playwright test automation/specs/fr-03/ --project=chromium`. Điều phối đủ chín cặp, giữ log và mã thoát lần lượt. Một assertion Fail do SUT vẫn có giá trị khi runner đã kiểm hành vi đích.
2. Tạo một HTML report riêng mỗi cặp. Dùng `PLAYWRIGHT_HTML_OUTPUT_DIR` cho từng lượt và `PLAYWRIGHT_HTML_TITLE` hoặc tùy chọn `title` để hiển thị `Run by: {StudentID}`, timestamp ISO, FR và browser. Reporter sinh nội dung từ lần chạy. Giữ nguyên thư mục report và attachment, kể cả khi có assertion Fail. Dùng JSON reporter nếu cần để đối soát thống kê. Kiểm từng report bằng `npx playwright show-report <report-directory>`. [Playwright HTML reporter](https://playwright.dev/docs/test-reporters#html-reporter)
3. Chọn một lượt chính thức mỗi cặp. Dùng cùng baseline SUT và phiên bản hiệu lực của spec, fixture và cấu hình. Nếu sửa spec, fixture hoặc cấu hình, chạy lại cặp bị ảnh hưởng với run ID mới. Khi giữ report từ SHA suite trước, ghi diff chứng minh tập ca, runner, dữ liệu và fixture của FR tương ứng không đổi. Nếu ảnh hưởng không rõ, chạy lại cả bộ. Liên kết lượt cũ nếu có dùng làm bằng chứng triage.
4. Đối chiếu từng ID và trạng thái thô trong chín report với run index. Tính ≥36 ca web riêng và ≥108 lượt ca tới mục tiêu nếu mỗi FR đủ 12 ca trên mỗi browser. Ghi thiếu hụt, ca bị chặn và lý do nếu kết quả thực tế thấp hơn. Dùng cách đếm trong [checklist](final-submission-checklist.md).
5. Sinh viên rà fail theo oracle, kiểm thao tác thực trên demo, rồi ghi một bug có xác nhận bằng ảnh trong cả Markdown và GitHub Issue. Theo N3–N4, mỗi bug có mô tả, môi trường, bước thao tác nghiệp vụ, expected/actual, severity, priority và liên kết hai chiều về ID ca/run. Ghi lý do và lỗi gốc nếu Fail/Blocked chưa đủ căn cứ thành bug. Giữ ảnh thật ở `reports/evidence/` và kiểm ảnh đã gắn trong từng Issue.

## Quy trình làm việc với AI và Agent Skill

Mỗi FR phát triển theo các quyết định thực tế từ đặc tả/ca HW02, phân vùng hoặc biên, duyệt oracle, sinh data/spec theo nhóm, review bằng diff và sửa từ kết quả chạy thử. Sinh viên ghi tool, ngày/giờ, prompt và output nguyên văn khi tương tác, gồm hỗ trợ lập và rà kế hoạch nếu dùng trong bài. Mỗi lần tương tác có ID. Một tương tác sinh nhiều artifact có thể được dẫn chiếu từ nhiều dòng audit. Nếu một artifact được sửa qua nhiều lượt, liên kết đủ các lượt liên quan rồi chốt verdict và human fix khi sinh viên review. Giữ diff/bản sửa và viện dẫn slide, mục ISTQB hoặc RFC cho từng verdict theo mẫu.

Agent Skill dự kiến chỉ cần `SKILL.md`, tham chiếu rõ đầu vào (FR, oracle, ca có sẵn, URL local, ma trận browser), đầu ra (ca/dữ liệu/spec/kế hoạch review), điều kiện dừng khi oracle mơ hồ và checkpoint sinh viên quyết định. Dùng một phiên mới cho toàn bộ tập ca của FR đã chốt ở S09. Ghi session, tập ID, data/spec trước và sau review, cách duy trì ca sau thay đổi, cùng run ID đa browser và HTML report. Dùng bản sao riêng nếu thao tác demo cần sửa suite đang chuẩn bị nộp. S10 quay video bài và video dùng skill.

[Phân tích yêu cầu](requirements-analysis.md) · [Lộ trình](implementation-roadmap.md) · [Ma trận truy vết](requirements-traceability.md) · [Checklist nộp bài](final-submission-checklist.md)
