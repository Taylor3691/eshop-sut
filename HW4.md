# HW04 – Automation Testing (Kiểm thử tự động)

> **Bản dịch tiếng Việt của tài liệu “2026.HW04.Automation Testing_En.pdf” (8 trang).** Các thuật ngữ tiếng Anh chuyên ngành được giữ lại và giải nghĩa bằng tiếng Việt trong ngoặc. Mã yêu cầu, tên công cụ, câu khai báo bắt buộc, câu lệnh, đường dẫn và quy cách đặt tên tệp được giữ nguyên khi cần dùng chính xác.

## 1. General Information (Thông tin chung)

| Mục | Thông tin |
|---|---|
| **Exercise ID (Mã bài tập)** | HW04-AI |
| **Duration (Thời lượng)** | 10 giờ |
| **Deadline (Hạn nộp)** | Xem tại đường dẫn nộp bài trên Moodle |
| **Form (Hình thức)** | Individual Assignment (Bài tập cá nhân) |
| **Submission (Nơi nộp)** | Moodle (báo cáo) |
| **Lecturers & TAs (Giảng viên và trợ giảng)** | TS. Lam Quang Vu / TS. Tran Duy Hoang / ThS. Tran Thi Bich Hanh / ThS. Truong Phuoc Loc / ThS. Ho Tuan Thanh |
| **Contact (Liên hệ)** | lqvu@fit.hcmus.edu.vn / tdhoang@fit.hcmus.edu.vn / ttbhanh@fit.hcmus.edu.vn / tploc@fit.hcmus.edu.vn / hthanh@fit.hcmus.edu.vn |
| **AI Policy (Chính sách sử dụng AI)** | Open (Cho phép sử dụng AI) — **bắt buộc** có phần khai báo và đính kèm AI Audit Report (Báo cáo kiểm toán/quá trình sử dụng AI) |
| **Required Bloom-AI Level (Mức Bloom-AI yêu cầu)** | G9.1 → G9.6, tùy bài tập (xem CLO Mapping — Bảng ánh xạ chuẩn đầu ra học phần) |

## 2. Guiding Principles (Nguyên tắc định hướng)

Những nguyên tắc này quy định cách bạn được kỳ vọng thực hiện xuyên suốt chuỗi bài tập của học phần. Hãy đọc kỹ trước khi bắt đầu vì bài nộp sẽ được đánh giá dựa trên các nguyên tắc đó.

- **AI-First strategy (Chiến lược ưu tiên sử dụng AI):** Bạn phải áp dụng AI vào các kỹ thuật kiểm thử đã học trên lớp. Tuy nhiên, điều này **không** có nghĩa là chỉ đưa một prompt (câu lệnh/yêu cầu dành cho AI) chung chung như “viết toàn bộ automation scripts (kịch bản kiểm thử tự động) cho tính năng này”. Thay vào đó, bạn phải hướng dẫn AI qua từng bước của kỹ thuật đúng như đã được giảng dạy, xem AI là một trợ lý có kỷ luật thay vì một black box (hộp đen).
- **Human review (Rà soát bởi con người):** Bạn, với tư cách sinh viên, phải kiểm tra cẩn thận mọi kết quả do AI tạo ra. Bạn chịu trách nhiệm hoàn toàn về tính chính xác của các kết quả đó. Bạn phải chỉnh sửa và hoàn thiện khi cần; không được nộp nguyên đầu ra AI mà chưa rà soát.
- **AI Audit Report (Báo cáo kiểm toán/quá trình sử dụng AI):** Toàn bộ quá trình sử dụng AI phải được ghi lại thành một log (nhật ký) đầy đủ. Bạn được khuyến khích xây dựng Agent Skills (các kỹ năng cho tác nhân AI) để tự động thực hiện những hoạt động này cho các bài tập tương tự. Ngay cả khi không sử dụng AI, bạn vẫn phải khai báo rõ điều đó.
- **Documentation (Tài liệu hóa):** Toàn bộ quá trình làm việc phải được ghi lại dưới dạng văn bản, chẳng hạn Markdown.
- **Quality over completion (Ưu tiên chất lượng hơn việc chỉ hoàn thành):** Bài làm không chỉ được chấm dựa trên việc có hoàn thành hay không, mà còn dựa trên số lượng và chất lượng deliverables (các sản phẩm bàn giao), gồm automation scripts (kịch bản kiểm thử tự động), data files (tệp dữ liệu), HTML reports (báo cáo HTML), bug report (báo cáo lỗi), demo video (video trình diễn) và các liên kết tham chiếu.

