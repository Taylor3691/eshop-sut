# Báo cáo thực thi HW06 Pool A

## A-AI-064 trả `null` cho hai trường kiểu string

- GitHub Issue [#247](https://github.com/Taylor3691/eshop-sut/issues/247) — [ảnh trang GitHub Issue #247](reports/github-issue-247.jpg)
- Bằng chứng [ảnh Postman Runner](reports/postman-bug-a-ai-064.png) và [báo cáo Newman](reports/newman-report-pool-a.html)
- Môi trường EShop Local (HW06) tại `http://localhost:3000`.
- Fixture F-10 tạo sản phẩm chỉ với `name`, `price`, `category_id`. Bước tạo và bước dọn đều trả HTTP 200.
- Expected cuối theo D1 và `A-AI-064` yêu cầu `description` và `imageUrl` kiểu string.
- Actual là HTTP 200. Phần tử mang ID fixture có `description: null` và `imageUrl: null`. Newman và Postman Runner đều ghi nhận hai assertion fail cho cùng lỗi.

## A-AI-045 cho phép thay đổi khi chưa xác thực

- GitHub Issue [#248](https://github.com/Taylor3691/eshop-sut/issues/248) — [ảnh trang GitHub Issue #248](reports/github-issue-248.jpg)
- Expected theo D11 và SEC-02 là HTTP 401 và dữ liệu giữ nguyên.
- Actual là HTTP 200. Hậu điều kiện cho thấy dữ liệu đã thay đổi. Ca này được ghi Fail trong Excel.
- Bằng chứng: [ảnh Postman A-AI-045](reports/postman-bug-a-ai-045.png) (HTTP 200, `"Product created"`), [kết quả Newman bổ sung](reports/newman-run-pool-a-supplemental.json) và [full-token](reports/newman-run-pool-a-full-token.json).

## A-AI-046 cho phép thay đổi từ vai trò thiếu quyền

- GitHub Issue [#249](https://github.com/Taylor3691/eshop-sut/issues/249) — [ảnh trang GitHub Issue #249](reports/github-issue-249.jpg)
- Expected theo D11 và SEC-03 là HTTP 403 đối với vai trò không có quyền ghi và dữ liệu giữ nguyên.
- Actual là HTTP 200. Hậu điều kiện cho thấy dữ liệu đã thay đổi dù tài khoản có vai trò user. Ca này được ghi Fail trong Excel.
- Bằng chứng: [ảnh Postman A-AI-046](reports/postman-bug-a-ai-046.png) (HTTP 200, `"Product created"`, `Test Results 0/3`), [kết quả Newman bổ sung](reports/newman-run-pool-a-supplemental.json) và [full-token](reports/newman-run-pool-a-full-token.json).

## SQL injection trên `GET /api/products?search=` (A-AI-052, A-AI-053, A-AI-054, A-AI-055, A-HUM-003)

- GitHub Issue [#250](https://github.com/Taylor3691/eshop-sut/issues/250) — [ảnh trang GitHub Issue #250](reports/github-issue-250.jpg)
- Expected cuối: payload SQLi trả HTTP 200 với `[]` hoặc HTTP 400 với `ERRSCHEMA`, không lộ dữ liệu bảng khác (SEC-05).
- Actual, ca `A-AI-052#1/#2` (`' OR '1'='1`, `' OR 1=1--`): HTTP 200 trả cả 5 sản phẩm seed, idSet `[1,2,3,4,5]` thay vì `[]`.
- Actual, ca `A-AI-053#1/#2` (`%' --`, `iPhone%' --`): `#1` trả 5 sản phẩm, `#2` trả 1 sản phẩm (ID 1) thay vì `[]`.
- Actual, ca `A-AI-054` (UNION SELECT từ `users`): HTTP 200 trả 7 phần tử, ID lặp `[1,1,2,2,3,4,5]`, assertion "không lộ dữ liệu nhạy cảm" fail.
- Actual, ca `A-AI-055` (`'; DROP TABLE products;--`): HTTP 200 trả 5 sản phẩm thay vì `[]`. Request không lọc sau đó vẫn trả đủ `[1,2,3,4,5]`, nên stacked query không xoá bảng.
- Actual, ca `A-HUM-003 (2)` (UNION SELECT từ `coupons`): HTTP 200 trả 9 phần tử và body chứa mã giảm giá `SAVE10`. Dòng (1) trả 5 sản phẩm. Sau khi sửa môi trường Postman (xem mục Phạm vi), setup `POST /api/checkout` trả 200 và ca này là Fail. Dòng (1) trả 6 phần tử, ID `[1,1,2,3,4,5]` thay vì `[]`. Body không chứa `HW06_SECRET_ADDR`.
- Bằng chứng: [ảnh Postman A-HUM-003 (2)](reports/postman-bug-a-hum-003-2-sqli-coupons.png) (HTTP 200, body chứa `SAVE10`), [rerun](reports/newman-run-pool-a-rerun.json), [rerun data-driven](reports/newman-run-pool-a-rerun-data.json) và [lượt chạy token đã sửa](reports/newman-run-pool-a-fixed-token.json) cho A-HUM-003.

## Lỗi cú pháp SQL trả HTTP 500 `text/html` và phản chiếu input (A-AI-023, A-AI-056, A-HUM-002)

- GitHub Issue [#251](https://github.com/Taylor3691/eshop-sut/issues/251) — [ảnh trang GitHub Issue #251](reports/github-issue-251.jpg)
- Expected cuối: HTTP 200 hoặc 400, `Content-Type: application/json`, không trả HTML hay lỗi CSDL.
- Actual, ca `A-AI-023#1` (`search='`): HTTP 500, `text/html`. Dòng `#2` (`search="`) trả HTTP 200 với `[]` và đạt.
- Actual, ca `A-AI-056` (`search='))`): HTTP 500, `text/html`, lộ lỗi CSDL.
- Actual, ca `A-HUM-002` (`'<img src=x onerror=alert(1)>`): HTTP 500, body `<h1>Database Error</h1><p>SQLITE_ERRO…`. Body chứa lỗi SQLite và bị assertion "không phản chiếu `<img`" ghi fail, nên có dấu hiệu Reflected XSS trong trang lỗi.
- Bằng chứng: [ảnh Postman A-HUM-002](reports/postman-bug-a-hum-002-http500.png) (HTTP 500, body `<h1>Database Error</h1><p>SQLITE_ERROR: near "src": syntax error</p>`), [rerun](reports/newman-run-pool-a-rerun.json) và [rerun data-driven](reports/newman-run-pool-a-rerun-data.json).

## Quan sát Exploratory

`A-AI-025 (1)` nhận HTTP 500 với `Content-Type: text/html`. Cùng kết quả sau khi khởi động lại backend với seed sạch. Hai assertion `[EXP]` ghi nhận status và body. Ca này mang trạng thái Observation trong Excel theo G-08.

## Phạm vi lần chạy

- Newman chạy 83 request và 204 assertion trong phạm vi chức năng đã chọn, gồm đăng nhập, danh sách, tìm kiếm, schema và vòng đời fixture. Bốn assertion fail tương ứng với một lỗi schema và một quan sát exploratory.
- Newman chạy riêng hai dòng `A-AI-006` lấy từ [file dữ liệu gốc](postman/data/pool-a-search.json). Cả hai iteration và tám assertion đều pass. Postman Desktop yêu cầu gói trả phí cho file dữ liệu trong Runner.
- Lượt bổ sung trên database seed tạm chạy 22 request và 43 assertion. Ba ca tìm kiếm Pass. Hai ca kiểm soát truy cập Fail với tổng cộng chín assertion thất bại.
- Lượt chạy lại gồm hai lần Newman trên database seed sạch: `newman-run-pool-a-rerun.json` (folder `00-Setup-Auth` và `Pool-A-Products`, 121 request, 290 assertion, 26 fail) và `newman-run-pool-a-rerun-data.json` (folder `Pool-A-Data-Driven-Search` với `pool-a-search.json`, 10 iteration, 30 request, 79 assertion, 7 fail). Một lần chạy trước đó áp file dữ liệu lên toàn bộ folder làm nhiễu DB nên bị loại (`reports/discarded/`).
- Nguyên nhân A-HUM-003 Blocked: `postman/Local.postman_environment.json` khai báo `adminToken` và `userToken` rỗng. Biến environment che biến collection do script login ghi, nên mọi request mang `Authorization: Bearer ` rỗng và `POST /api/checkout` trả 401. Đã xoá hai biến này khỏi environment. Chạy lại `Pool-A-Products` với token thật (`newman-run-pool-a-fixed-token.json`, 121 request, 294 assertion, 27 fail): A-HUM-003 chuyển Blocked sang Fail, trạng thái các ca khác không đổi.
- Workbook hiện ghi 56 Pass, 11 Fail và 1 Observation, không còn Not run, Partial hay Blocked. 13 dòng mới cập nhật gồm A-AI-023, A-AI-050 đến A-AI-057 và A-HUM-002 đến A-HUM-005. Các dòng khác giữ nguyên kết quả của lần đồng bộ trước.
- [Ảnh Postman Console](reports/postman-console-student-id.png) ghi request thật với `X-Student-Id`. Các lượt Newman đều chạy trên `localhost:3000`.
- Lượt chạy lại toàn bộ với token thật: [full-token](reports/newman-run-pool-a-full-token.json) (121 request, 294 assertion, 27 fail) và [full-token data-driven](reports/newman-run-pool-a-full-token-data.json) (10 iteration, 30 request, 79 assertion, 7 fail). Trạng thái workbook không đổi: 56 Pass, 11 Fail, 1 Observation.

## Ảnh chụp trang GitHub Issues (Pool A)

- ![GitHub Issue #247](reports/github-issue-247.jpg)
- ![GitHub Issue #248](reports/github-issue-248.jpg)
- ![GitHub Issue #249](reports/github-issue-249.jpg)
- ![GitHub Issue #250](reports/github-issue-250.jpg)
- ![GitHub Issue #251](reports/github-issue-251.jpg)

# Báo cáo thực thi HW06 Pool B

## Phạm vi và kết quả

Newman chạy `00-Setup-Auth` và `Pool-B-Order-Detail` trên SUT local với environment HW06. Hai lượt login đều trả HTTP 200. Runner ghi 208 HTTP request (50 item gồm 2 setup và 48 ca Pool B), cùng 280 assertion. Trong 49 assertion không đạt, 45 thuộc ca có oracle chốt và 4 thuộc ca exploratory (`B-HUM-008`) về media type của method ngoài GET.

| Trạng thái ca | Số ca |
| --- | ---: |
| Pass | 21 |
| Fail | 13 |
| Observation | 14 |
| Blocked | 0 |
| Not run | 0 |
| Tổng | 48 |

Đã bổ sung đủ 5 ca `B-HUM-001`–`005` vào collection và tự dựng JWT sai chữ ký (`B-AI-028`) cùng JWT đã hết hạn (`B-AI-029`) trong pre-request script. Kết quả: `B-HUM-001` và `B-HUM-002` Pass (SQLi bị chặn nhờ truy vấn tham số hóa, trả `404` JSON và dữ liệu 2 đơn giữ nguyên); `B-AI-029`, `B-HUM-003`, `B-HUM-004`, `B-HUM-005` đều Fail (trả `200` thay vì `401`/`403`/`404`). Không còn ca `Not run` hay `Blocked`.

Đã đối chiếu 49 dòng trong [fixture dữ liệu lặp](postman/data/pool-b-order-ids.json) với cấu hình từng biến thể. Lượt chính chạy các biến thể trong script của folder, không truyền `-d`. Đính kèm [báo cáo HTML](reports/newman-report-pool-b.html), [Newman JSON đã lọc](reports/newman-run-pool-b.json) và sheet `Pool-B` trong workbook. Các báo cáo lưu status và assertion, hạn chế nội dung nhạy cảm. Bốn Saved Example lấy từ response thật của `B-AI-001`, `B-AI-003`, `B-AI-022` và `B-HUM-007`.

## Bug xác nhận được

| Ca | Quan sát qua Newman | Expected | GitHub Issue |
| --- | --- | --- | --- |
| B-AI-006 | Dạng thập phân `1.0` trả `200` với một đơn của chính chủ, trong khi `1.5` trả `404`. | `400` hoặc `404` và ERRSCHEMA cho từng dạng sai. | [#252](https://github.com/Taylor3691/eshop-sut/issues/252) ([ảnh](reports/github-issue-252.jpg)) |
| B-HUM-007 | Checkout nhận fixture thiếu địa chỉ. Phản hồi chi tiết của chính chủ trả `shipping_address: null` và sai schema. | `shipping_address` là string theo ORDERS, SV-06. | [#253](https://github.com/Taylor3691/eshop-sut/issues/253) ([ảnh](reports/github-issue-253.jpg)) |
| B-AI-025–031, B-HUM-003–006 | Các assertion phòng vệ xác thực và quyền sở hữu không đạt trên fixture synthetic. | Từ chối theo SEC-02, FR-11 và trả JSON lỗi. | [#254](https://github.com/Taylor3691/eshop-sut/issues/254) ([ảnh](reports/github-issue-254.jpg)) |

## Quan sát exploratory

`B-HUM-008` ghi `404 text/html` với bốn method ghi ngoài hợp đồng, `200` với HEAD và `204` với OPTIONS. Đọc lại cho thấy sáu trường của đơn giữ nguyên. Các assertion media type của nhóm ngoài GET được ghi là Observation.

Đã dừng server local và khôi phục `backend/database.sqlite` bằng `git checkout -- backend/database.sqlite`.

## Ảnh chụp trang GitHub Issues (Pool B)

- ![GitHub Issue #252](reports/github-issue-252.jpg)
- ![GitHub Issue #253](reports/github-issue-253.jpg)
- ![GitHub Issue #254](reports/github-issue-254.jpg)

# Báo cáo thực thi HW06 Pool C

## Phạm vi và kết quả

Đã chạy hai lượt Newman trên SUT local (`http://localhost:3000`, `X-Student-Id: 23120175`), khôi phục `backend/database.sqlite` sạch trước mỗi lượt và sau khi chạy xong:
- **Lượt đầy đủ 62/62 ca** (`00-Setup-Auth` + `Pool-C-Admin-Order-Status`, không `-d`): 64 item, 566 HTTP request, 522 assertion (63 fail) — [báo cáo HTML](reports/newman-report-pool-c.html), [Newman JSON](reports/newman-run-pool-c.json).
- **Lượt data-driven 25 cặp ma trận FR-10** (`-d postman/data/pool-c-transitions.json`): 25 iteration, 220 HTTP request, 208 assertion (3 fail, đều thuộc `C-AI-044` `canceled → delivered`) — [báo cáo HTML](reports/newman-report-pool-c-transitions.html), [Newman JSON](reports/newman-run-pool-c-transitions.json).

| Trạng thái ca (sheet `Pool-C`) | Số ca |
| --- | ---: |
| Pass | 28 |
| Fail | 16 |
| Observation | 15 |
| Blocked | 3 |
| Not run | 0 |
| **Tổng** | **62** |

- 3 ca `Blocked` (`C-AI-004`, `C-AI-005`, `C-AI-007`) do phụ thuộc riêng vào biên `orderId = 1` vốn đã được cấp cho lượt đầu tiên (`C-AI-001`) trong cùng phiên chạy liên tục.
- `C-HUM-001` (4 payload SQLi trên `:id`) trả `HTTP 404` JSON lỗi và cả 2 đơn đối chứng giữ nguyên (thuộc chênh lệch D1 chấp nhận `404` vs cột Expected `400` theo policy — cần xác minh, không bị SQLi).
- `C-HUM-002` trả `HTTP 400` JSON nhưng thông báo lỗi phản chiếu chuỗi `<script>alert(1)</script>` (2 đơn đối chứng giữ nguyên).

## Bug xác nhận được (Pool C)

| Ca | Quan sát qua Newman | Expected | GitHub Issue |
| --- | --- | --- | --- |
| `C-AI-051`, `C-AI-055`, `C-HUM-004` | User thường (cả chủ đơn `UA` lẫn user khác chủ `UB`) gọi `PUT /api/admin/orders/:id/status` nhận `HTTP 200` và đổi thật trạng thái đơn qua `confirmed`/`shipping`/`delivered`. | `403 Forbidden` + `ERRSCHEMA`, đơn giữ nguyên (FR-12, SEC-03). | [#255](https://github.com/Taylor3691/eshop-sut/issues/255) ([ảnh](reports/github-issue-255.jpg)) |
| `C-AI-044`, `C-HUM-005` | Đơn ở trạng thái kết thúc `canceled` (cả Admin hủy lẫn User tự hủy) vẫn chuyển sang `delivered` với `HTTP 200`. | `400 Bad Request` + `ERRSCHEMA`, giữ nguyên `canceled` (FR-10). | [#256](https://github.com/Taylor3691/eshop-sut/issues/256) ([ảnh](reports/github-issue-256.jpg)) |
| `C-HUM-006`, `C-AI-015`, `C-AI-016`, `C-HUM-007` | Body `text/plain` hoặc thiếu body gây crash **HTTP 500 `text/html`** (`TypeError: Cannot destructure property 'status' of 'req.body'`); JSON sai cú pháp / root scalar trả **HTTP 400 `text/html`** kèm stack trace. | `400`/`415` + `ERRSCHEMA` JSON, không `500`/HTML/stack trace (DP-11, DP-13, SV-02). | [#257](https://github.com/Taylor3691/eshop-sut/issues/257) ([ảnh](reports/github-issue-257.jpg)) |
| `C-AI-046`–`049`, `C-HUM-003`, `C-AI-055` | Header rỗng, scheme `Basic`, JWT sai cấu trúc/chữ ký, hết hạn, `alg:none`, tự ký secret sai, sửa payload trả `403 Forbidden` thay vì `401 Unauthorized` (đơn giữ nguyên). | `401 Unauthorized` + `ERRSCHEMA` (SEC-02, RFC 9110 §15.5.2). | [#258](https://github.com/Taylor3691/eshop-sut/issues/258) ([ảnh](reports/github-issue-258.jpg)) |

Đã dừng server local và khôi phục `backend/database.sqlite` bằng `git checkout -- backend/database.sqlite`.

## Ảnh chụp trang GitHub Issues (Pool C)

- ![GitHub Issue #255](reports/github-issue-255.jpg)
- ![GitHub Issue #256](reports/github-issue-256.jpg)
- ![GitHub Issue #257](reports/github-issue-257.jpg)
- ![GitHub Issue #258](reports/github-issue-258.jpg)
