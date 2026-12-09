# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr16-csv-import.spec.ts >> TC-26 — Giữ xuống dòng trong mô tả bọc nháy kép
- Location: tests/fr16-csv-import.spec.ts:139:5

# Error details

```
Error: Số dòng thành công và tổng số dòng trên báo cáo

expect(received).toEqual(expected) // deep equality

- Expected  - 2
+ Received  + 2

  Array [
-   1,
-   1,
+   2,
+   2,
  ]
```

```
Error: Tổng số sản phẩm trong DB

expect(received).toHaveLength(expected)

Expected length: 6
Received length: 7
Received array:  [{"category_id": 1, "description": "Điện thoại cao cấp của Apple", "id": 1, "imageUrl": "https://placehold.co/300x300/png?text=iPhone+15", "name": "iPhone 15 Pro Max", "price": 30000000}, {"category_id": 1, "description": "Màn hình hiển thị xuất sắc, camera siêu zoom", "id": 2, "imageUrl": "https://placehold.co/300x300/png?text=Samsung+S24", "name": "Samsung Galaxy S24 Ultra", "price": 28000000}, {"category_id": 2, "description": "Laptop chuyên nghiệp mạnh mẽ", "id": 3, "imageUrl": "https://placehold.co/300x300/png?text=Macbook+Pro", "name": "MacBook Pro M3", "price": 45000000}, {"category_id": 3, "description": "Chống ồn chủ động xuất sắc", "id": 4, "imageUrl": "https://placehold.co/300x300/png?text=AirPods+Pro", "name": "Tai nghe AirPods Pro 2", "price": 6000000}, {"category_id": 3, "description": "Gõ cực sướng, thiết kế kim loại", "id": 5, "imageUrl": "https://placehold.co/300x300/png?text=Keychron+Q1", "name": "Bàn phím cơ Keychron Q1", "price": 4000000}, {"category_id": 1, "description": "\"Dong 1", "id": 6, "imageUrl": "", "name": "SP Import", "price": 100000}, {"category_id": 1, "description": "1", "id": 7, "imageUrl": "", "name": "Dong 2\"", "price": "https://placehold.co/300"}]
```

