Đọc hw06/pool-{{POOL}}/01-requirements.md (tôi đã duyệt, sửa và trả lời các câu hỏi xác minh ở cuối file)
và hw06/test-oracle-policy.md.

Lập ma trận kiểm thử cho {{ENDPOINT}}, phủ 4 nhóm:
1. Domain partitions & giá trị biên cho mọi tham số (path/query/body/header).
2. State transitions (FR-10 nếu áp dụng; nếu endpoint không có state machine thì dùng Data State).
3. Security, đối chiếu từng mục SEC-01..SEC-07.
4. Schema validation theo test-oracle-policy.

Expected status chỉ lấy theo test-oracle-policy. FR/SEC không áp dụng thì ghi lý do;
điểm chưa rõ ghi "cần xác minh" hoặc "exploratory". Liệt kê fixture cần có. Chưa viết test case.
Lưu vào hw06/pool-{{POOL}}/02-matrix.md.
