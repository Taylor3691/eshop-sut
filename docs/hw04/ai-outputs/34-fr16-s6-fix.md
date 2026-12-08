Đã cập nhật bộ FR-16 lên **20 ca**, bổ sung CSV và expected cho TC-17 (`-1`), TC-19 (`abc`), TC-25 (nháy kép thoát) và TC-26 (xuống dòng trong mô tả). [fr16-cases.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-cases.json)

- Báo cáo so sánh cả hai số **thành công/tổng**. TC-02 yêu cầu `2/2`, còn TC-23 yêu cầu `0/2`. TC-22 đọc `expectImportDisabled` từ JSON. [fr16-csv-import.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts)
- Regex yêu cầu thông báo nói đúng về đuôi hoặc định dạng tệp, lỗi quoting hoặc lỗi giá. Các kết quả nghiệp vụ mong đợi của 16 ca cũ được giữ nguyên. [fr16-cases.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr16-cases.json)
- TC-27 được đánh dấu `-text` để Git giữ nguyên byte CRLF. Đã xác minh với `core.autocrlf=true`, `false` và `input`. [.gitattributes](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/.gitattributes)

Đã kiểm tra bốn CSV mới và các ví dụ từng khớp sai. Playwright nhận đủ 20 ca qua `--list`; chưa chạy end-to-end.