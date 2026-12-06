# Step 04 · Thực thi API bằng Postman và Newman

Ngày 05/12/2026, Codex chạy bộ kiểm thử kỹ thuật từ Step 03 trên EShop thử nghiệm riêng. Phạm vi đối chiếu gồm 107 ID test case API và 12 ID luồng FR-10. Báo cáo phản ánh các request và kết quả thực tế của lần chạy này.

## Môi trường

| Mục | Cấu hình thực chạy |
| --- | --- |
| Bản SUT | Backend giống `main` tại `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`. Chạy bản sao cục bộ với SQLite riêng và chỉ bind vào loopback. |
| Địa chỉ | `http://127.0.0.1:3000`, đã đối chiếu host và port trên từng request trong Newman JSON. |
| Công cụ | Node.js 22.20.0, npm 11.7.0, Newman 6.2.3, newman-reporter-htmlextra 1.23.1. |
| Dữ liệu thử | SQLite do backend khởi tạo lại. Thêm P1 giá 100.000 và P2 giá 50.000. Giá trị `fixtureP1Id` và `fixtureP2Id` thực chạy là 6 và 7. Collection tạo tài khoản thử riêng theo case, rồi đăng nhập, dựng giỏ hay trạng thái đơn nếu cần. |
| Nhận diện | Environment riêng chứa MSSV do người dùng cung cấp và thông tin đăng nhập Admin thử nghiệm. Environment mẫu để trống các giá trị này. |

## Kết quả

| Lần chạy | Khung giờ ICT | Request có header đã xác minh | Pass | Fail | Blocked | Not Run | Assertion lỗi | HTML |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| API-A · Login | 21:51:08–21:52:49 | 112/112 | 30 | 4 | 1 | 0 | 5 | [API-A](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-A.html) |
| API-B · Checkout | 21:52:51–21:53:22 | 285/285 | 13 | 18 | 3 | 1 | 32 | [API-B](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-B.html) |
| API-C · Import sản phẩm | 21:53:26–21:53:40 | 134/134 | 19 | 14 | 3 | 1 | 15 | [API-C](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/reports/newman/API-C.html) |
| Toàn suite · API và FR-10 | 21:53:43–21:56:23 | 659/659 | 72 | 37 | 8 | 2 | 54 | [Toàn suite](newman/all.html) |

Trong lần chạy toàn suite, 107 test case API có **62 Pass, 36 Fail, 7 Blocked, 2 Not Run**. 12 luồng FR-10 có **10 Pass, 1 Fail, 1 Blocked**. Excel tính “Đã chạy” bằng Pass + Fail, tương ứng 98 test case API có verdict. Hai case bị chặn đã gửi request nhưng dừng ở điều kiện thiết lập hoặc hậu kiểm cần để đi tiếp. Newman trả mã thoát `1` ở cả bốn lần vì có assertion lỗi. Số assertion lỗi và số case Fail là hai đơn vị đếm khác nhau. [Kết quả theo ID](newman/results.json) · [Workbook](../cases/test-cases.xlsx)

- API-A · Các case Fail tập trung vào chuỗi đăng nhập sai và trạng thái khóa tài khoản, ví dụ `TC-LOGIN-020`.
- API-B · `TC-CHECKOUT-001` ghi nhận còn một dòng trong giỏ sau checkout. `TC-CHECKOUT-023` và `TC-CHECKOUT-024` bị chặn khi điều kiện giỏ hàng của bước trước chưa đạt.
- API-C · `TC-IMPORT-PRODUCTS-013` ghi nhận một dòng mới khi hậu kiểm yêu cầu lô lỗi không tạo sản phẩm.
- Các ID còn lại bị chặn do thiếu fixture JWT hết hạn, thiếu vị trí đọc báo cáo import hoặc thiếu oracle quyền hủy của FR-10. Hai ID Not Run và lý do được lưu trong JSON và Excel.

Step 05 đối chiếu 37 case Fail, xác nhận **7 bug SUT duy nhất** và liên kết 7 issue, trong đó có 2 issue mới. [Báo cáo bug và bằng chứng](bugs.md)

## Tính năng Postman đã dùng

