# Bảng làm việc cho Step 03

Bản hỗ trợ do AI chuẩn bị. Đề §6.2–3 yêu cầu sinh viên tự rà từng case AI và tự viết ít nhất 5 case mới cho mỗi API, kèm lý do AI bỏ sót. [Đề HW06](<../../2026.HW06.API Testing_En.pdf>) · [Workbook Step 03](../cases/test-cases.xlsx)

## Audit chính thức

Trong sheet `Cases`, đối chiếu từng dòng với tệp TC gốc và oracle. Nhập verdict vào cột **O**, lý do vào **P** và bản sửa vào **Q** khi chọn `INVALID` hoặc `INCOMPLETE`. Dùng mã TC hoặc ID nguồn để nối quyết định với đúng case.

| Verdict | Câu hỏi khi rà |
| --- | --- |
| `VALID` | Case có oracle rõ, fixture dựng được và kết quả mong đợi có thể đo? |
| `INVALID` | Case có áp sai oracle, kiểm sai endpoint hoặc đo nhầm yêu cầu? Sau khi xác định lỗi, ghi kết quả hoặc phạm vi đã sửa. |
| `INCOMPLETE` | Case có đúng hướng nhưng thiếu dữ liệu, bước, điều kiện hoặc cách quan sát? Ghi chính xác phần cần thêm. |

Các cụm cần ưu tiên vẫn nằm trong audit từng API. Thứ tự ưu tiên giúp bắt đầu rà các điểm dễ ảnh hưởng suite. Mỗi case AI vẫn cần một quyết định riêng.

| API | ID nguồn cần chú ý | Điểm cần quyết định |
| --- | --- | --- |
| [A](AI-A-review.md) | A-011, A-022, A-024, A-029, A-032, A-033, A-034 | Dựng dữ liệu khác mật khẩu thật, đo cửa sổ khóa, xác nhận U đã khóa và xác định cách đọc định danh. A-032 cần fixture JWT hết hạn có thật. |
| [B](AI-B-review.md) | B-004–B-018, B-031, B-034, B-035 | Xác minh giỏ và nguồn đọc địa chỉ. Chấm tổng lưu từ giỏ theo FR-08. Ghi lỗi máy chủ riêng với từ chối dữ liệu. B-035 cần xem xét như hậu kiểm lịch sử, vì §4.3 chưa nêu schema response checkout. |
| [C](AI-C-review.md) | C-006–C-011, C-019, C-021, C-022, C-033, C-036, C-037 | Tìm dòng phát sinh qua delta ID, đọc lại chi tiết sản phẩm, xác minh fixture JWT hết hạn và nơi quan sát báo cáo nhập. |

## Câu hỏi tìm case tự viết

Các dòng dưới đây là gợi ý rà khoảng trống, chưa phải test case. Với mỗi hướng bạn chọn, tự xác định fixture, dữ liệu, bước, kỳ vọng và căn cứ. So với bộ AI gốc theo hành vi và kết quả mong đợi. Ghi rõ bạn tự thiết kế phần nào và dùng hỗ trợ AI ở đâu nếu có.

