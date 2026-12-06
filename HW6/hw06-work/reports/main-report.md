# Báo cáo kiểm thử API · HW06

**Họ tên:** Võ Hoàng Danh  
**MSSV:** 23120117  
**Ngày chạy:** 06/12/2026  
**SUT:** EShop backend, `127.0.0.1:3000`, bản sao SQLite thử nghiệm riêng.

## 1. Phạm vi và nguồn

Ba API được chọn từ ba Pool: F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`. [Scope_API.md](../../Scope_API.md) ghi actor, hợp đồng, oracle, điểm chưa rõ và request hỗ trợ. Nguồn nghiệp vụ là `README.md` FR-01, FR-07, FR-12, FR-17, SEC-01–07; method/body/response từ `api_specification.md`. Skill `.agents/skills/API_skills.md` quy định cách sinh theo kỹ thuật và định dạng từng case.

## 2. Sinh case, audit và mở rộng

AI tạo 43 case F01, 39 case F07 và 47 case F17. Mỗi case có file Markdown riêng theo cùng bố cục: thông tin, tiền điều kiện, dữ liệu, bước, kết quả mong đợi và trạng thái. Chỉ case của API trọng tâm được tính vào mốc ≥35; request đăng nhập/đọc/cleanup là fixture. [Ma trận coverage F01](../cases/AI-A-coverage.md), [F07](../cases/AI-B-coverage.md), [F17](../cases/AI-C-coverage.md) chỉ ra domain, state, security và schema.

AI đã gắn nhãn rà sơ bộ cho từng case trong `audit/AI-A-review.md`, `AI-B-review.md`, `AI-C-review.md`. Đây chưa phải audit cuối của sinh viên; ba mẫu CSV trong `cases/human-review/` để sinh viên quyết định VALID/INVALID/INCOMPLETE, lý do và sửa. AI còn [đề xuất 15 case](../cases/AI-supplement.md), năm case mỗi API. Chúng chưa được ghi là case do sinh viên tự bổ sung và chưa chạy. Sinh viên cần chọn, chỉnh hoặc viết lại, rồi giải thích vì sao case đó bị bỏ sót.

## 3. Thực thi và kết quả

Collection Postman gồm 129 request chính, ba folder theo API. Pre-request script tạo fixture/lấy JWT/gắn `X-Student-Id`; test script kiểm phản hồi. Newman chạy 06/12/2026 trên bản sao SUT tại `127.0.0.1:3000`. [Báo cáo thực thi](execution.md) và [HTML Newman đã ẩn JWT](newman/all.html) lưu chứng cứ. JSON gốc được giữ riêng; tóm tắt công khai xác nhận 611/611 request, kể cả request phụ, mang đúng MSSV 23120117. Hai token hết hạn thật được tạo từ khóa của bản SUT thử trong environment riêng, không đưa vào Git.

| API | Case | Pass | Fail | Observed | Blocked |
| --- | ---: | ---: | ---: | ---: | ---: |
| F01 | 43 | 11 | 19 | 13 | 0 |
| F07 | 39 | 8 | 3 | 28 | 0 |
| F17 | 47 | 10 | 22 | 15 | 0 |
| **Tổng** | **129** | **29** | **44** | **56** | **0** |

`Observed` chỉ xác nhận request đã chạy; nhiều case cần thêm chuỗi thao tác, kiểm DB hoặc oracle chính thức. Hai case JWT hết hạn đã Pass sau khi bổ sung fixture thật. Không tính `Observed` là Pass.

## 4. Phát hiện lỗi

[Báo cáo lỗi](bugs.md) gom 44 assertion fail thành sáu nhóm: đăng ký nhận dữ liệu không hợp lệ; email trùng; giỏ tạo dòng trùng; sai Authorization scheme vẫn được chấp nhận; user thường tạo coupon Admin; coupon thiếu/sai miền vẫn được tạo. Đã đối chiếu yêu cầu và mã nguồn. Sáu GitHub Issues [#261](https://github.com/Taylor3691/eshop-sut/issues/261)–[#266](https://github.com/Taylor3691/eshop-sut/issues/266) đã có ảnh Postman cho từng biến thể được tái hiện. Các biến thể khác cần hậu điều kiện riêng trước khi kết luận.

## 5. Công cụ, generator và CI/CD

Đã dùng Postman workspace, collection, environment, variables, pre-request scripts, test scripts, Console và Newman HTML/JSON reporter. Chưa dùng monitor hoặc mock server. [Sơ đồ Mermaid bản thảo](../generator/diagram-draft.md) và [pseudocode](../generator/pseudocode.md) mô tả thiết kế generator; sơ đồ cuối phải do sinh viên tự thiết kế và vẽ. [CI/CD report](ci-cd.md) ghi cấu hình và một run đỏ thật; run xanh cùng ảnh CI chưa có. Vì full suite hiện có 44 fail, không thể trung thực ghi run “tất cả case passed” khi chưa sửa SUT.

## 6. AI Audit và nhận xét

[AI Audit Report hiện có](../audit/AI-audit-report.md) ghi prompt người dùng trong chat và các tệp AI tạo, đồng thời chỉ ra phần lịch sử cần xuất bổ sung để đủ nhật ký từng tương tác. [AI Critique](ai-critique-draft.md) là **bản nháp AI** để sinh viên viết lại bằng nhận xét cá nhân trước khi nộp.

## 7. Việc còn lại để nộp

Sinh viên cần xác nhận bộ ba API không trùng thành viên nhóm; audit từng case và chỉnh case thiếu; tự quyết định/sửa tối thiểu năm case mỗi API; tự vẽ sơ đồ; xác nhận AI Critique và nhật ký AI. Phần thực thi cần hoàn thiện oracle của các case `Observed`, xác minh thêm các biến thể lỗi và tạo run xanh thật cùng ảnh CI; cập nhật commit log, rồi xuất ZIP khi nội dung cuối được chốt. [Checklist](../checklist.md) theo dõi từng mục.