```
Error: Dữ liệu sản phẩm được nhập

expect(received).toEqual(expected) // deep equality

- Expected  - 3
+ Received  + 9

  Array [
    Object {
      "category_id": 1,
-     "description": "Dong 1
- Dong 2",
-     "imageUrl": "https://placehold.co/300",
+     "description": "1",
+     "imageUrl": "",
+     "name": "Dong 2\"",
+     "price": "https://placehold.co/300",
+   },
+   Object {
+     "category_id": 1,
+     "description": "\"Dong 1",
+     "imageUrl": "",
      "name": "SP Import",
      "price": 100000,
    },
  ]
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - heading "EShop Admin" [level=1] [ref=e5]
    - list [ref=e6]:
      - listitem [ref=e7] [cursor=pointer]: Dashboard
      - listitem [ref=e8] [cursor=pointer]: Danh mục
      - listitem [ref=e9] [cursor=pointer]: Sản phẩm
      - listitem [ref=e10] [cursor=pointer]: Mã Giảm Giá
      - listitem [ref=e11] [cursor=pointer]: Đơn hàng
      - listitem [ref=e12] [cursor=pointer]: Người dùng
      - listitem [ref=e13] [cursor=pointer]: Đăng xuất
  - generic [ref=e15]:
    - heading "Quản lý Sản phẩm" [level=2] [ref=e16]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "📂 Import sản phẩm từ CSV" [level=3] [ref=e19]
        - link "Tải file mẫu (template.csv)" [ref=e20]:
          - /url: data:text/csv;charset=utf-8,…
      - generic [ref=e21]:
        - button "Choose File" [ref=e22]
        - button "Import 2 sản phẩm" [ref=e23] [cursor=pointer]
      - paragraph [ref=e25]: "✅ Import hoàn tất: 2/2 sản phẩm được thêm"
    - generic [ref=e26]:
      - heading "Thêm sản phẩm mới" [level=3] [ref=e27]
      - generic [ref=e28]:
        - textbox "Tên sản phẩm" [ref=e29]
        - spinbutton "Giá tiền" [ref=e30]
        - textbox "URL Ảnh" [ref=e31]
        - textbox "Mô tả" [ref=e32]
        - combobox [ref=e33]:
          - option "Điện thoại" [selected]
          - option "Laptop"
          - option "Phụ kiện"
      - button "Lưu sản phẩm" [ref=e34] [cursor=pointer]
    - table [ref=e35]:
      - rowgroup [ref=e36]:
        - row [ref=e37]:
          - columnheader "Ảnh" [ref=e38]
          - columnheader "Tên SP" [ref=e39]
          - columnheader "Giá" [ref=e40]
          - columnheader "Hành động" [ref=e41]
      - rowgroup [ref=e42]:
        - row [ref=e43]:
          - cell [ref=e44]:
            - img "iPhone 15 Pro Max" [ref=e45]
          - cell "iPhone 15 Pro Max" [ref=e46]
          - cell "30000000 ₫" [ref=e47]
          - cell [ref=e48]:
            - button "Sửa" [ref=e49] [cursor=pointer]
            - button "Xóa" [ref=e50] [cursor=pointer]
        - row [ref=e51]:
          - cell [ref=e52]:
            - img "Samsung Galaxy S24 Ultra" [ref=e53]
          - cell "Samsung Galaxy S24 Ultra" [ref=e54]
          - cell "28000000 ₫" [ref=e55]
          - cell [ref=e56]:
            - button "Sửa" [ref=e57] [cursor=pointer]
            - button "Xóa" [ref=e58] [cursor=pointer]
        - row [ref=e59]:
          - cell [ref=e60]:
            - img "MacBook Pro M3" [ref=e61]
          - cell "MacBook Pro M3" [ref=e62]
          - cell "45000000 ₫" [ref=e63]
          - cell [ref=e64]:
            - button "Sửa" [ref=e65] [cursor=pointer]
            - button "Xóa" [ref=e66] [cursor=pointer]
        - row [ref=e67]:
          - cell [ref=e68]:
            - img "Tai nghe AirPods Pro 2" [ref=e69]
          - cell "Tai nghe AirPods Pro 2" [ref=e70]
          - cell "6000000 ₫" [ref=e71]
          - cell [ref=e72]:
            - button "Sửa" [ref=e73] [cursor=pointer]
            - button "Xóa" [ref=e74] [cursor=pointer]
        - row [ref=e75]:
          - cell [ref=e76]:
            - img "Bàn phím cơ Keychron Q1" [ref=e77]
          - cell "Bàn phím cơ Keychron Q1" [ref=e78]
          - cell "4000000 ₫" [ref=e79]
          - cell [ref=e80]:
            - button "Sửa" [ref=e81] [cursor=pointer]
            - button "Xóa" [ref=e82] [cursor=pointer]
        - row [ref=e83]:
          - cell [ref=e84]:
            - img "SP Import" [ref=e85]
          - cell "SP Import" [ref=e86]
          - cell "100000 ₫" [ref=e87]
          - cell [ref=e88]:
            - button "Sửa" [ref=e89] [cursor=pointer]
            - button "Xóa" [ref=e90] [cursor=pointer]
        - row [ref=e91]:
          - cell [ref=e92]:
            - img "Dong 2\"" [ref=e93]
          - cell "Dong 2\"" [ref=e94]
          - cell "https://placehold.co/300 ₫" [ref=e95]
          - cell [ref=e96]:
            - button "Sửa" [ref=e97] [cursor=pointer]
            - button "Xóa" [ref=e98] [cursor=pointer]
```

# Test source