## 3. Learning Outcomes (Kết quả học tập mong đợi)

Sau khi hoàn thành bài tập này, bạn có thể:

- Sử dụng AI để tạo automation test scripts (kịch bản kiểm thử tự động) cho web frontend (giao diện web phía người dùng) của SUT (System Under Test — hệ thống được kiểm thử), bằng Playwright hoặc Selenium; sau đó rà soát và cải thiện các kịch bản.
- Áp dụng data-driven testing (kiểm thử dựa trên dữ liệu) và assertion patterns (các mẫu/cách thức xác nhận kết quả kiểm thử), đồng thời chạy đầy đủ test suite (bộ kiểm thử) trên nhiều browser (trình duyệt).
- Đánh giá phản biện các phần kiểm thử tự động do AI tạo ra: sửa lỗi, phân tích AI đã làm sai hoặc bỏ sót điều gì, và tạo đầy đủ đầu ra gồm HTML reports (báo cáo HTML) và bug reports (báo cáo lỗi).
- Thể hiện năng lực Bloom-AI ở các mức **G9.2 (Apply — Áp dụng), G9.3 (Analyse — Phân tích) và G9.4 (Collaborate with AI — Hợp tác với AI)**.

## 4. System Under Test – SUT (Hệ thống được kiểm thử)

**SUT:** EShop — một ứng dụng thương mại điện tử mẫu của Việt Nam, được thiết kế để thực hành kiểm thử.

**Repository (Kho mã nguồn):** https://github.com/ttbhanh/eshop-sut

Các tính năng của ứng dụng được chia thành những nhóm (*pools*) sau:

### Pool A — Authentication, Categories, and Products (Xác thực, danh mục và sản phẩm)

- **FR-01:** Account registration (Đăng ký tài khoản).
- **FR-02:** Login and account lockout (Đăng nhập và khóa tài khoản).
- **FR-03:** Forgot password and password reset — two steps (Quên mật khẩu và đặt lại mật khẩu — hai bước).
- **FR-04:** Personal profile management (Quản lý hồ sơ cá nhân).
- **FR-05:** Product listing and search (Danh sách và tìm kiếm sản phẩm).
- **FR-06:** Product detail view (Xem chi tiết sản phẩm).

### Pool B — Shopping Cart and Checkout (Giỏ hàng và thanh toán/đặt hàng)

- **FR-07:** Shopping cart (Giỏ hàng).
- **FR-08:** Checkout (Thanh toán/hoàn tất đặt hàng).
- **FR-09:** Discount coupons (Mã giảm giá).
- **FR-10:** Order state machine (Máy trạng thái của đơn hàng).
- **FR-11:** Order history view — user (Xem lịch sử đơn hàng — người dùng).

### Pool C — Web Admin (Trang quản trị web)

- **FR-12:** Access control (Kiểm soát quyền truy cập).
- **FR-13:** Dashboard (Bảng điều khiển/tổng quan).
- **FR-14:** Category management — CRUD (Quản lý danh mục — tạo, đọc/xem, cập nhật, xóa).
- **FR-15:** Product management — CRUD (Quản lý sản phẩm — tạo, đọc/xem, cập nhật, xóa).
- **FR-16:** Product import from CSV (Nhập dữ liệu sản phẩm từ tệp CSV).
- **FR-17:** Coupon management — CRUD (Quản lý mã giảm giá — tạo, đọc/xem, cập nhật, xóa).
- **FR-18:** Order management — admin (Quản lý đơn hàng — quản trị viên).
- **FR-19:** User management — admin (Quản lý người dùng — quản trị viên).

### Pool D — Mobile App (Ứng dụng di động)

