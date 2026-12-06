Đọc hw06/pool-{{POOL}}/05-testcases-final.md (bộ ca cuối đã audit, gồm {{P}}-AI đã sửa và {{P}}-HUM)
và hw06/test-oracle-policy.md.

Thêm folder "{{POSTMAN_FOLDER}}" vào postman/EShop-HW06.postman_collection.json:
- Mỗi ca một request, tên "<ID> — <mô tả ngắn>", giữ đúng expected cuối.
- Dùng {{baseUrl}} và token do folder 00-Setup-Auth lưu; không sửa pre-request script cấp collection.
- Test script: status code, business assertion, JSON Schema bằng Ajv theo test-oracle-policy.
- Ca lặp theo input: {{DATA_FILE_SPEC}}
Không chạy Newman, không điền Actual/Pass/Fail.
