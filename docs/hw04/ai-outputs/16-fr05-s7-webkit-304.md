**Đây là lỗi thiết lập test.** Trace cho thấy WebKit gửi `If-None-Match` khi gọi lại `/api/products?search=`. ETag khớp nên API trả `304 Not Modified`, đúng hành vi của HTTP cache.

Mình đã sửa [fr05-search.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:42) để tắt HTTP cache trong các ca tìm với từ khóa rỗng. Request vẫn đi tới API thật và assertion vẫn yêu cầu **HTTP 200**. Expected và mã ứng dụng giữ nguyên.

Playwright nhận diện được TC-08 sau khi sửa. Chưa xác minh kết quả chạy vì WebKit không khởi động trong sandbox và yêu cầu chạy ngoài sandbox không được chấp thuận.