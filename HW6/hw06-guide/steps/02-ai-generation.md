# Step 02 – Sinh test case bằng AI cho từng API

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 02](../prompts/02-ai-generation.md)

**Mục tiêu.** Đạt mục tiêu ≥35 test case AI sinh/API và giữ khả năng truy vết từng lượt áp dụng kỹ thuật.

**Phụ thuộc.** Step 01. Dùng `hw06-work/scope.md`, API spec, README FR/SEC và bài giảng.

## Thực hiện

1. Tách chuỗi lượt theo từng API. Đưa API spec và FR/SEC liên quan vào ngữ cảnh. Lượt đầu xác định contract, tham số, preconditions, response và điểm đặc tả chưa đủ. Agent tự đối chiếu nguồn và tiếp tục với phần có oracle rõ. [Quy tắc chạy](../prompts/00-run-all.md).
2. Lượt **domain partitions** liệt kê mọi tham số áp dụng trong path, query, body và header. Phân lớp hợp lệ/không hợp lệ và chọn giá trị biên theo quy tắc đã học. Mỗi case ghi lớp hoặc biên mà nó đại diện.
3. Lượt **state transitions** lập bảng trạng thái trước, sự kiện, trạng thái mong đợi và chuyển bị từ chối. Với FR-10, bao phủ `pending → confirmed → shipping → delivered`, nhánh hủy từ `pending` hoặc `confirmed`, quy tắc User bị từ chối tự hủy ở `shipping` và hai trạng thái kết thúc `delivered`, `canceled`. Đối chiếu cả sơ đồ lẫn mô tả bằng lời trước khi kết luận về thao tác Admin ở `shipping`. Với API khác, xác định trạng thái có căn cứ hoặc ghi lý do không áp dụng.
4. Lượt **security** đối chiếu SEC-01–SEC-07 và các nhóm rủi ro đề nêu. Ghi control mong đợi và cách kiểm tra phòng thủ phù hợp cho việc lưu mật khẩu (SEC-01), yêu cầu JWT và role (SEC-02–03), escape dữ liệu khi hiển thị (SEC-04), parameterized queries (SEC-05), danh sách trường được cập nhật ở profile (SEC-06), định dạng và vòng đời OTP (SEC-07). Đối chiếu cả quy tắc sở hữu tài nguyên trong FR áp dụng. Với yêu cầu tầng lưu trữ hoặc giao diện, ghi nguồn kiểm chứng tương ứng khi response API chưa đủ để kết luận.
5. Lượt **schema validation** xác định shape, kiểu, trường bắt buộc và quy tắc extra fields theo contract. Soát response thành công và lỗi theo nội dung spec thực có. Đưa điểm mơ hồ vào danh sách cần audit.
6. Đối chiếu ma trận coverage, loại case trùng về hành vi khỏi số đếm và bổ sung lượt AI khi còn lỗ hổng. Giữ bản thô theo lượt trước khi sinh viên sửa. Dùng ID, mục tiêu, kỹ thuật, FR/SEC, precondition, dữ liệu, thao tác, expected và nguồn oracle để chuẩn bị bàn giao.

## Kết quả mong đợi

Cho mỗi API, có mục lục case `hw06-work/cases/AI-<A|B|C>-generated.md`, ma trận `AI-<A|B|C>-coverage.md` và một tệp Markdown cho mỗi ID `TC-[MODULE]-[NNN]`. Ghi ID nguồn AI trong từng tệp để đối chiếu JSON gốc, ma trận và audit. Giữ log tại `hw06-work/audit/interactions/` và commit generate riêng. [Mẫu test case](../../hw06-work/cases/test-case-template.md).

## Checklist

- [ ] Có log nhiều lượt theo kỹ thuật và dấu vết tự kiểm tra trước khi chuyển lượt.
- [ ] Đối chiếu mục tiêu ≥35 case phân biệt/API.
- [ ] Bao phủ bốn nhóm kỹ thuật, mọi tham số, FR-10 và SEC liên quan có dấu vết.
- [ ] Giữ bản gốc AI và truy được ID case đến tương tác.
