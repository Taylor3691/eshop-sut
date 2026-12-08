# HW04 — Kế hoạch Automation Testing (AI-first)

Sinh viên: Huỳnh Thái Toàn — MSSV **23120175**
Nhánh làm bài: `hw04/toanhuynh`
Nguồn test case: nhánh `hw02/toanhuynh-fr05/11/16/19`, các thư mục `docs/fr-05`, `docs/fr-11`, `docs/fr-16`.

## 0. Phạm vi

| Pool | Tính năng | Ứng dụng | Test case gốc (HW02) |
|---|---|---|---|
| A | FR-05 Tìm kiếm sản phẩm | Web `localhost:5173` | `docs/fr-05/04-test-cases.md` |
| B | FR-11 Lịch sử đơn hàng | Web `localhost:5173/profile` | `docs/fr-11/04-test-cases.md` |
| C | FR-16 Import CSV | Admin `localhost:5174` | `docs/fr-16/04-test-cases.md` |

Checklist nghiệm thu:

- [x] Mỗi tính năng có ≥ 12 test case tự động.
- [x] Dữ liệu test nằm trong file `.json` hoặc `.csv` riêng.
- [x] Mỗi tính năng dùng ≥ 3 kiểu assertion.
- [x] Chạy trên 3 trình duyệt, tổng ≥ 9 lượt chạy.
- [x] Mỗi HTML report ghi `Run by: 23120175` kèm timestamp ISO.
- [x] Có báo cáo review: AI sai hoặc thiếu gì, vì sao.
- [x] Bug được ghi trong Markdown và trên GitHub Issue, kèm screenshot.
- [x] Ghi lại các test case không tự động hóa được.
- [ ] Video ≥ 5 phút, tự thuyết minh tiếng Việt, có `whoami` và `hostname`.
- [x] ≥ 8 commit có thay đổi file `.spec.ts`.
- [x] Có AI Audit Report, AI Critique (200–300 từ), git log `.txt`, README.
- [x] (Khuyến khích) Agent Skill kèm video demo. *(SKILL.md xong; video demo tự quay)*

## Cách điều khiển AI

- **Mỗi prompt chỉ giao một việc** và kèm sẵn các quy tắc để AI không làm sai.
- **Dừng lại review sau mỗi bước** rồi mới gửi prompt tiếp theo.
- **AI vẫn sai thì viết thêm prompt sửa**, và ghi nguyên văn prompt đó vào AI Audit Log. Đây là tư liệu cho phần review và AI Critique.

---

## 1. Dựng khung (làm một lần)

**P0.1 — Cấu hình**
```
Tạo project Playwright TypeScript trong thư mục automation/, chạy trên chromium, firefox, webkit.
Tiêu đề HTML report ghi "Run by: 23120175" và giờ chạy dạng ISO. Đặt workers = 1 vì các test dùng chung
một file SQLite. Đặt timezoneId Asia/Ho_Chi_Minh. Chưa viết test.
```

**P0.2 — Reset dữ liệu**
```
Đọc backend/database.js. Viết hàm reset DB về 5 sản phẩm seed ban đầu, gọi trước mỗi test.
Dùng DELETE và INSERT, không chép đè file .sqlite vì backend đang mở file đó.
```

**P0.3 — Đăng nhập**
```
Viết hàm đăng nhập cho user test@eshop.com và admin admin@eshop.com, mật khẩu xem trong database.js.
Có cả bản đăng nhập qua giao diện và bản gọi API lấy token.
```

**P0.4 — Chạy 9 lần**
```
Viết script run-all.sh chạy từng tính năng (fr05, fr11, fr16) trên từng trình duyệt,
mỗi lần lưu report vào thư mục riêng reports/<tính năng>-<trình duyệt>/.
```

---

## 2. Quy trình mỗi tính năng

