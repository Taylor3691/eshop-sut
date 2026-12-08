Đã thêm `typescript` và `@types/node` vào `devDependencies` của `automation/`, tạo `tsconfig.json` với chế độ `strict` và thêm script `typecheck`.

Lỗi kiểu duy nhất là `price` trong [spec FR-05](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:8). Đã khai báo `price` là trường tùy chọn. JavaScript sau biên dịch giống hệt bản trước và các expected trong `data/` được giữ nguyên.

`cd automation && npm run typecheck` chạy thành công. Playwright liệt kê đủ 180 test trên ba project trình duyệt.