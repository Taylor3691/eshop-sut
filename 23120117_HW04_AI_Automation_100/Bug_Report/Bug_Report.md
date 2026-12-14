# Báo cáo lỗi EShop

Võ Hoàng Danh · 23120117 · CQ2023/31 · HW04

Bộ kiểm thử ghi nhận **11 lỗi** trên ba trình duyệt. Mỗi mã BUG dẫn tới một báo cáo có điều kiện ban đầu, các bước tái hiện, kết quả thực tế, kết quả mong đợi và ảnh minh chứng. Cột GitHub dẫn đến Issue đã tạo cho HW04.

| Báo cáo | Ca kiểm thử | Hiện tượng | GitHub | Ảnh minh chứng |
|---|---|---|---|---|
| [BUG_01](Issues/BUG_01_FR-01.md) | [TC-FR01-007](../Test_Cases/F01/TC-FR01-007.md) | Mật khẩu hợp lệ bị từ chối | [#326](https://github.com/Taylor3691/eshop-sut/issues/326) | [Ứng dụng](evidence/screenshots/BUG-FR01-PASSWORD-chrome.png) · [Issue](Issues/screenshot/Issue1.png) |
| [BUG_02](Issues/BUG_02_FR-07.md) | [TC-FR07-002](../Test_Cases/F07/TC-FR07-002.md) | Giỏ trống thiếu hình minh họa | [#327](https://github.com/Taylor3691/eshop-sut/issues/327) | [Ứng dụng](evidence/screenshots/BUG-FR07-EMPTY-IMAGE-chrome.png) · [Issue](Issues/screenshot/Issue2.png) |
| [BUG_03](Issues/BUG_03_FR-07.md) | [TC-FR07-003](../Test_Cases/F07/TC-FR07-003.md) | Thêm lại sản phẩm tạo dòng trùng | [#328](https://github.com/Taylor3691/eshop-sut/issues/328) | [Ứng dụng](evidence/screenshots/BUG-FR07-DUPLICATE-LINE-chrome.png) · [Issue](Issues/screenshot/Issue3.png) |
| [BUG_04](Issues/BUG_04_FR-07.md) | [TC-FR07-004](../Test_Cases/F07/TC-FR07-004.md) | Giỏ hàng thiếu nút tăng giảm số lượng | [#329](https://github.com/Taylor3691/eshop-sut/issues/329) | [Ứng dụng](evidence/screenshots/BUG-FR07-QUANTITY-CONTROLS-chrome.png) · [Issue](Issues/screenshot/Issue4.png) |
| [BUG_05](Issues/BUG_05_FR-07.md) | [TC-FR07-006](../Test_Cases/F07/TC-FR07-006.md) | Xóa sản phẩm không có xác nhận | [#330](https://github.com/Taylor3691/eshop-sut/issues/330) | [Ứng dụng](evidence/screenshots/BUG-FR07-DELETE-CONFIRM-chrome.png) · [Issue](Issues/screenshot/Issue5.png) |
| [BUG_06](Issues/BUG_06_FR-07.md) | [TC-FR07-001](../Test_Cases/F07/TC-FR07-001.md) | Cột Đơn giá hiển thị thành Giá | [#331](https://github.com/Taylor3691/eshop-sut/issues/331) | [Ứng dụng](evidence/screenshots/BUG-FR07-PRICE-HEADER-chrome.png) · [Issue](Issues/screenshot/Issue6.png) |
| [BUG_07](Issues/BUG_07_FR-07.md) | [TC-FR07-001](../Test_Cases/F07/TC-FR07-001.md) | Nhãn Tổng cộng hiển thị thành Tổng tạm tính | [#332](https://github.com/Taylor3691/eshop-sut/issues/332) | [Ứng dụng](evidence/screenshots/BUG-FR07-TOTAL-LABEL-chrome.png) · [Issue](Issues/screenshot/Issue7.png) |
| [BUG_08](Issues/BUG_08_FR-17.md) | [TC-FR17-007](../Test_Cases/F17/TC-FR17-007.md) | Cho tạo coupon khi thiếu min_order_amount | [#334](https://github.com/Taylor3691/eshop-sut/issues/334) | [Ứng dụng](evidence/screenshots/BUG-FR17-MIN-MISSING-chrome.png) · [Issue](Issues/screenshot/Issue8.png) |
| [BUG_09](Issues/BUG_09_FR-17.md) | [TC-FR17-008](../Test_Cases/F17/TC-FR17-008.md) | Cho tạo coupon với min_order_amount âm | [#333](https://github.com/Taylor3691/eshop-sut/issues/333) | [Ứng dụng](evidence/screenshots/BUG-FR17-MIN-NEGATIVE-chrome.png) · [Issue](Issues/screenshot/Issue9.png) |
| [BUG_10](Issues/BUG_10_FR-17.md) | [TC-FR17-009](../Test_Cases/F17/TC-FR17-009.md) | Cho tạo coupon khi thiếu max_uses_per_user | [#335](https://github.com/Taylor3691/eshop-sut/issues/335) | [Trước](evidence/screenshots/before-submit/BUG-FR17-MAX-MISSING-chrome.png) · [Sau](evidence/screenshots/BUG-FR17-MAX-MISSING-chrome.png) · [Issue](Issues/screenshot/Issue10.png) |
| [BUG_11](Issues/BUG_11_FR-17.md) | [TC-FR17-012](../Test_Cases/F17/TC-FR17-012.md) | Cho tạo coupon với discount_value bằng 0 | [#336](https://github.com/Taylor3691/eshop-sut/issues/336) | [Ứng dụng](evidence/screenshots/BUG-FR17-DISCOUNT-ZERO-chrome.png) · [Issue](Issues/screenshot/Issue11.png) |

## Cách đối chiếu kết quả

**FR-01** có một lỗi về mật khẩu. Với ca 004, bước tạo tài khoản ban đầu thành công nhưng biểu mẫu chặn mật khẩu trước khi gửi đăng ký lần hai. Chưa đủ căn cứ để kết luận có lỗi riêng về email trùng.

**FR-07** có sáu lỗi. Ca 001 kiểm tra nhiều thành phần của giỏ, nên hai báo cáo BUG_06 và BUG_07 dùng cùng một ảnh để chỉ ra hai vị trí khác nhau. Ở BUG_05, ca 006 ghi nhận không có hộp thoại xác nhận. Ảnh sau khi bấm Xóa cho thấy giỏ đã trống.

**FR-17** có bốn lỗi. Ảnh toàn trang được chụp khi tái hiện từng ca riêng trên Chrome. Dòng cuối bảng là mã cần đối chiếu. Riêng BUG_10 có hai ảnh vì hệ thống tự điền giới hạn một lượt sau khi người dùng bỏ trống trường này.

[Báo cáo chính](../Main_report/Main_Report.md) · [Kết quả theo ID](../Supporting_Materials/Test_Results.md) · [Tổng quan](../README.md)
