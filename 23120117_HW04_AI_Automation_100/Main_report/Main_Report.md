# Báo cáo kiểm thử tự động EShop

**HW04-AI · Kiểm thử phần mềm**  
Võ Hoàng Danh · MSSV 23120117 · Lớp CQ2023/31 · 14/12/2026

Em đã tự động hóa 42 ca cho ba tính năng web và thực hiện 9 lượt chạy trên Chrome, Edge và Firefox. Trong 126 lượt thực thi, 60 lượt đạt, 66 lượt trượt và không có lượt nào bị bỏ qua. Ba trình duyệt cho cùng kết quả ở từng ID. Đối chiếu các bước kiểm thử, ảnh và phản hồi của ứng dụng cho thấy **11 lỗi riêng biệt**, trong đó giỏ hàng có nhiều lỗi nhất với 6 lỗi.

[Kho mã công khai](https://github.com/Taylor3691/eshop-sut/tree/DANH/HW4)

## 1. Phạm vi và lựa chọn ca kiểm thử

Em giữ ba tính năng đã chọn từ HW02, mỗi nhóm A, B và C có một tính năng. Em sử dụng phân lớp tương đương để chọn các nhóm đầu vào có cùng kỳ vọng và phân tích giá trị biên để kiểm tra những điểm dễ nhầm. Ví dụ, giá trị giảm bằng 0 phải bị từ chối, còn giá trị đơn hàng tối thiểu bằng 0 được chấp nhận.

| Nhóm | Tính năng | Ca đã tự động hóa | Phạm vi | Mã và dữ liệu |
|---|---|---:|---|---|
| A | FR-01 · Đăng ký | [15/15](../Test_Cases/F01) | Trường bắt buộc, email, độ dài và thành phần mật khẩu | [Script](../Automation/tests/fr01.spec.js) · [JSON](../Automation/data/fr01.json) |
| B | FR-07 · Giỏ hàng | [12/12](../Test_Cases/F07) | Giỏ trống, thêm trùng, số lượng, xóa, nhãn và điều hướng | [Script](../Automation/tests/fr07.spec.js) · [JSON](../Automation/data/fr07.json) |
| C | FR-17 · Quản lý mã giảm giá | [15/15](../Test_Cases/F17) | Tạo, xem, xóa mã và kiểm tra các ràng buộc dữ liệu | [Script](../Automation/tests/fr17.spec.js) · [JSON](../Automation/data/fr17.json) |

Cả 42 ca đã chọn đều có mã tự động và kết quả chạy. Có 16 ca nguồn nằm ngoài phạm vi đã chọn. Đề mô tả FR-17 là CRUD, nhưng giao diện quản trị được kiểm thử chỉ cung cấp luồng tạo, xem và xóa. Bộ kiểm thử chưa đánh giá thao tác cập nhật.

## 2. Task 1 · Từ test case đến kịch bản Playwright


### Dữ liệu và điều kiện ban đầu

Mỗi file spec đọc JSON theo tính năng và tạo một bài kiểm tra cho từng ID. ID xuất hiện trong tên bài kiểm tra, tên tài liệu Markdown và báo cáo Playwright. Với FR-01, ca email trùng cần tạo sẵn tài khoản bằng API. Với FR-07, phiên trình duyệt mới khởi đầu bằng giỏ trống. Với FR-17, script tạo mã riêng theo hậu tố trình duyệt để các lượt chạy không trùng mã.

### Cách xác nhận kết quả

| Câu hỏi cần kiểm tra | Phép kiểm tra | Ví dụ |
|---|---|---|
| Người dùng đã đến đúng trang chưa? | `toHaveURL` | [TC-FR07-009](../Test_Cases/F07/TC-FR07-009.md) quay về trang chủ từ giỏ trống. |
| Bảng có đúng số dòng không? | `toHaveCount` | [TC-FR07-003](../Test_Cases/F07/TC-FR07-003.md) yêu cầu một dòng khi thêm lại cùng sản phẩm. |
| Có thể thao tác với nút hay không? | `toBeVisible` | [TC-FR07-004](../Test_Cases/F07/TC-FR07-004.md) cần nút cộng trong cột số lượng. |
| Hệ thống hiển thị đúng loại và số tiền không? | `toContainText` và `toBe` | [TC-FR17-002](../Test_Cases/F17/TC-FR17-002.md) kiểm tra loại cố định và mức giảm 50.000 đồng. |
| Biểu mẫu từ chối dữ liệu ở bước nào? | `validity.valueMissing`, `checkValidity()` và `response.ok()` | [TC-FR17-012](../Test_Cases/F17/TC-FR17-012.md) đối chiếu phản hồi tạo mã với dòng xuất hiện trên bảng. |

## 3. Môi trường và kết quả thực thi

Bộ kiểm thử sử dụng Windows, Node.js, Playwright Test 1.66.0 và SQLite. [Bộ chạy](../Automation/scripts/run-all.mjs) mở backend ở cổng 3000 bằng [cơ sở dữ liệu tạm](../Automation/scripts/start-backend.cjs), web ở cổng 5173 và admin ở cổng 5174. [Cấu hình](../Automation/playwright.config.js) chạy tuần tự với một worker, không thử lại và chụp ảnh khi ca kiểm thử thất bại. Lần chạy này đã tắt Trace để giảm dung lượng bài nộp.

[Chín lượt chạy](../Supporting_Materials/Results/run-manifest.json) diễn ra từ 10:39:38 đến 10:45:05 ngày 14/12/2026 theo giờ Việt Nam. Cả 126 kết quả đạt hoặc trượt đều khớp với lần chạy ngày 13/12/2026. Mỗi báo cáo có `Run by: 23120117` và dấu thời gian ISO. Trong bảng, mỗi ô là **số lượt đạt / số lượt trượt**.

| Tính năng | Chrome | Edge | Firefox | Tổng lượt | Lỗi riêng biệt |
|---|---:|---:|---:|---:|---:|
| FR-01 | [8 / 7](../HTML_Reports/FR01/chrome/index.html) | [8 / 7](../HTML_Reports/FR01/edge/index.html) | [8 / 7](../HTML_Reports/FR01/firefox/index.html) | 24 / 21 | 1 |
| FR-07 | [1 / 11](../HTML_Reports/FR07/chrome/index.html) | [1 / 11](../HTML_Reports/FR07/edge/index.html) | [1 / 11](../HTML_Reports/FR07/firefox/index.html) | 3 / 33 | 6 |
| FR-17 | [11 / 4](../HTML_Reports/FR17/chrome/index.html) | [11 / 4](../HTML_Reports/FR17/edge/index.html) | [11 / 4](../HTML_Reports/FR17/firefox/index.html) | 33 / 12 | 4 |
| **Tổng** | **20 / 22** | **20 / 22** | **20 / 22** | **60 / 66** | **11** |

Có 22 ID trượt trên cả ba trình duyệt. Một lỗi có thể làm nhiều ID trượt, ví dụ lỗi kiểm tra mật khẩu. Một ca cũng có thể chỉ ra nhiều lỗi, ví dụ ca 001 của giỏ hàng phát hiện sai cả tiêu đề cột và nhãn tổng tiền. Vì vậy, em nhóm lỗi theo hành vi quan sát được và so sánh với kỳ vọng của từng ca.

## 4. Human Review và phân tích thiếu sót

Em đã tự rà soát mã và kết quả thực thi. Dưới đây là các điểm cần đối chiếu khi đánh giá mã do AI tạo ra.

### So sánh số tiền trong FR-17

Với ca 002, dữ liệu chứa `50000`, còn bảng hiển thị `50,000 ₫`. AI dựa vào chuỗi trong dữ liệu đầu vào và bỏ qua cách giao diện định dạng tiền theo vùng. Cách kiểm tra ban đầu làm ca hợp lệ bị báo sai.

**Trước khi sửa**

```javascript
await expect(row.locator('td').nth(2)).toContainText(coupon.discount_value);
```

**Sau khi sửa trong [commit e37ac952](https://github.com/Taylor3691/eshop-sut/commit/e37ac952)**

```javascript
const displayedDiscount = await row.locator('td').nth(2).textContent();
expect(Number(displayedDiscount.replace(/[^\d]/g, ''))).toBe(Number(coupon.discount_value));
```

Cách so sánh mới đưa hai giá trị về cùng số nguyên. Ca 002 đạt trên cả ba trình duyệt. Cách bỏ ký tự ngoài chữ số có thể làm mất dấu âm hoặc dấu thập phân, nên chỉ phù hợp với giá trị nguyên dương đang kiểm tra ở đây.

### Phân biệt lỗi của kịch bản với lỗi ứng dụng

| Quan sát | Vì sao dễ kết luận sai | Cách xử lý và kết quả |
|---|---|---|
| FR-01 không tìm được ô nhập bằng `getByLabel` | Nhãn nằm cạnh ô nhập nhưng JSX không liên kết hai phần tử. | Đối chiếu DOM và chọn ô nhập liền sau nhãn. Selector này vẫn phụ thuộc cấu trúc biểu mẫu. |
| FR-07 chờ nút tăng hoặc giảm đến hết thời gian | Kịch bản giả định các nút trong yêu cầu đã tồn tại. | Kiểm tra nút ngay trong ô số lượng. Dùng `expect.soft` khi các điều kiện giao diện độc lập để ghi nhận đủ sai khác. |
| FR-17 không nhận được phản hồi tạo mã | Phép kiểm tra cũ coi việc hết thời gian chờ như một lần từ chối hợp lệ. | [Bản sửa 7866d15d](https://github.com/Taylor3691/eshop-sut/commit/7866d15d) kiểm tra tính hợp lệ của biểu mẫu khi thiếu phản hồi và kiểm tra trạng thái HTTP khi có phản hồi. |
| Một lượt chạy có 57 lượt đạt và 69 lượt trượt | Địa chỉ thiếu `http://` làm sai phép so sánh URL của FR-07 và làm hỏng bước tạo tài khoản của FR-01. | Sau khi khôi phục địa chỉ đầy đủ, TC-FR07-009 đạt cả ba lượt. Bước tạo tài khoản của TC-FR01-004 nhận HTTP 200, nhưng bước đăng ký qua giao diện vẫn bị chặn. |
| Ca 012 của FR-17 ghi giới hạn 5 lần trong tài liệu và 2 lần trong JSON | Trường này kế thừa giá trị mặc định của JSON. | Lần chạy chứng minh lỗi ở mức giảm 0 với giới hạn 2 lần/người. Chưa kiểm chứng riêng tổ hợp giới hạn 5 lần nêu trong ca gốc. |

## 5. Phân tích lỗi ứng dụng

**FR-01** có 5 ca mật khẩu hợp lệ cùng bị từ chối. Hai ca email 003 và 004 cũng trượt nhưng bị chặn trước khi hoàn tất kiểm tra email. em ghi nhận [BUG_01](../Bug_Report/Issues/BUG_01_FR-01.md) và chưa kết luận thêm lỗi email.

**FR-07** có 6 lỗi gồm thiếu hình minh họa giỏ trống, thêm trùng dòng, thiếu nút điều chỉnh số lượng, xóa không có xác nhận và hai nhãn sai. Khi thiết lập số lượng 2 ở trang chi tiết, lần bấm đầu chưa thêm hàng. Kịch bản bấm lần nữa và kiểm tra trạng thái “Đã thêm” trước khi mở giỏ.

**FR-17** có 4 trường hợp tạo được mã với dữ liệu không hợp lệ. Hai trường hợp liên quan đến đơn tối thiểu bị bỏ trống hoặc âm. Hai trường hợp còn lại là thiếu giới hạn lượt dùng và mức giảm bằng 0. Ở [BUG_10](../Bug_Report/Issues/BUG_10_FR-17.md), ảnh trước và sau khi gửi cho thấy ứng dụng tự điền giới hạn 1 lần. [Bảng tổng hợp lỗi](../Bug_Report/Bug_Report.md) dẫn đến từng Issue và ảnh chụp GitHub.

## 6. Task 2 · Trình diễn kiểm thử trên nhiều trình duyệt

Video Demo:  [Video Task 2 trên YouTube](https://youtu.be/_3A6BMD_EFw) 

Em chọn FR-17 vì có thể đối chiếu hai tình huống trên cùng một biểu mẫu. Ca 002 kiểm tra số tiền hợp lệ sau khi sửa assertion. Ca 012 kiểm tra yêu cầu từ chối mức giảm bằng 0. Ở ca 012, phản hồi thành công và ảnh dòng mã giảm giá là hai bằng chứng cho [BUG_11](../Bug_Report/Issues/BUG_11_FR-17.md).

Quy trình trình diễn gồm giới thiệu dữ liệu và mã kiểm thử, mở Git diff của bản sửa, chạy Playwright ở chế độ hiển thị trình duyệt và đọc phần Test Steps cùng ảnh trong báo cáo. Các lượt chạy phục vụ quay video được lưu riêng và không cộng vào 126 lượt ở mục 3.

## 7. Agent Skill

Skill [playwright-feature-automation](../Agent_Skill/playwright-feature-automation/SKILL.md) hướng dẫn Codex đối chiếu đặc tả với các ca Markdown, sinh JSON và mã Playwright rồi rà soát tĩnh. Với [bản demo FR-17](../Agent_Skill/Demo/README.md), công cụ đối chiếu kiểm tra đủ 15 ID và xác nhận file spec tham chiếu đúng dữ liệu. Việc chạy trên ứng dụng thật và xác nhận lỗi do sinh viên thực hiện riêng.

Video Demo:  [Video AgentSkill trên YouTube](https://youtu.be/Yusv-kbyHeY)

## 8. Kết luận

Kết quả nhất quán giữa ba trình duyệt cho phép tập trung điều tra các hành vi chung của ứng dụng. Em ưu tiên kiểm tra lại bước đăng ký sau khi xử lý lỗi mật khẩu, vì hai ca email đang bị chặn. Với giỏ hàng và mã giảm giá, các ca đã có thể dùng để kiểm tra lại từng lỗi khi có bản sửa.

[AI Critique](../AI_Critique/AI_Critique.md) · [AI Audit Report](../AI_Audit_Report/AI_Audit_Report.md) · [README và bảng tự đánh giá](../README.md)
