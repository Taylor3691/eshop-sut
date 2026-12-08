Cả 3 test fail do lỗi ứng dụng. Không có lỗi script nào gây ra các failure này.

| Test | Lỗi ứng dụng | Yêu cầu |
| --- | --- | --- |
| TC-01 | Trang `/profile` có hai tiêu đề `<h2>` nhưng thiếu `<h1>`. | FR-21 yêu cầu mỗi trang có đúng một `<h1>`. [BUG-10](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/05-execution-results.md:39) |
| TC-02 | Trạng thái rỗng hiện “Bạn chưa có đơn hàng nào.” nhưng thiếu biểu tượng hoặc hình minh họa. | FR-24 yêu cầu có cả thông báo và biểu tượng hoặc hình minh họa. [BUG-11](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/05-execution-results.md:40) |
| TC-28 | Khi nhấn Tab từ **Cập nhật**, focus nhảy lên nút **Hủy đơn** ở vị trí cao hơn. | FR-21 yêu cầu thứ tự Tab từ trên xuống dưới, trái sang phải. [BUG-24](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-11/05-execution-results.md:42) |

Không sửa file nào. Ba assertion đang phát hiện đúng các lỗi đã ghi nhận.