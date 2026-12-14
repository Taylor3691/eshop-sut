# Kịch bản thuyết trình Agent Skill — FR-17

Video này giới thiệu **cách dùng Agent Skill ở mục 7**. Bạn sẽ tự quay video Task 2 riêng.

## 1. Giới thiệu skill

**Trên màn hình:** Mở [SKILL.md](Agent_Skill/playwright-feature-automation/SKILL.md) và vài test case trong `HW4/Test_Cases/F17`.

**Lời nói gợi ý:** “Skill `playwright-feature-automation` hướng dẫn Codex đọc đặc tả và test case Markdown của một tính năng, tạo dữ liệu JSON hoặc CSV riêng và viết Playwright script theo từng ID. Script được chuẩn bị cho Chrome, Edge và Firefox. Tôi dùng FR-17 với 15 test case để minh họa.”

## 2. Gọi skill

**Trên màn hình:** Mở Codex tại thư mục repository, dán prompt dưới đây và để Codex tạo mã. Cho thấy Codex đọc `SKILL.md` và các test case. Không cần quay cảnh chạy Playwright hoặc mở HTML report.

```text
Hãy dùng Agent Skill tại HW4/Agent_Skill/playwright-feature-automation/SKILL.md cho FR-17. Đọc đặc tả hiện hành và toàn bộ 15 test case trong HW4/Test_Cases/F17. Tạo dữ liệu JSON và Playwright script demo tại HW4/.skill-demo-run/generated/data/fr17.json và HW4/.skill-demo-run/generated/tests/fr17.spec.js. Tạo cấu hình Playwright demo riêng trong HW4/.skill-demo-run/generated để script ngoài testDir chính vẫn có thể chạy trên Chrome, Edge và Firefox khi tôi tự thực thi sau. Đối chiếu đủ ID, rà soát tĩnh locator và assertion, rồi liệt kê file đầu ra cùng lệnh chạy cho tôi. Không chạy test, không tạo hoặc sửa HTML report, không ghi đè mã Task 1, không commit hay push.
```

**Lời nói gợi ý:** “Tôi cung cấp đặc tả và các test case; skill hướng dẫn Codex tạo dữ liệu và mã kiểm thử trong thư mục demo riêng. Phần chạy test và giữ report thật do tôi tự thực hiện sau.”

## 3. Giới thiệu đầu ra

**Trên màn hình:** Mở nhanh file JSON, `.spec.js` và cấu hình Playwright demo vừa tạo. Chỉ một ID test case xuất hiện trong dữ liệu và trong logic sinh test; cho thấy cấu hình có ba browser project. Có thể chạy lệnh **kiểm tra tĩnh** sau từ thư mục gốc repository:

```powershell
node HW4/Agent_Skill/playwright-feature-automation/scripts/verify-feature.mjs --feature=FR17 --root=HW4 --data-file=.skill-demo-run/generated/data/fr17.json --spec-file=.skill-demo-run/generated/tests/fr17.spec.js
```

**Lời nói gợi ý:** “Đầu ra của skill là dữ liệu riêng và mã Playwright có thể chạy trên ba trình duyệt. Công cụ này kiểm tra đủ 15 ID giữa Markdown và JSON, đồng thời xác nhận file spec tham chiếu dữ liệu. Tôi sẽ tự đọc lại mã, chạy Playwright và kiểm tra report thật trước khi nộp.”

Sau khi tự quay, tải video minh họa skill lên YouTube ở chế độ **unlisted** và giữ liên kết riêng với video Task 2.