| Bước | Việc | Commit `.spec.ts` |
|---|---|---|
| S1 | Chọn test case | |
| S2 | Viết file dữ liệu | |
| S3 | Viết Page Object | |
| S4 | Viết spec | ✔ |
| S5 | Chạy Chromium, sửa lỗi script | ✔ |
| S6 | Review, bổ sung | ✔ |
| S7 | Chạy 3 trình duyệt, báo bug | |

Mỗi tính năng có 3 commit, cả bài có 9 commit, vượt ngưỡng 8.

Quy tắc chung khi viết code (đã đưa sẵn vào các prompt S3, S4):

- Locator dùng `getByRole`, `getByPlaceholder` hoặc `getByText`, không dùng class CSS.
- Không dùng `waitForTimeout`. Chờ response API.
- Expected lấy từ file dữ liệu, không viết trong spec.

---

## 3. FR-05 — Tìm kiếm sản phẩm

**S1 — Chọn test case**
```
Đọc docs/fr-05/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có ký tự đặc biệt % _ ' và từ khóa dài 255, 256 ký tự. Bỏ các test case có expected
"chấp nhận A hoặc B". Chưa viết code.
```

**S2 — Dữ liệu**
```
Viết data/fr05-search.json cho các test case đã chọn: từ khóa và kết quả mong đợi.
Chuỗi dài lưu dạng {char: "a", times: 255}, không viết tay. Giá mong đợi theo spec ("30.000.000 ₫"),
không theo giao diện hiện tại.
```

**S3 — Page Object**
```
Đọc frontend-web/src/pages/Home.jsx. Viết HomePage.ts gồm ô tìm kiếm, nút Tìm, danh sách sản phẩm.
Dùng getByRole hoặc getByPlaceholder, không dùng class CSS. Không dùng waitForTimeout, chờ response /api/products.
```

**S4 — Spec**
```
Viết tests/fr05-search.spec.ts, lặp qua fr05-search.json, mỗi phần tử là một test.
Dùng ít nhất 3 kiểu assertion: toHaveCount/toHaveText, kiểm tra status API, expect.soft.
```

**S5 — Chạy và phân loại lỗi**
```
Đây là kết quả chạy trên Chromium: <dán lỗi>. Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
```

**S6 — Review**
```
Review fr05-search.spec.ts: chỉ ra selector dễ vỡ, assertion yếu, case còn thiếu. Chỉ liệt kê, chưa sửa.
```
Sau đó tự chọn điểm cần sửa:
```
Sửa giúp tôi điểm số 2 và 4.
```

**S7 — Bug**
```
Viết bug report cho test TC-03 fail: <dán lỗi>. Gồm bước tái hiện, expected theo spec, actual, trình duyệt.
```

---

## 4. FR-11 — Lịch sử đơn hàng

**S1 — Chọn test case**
```
Đọc docs/fr-11/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có test đơn của user khác không được hiện và test gọi API không có token. Chưa viết code.
```

**S2 — Dữ liệu**
```
Viết data/fr11-orders.json: mỗi test case gồm các đơn cần chèn thẳng vào DB (không đi qua checkout)
và kết quả mong đợi. Khai báo một đơn chuẩn dùng chung, mỗi test case chỉ ghi phần khác đi.
```

**S3 — Page Object**
```
Đọc frontend-web/src/pages/Profile.jsx. Viết ProfilePage.ts cho phần "Lịch sử đơn hàng".
Nhãn trạng thái tiếng Việt lấy từ Profile.jsx, không tự đoán. Không dùng class CSS và waitForTimeout.
```

**S4 — Spec**
```
Viết tests/fr11-order-history.spec.ts, lặp qua fr11-orders.json, mỗi phần tử là một test.
Test đơn của user khác phải kiểm tra đơn đó không hiện, không chỉ đếm số dòng.
Dùng ít nhất 3 kiểu assertion: toHaveText, kiểm tra status API, expect.soft.
```

**S5 — Chạy và phân loại lỗi**
```
Đây là kết quả chạy trên Chromium: <dán lỗi>. Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
```

