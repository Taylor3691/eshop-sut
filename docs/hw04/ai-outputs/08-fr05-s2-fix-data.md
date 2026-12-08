Đã chuyển fixture sang [automation/data/fr05-search.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr05-search.json) và xóa thư mục `data/` ở gốc repo.

Cả 15 ca có tiêu đề tiếng Việt và `apiStatus: 200`. Các ca không có kết quả dùng regex với cờ `i` và yêu cầu hình minh họa theo FR-24. Các ca kiểm tra hiển thị từ khóa có giá trị `keywordShownAsText` nguyên văn.

Đã kiểm tra JSON, hai mốc 255 và 256 ký tự, các ký tự đặc biệt và giá theo đặc tả. Từ khóa dài vẫn lưu dạng `{char, times}`. Riêng giá trị hiển thị mong đợi của TC-31 được sinh từ cấu hình đó để so khớp nguyên văn.