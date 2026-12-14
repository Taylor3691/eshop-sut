# Demo Agent Skill: FR-17

Nguồn đối chiếu: `README.md` mục FR-17, `HW4.md` mục Pool C, 15 file `HW4/Test_Cases/F17/TC-FR17-001.md` đến `015.md`, giao diện `frontend-admin/src/App.jsx` và API `backend/server.js`. Mã demo nằm riêng trong thư mục này; chưa chạy test.

| ID | Tình huống | Nhóm | Kỳ vọng |
| --- | --- | --- | --- |
| 001 | Tạo percent | Hợp lệ | Có hàng mã mới, loại Phần trăm |
| 002 | Tạo fixed | Hợp lệ | Có hàng mã mới, loại Cố định |
| 003 | Thiếu code | Không hợp lệ | Form chặn gửi |
| 004 | Code trùng | Không hợp lệ | POST bị từ chối, vẫn một hàng mã |
| 005 | Thiếu discount_value | Không hợp lệ | Form chặn gửi |
| 006 | Thiếu expired_at | Không hợp lệ | Form chặn gửi |
| 007 | Thiếu min_order_amount | Không hợp lệ | Không tạo mã |
| 008 | min_order_amount âm | Không hợp lệ | Không tạo mã |
| 009 | Thiếu max_uses_per_user | Không hợp lệ | Không tạo mã |
| 010 | Xem mã | Hợp lệ | Hàng có mã chính xác hiện ra |
| 011 | Xóa mã | Hợp lệ | DELETE thành công, hàng biến mất |
| 012 | discount_value bằng 0 | Biên không hợp lệ | Không tạo mã |
| 013 | min_order_amount bằng 0 | Biên hợp lệ | Tạo mã, giá trị hiển thị là 0 |
| 014 | max_uses_per_user bằng 0 | Biên không hợp lệ | Form chặn gửi hoặc backend từ chối |
| 015 | max_uses_per_user bằng 1 | Biên hợp lệ | Tạo mã, giới hạn hiển thị là 1 |

## Rà soát tĩnh

- Form coupon trong `App.jsx` có đúng các placeholder, `select`, `input[type=date]`, nút `Tạo mã` và bảng coupon mà spec sử dụng. Locator hàng bám vào ô `Mã` khớp chính xác, tránh khớp một phần với mã khác.
- Ca tạo hợp lệ kiểm tra phản hồi POST, ID trả về, số hàng, loại và các giá trị số sau khi bỏ dấu phân cách hiển thị. Ca từ chối chỉ pass khi backend trả lỗi hoặc form thật sự invalid nếu không có POST; hết thời gian chờ response tự nó không làm pass.
- Ca 004, 010, 011 tạo tiền điều kiện qua UI và xác nhận hàng tồn tại trước khi kiểm tra hành vi chính. Mã coupon giữ tiền tố trong test case và thêm hậu tố theo lần chạy để tránh đụng dữ liệu cũ/giữa trình duyệt.
- `README.md` hiện chỉ mô tả Thêm/Xem/Xóa, còn `HW4.md` ghi CRUD gồm Cập nhật. Bộ 15 test case không có ca Cập nhật; cần thống nhất tài liệu hoặc bổ sung test case trước khi kết luận về phần đó.
- Theo mã SUT hiện tại, 007, 008, 009 và 012 có nguy cơ fail vì form/API cho phép các giá trị trái đặc tả. Script giữ kỳ vọng theo đặc tả. Locator và hành vi thực tế vẫn cần được xác nhận khi sinh viên tự chạy.

## Lệnh từ gốc repository

Trước khi chạy test, mở hai cửa sổ PowerShell riêng và giữ backend cùng frontend admin hoạt động. Giao diện demo dùng `http://localhost:5174/` đúng với địa chỉ Vite đang phục vụ.

```powershell
cd backend
node server.js
```

```powershell
cd frontend-admin
npm run dev
```

```powershell
node HW4/Agent_Skill/playwright-feature-automation/scripts/verify-feature.mjs --feature=FR17 --root=HW4 --data-file=Agent_Skill/Demo/data/fr17.json --spec-file=Agent_Skill/Demo/tests/fr17.spec.js
cd HW4
npx playwright test --config=Agent_Skill/Demo/playwright.config.js
```

Thêm `--project=chrome`, `--project=edge` hoặc `--project=firefox` để chạy riêng từng trình duyệt. Cấu hình demo dùng reporter dòng lệnh; file chạy sau này nằm dưới `Demo/run`.