**S6 — Review**
```
Review fr11-order-history.spec.ts: chỉ ra selector dễ vỡ, assertion yếu, case còn thiếu. Chỉ liệt kê, chưa sửa.
```

**S7 — Bug**
```
Viết bug report cho test TC-02 fail (empty state không có icon): <dán lỗi>.
Gồm bước tái hiện, expected theo spec, actual, trình duyệt.
```

---

## 5. FR-16 — Import CSV

**S1 — Chọn test case**
```
Đọc docs/fr-16/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có test rollback (dòng 2 lỗi thì dòng 1 cũng không được thêm) và test dùng token của user thường.
Chưa viết code.
```

**S2 — Dữ liệu**
```
Tạo các file CSV đầu vào trong data/fr16-csv/ và data/fr16-cases.json ghép mỗi file với kết quả mong đợi.
File có dấu phẩy trong mô tả phải bọc nháy kép ("Mo ta, co phay"). File test CRLF phải dùng xuống dòng \r\n.
```

**S3 — Page Object**
```
Đọc frontend-admin/src/App.jsx. Viết AdminProductsPage.ts gồm đăng nhập, chọn file CSV, nút Import,
thông báo kết quả. Không dùng class CSS và waitForTimeout, chờ response /api/admin/import-products.
```

**S4 — Spec**
```
Viết tests/fr16-csv-import.spec.ts, lặp qua fr16-cases.json, mỗi phần tử là một test.
Dùng ít nhất 3 kiểu assertion: thông báo trên UI, status API, số sản phẩm trong DB.
```

**S5 — Chạy và phân loại lỗi**
```
Đây là kết quả chạy trên Chromium: <dán lỗi>. Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
```

**S6 — Review**
```
Review fr16-csv-import.spec.ts và các file CSV: chỉ ra lỗi quoting, assertion yếu, case còn thiếu.
Chỉ liệt kê, chưa sửa.
```

**S7 — Bug**
```
Viết bug report cho test TC-03 fail (mô tả bị cắt ở dấu phẩy): <dán lỗi>.
Gồm bước tái hiện, expected theo spec, actual, trình duyệt.
```

---

## 6. Phần chung

**Chạy 9 lần:** `./run-all.sh`. Mở từng report, kiểm tra có dòng `Run by: 23120175`, rồi chụp màn hình.

**Tổng hợp số liệu**
```
Đây là kết quả 9 lần chạy: <dán vào>. Lập bảng số test pass/fail theo tính năng và trình duyệt.
Không tự suy ra số liệu không có trong output.
```

**Báo cáo review.** Tự viết từ kết quả S5, S6 và các lần phải sửa AI: AI sai gì, vì sao (prompt thiếu thông tin, giới hạn của model, đặc thù tính năng), bạn sửa thế nào.

**AI Critique (200–300 từ).** Tự viết. Chỉ nhờ AI đếm số từ.

**AI Audit Log.** Ghi lại sau mỗi prompt.

**Git log**
```
git log --stat --date=iso > docs/hw04/git-commit-log.txt
git log --oneline main..hw04/toanhuynh -- '*.spec.ts' | wc -l   # cần ≥ 8
```

**Video (≥ 5 phút).**
1. Chạy `whoami` và `hostname`.
2. Giới thiệu cấu trúc project và file dữ liệu.
3. Kể một lần AI làm sai và bạn đã sửa thế nào.
4. Chạy test trên 3 trình duyệt.
5. Mở HTML report và GitHub Issue tương ứng.

**Agent Skill**
```
Từ các bước S1–S7 tôi đã làm, viết một SKILL.md để áp dụng lại cho tính năng khác.
Không gắn cứng MSSV hay tên tính năng.
```
Demo skill trên một tính năng chưa nộp, ví dụ FR-19.

**Đóng gói:** `23120175_HW04_AI_Automation_<điểm>.zip`.
