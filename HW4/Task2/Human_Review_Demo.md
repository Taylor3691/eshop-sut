# Human review · Vì sao 50.000 đồng từng bị báo sai?

**Mục tiêu khi quay** — Trong khoảng 45 giây, chỉ ra phép so sánh cũ, lý do sai và cách kiểm chứng bản sửa bằng `TC-FR17-002`. Dùng [kịch bản](Demo_Script.md) sau khi tự đối chiếu mã và kết quả. [Báo cáo Task 1, mục 3](../Task1_Report.md) ghi nhận Codex đã thực hiện thay đổi này.

## 1. Mở đúng đoạn đã thay đổi

Chạy từ thư mục `HW4` trong PowerShell. Lệnh chỉ hiển thị lịch sử, không chuyển phiên bản mã.

```powershell
git --no-pager show e37ac952 -- tests/fr17.spec.js
```

Cuộn đến dòng màu đỏ chứa `toContainText(coupon.discount_value)`. Chỉ hai dòng màu xanh ngay dưới đó. [Commit e37ac952 trên GitHub](https://github.com/Taylor3691/eshop-sut/commit/e37ac952) cũng chứa thay đổi cho các cột khác.

## 2. Theo dõi một giá trị từ đầu vào đến giao diện

| Mở trên màn hình | Điểm cần kiểm chứng |
|---|---|
| [TC-FR17-002](../Test_Cases/F17/TC-FR17-002.md) và [fr17.json](../data/fr17.json) | Mã `EP_FIXED_NEW`, loại `fixed`, số tiền giảm `"50000"`. Khi chạy Chrome, mã có thêm hậu tố `_CHROME`. |
| [App.jsx](../../frontend-admin/src/App.jsx), tìm `c.discount_value?.toLocaleString()` | Giao diện định dạng số theo ngôn ngữ trình duyệt rồi thêm ký hiệu đồng. Có thể thấy `50,000 ₫` hoặc `50.000 ₫`. |
| [fr17.spec.js](../tests/fr17.spec.js), tìm `displayedDiscount` | Script tìm dòng mã vừa tạo và đọc ô thứ ba, tại chỉ số 2. |

**Trước khi sửa**

```javascript
await expect(row.locator('td').nth(2)).toContainText(coupon.discount_value);
```

Chuỗi `50,000 ₫` không chứa năm chữ số `50000` liền nhau. Dấu phân cách hàng nghìn làm phép kiểm tra thất bại dù số tiền đúng. Ngược lại, kiểm tra chuỗi con có thể chấp nhận nhầm `150000` khi cần `50000`.

**Sau khi sửa**

```javascript
const displayedDiscount = await row.locator('td').nth(2).textContent();
expect(Number(displayedDiscount.replace(/[^\d]/g, ''))).toBe(Number(coupon.discount_value));
```

Với số tiền nguyên dương trong ca này, bỏ ký tự ngoài chữ số rồi so sánh hai số cho kết quả `50000 === 50000`. Bản sửa giữ nguyên dữ liệu đầu vào và kỳ vọng nghiệp vụ.

**Giới hạn cần biết khi vấn đáp** — Biểu thức trên cũng loại dấu âm và dấu thập phân. Nếu cần kiểm tra số âm, số lẻ hoặc định dạng tiền tệ, phải kiểm tra riêng các ký hiệu đó. Ca 002 chỉ kiểm tra giá trị số nguyên dương và loại mã.

## 3. Tự kiểm chứng trước khi thuyết minh

1. [Chạy FR-17](Demo_Guide.md) và mở report vừa tạo. Chọn **All**, tìm `TC-FR17-002`, mở **Test Steps**. Kiểm tra việc tạo mã thành công, đúng một dòng, đúng loại và đúng giá trị. Lặp lại trên Edge và Firefox.
2. Đối chiếu diff với file hiện tại. Giải thích bằng lời của mình vì sao kiểm tra cũ có thể báo sai. Nếu chỉ xem diff và chạy bản mới, hãy mô tả đúng hai việc đó. Chỉ nhận những thao tác mình thực sự đã làm.
3. Chuyển đến `TC-FR17-012`. Kiểm tra thông báo `Backend phải từ chối input không hợp lệ`, giá trị kỳ vọng `false` và giá trị thực tế `true` của `response.ok()`. Mở ảnh **accepted-invalid-coupon** để xác nhận có dòng mã mới với mức giảm 0. Đối chiếu [Issue #89](https://github.com/Taylor3691/eshop-sut/issues/89) và [báo cáo lỗi](../Bug_Report.md).

| Ca | Câu hỏi cần trả lời | Căn cứ |
|---|---|---|
| 002 | Vì sao cần sửa kiểm thử? | Ứng dụng hiển thị đúng số tiền nhưng định dạng theo vùng. Git diff cho thấy phép so sánh đã thay đổi. |
| 012 | Vì sao giữ kỳ vọng từ chối? | [Ca biên](../Test_Cases/F17/TC-FR17-012.md) yêu cầu số tiền giảm dương. Nếu phản hồi thành công và ảnh có dòng giảm 0, ứng dụng đã chấp nhận dữ liệu ngoài miền hợp lệ. |

**Chênh lệch dữ liệu ở ca 012** — Markdown ghi `max_uses_per_user = 5`. JSON của ca 012 kế thừa `base.max_uses_per_user = "2"`. Khi thuyết minh, dùng 2 cho lần chạy này. Cả hai đều dương và giá trị biên đang kiểm tra là `discount_value = 0`. Lần chạy này chưa kiểm chứng tổ hợp giới hạn 5 lượt trong Markdown.