- Collection Postman v2.1, thư mục theo API, luồng FR-10 và ID case để chọn chạy riêng hoặc chạy chung.
- Environment và biến collection điều khiển `baseUrl`, giá trị header, ID fixture, phiên đăng nhập và dữ liệu theo từng case.
- Pre-request script cấp collection gắn `X-Student-Id` cho cả request chính và request phụ. Post-response scripts dùng `pm.test` cho status, response và hậu điều kiện. Một số chuỗi trạng thái dùng `pm.execution.setNextRequest` để rẽ nhánh hoặc chờ hết thời gian khóa.
- Newman xuất CLI, JSON và HTML htmlextra. HTML dùng `--reporter-htmlextra-skipSensitiveData`. Bảng dữ liệu từng case được tạo trong collection, không cần iteration data bên ngoài.

## Bằng chứng header

Đã đối chiếu **1.190/1.190 request** ở bốn lần chạy với environment tư nhân và kiểm tra mỗi request có đúng một header `X-Student-Id`. Trích nguyên văn các dòng header từ stdout Newman vào `../evidence/header/newman-console.private.log` trên máy làm việc. Các lần thử harness ban đầu được lưu tách biệt ngoài repo và không tính vào kết quả.

Ngày 06/12/2026, chụp Chrome DevTools Console khi mở lại trích đoạn nguyên văn của `all.log` từ lần chạy toàn bộ. Ảnh cho thấy `X-Student-Id`, địa chỉ `127.0.0.1:3000` và phản hồi HTTP 200 của hai request thuộc `TC-LOGIN-001`. Ảnh gốc chứa MSSV được đính kèm tại [bằng chứng console](../evidence/header/newman-console.private.jpg). [Newman HTML của lần chạy](newman/all.html)

## Chạy lại

1. Sao chép `server.js`, `database.js`, `package.json` và `package-lock.json` từ thư mục `backend` vào một thư mục thử nghiệm mới. Chạy `npm ci` ở bản sao, khởi động server trên `127.0.0.1:3000` và đợi tạo xong SQLite. Dữ liệu backend có thể được tạo lại khi khởi động. Để lặp lần chạy này, dùng một DB mới cho mỗi lượt đầy đủ bốn run.
2. Thêm hai hàng vào bảng `products` của SQLite thử nghiệm. Dùng tên `HW06 fixture P1` và `HW06 fixture P2`, giá lần lượt `100000` và `50000`, cùng `category_id=1`. Ghi lại ID được cấp. Sao chép environment mẫu ra ngoài repo, điền hai ID, `studentId`, thông tin Admin thử nghiệm và `runMode=attributable-local`.
3. Từ `hw06-work`, chạy `python postman/build_collection.py` nếu cần tái tạo collection. Dùng một thư mục công cụ riêng có `newman@6.2.3` và `newman-reporter-htmlextra@1.23.1`. Đặt đường dẫn đến Newman CLI vào `$newman`, environment riêng vào `$privateEnvironment` và thư mục bằng chứng riêng đã tạo vào `$runDir`. Giữ tệp raw trong thư mục riêng vì có dữ liệu phiên và MSSV.

```powershell
Copy-Item -LiteralPath $privateEnvironment -Destination "$runDir/private-environment.json"
foreach ($run in 'API-A', 'API-B', 'API-C', 'all') {
    $argsForRun = @(
        'run', 'postman/eshop.postman_collection.json', '-e', "$runDir/private-environment.json",
        '-r', 'cli,json,htmlextra', '--reporter-json-export', "$runDir/$run.raw.json",
        '--reporter-htmlextra-export', "$runDir/$run.html",
        '--reporter-htmlextra-skipSensitiveData',
        '--reporter-htmlextra-title', "HW06 $run attributable local run",
        '--timeout-request', '5000', '--timeout-script', '35000'
    )
    if ($run -ne 'all') { $argsForRun += @('--folder', $run) }
    & $newman @argsForRun *> "$runDir/$run.log"
    $LASTEXITCODE | Set-Content "$runDir/$run.exit"
}
python postman/summarize_newman.py $runDir "$runDir/results.json"
```

4. Đối chiếu host, header và số liệu trong `results.json`. HTML trong repo là output đã kiểm tra trước khi lưu. Dùng tên ID trong cột bằng chứng của Excel để tra chi tiết trong HTML hoặc JSON.
