# S03 - Thiết kế ca web và chuẩn bị AI Audit

Ngày thực hiện 12/12/2026. Baseline SUT `aff1bb8f7638e7925c808c69affa2fbef0ecd0e3`, nguồn HW02 `235938f9a84430adbd320e8f86f6515974e796ee`. Đã dùng N1 §§5–6, 8–9 và 11–12, N2, báo cáo Domain/BVA cùng hồ sơ ca gốc ở HW02. Dùng yêu cầu trong README SUT ở baseline làm oracle. Kết quả cũ HW02 và source UI dùng để đánh giá đường đi và rủi ro thực thi.

S01 đã chốt ba FR. [Kết quả nghiệm thu S02](s02-environment.md#rà-soát-nghiệm-thu-s02) ghi các đường đã thử và bằng chứng sinh viên tự chạy smoke, mở report và xác nhận dữ liệu demo. Hồ sơ này ghi lại quyết định thiết kế trước khi triển khai spec.

## Thiết kế và trạng thái

Đi từ yêu cầu sang phân vùng tương đương, BVA, bảng quyết định hoặc chuyển trạng thái. Từ mỗi mục tiêu, giữ một ID web, đối chiếu hồ sơ HW02, ghi oracle độc lập, điều kiện đầu và dấu hiệu đã tới hành vi đích. Mỗi bản ghi JSON có `rules`, `sourceIds`, `adaptation`, `fixture`, `input`, `expected` và `reach`. `fixtureProfiles` mô tả cách dựng dữ liệu dùng lại. Với `sourceIds` rỗng, `adaptation` giải thích vì sao bổ sung ca mới. Các record là dữ liệu thiết kế để suite các bước sau có thể dùng trực tiếp.

| FR | Ca chính | Khả thi dự kiến trong nhóm chính | Ca dự phòng hoặc hoãn | Bằng chứng dùng để đánh giá |
| --- | ---: | ---: | --- | --- |
| FR-03 | 15 | 12 `projected`, 3 `blocked` | 1 dự phòng, 9 hoãn | S02 đã tới điểm vào và form bước 2. Sinh viên xác nhận A15–A17 dừng ở kiểm tra mật khẩu mới. A23–A25 có mục tiêu UI riêng và chờ sinh viên duyệt sau rà soát. [JSON FR-03](../../automation/data/fr-03.json) |
| FR-09 | 15 | 12 `projected`, 3 `conditional` | 1 dự phòng | S02 đã gửi đúng mã và tổng ở hai biên, ghi lượt dùng 0→1 tại 600.000 ₫. Fixture mã inactive, VIP100 có lịch sử và chuỗi đơn của B15 cần thử riêng. [JSON FR-09](../../automation/data/fr-09.json) |
| FR-14 | 12 | 12 `projected` | 2 dự phòng | S02 đã tải bảng 0/1/3. Khả thi của các ca Thêm/Xóa dựa trên control của Web Admin ở baseline và hồ sơ HW02. Chưa chạy hai nhóm thao tác trong S03. [JSON FR-14](../../automation/data/fr-14.json) |

- `primary` là ca được chọn để chuẩn bị triển khai. `reserve` là ca dự phòng có mục tiêu riêng, dùng sau khi rà trùng. `deferred` là ca giữ oracle và truy vết nhưng chờ điều kiện trước khi đưa vào tập chính.
- `projected` là có đường đi dự kiến tới điểm kiểm từ bằng chứng kỹ thuật hoặc đọc source UI. `conditional` cần thêm fixture hay tín hiệu quy kết. `blocked` có trở ngại cụ thể đã nhận diện. Các nhãn mô tả mức khả thi trong thiết kế. Kết quả kiểm thủ công A15–A17 được ghi bên dưới, chưa có lượt chạy suite nghiệp vụ.
- Một công thức, điều kiện hoặc biên được đối chiếu với giá trị thực từ UI. Khi SUT sai ở chính mục tiêu, giữ oracle và ghi Fail sau khi chạy. Khi lỗi xảy ra trước mục tiêu, liên kết nguyên nhân và ghi Blocked, đồng thời giữ kết quả thô trong reporter. Cùng một ca trên ba browser vẫn dùng một ID.

## Oracle, fixture và assertion

| FR | Trạng thái hoặc điều hướng | Dữ liệu hiển thị hoặc ràng buộc | Hậu điều kiện |
| --- | --- | --- | --- |
| FR-03 | Kiểm form, bước hiện tại, form lỗi và đường dẫn đăng nhập khi có điều hướng. | Kiểm dạng 6 chữ số, `type`, `valueMissing` hoặc `typeMismatch` của đúng trường. Kiểm chỉ báo tương ứng hai bước theo ngữ nghĩa. | Kiểm trạng thái tài khoản qua đăng nhập trong context mới khi ca đổi mật khẩu đi tới đích. Với validation của một trường, đối chiếu submit và validity của riêng trường đó. |
| FR-09 | Kiểm trạng thái chấp nhận hoặc từ chối, thông báo nguyên nhân và cửa vào checkout cho khách. | Kiểm mã, tổng giỏ và tiền giảm/thành tiền từ UI. B01 có 500.000 → 50.000 giảm → 450.000 ₫, B02 có 600.000 → 50.000 giảm → 550.000 ₫. | Kiểm tổng chưa giảm hoặc số lượt dùng sau checkout; với B15, lưu đủ bằng chứng 0→1→2 trước hành vi chính. |
| FR-14 | Kiểm tab/bảng đã tải và form hoặc thao tác tại đúng dòng ở Web Admin. | Kiểm số dòng và cặp ID/tên. Kiểm nguyên chuỗi Unicode, tên rỗng và hai biên tên dài 1/2 ký tự. | Kiểm dòng còn hoặc mất sau tải lại, kiểm các dòng đối chứng theo ID. |

- **FR-03.** Dùng tài khoản demo riêng cho ca đổi mật khẩu, lấy mã tương ứng từ UI khi chạy, tránh lưu giá trị OTP hoặc credential vào báo cáo công khai. Cơ chế quan sát `requestSent` dành cho phân biệt chặn tại trình duyệt với lỗi trả về từ SUT. Chỉ báo không bắt buộc khớp nguyên văn ví dụ README. Không hạ độ dài OTP hoặc bỏ oracle xác nhận để vượt qua baseline.
- **FR-09.** Một sản phẩm fixture cho một tổng cần kiểm. Xác nhận tổng hiển thị và tổng gửi thực qua luồng giỏ → checkout, không dùng ô tổng để biến ca ngưỡng thành ca sửa tổng. Ca ở dưới ngưỡng kiểm mức giảm vắng mặt và tổng chưa đổi. Ca B05 chỉ kiểm chấp nhận, giữ mở cách làm tròn phần lẻ. Dùng ngày seed xa mốc hết hạn, chưa kết luận quy tắc múi giờ. Khách B12 đo cổng đăng nhập của đường UI thông thường. Tách tài khoản/lượt dùng giữa ca và kiểm seed từng lượt.
- **FR-14.** Dùng Admin và fixture không có sản phẩm liên kết cho ca xóa. Với số dòng 0, đợi tải hoàn tất trước khi assert. So tập ID/tên, tránh phụ thuộc thứ tự trừ khi thứ tự chỉ dùng chọn đúng dòng đích đã ghi nhận. Dọn hoặc khôi phục fixture trong worktree riêng. Ca dài 1/2 ký tự dùng dữ liệu nguồn nguyên dạng `A` và `TB`.

## Truy vết chuyển đổi và giới hạn

Các liên kết `sourceIds` trong JSON trỏ đến ca gốc dưới `tests/test-cases/` tại ref HW02. Ưu tiên dữ liệu trong hồ sơ từng ca khi báo cáo tổng hợp ghi ví dụ khác. Duyệt cả báo cáo Domain/BVA trong `reports/test-results/FR-03/`, `FR-09/`, `FR-14/` để so lịch sử và nhận diện trùng lặp.

| Nhóm nguồn | Quyết định |
| --- | --- |
| FR-03 chuyển bước, điều hướng, BVA mật khẩu và OTP | Gộp `TC-BVA-TRANS-003` vào A04, `TC-BVA-TRANS-001` vào A05, gộp BVA tương ứng vào A06–A12 và A15–A16. A19 quan sát ô xác nhận, A20–A21 kiểm validation rỗng theo từng trường. Chọn A23 kiểm che mật khẩu. A24 bổ sung chỉ dẫn bắt buộc, A25 dùng dữ liệu yếu từ `TC-FORGOT-007` để kiểm vị trí thông báo theo FR-22. |
| FR-03 xác nhận, mã hợp lệ và quy tắc liên kết | A06, A07 và A13 giữ oracle nhưng bị chặn ở điều kiện đầu theo source UI hiện tại. `TC-BVA-OTP-002`, `TC-BVA-MATCH-001` và các biến thể thành phần hợp lệ gắn vào nhóm reset hợp lệ, tránh đếm thêm cùng luồng khi chưa đến được hành vi. `TC-FORGOT-018`, `TC-BVA-ASSOC-001/002` để ngoài tập chính, chưa đủ bằng chứng thực thi cô lập theo UI và oracle bước 2. Ca mobile nằm ngoài phạm vi đề. |
| FR-09 chuyển API sang checkout UI và gộp trùng | B01/B02 gộp nhóm công thức từ `TC-COUPON-014/015`. B03–B08 giữ sáu giá trị ngưỡng khác nhau. B10 gộp trạng thái inactive, B11 gộp kỹ thuật thời hạn xa mốc. B13–B15 tách ba trạng thái lượt dùng, B15 gộp chu kỳ VIP100 và ghi lượt sau thanh toán. B16 chỉ giữ giá trị rỗng theo nguồn, làm ca dự phòng. |
| FR-09 chưa dùng | `TC-COUPON-012` chờ oracle chuẩn hóa. `TC-COUPON-016`, `TC-BVA-COUPON-015/016` cần xác nhận phạm vi tổng sát 0 ₫ và fixture riêng. `TC-COUPON-018` chờ oracle khi giỏ thay đổi, `TC-COUPON-019` trùng mục tiêu các nhánh đơn nếu chỉ kiểm từ chối. `TC-COUPON-020` kiểm API Checkout trực tiếp, để ngoài tập web. Các trạng thái số lượt lớn hơn giới hạn của `TC-BVA-COUPON-009/012` là dữ liệu bất thường chưa cần dùng. |
| FR-14 chuyển API sang Web Admin và biến thể mới | C-FR14-01 đến 07 chuyển kết quả API thành dòng bảng và thao tác thật. C-FR14-08 gộp biên tên rỗng giữa Domain/BVA. C-FR14-09 chuyển xóa không có sản phẩm sang UI. C-FR14-10, 11, 12 bổ sung các bất biến khác nhau: giữ dòng đối chứng, chuyển 1→0 và chuyển 0→1. C-FR14-13/14 là ca dự phòng. |
| FR-14 chưa dùng | `TC-CAT-006/009/020`, `TC-BVA-CAT-004/005/016` đang chờ oracle về khoảng trắng, trùng tên hoặc phụ thuộc sản phẩm. `TC-CAT-007/008/010/011/012/015–018/021–023` và các biến thể BVA của Sửa hoặc ID truyền thẳng không chuyển thành hành vi UI được chọn. Scope đã xác nhận gồm Thêm/Xem/Xóa và tên bắt buộc. |

## Xác minh thủ công FR-03

Ngày 12/12/2026, sinh viên chạy A15–A17 trên Chrome `158.0.8127.108`. Cả ba ca vào bước 2 và ô OTP giữ nguyên các giá trị mẫu đã nhập. Khi submit, form báo **“Mật khẩu quá yếu!”** và trình duyệt chưa gửi request đặt lại. Code baseline có kiểm tra mật khẩu trước thao tác gửi request, phù hợp với quan sát. Sinh viên ghi nhận mật khẩu ban đầu vẫn đăng nhập được trong phiên ẩn danh mới ở cả ba ca. [Biên bản của sinh viên](../../reports/local/s03/fr-03-a15-a17-20261212.md)

Kết quả **Blocked** áp dụng cho mục tiêu kiểm định dạng OTP của từng ca vì chưa tới xử lý OTP. Cùng lượt kiểm, sinh viên thấy ô mang nhãn **Mã OTP (4 số)** và form thiếu ô **Xác nhận mật khẩu mới**. Đây là quan sát riêng về form, còn oracle OTP sáu chữ số và xác nhận mật khẩu giữ theo README. Sinh viên dùng chung một tài khoản demo và đăng nhập rồi đăng xuất trước mỗi ca. Biên bản công việc chỉ liên kết bản đã lược bỏ mật khẩu và OTP hệ thống.

## Nghiệm thu và việc còn mở

- Đã kiểm JSON, ID duy nhất, đối chiếu đường dẫn/ID HW02, tham chiếu rule, fixture và số lượng bằng kiểm tra tĩnh. Các phép tính tiền, hai biên coupon và độ dài mẫu mật khẩu được đối chiếu độc lập. Các lỗi coupon ở ngưỡng trong S02 được dẫn từ bằng chứng gốc. [Kết quả kiểm tra tĩnh ban đầu](../../reports/local/s03/design-verification.json)
- Sau rà soát, mỗi FR có 12 ca chính dự kiến khả thi. FR-03 dùng thêm A23–A25 để bù số mục tiêu UI có thể kiểm. Q04 còn mở cho OTP và reset bị chặn. Khi đã có suite, nếu số ca thực sự tới đích dưới ngưỡng, sinh viên xin TA hướng dẫn cách xử lý giới hạn baseline.
- Lúc 15:42 ngày 12/12/2026 (UTC+07:00), sinh viên phản hồi về kết quả S03 “tôi xác nhận mọi thứ đều đã ổn”. Đã ghi nhận xác nhận chung về thiết kế. Checkpoint tự chạy S02 đã đạt qua lượt Chromium lúc 15:48. [Bản ghi xác nhận](../../reports/local/ai-audit/transcript-s03-confirmation.json) · [Bằng chứng S02](s02-environment.md#rà-soát-nghiệm-thu-s02)
- Q02 đã chốt phạm vi FR-14, các oracle chưa rõ về khoảng trắng, trùng tên và phụ thuộc vẫn để riêng. Q03 còn fixture lịch sử VIP100, inactive, mốc hết hạn và làm tròn. Phần lập suite thuộc S04–S06.

## Rà soát nghiệm thu S03

Đối chiếu đề HW04 §§5–6, 8–9, 11–12, mẫu AI-02, README tại baseline `aff1bb8f`, tệp ca HW02 tại `235938f9`, report S02 và biên bản sinh viên tự chạy A15–A17. Review dùng trực tiếp JSON và source UI để kiểm khả năng tới mục tiêu. [Kết quả kiểm tra bản sửa](../../reports/local/s03/design-review-verification.json)

| Hạng mục | Kết quả rà soát |
| --- | --- |
| Phạm vi và ngưỡng thiết kế | Giữ ba FR đã xác nhận. Đã đối chiếu 55 ID và 42 ca chính, trong đó mỗi FR có 12 ca chính `projected`. A23 đo che giá trị ở ô mật khẩu mới. A24 đo dấu `*` cạnh nhãn email, riêng với hành vi chặn submit của A18. A25 đo vị trí lỗi trên form, riêng với biên độ dài của A08. Ngưỡng 12 ca **đã thực thi** mỗi FR vẫn phải được đối chiếu sau khi có suite. |
| Oracle và quy kết | A15–A17 giữ Blocked do lỗi xuất hiện trước khi OTP được xét. A25 có thể đo vị trí khi form đã phát phản hồi kiểm tra mật khẩu. Nếu lỗi chỉ hiện dưới dạng dialog, đó là sai lệch tại mục tiêu A25. Chỉ báo A05 nên ghi bằng chứng từng bước trước khi tổng hợp kết quả, để lỗi ở chỉ báo bước 1 vẫn cho phép kiểm chỉ báo bước 2 khi form chuyển được. |
| Dữ liệu và assertion | Ba JSON giữ cùng cấu trúc truy vết, điều kiện đầu, input, expected và tín hiệu tới đích. B09/B10 dùng trạng thái mã đầu để phân biệt hai nhánh, vì SUT có thể dùng chung một thông báo. B12 đo cửa vào checkout qua UI, `referenceCode` ghi mã tham chiếu cho giỏ. C-FR14-10 xác minh đích ở dòng giữa và chọn nút theo ID. |
| Khả năng lặp lại | FR-09 ghi rõ cặp người dùng/mã và xác nhận số lượt xong trước đơn kế tiếp. B10/B14/B15 vẫn cần thử fixture. FR-14 chờ tải và cập nhật bảng trước khi đo, so ID/tên sau tải lại. Dữ liệu `expected` của các ca cũ được giữ nguyên. |
| Bằng chứng và review con người | Report S02 và biên bản A15–A17 là bằng chứng cũ được đối chiếu lại. Vòng này kiểm tĩnh, chưa phát sinh Pass/Fail của A23–A25 hoặc report nghiệp vụ mới. Sinh viên cần duyệt cụ thể bản sửa, ghi Verdict, Reasoning và Student Fix theo mẫu AI-02. |

C01–C03 đã cập nhật phạm vi để các nhóm điểm vào, cấu trúc form và phản hồi khi submit có thay đổi script độc lập khi triển khai. Các ca mới thuộc thiết kế. S04 chưa bắt đầu và số commit test-script chưa tăng. [Bản ghi AI rà soát](../../reports/local/ai-audit/transcript-s03-review.json)

## AI Audit đang thu thập

N1 §9 quy định câu khai báo **“I use AI tools for the following tasks,”**. S03 dùng Codex để đối chiếu nguồn, xây dựng bảng thiết kế, sinh JSON và kiểm tra tĩnh. Playwright Test và Playwright HTML reporter là công cụ đã dùng ở S02. Đầu vào và đầu ra của phiên S03 được lưu trong repo cục bộ. [Bản ghi tương tác](../../reports/local/ai-audit/transcript-s03.json)

| Artifact | (1) Prompt + Tool | (2) AI Output | (3) Verdict | (4) Reasoning (ISTQB) | (5) Student Fix |
| --- | --- | --- | --- | --- | --- |
| S03-A | Codex, prompt S03 nguyên văn và timestamp trong bản ghi | `fr-03.json` và mục oracle FR-03 tại tài liệu này | Chờ sinh viên | Chờ sinh viên | Chờ sinh viên |
| S03-B | Codex, cùng lượt thực tế | `fr-09.json` và mục oracle FR-09 | Chờ sinh viên | Chờ sinh viên | Chờ sinh viên |
| S03-C | Codex, cùng lượt thực tế | `fr-14.json` và mục oracle FR-14 | Chờ sinh viên | Chờ sinh viên | Chờ sinh viên |
| S03-D | Codex, cùng lượt thực tế | Tài liệu thiết kế, cập nhật lộ trình và ma trận | Chờ sinh viên | Chờ sinh viên | Chờ sinh viên |

Sinh viên điền verdict có căn cứ và bản sửa thật theo N2, rồi tổng hợp cho Appendix A. Khi trích xuất, dùng nội dung file gốc ở Git và prompt nguyên văn, giữ liên kết artifact ⇄ ID. Kiểm tra tĩnh do Codex thực hiện và kiểm tra của sinh viên là hai nguồn bằng chứng riêng.
