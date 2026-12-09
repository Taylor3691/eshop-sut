Claude Code (Claude Opus 5.5) — bổ sung bug report cho lỗi bảo mật / toàn vẹn dữ liệu.

- Chạy lại TC-09, 28, 29, 30, 47, 48, 49 (FR-05) và TC-12, 17–20, 23 (FR-16) trên Chromium, Firefox, WebKit: cả 13 test fail giống 9 lượt chạy chính thức.
- Đọc lỗi assertion (JSON reporter) và code SUT để xác định nguyên nhân: Home.jsx L16 (không encode URL), L64/L71 (dangerouslySetInnerHTML), server.js L144–148 (nối chuỗi SQL, trả err.message), L199 (chỉ authenticateToken), L213–234 (không validate giá, không transaction).
- Phát hiện bảng phụ cũ ghi sai: TC-49 (`a?b`) không bị cắt — server nhận đúng `a?b`, test chỉ fail ở empty state. Định dạng giá thực tế là `30.000.000 VND`, không phải `30,000,000 VND`.
- Viết 7 file docs/hw04/bugs/BUG-*.md, chép ảnh (ảnh fail của test; TC-12 dùng ảnh trang chi tiết trong HTML report chính thức vì là test API; TC-17 dùng ảnh bảng sản phẩm Admin sau khi import 4 file giá sai).
- Tạo GitHub Issue #305–#311, chụp trang issue (`*-github.png`), cập nhật bug-report.md và README.
