Đã lưu [BUG-FR05-TC03.md](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/hw04/bugs/BUG-FR05-TC03.md) với các bước tái hiện, kết quả mong đợi theo FR-05 và FR-24, kết quả thực tế và ảnh chụp trên Chromium, Firefox, WebKit.

Cả ba trình duyệt đều hiển thị vùng kết quả trống mà thiếu thông báo và hình minh họa. Trace WebKit xác nhận API trả HTTP `200` với danh sách rỗng `[]`.