```ts
  27  |   }
  28  | 
  29  |   const response = await request.fetch(new URL(input.path, apiBaseUrl).href, {
  30  |     method: input.method,
  31  |     headers,
  32  |     data: input.body,
  33  |   });
  34  |   expect.soft(expected.apiStatusIn, 'Mã HTTP của yêu cầu không có quyền').toContain(response.status());
  35  |   if (expected.errorPattern) {
  36  |     expect.soft(await response.text(), 'Lý do API từ chối')
  37  |       .toMatch(new RegExp(expected.errorPattern, expected.errorFlags));
  38  |   }
  39  | }
  40  | 
  41  | async function checkImportMessage(products: AdminProductsPage, { expected, inputRows }: ImportCase): Promise<void> {
  42  |   if (expected.errorPattern) {
  43  |     await expect.soft(products.importMessage, 'Thông báo lỗi nhập CSV')
  44  |       .toContainText(new RegExp(expected.errorPattern, expected.errorFlags));
  45  |   }
  46  | 
  47  |   if (expected.report) {
  48  |     const { successfulRows, failedRows } = expected.report;
  49  |     const summary = await products.importMessage.innerText();
  50  |     const counts = summary.match(/(?<![\w/.+-])(\d+)\s*\/\s*(\d+)(?![\w/]|\.\d)/);
  51  |     expect.soft(counts?.slice(1).map(Number), 'Số dòng thành công và tổng số dòng trên báo cáo')
  52  |       .toEqual([successfulRows, inputRows]);
  53  | 
  54  |     const failedCount = summary.match(/(\d+)\s*(?:dòng\s+)?(?:bị\s+)?(?:lỗi|thất bại)|(?:lỗi|thất bại)\s*[:=]\s*(\d+)/i);
  55  |     if (failedCount) {
  56  |       expect.soft(Number(failedCount[1] ?? failedCount[2]), 'Số dòng lỗi trên báo cáo').toBe(failedRows);
  57  |     } else {
  58  |       await expect.soft(products.importErrors, 'Số lỗi từng dòng trên báo cáo').toHaveCount(failedRows);
  59  |     }
  60  |   }
  61  | 
  62  |   for (const rowError of expected.rowErrors ?? []) {
  63  |     const { dataRow, fileLine, reasonPattern, reasonFlags } = rowError;
  64  |     const line = new RegExp(
  65  |       '(?:dòng dữ liệu|data row)\\s*#?\\s*' + dataRow + '\\b'
  66  |       + '|(?:dòng|hàng|line|row)(?:\\s+trong tệp)?\\s*#?\\s*' + fileLine + '\\b',
  67  |       'i',
  68  |     );
  69  |     const reason = new RegExp(reasonPattern, reasonFlags);
  70  |     const matchingError = products.importErrors.or(products.importMessage)
  71  |       .filter({ hasText: line })
  72  |       .filter({ hasText: reason });
  73  |     await expect.soft(matchingError.first(), 'Lý do lỗi ở dòng tệp ' + fileLine).toBeVisible();
  74  |   }
  75  | }
  76  | 
  77  | async function checkUi(page: Page, scenario: ImportCase): Promise<void> {
  78  |   const products = new AdminProductsPage(page);
  79  |   const { expected } = scenario;
  80  |   await products.login();
  81  |   await products.openProducts();
  82  | 
  83  |   if (scenario.expectImportDisabled) {
  84  |     // Observe a transition so a disabled button before CSV parsing cannot satisfy this case.
  85  |     await products.selectCsv(resolve(dataDir, 'fr16-csv/tc-01.csv'));
  86  |     await expect(products.importButton).toBeEnabled();
  87  |     await products.selectCsv(resolve(dataDir, scenario.file));
  88  |     await expect(products.importButton, 'Nút Import bị vô hiệu hóa sau khi chọn tệp').toBeDisabled();
  89  |     return;
  90  |   }
  91  | 
  92  |   await products.selectCsv(resolve(dataDir, scenario.file));
  93  |   if (expected.rejected || expected.rowErrors) {
  94  |     // The app may reject the file during selection or after submitting it.
  95  |     const enabledImport = products.importButton.and(page.locator(':enabled'));
  96  |     await expect(enabledImport.or(products.importMessage).first()).toBeVisible();
  97  |     if (await products.importMessage.isVisible()) {
  98  |       await checkImportMessage(products, scenario);
  99  |       return;
  100 |     }
  101 |   }
  102 | 
  103 |   const response = await products.submitImport();
  104 |   if (expected.addedProducts.length > 0) {
  105 |     expect.soft(response.ok(), 'Mã HTTP của lượt nhập hợp lệ').toBe(true);
  106 |   }
  107 |   await checkImportMessage(products, scenario);
  108 | }
  109 | 
  110 | async function checkProducts(scenario: ImportCase, run: () => Promise<void>): Promise<void> {
  111 |   const { expected } = scenario;
  112 |   const seed = await readProducts();
  113 |   expect(seed, 'Số sản phẩm seed trước khi nhập').toHaveLength(fixture.preconditions.seedProductCount);
  114 |   const seedIds = new Set(seed.map(product => product.id));
  115 | 
  116 |   try {
  117 |     await run();
  118 |   } finally {
  119 |     const after = await readProducts();
  120 |     expect.soft(after, 'Tổng số sản phẩm trong DB').toHaveLength(seed.length + expected.addedProducts.length);
  121 |     if (expected.seedUnchanged) {
  122 |       expect.soft(after.filter(product => seedIds.has(product.id)), 'Dữ liệu sản phẩm seed').toEqual(seed);
  123 |     }
  124 |     const added = after.filter(product => !seedIds.has(product.id)).map(({ id, ...product }) => product);
  125 |     const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);
  126 |     expect.soft(added.sort(byName), 'Dữ liệu sản phẩm được nhập')
> 127 |       .toEqual([...expected.addedProducts].sort(byName));
      |        ^ Error: Dữ liệu sản phẩm được nhập
  128 |     for (const name of expected.absentProductNames ?? []) {
  129 |       expect.soft(after.map(product => product.name), 'Sản phẩm phải được hoàn tác').not.toContain(name);
  130 |     }
  131 |   }
  132 | }
  133 | 
  134 | for (const scenario of fixture.cases) {
  135 |   const title = scenario.id + ' — ' + scenario.title;
  136 |   if (scenario.type === 'API') {
  137 |     test(title, async ({ request }) => checkProducts(scenario, () => checkApi(request, scenario)));
  138 |   } else {
  139 |     test(title, async ({ page }) => checkProducts(scenario, () => checkUi(page, scenario)));
  140 |   }
  141 | }
  142 | 
```