## 5. Feature Selection (Lựa chọn tính năng)

- Thực hiện automation (kiểm thử tự động) cho **cùng ba (3) tính năng web đã chọn trong HW02**: mỗi Pool A, B và C chọn **một** tính năng. Không dùng tính năng thuộc **Pool D (Mobile App — ứng dụng di động)** trong bài này, vì HW04 chỉ tự động hóa phần web frontend (giao diện web phía người dùng).
- Nếu chưa hoàn thành HW02, hãy tự khai báo ba tính năng web thuộc Pools A–C ngay trong báo cáo này và nêu rõ lý do không có HW02.
- Trong mỗi nhóm sinh viên, bảo đảm lựa chọn của bạn không trùng với thành viên khác, tương tự quy định của HW02.

## 6. Requirements (Yêu cầu thực hiện)

Với mỗi task (nhiệm vụ) sau, bạn phải ghi lại quy trình thực hiện trong main report (báo cáo chính) và đính kèm evidence (minh chứng) theo yêu cầu. Trước khi bắt đầu, hãy ôn lại các bài giảng liên quan đến test automation (kiểm thử tự động).

### Task 1 — AI-generated automation scripts (Kịch bản kiểm thử tự động do AI tạo ra)

Theo **AI-First strategy (chiến lược ưu tiên sử dụng AI)**, hãy dùng một công cụ AI để tạo automation scripts (kịch bản kiểm thử tự động), sau đó tự rà soát, sửa lỗi và chịu trách nhiệm hoàn toàn về chúng.

1. **Generate with AI (Tạo bằng AI):** Đối với **mỗi tính năng trong ba tính năng**, hãy hướng dẫn công cụ AI theo từng bước, **không** chỉ dùng một prompt chung chung, để chuyển đổi **ít nhất 12 test cases (ca kiểm thử)** thành automation scripts (kịch bản kiểm thử tự động). 12 ca này có thể gồm bất kỳ sự kết hợp nào của positive cases (ca kiểm thử hợp lệ), negative cases (ca kiểm thử không hợp lệ) và edge cases (ca kiểm thử biên/trường hợp đặc biệt); tất cả đều được tính vào mức tối thiểu.
2. **Make the scripts data-driven (Xây dựng kịch bản dựa trên dữ liệu):** Test data (dữ liệu kiểm thử) phải được lưu trong **tệp `.csv` hoặc `.json` riêng biệt**. Không chấp nhận hardcoded inline arrays or objects (mảng hoặc đối tượng dữ liệu được ghi cứng trực tiếp trong mã kịch bản). Các kịch bản phải sử dụng **ít nhất ba assertion patterns (mẫu/cách thức xác nhận kết quả kiểm thử) khác nhau**.
3. **Run on at least 3 browsers (Chạy trên ít nhất 3 trình duyệt):** Chọn **Chromium / Firefox / WebKit** hoặc **Chrome / Edge / Firefox**. **Mỗi tính năng phải chạy trên cả ba trình duyệt**, tức là tối thiểu **9 browser runs (lượt chạy theo trình duyệt)** cho toàn bộ test suite (bộ kiểm thử). Mỗi lượt chạy phải tạo ra một **HTML report (báo cáo HTML)** bằng **Allure** hoặc **Playwright HTML reporter (trình tạo báo cáo HTML của Playwright)**, trong đó hiển thị rõ chuỗi **`Run by: {StudentID}`** (ở title — tiêu đề, header — đầu trang, footer — chân trang, hoặc report metadata — siêu dữ liệu báo cáo).
4. **Review and fix — human review (Rà soát và sửa lỗi bởi con người):** Đánh giá phản biện và sửa các kịch bản do AI tạo ra. Báo cáo các vấn đề AI làm sai hoặc bỏ sót, chẳng hạn fragile selectors (bộ chọn phần tử dễ bị hỏng), weak or missing assertions (các xác nhận kết quả yếu hoặc bị thiếu), missing edge cases (thiếu ca kiểm thử biên), hoặc flaky waits (cách chờ không ổn định, khiến kiểm thử lúc đạt lúc lỗi). Giải thích vì sao AI bỏ sót các vấn đề đó: do prompt quality (chất lượng câu lệnh), model limitations (giới hạn mô hình) hoặc characteristics of the feature (đặc thù tính năng). Bạn chịu trách nhiệm hoàn toàn về kịch bản cuối cùng.
5. **Make the automation as complete as possible (Hoàn thiện kiểm thử tự động tối đa có thể):** Cố gắng để test suite (bộ kiểm thử) chạy end to end (từ đầu đến cuối) và tạo ra bộ đầu ra đầy đủ nhất có thể, bao gồm multi-browser HTML reports (báo cáo HTML trên nhiều trình duyệt) và bug report (báo cáo lỗi) nếu một failing assertion (xác nhận kết quả không đạt) chỉ ra defect (khiếm khuyết/lỗi phần mềm) thực sự. Ghi các lỗi này **trong cả báo cáo Markdown lẫn trang GitHub Issues**, và đính kèm screenshot (ảnh chụp màn hình) cho từng issue (vấn đề/lỗi). Ghi lại mọi test case (ca kiểm thử) mà bạn chưa thể tự động hóa và giải thích lý do.

