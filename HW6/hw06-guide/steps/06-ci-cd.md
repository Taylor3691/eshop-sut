# Step 06 – Tích hợp CI/CD và thu bằng chứng

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 06](../prompts/06-ci-cd.md)

**Mục tiêu.** Chạy suite API tự động trong pipeline của EShop và chứng minh hai kết quả theo đề.

**Phụ thuộc.** Step 04 và 05. Dùng collection đã chạy, kết quả local, bản SUT và bug đã xác nhận.

## Thực hiện

1. Cấu hình workflow GitHub Actions cho môi trường SUT có thể tái tạo. Xác định bản SUT, cài phụ thuộc, chạy backend trên dữ liệu thử nghiệm, đợi API sẵn sàng, chạy Newman với header bắt buộc và giữ HTML/log từ cả run pass lẫn run fail. Đảm bảo job phản ánh chính xác exit status của Newman.
2. Chuẩn bị hai commit mẫu. Một commit cho run toàn bộ API test case pass, một commit cho run có đúng một test case fail. Có thể dùng một thay đổi được kiểm soát ở fixture chức năng của một case độc lập để minh họa run fail và ghi rõ đây là tình huống demo. Ghi ID case, bản triển khai và nguyên nhân. Giữ kết quả local và bug report để đối chiếu. Nếu lỗi thật làm mất baseline pass, ghi trạng thái còn thiếu và giải quyết bằng baseline hợp lệ đã được sinh viên xác nhận. Assertion vẫn bám oracle, coverage và kết quả chạy được công bố đầy đủ.
3. Sinh viên kiểm tra hai run thật trên GitHub Actions, chụp screenshot và lưu link từng commit/run. Đối chiếu màn hình và HTML để xác nhận số case fail. Viết báo cáo ngắn về cấu hình, điều kiện trigger, môi trường, tool, artifact và hai kết quả.

## Kết quả mong đợi

`hw06-work/.github/workflows/api-tests.yml`, `hw06-work/reports/ci-cd.md`, ảnh thật tại `hw06-work/evidence/ci/` và hai commit gắn với hai run.

## Checklist

- [ ] Pipeline thực sự chạy suite trên SUT, mọi request có header sinh viên.
- [ ] Có commit/run toàn pass và commit/run có đúng một case fail.
- [ ] Có screenshot, link commit, link run và báo cáo cấu hình.
- [ ] Cả kết quả pass và fail đều có dấu vết công cụ truy cập được.