| API | Hướng tự thiết kế | Đối chiếu trước khi chọn |
| --- | --- | --- |
| A | Có thể quan sát bộ đếm của fixture tăng đúng một sau **từng** lần sai bằng bằng chứng chỉ đọc nào? | A-019–A-021 suy ra ngưỡng qua hành vi HTTP. FR-02 còn quy định mỗi lần sai tăng một đơn vị. |
| A | Nếu các lần sai đều thuộc một email xác nhận chưa đăng ký, cần kiểm tra gì để phân biệt tác động tới tài khoản thật? | A-002 thử một lần với email chưa đăng ký. A-028 so hai tài khoản đã đăng ký. |
| A | Một lần đăng nhập đúng từ client thứ hai có cắt chuỗi sai bắt đầu từ client thứ nhất không? | A-025 kiểm tra tính liên tiếp. A-027 kiểm tra chia sẻ trạng thái khóa qua hai client. Rà để tránh trùng mục tiêu. |
| A | Làm sao đối chiếu quyền vai trò mà hai JWT được cấp cho Admin và user thường thực sự có? | A-033 xác minh hồ sơ của hai tài khoản. FR-12 quy định quyền Admin trên route tương ứng. |
| A | Một lần đăng nhập sai trong client đang giữ phiên hợp lệ có tạo JWT mới từ thông tin sai không? | A-003 thử sai mật khẩu. A-030–A-031 kiểm tra header ở endpoint hồ sơ. Chỉ đối chiếu việc cấp token mới. |
| B | Sau khi UI đọc tổng giỏ cũ rồi số lượng thay đổi trước checkout, tổng nào được lưu? | B-004 dùng hai lần thêm. B-007–B-018 gửi nhiều dạng tổng do client cung cấp. Tách riêng việc giỏ thay đổi giữa hai thời điểm. |
| B | Hai tài khoản cùng đặt một sản phẩm với số lượng khác nhau. Bằng chứng nào chứng minh tổng được tính riêng cho cả hai đơn? | B-022 kiểm tra cách ly khi U đặt hàng. B-033 đọc lịch sử của hai tài khoản sau một lần checkout. |
| B | Hai giỏ có cùng các dòng nhưng thứ tự thêm ngược nhau. Kết quả tổng có nhất quán không? | B-003 kiểm tra phép cộng trên một giỏ nhiều dòng. Một cặp giỏ cho phép kiểm tra bất biến theo thứ tự. |
| B | Nếu fixture thử nghiệm có cơ chế tạo lỗi ghi đơn có kiểm soát, có thể đối chiếu giỏ và đơn sau lỗi thế nào? | B-025 thử từ chối xác thực rồi thử lại. FR-08 chỉ yêu cầu xóa giỏ sau khi thành công. Chọn hướng này khi dựng được fixture phù hợp. |
| B | Hai đơn liên tiếp của U có địa chỉ khác nhau. Cách nào đối chiếu địa chỉ theo từng ID sau checkout lần hai? | B-005–B-006 dùng một địa chỉ mỗi ca. B-021 kiểm tra hai tổng và ID, chưa nhắm địa chỉ của hai đơn. |
| C | Nếu một phần tử trong products là mảng lồng, oracle nào phân biệt nó với một dòng sản phẩm hợp lệ? | C-007 dùng null và C-008 dùng chuỗi. §6.3 đưa ví dụ phần tử object. |
| C | Nếu price là object chứa một giá trị dương, kiểm tra thế nào để chỉ kết luận về yêu cầu đầu vào số dương? | C-016–C-017 và C-020 dùng chuỗi, boolean và mảng. Đối chiếu FR-16 trước khi đặt kỳ vọng. |
| C | Có thể kiểm tra cách nhập và đọc lại tên sản phẩm tiếng Việt có dấu bằng trường và nguồn nào? | C-019 kiểm tra dấu phẩy trong description. Hai kiểm tra tập trung vào hai trường dữ liệu khác nhau. |
| C | Sau một lô hợp lệ đã lưu, lô thứ hai lỗi có làm mất dữ liệu lô trước không? | C-028 kiểm tra sản phẩm đã có. C-029 kiểm tra thứ tự lỗi rồi sửa. Rà để phân biệt rõ hai lô nhập kế tiếp. |
| C | Sau khi Admin nhập một lô hợp lệ, khách có thể tìm đúng sản phẩm mới khi xem catalog không? | C-023 xác minh dữ liệu của lô hợp lệ. C-034 kiểm tra user thường bị từ chối khi nhập. Trọng tâm ở đây là quyền xem catalog theo FR-05 sau nhập. |

Khi có case do bạn tự viết, lưu theo [mẫu Markdown](../cases/test-case-template.md), ghi liên kết tệp và lý do AI bỏ sót vào hồ sơ [API-A](../cases/AI-A-human-extension.md), [API-B](../cases/AI-B-human-extension.md) hoặc [API-C](../cases/AI-C-human-extension.md). Sau đó cập nhật dòng tương ứng trong sheet `Case sinh viên`.