### Task 2 — Demo video (Video trình diễn)

- Quay một **video YouTube ở chế độ unlisted (không công khai, chỉ người có liên kết mới xem được)**, dài **ít nhất 5 phút**, có **thuyết minh bằng tiếng Việt**, để trình diễn một automation script (kịch bản kiểm thử tự động) chạy **end to end (từ đầu đến cuối)**, bao gồm chạy trên nhiều trình duyệt và HTML report (báo cáo HTML) được tạo ra.
- Thuyết minh **ít nhất một lỗi/vấn đề bạn đã sửa** trong kịch bản do AI tạo ra khi thực hiện human review (rà soát bởi con người).
- Video phải có bằng chứng bạn là người thực hiện (**authorship evidence — minh chứng tác giả**), bằng cách hiển thị **face-cam (hình ảnh khuôn mặt từ webcam)** hoặc một **terminal (cửa sổ dòng lệnh)** đang chạy hai lệnh **`whoami`** và **`hostname`**.

## 7. Agent Skill (Kỹ năng dành cho tác nhân AI)

Bạn được khuyến khích xây dựng một **Agent Skill (kỹ năng dành cho tác nhân AI)** áp dụng quy trình automation (kiểm thử tự động) này, gồm data-driven (dựa trên dữ liệu), multi-browser script generation (tạo kịch bản chạy trên nhiều trình duyệt) và maintenance (bảo trì), để tái sử dụng cho các tính năng khác trong những bài kiểm thử về sau.

Nộp Agent Skill cùng với **demonstration video (video minh họa)** dưới dạng **đường dẫn YouTube**, cho thấy toàn bộ cách bạn dùng skill trên một tính năng hoàn chỉnh, từ đầu đến cuối.

## 8. Allowed Tools and Bloom-AI Level (Công cụ được phép và mức Bloom-AI)

Bạn có thể sử dụng các công cụ dưới đây và **phải khai báo chúng trong AI Audit Report (Báo cáo kiểm toán/quá trình sử dụng AI)**:

- Công cụ AI tùy chọn, ví dụ **ChatGPT, Claude, Gemini, Copilot, Cursor**, để tạo automation scripts (kịch bản kiểm thử tự động).
- **Playwright** (được khuyến nghị) hoặc **Selenium 4+**.
- **Allure** hoặc **Playwright HTML reporter (trình tạo báo cáo HTML của Playwright)**.

Mức Bloom-AI bắt buộc cho bài tập này là **G9.2 (Apply — Áp dụng), G9.3 (Analyse — Phân tích) và G9.4 (Collaborate — Hợp tác)**.

## 9. AI Audit Report — Mandatory Appendix (Báo cáo kiểm toán/quá trình sử dụng AI — Phụ lục bắt buộc)

Đính kèm **AI Audit Report** dưới dạng phụ lục. Có thể sử dụng nội dung trong **AI Templates (các mẫu tài liệu AI)** được cung cấp nếu cần.

