# Kết quả chạy test

| Tính năng | Trình duyệt | Pass | Fail |
| --- | --- | ---: | ---: |
| fr05 | Chromium | 3 | 17 |
| fr05 | Firefox | 3 | 17 |
| fr05 | WebKit | 3 | 17 |
| fr11 | Chromium | 15 | 5 |
| fr11 | Firefox | 15 | 5 |
| fr11 | WebKit | 15 | 5 |
| fr16 | Chromium | 8 | 12 |
| fr16 | Firefox | 8 | 12 |
| fr16 | WebKit | 8 | 12 |

**Tổng:** 9 lượt chạy, 180 test (60 test × 3 trình duyệt): 78 pass, 102 fail. Mọi test fail đều đã được phân loại là lỗi ứng dụng (xem `ai-audit-log.md` #12, #22, #32 và `bug-report.md`); kết quả giống nhau trên cả 3 trình duyệt.

## Tiêu đề HTML report

Đọc từ `automation/reports/<tính năng>-<trình duyệt>/index.html`; ảnh chụp ở [`report-screenshots/`](report-screenshots/).

```
fr05-chromium: Run by: 23120175 | 2026-12-08T17:34:22.555Z
fr05-firefox: Run by: 23120175 | 2026-12-08T17:37:52.197Z
fr05-webkit: Run by: 23120175 | 2026-12-08T17:41:37.725Z
fr11-chromium: Run by: 23120175 | 2026-12-08T17:45:11.585Z
fr11-firefox: Run by: 23120175 | 2026-12-08T17:45:38.161Z
fr11-webkit: Run by: 23120175 | 2026-12-08T17:46:10.750Z
fr16-chromium: Run by: 23120175 | 2026-12-08T17:46:39.123Z
fr16-firefox: Run by: 23120175 | 2026-12-08T17:47:23.475Z
fr16-webkit: Run by: 23120175 | 2026-12-08T17:48:19.124Z
```

## Test fail trong từng lượt

| Lượt | Test fail |
|---|---|
| fr05-chromium | TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53 |
| fr05-firefox | TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53 |
| fr05-webkit | TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53 |
| fr11-chromium | TC-01 TC-02 TC-21 TC-22 TC-28 |
| fr11-firefox | TC-01 TC-02 TC-21 TC-22 TC-28 |
| fr11-webkit | TC-01 TC-02 TC-21 TC-22 TC-28 |
| fr16-chromium | TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26 |
| fr16-firefox | TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26 |
| fr16-webkit | TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26 |

Log đầy đủ: [`run-all-output.txt`](run-all-output.txt).