- **Nếu không sử dụng AI**, khai báo nguyên văn:

  > I do not use any AI help in this exercise.

  Nghĩa tiếng Việt: *Tôi không sử dụng bất kỳ sự hỗ trợ nào từ AI trong bài tập này.*

- **Nếu có sử dụng AI**, khai báo nguyên văn:

  > I use AI tools for the following tasks,

  Nghĩa tiếng Việt: *Tôi sử dụng các công cụ AI cho những nhiệm vụ sau,*

  Đồng thời, với **mỗi lần tương tác**, phải cung cấp:
  1. **Name of the AI tool (Tên công cụ AI)**.
  2. **Date and time (Ngày và giờ)**.
  3. **Your prompt (Prompt/câu lệnh bạn đã nhập)**.
  4. **The AI output (Đầu ra/phản hồi của AI)**.

Để đơn giản hóa quy trình này, bạn được khuyến khích tạo một **skill or rule (kỹ năng hoặc quy tắc)** tự động trích xuất các thông tin trên sau mỗi phiên sử dụng AI.

## 10. AI Critique — 200–300 words, Mandatory (Bài phản biện AI — 200–300 từ, bắt buộc)

Viết **một đoạn văn dài 200–300 từ** để đánh giá phản biện AI. Trả lời những câu hỏi sau:

- AI đã làm sai, có bias (thiên lệch), hoặc đưa ra kết quả thiếu sót ở đâu?
- Vì sao AI không phát hiện được vấn đề đó?
- Bạn đã rút ra nguyên tắc gì về collaborating with AI (hợp tác với AI) trong quá trình làm bài?

Có thể sử dụng nội dung trong **AI Templates (các mẫu tài liệu AI)** được cung cấp nếu cần.

## 11. Anti-AI-Cheat Constraints (Các ràng buộc chống gian lận bằng AI)

Bài tập này đòi hỏi **execution evidence (minh chứng thực thi)** có thật và xác định được người thực hiện. Các nội dung dưới đây **không được tạo bằng AI hoặc ngụy tạo**; các TA (trợ giảng) sẽ kiểm tra trong quá trình chấm:

- **HTML reports (Báo cáo HTML):** phải chứa chuỗi **`Run by: {StudentID}`** cùng với **ISO timestamp (dấu thời gian theo chuẩn ISO)**.
- **Demo video (Video trình diễn):** phải có **giọng thuyết minh thật của bạn**, đồng thời hiển thị **face-cam (camera quay khuôn mặt)** hoặc **terminal (cửa sổ dòng lệnh)** đang chạy **`whoami`** và **`hostname`**.

## 12. Git Commit Log (Nhật ký Git commit)

- Duy trì một **public GitHub repository (kho mã nguồn GitHub công khai)** với **commit history (lịch sử commit)** có ý nghĩa, gồm **ít nhất 8 commits (lần ghi nhận thay đổi)**.
- **Chỉ những commit có thay đổi test-script files (tệp kịch bản kiểm thử)** như `.spec.js`, `.spec.ts` hoặc tương đương mới được tính vào yêu cầu tối thiểu 8 commit. Các commit **chỉ** sửa `README`, `PDF` hoặc tài liệu không phải mã kiểm thử **không được tính**.
- Cung cấp **Git commit log (nhật ký Git commit)** dưới dạng tệp văn bản.

## 13. Oral Defense (Vấn đáp bảo vệ bài làm)

Có thể có **30% sinh viên được chọn ngẫu nhiên** để tham gia **oral defense (vấn đáp bảo vệ bài làm)** trong **5–7 phút**, vào tuần sau hạn nộp, nhằm giải thích cách bản thân hoàn thành bài tập.

## 14. Submission Regulations (Quy định nộp bài)

### Quy cách đặt tên tệp

```text
<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip
```

- **StudentID (Mã số sinh viên)**: mã số sinh viên của bạn.
- **SelfAssessedGrade (Điểm tự đánh giá)**: số gồm **3 chữ số**, trong khoảng **[000, 100]**.
- **Ví dụ:** `25127001_HW04_AI_Automation_090.zip`.

### Nội dung bắt buộc trong tệp `.zip`

1. **Main report (Báo cáo chính)** ở cả định dạng **Markdown + PDF**, gồm automation report (báo cáo kiểm thử tự động) và phần review / gap analysis (rà soát / phân tích các thiếu sót) của kịch bản do AI tạo ra.
2. Đường dẫn **public GitHub repository (kho GitHub công khai)** chứa scripts (kịch bản), data files (tệp dữ liệu) và HTML reports (báo cáo HTML).
3. Các **multi-browser HTML reports (báo cáo HTML cho nhiều trình duyệt)** bằng Allure / Playwright.
4. Đường dẫn **unlisted YouTube demo video (video trình diễn trên YouTube ở chế độ không công khai)**.
5. **AI Critique (Bài phản biện AI)** và **AI Audit Report (Báo cáo kiểm toán/quá trình sử dụng AI)**, ở cả định dạng **Markdown + PDF**.
6. **Git commit log (Nhật ký Git commit)** dưới dạng tệp văn bản.
7. **Bug report (Báo cáo lỗi)**, với screenshots (ảnh chụp màn hình) của lỗi trên trang **GitHub Issues**, **nếu có lỗi**.
8. Tệp **`README.md`** có **self-assessment table (bảng tự đánh giá)** ở mục 15 và **test summary report (báo cáo tổng kết kiểm thử)** bao gồm:
   - Số lượng features (tính năng).
   - Số test cases (ca kiểm thử) đã được automated (tự động hóa), executed (chạy), passed (đạt) và failed (không đạt).
   - Số browser runs (lượt chạy theo trình duyệt).
   - Số bugs (lỗi) phát hiện.
   - Đường dẫn demo video (video trình diễn).
9. Mọi supporting materials (tài liệu/minh chứng hỗ trợ) khác.

**Nộp bài trên Moodle.** Xem hạn nộp tại đường dẫn nộp bài.

## 15. Assessment Template (Mẫu bảng đánh giá)

| STT trong đề gốc | Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
|---|---|---:|---|
| 1 | Task 1 — Feature A (Tính năng thuộc Pool A) | 25 | |
| 1 | Task 1 — Feature B (Tính năng thuộc Pool B) | 25 | |
| 1 | Task 1 — Feature C (Tính năng thuộc Pool C) | 25 | |
| 2 | Task 2 — Demo video (Video trình diễn) | 15 | |
| 3 | Agent Skills (Các kỹ năng dành cho tác nhân AI) | 10 | |
| | **Total (Tổng cộng)** | **100** | |

> Ghi chú: Cột STT giữ cách đánh số xuất hiện trong bảng của tài liệu gốc.

## 16. References (Tài liệu tham khảo)

- **ISTQB Foundation Level Syllabus (latest edition)** — Đề cương chứng chỉ ISTQB cấp độ nền tảng (phiên bản mới nhất).
- **Hardman, P. (2025). *A Post-AI Learning Taxonomy*.** — Phân loại học tập trong thời kỳ hậu AI.
- **Fuster Rabella, M. (2025). *OECD Education Working Paper No. 338*.** — Tài liệu nghiên cứu giáo dục số 338 của OECD.
- **Anthropic (2025). *Building Reliable AI Test Agents* — engineering blog.** — Xây dựng các tác nhân AI kiểm thử đáng tin cậy — bài viết blog kỹ thuật.
- **DeepEval & Promptfoo documentation — LLM testing frameworks.** — Tài liệu DeepEval và Promptfoo — các framework (bộ khung công cụ) kiểm thử LLM (mô hình ngôn ngữ lớn).

## 17. Other Regulations (Các quy định khác)

- **Không được nộp bài trễ.**
- **Thiếu bất kỳ tài liệu bắt buộc nào sẽ bị 0 điểm.**
- **Sao chép giữa các sinh viên — kể cả prompt (câu lệnh/yêu cầu dành cho AI) — sẽ khiến cả hai bên bị 0 điểm.**

---

*Hết bản dịch HW04 – Automation Testing (Kiểm thử tự động).*
