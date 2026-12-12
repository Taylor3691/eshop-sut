# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\fr-09\coupon-checkout.spec.js >> B04 — SAVE10 đúng ngưỡng được chấp nhận
- Location: automation\specs\fr-09\coupon-checkout.spec.js:6:3

# Error details

```
Error: Trạng thái áp dụng mã tại checkout phải đúng oracle

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - link "EShop" [ref=e5] [cursor=pointer]:
      - /url: /
    - navigation [ref=e6]:
      - link "Giỏ hàng" [ref=e7] [cursor=pointer]:
        - /url: /cart
      - generic [ref=e8]:
        - link "Chào, S05 - Tài khoản kiểm thử" [ref=e9] [cursor=pointer]:
          - /url: /profile
        - button "Thoát" [ref=e10] [cursor=pointer]
  - main [ref=e11]:
    - generic [ref=e12]:
      - heading "Xác Nhận Đơn Hàng" [level=2] [ref=e13]
      - generic [ref=e14]:
        - heading "Sản phẩm:" [level=3] [ref=e15]
        - list [ref=e16]:
          - listitem [ref=e17]: S05 - Sản phẩm b5a45a2c-29e7-479e-b305-9e2dc00ea06f x 1 — 300,000 ₫
      - generic [ref=e18]:
        - generic [ref=e19]: "Tổng tiền thanh toán (VND):"
        - spinbutton [ref=e20]: "300000"
      - generic [ref=e21]:
        - generic [ref=e22]: Mã Giảm Giá
        - generic [ref=e23]:
          - textbox "Nhập mã giảm giá..." [ref=e24]: SAVE10
          - button "Áp dụng" [ref=e25] [cursor=pointer]
        - paragraph [ref=e26]: Đơn hàng chưa đủ giá trị tối thiểu 300,000 ₫ để áp dụng mã này
      - generic [ref=e27]: "Tổng thanh toán: 300,000 ₫"
      - button "Xác Nhận Thanh Toán" [ref=e29] [cursor=pointer]
  - contentinfo [ref=e30]: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  83  | }
  84  | 
  85  | function removeFixture(db, { account, product, insertedCoupon }) {
  86  |   db.exec('BEGIN IMMEDIATE');
  87  |   try {
  88  |     const stillOwnsAccount = account && db.prepare('SELECT id FROM users WHERE id = ? AND email = ?')
  89  |       .get(account.id, account.email);
  90  |     if (stillOwnsAccount) {
  91  |       db.prepare('DELETE FROM coupon_usage WHERE user_id = ?').run(account.id);
  92  |       db.prepare('DELETE FROM orders WHERE user_id = ?').run(account.id);
  93  |       db.prepare('DELETE FROM users WHERE id = ? AND email = ?').run(account.id, account.email);
  94  |     }
  95  |     if (product) db.prepare('DELETE FROM products WHERE id = ? AND name = ?').run(product.id, product.name);
  96  |     if (insertedCoupon) db.prepare('DELETE FROM coupons WHERE id = ? AND code = ?').run(insertedCoupon.id, insertedCoupon.code);
  97  |     db.exec('COMMIT');
  98  |   } catch (error) {
  99  |     db.exec('ROLLBACK');
  100 |     throw error;
  101 |   }
  102 | }
  103 | 
  104 | async function signIn(page, account) {
  105 |   await page.goto('/login');
  106 |   await page.getByText('Username', { exact: true }).locator('..').getByRole('textbox').fill(account.email);
  107 |   await page.getByText('Mật khẩu', { exact: true }).locator('..').getByRole('textbox').fill(account.password);
  108 |   await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  109 |   await expect(page, 'Điều kiện đầu: đăng nhập chuyển về trang chủ').toHaveURL('/');
  110 |   await expect(page.getByRole('button', { name: 'Thoát', exact: true }), 'Điều kiện đầu: đã đăng nhập tài khoản fixture')
  111 |     .toBeVisible();
  112 | }
  113 | 
  114 | export function formatMoney(page, amount) {
  115 |   return page.evaluate((value) => `${value.toLocaleString()} ₫`, amount);
  116 | }
  117 | 
  118 | export async function openCart(page, fixture, subtotal) {
  119 |   // Dùng trang chủ do form đăng nhập mở để giữ phiên hiện tại.
  120 |   if (fixture.account) {
  121 |     await signIn(page, fixture.account);
  122 |   } else {
  123 |     await page.goto('/');
  124 |   }
  125 |   const card = page.getByRole('heading', { name: fixture.product.name, exact: true }).locator('..');
  126 |   await card.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).click();
  127 |   await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();
  128 |   const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: fixture.product.name, exact: true }) });
  129 |   await expect(row).toHaveCount(1);
  130 |   const cartTotal = page.getByText('Tổng tạm tính:', { exact: false }).locator('span');
  131 |   await expect(cartTotal).toHaveText(await formatMoney(page, subtotal));
  132 | }
  133 | 
  134 | export async function openCheckout(page, fixture, subtotal) {
  135 |   await openCart(page, fixture, subtotal);
  136 |   await page.getByRole('button', { name: 'Tiến hành thanh toán', exact: true }).click();
  137 |   await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng', exact: true })).toBeVisible();
  138 |   await expect(page.getByRole('spinbutton'), 'Điều kiện đầu: tổng đơn lấy từ giỏ hàng').toHaveValue(String(subtotal));
  139 | }
  140 | 
  141 | export async function attachObservation(testInfo, name, observation) {
  142 |   await testInfo.attach(name, {
  143 |     contentType: 'application/json', body: JSON.stringify(observation, null, 2),
  144 |   });
  145 | }
  146 | 
  147 | export async function applyCoupon(page, { code, subtotal }, fixture, testInfo, preparation = null) {
  148 |   const usageBefore = fixture.usageCount();
  149 |   const field = page.getByPlaceholder('Nhập mã giảm giá...');
  150 |   await field.fill(code);
  151 |   await expect(field, 'Điều kiện đầu: ô mã giữ đúng dữ liệu thử').toHaveValue(code);
  152 |   const submit = page.getByRole('button', { name: 'Áp dụng', exact: true });
  153 |   const [response] = await Promise.all([
  154 |     page.waitForResponse((received) => received.url() === `${api}/apply-coupon` && received.request().method() === 'POST'),
  155 |     submit.click(),
  156 |   ]);
  157 |   if (!preparation) {
  158 |     testInfo.annotations.push({ type: 'fr09-target', description: 'Checkout đã phát yêu cầu sau khi bấm áp dụng mã.' });
  159 |   }
  160 | 
  161 |   const payload = response.request().postDataJSON();
  162 |   const submitted = {
  163 |     code: payload?.code ?? null,
  164 |     subtotal: payload?.total_amount === undefined ? null : Number(payload.total_amount),
  165 |     accountMatches: payload?.user_id === fixture.account.id,
  166 |   };
  167 |   const body = await response.json().catch(() => null);
  168 |   const validBody = body !== null && typeof body === 'object' && !Array.isArray(body);
  169 |   await attachObservation(testInfo, preparation ?? 'phan-hoi-coupon', {
  170 |     code, subtotal, usageBefore, status: response.status(), submitted, validBody,
  171 |     exists: Boolean(fixture.coupon), active: fixture.coupon?.is_active ?? null,
  172 |     expiry: fixture.coupon?.expired_at ?? null, threshold: fixture.coupon?.min_order_amount ?? null,
  173 |     maxUses: fixture.coupon?.max_uses_per_user ?? null,
  174 |     discount: body?.discount_amount ?? null, finalTotal: body?.final_amount ?? null, error: body?.error ?? null,
  175 |   });
  176 |   expect(submitted, 'Dữ liệu checkout gửi phải khớp mã, tổng giỏ và tài khoản').toEqual({ code, subtotal, accountMatches: true });
  177 |   expect(validBody, 'Phản hồi áp mã cần có object JSON').toBe(true);
  178 |   await expect(submit).toBeEnabled();
  179 |   return { accepted: response.ok(), status: response.status(), body, couponId: fixture.coupon?.id };
  180 | }
  181 | 
  182 | export async function checkCoupon(page, result, expected, testInfo) {
> 183 |   expect(result.accepted, 'Trạng thái áp dụng mã tại checkout phải đúng oracle').toBe(expected.accepted);
      |                                                                                  ^ Error: Trạng thái áp dụng mã tại checkout phải đúng oracle
  184 |   const discount = page.getByText('Tiết kiệm:', { exact: false }).locator('strong');
  185 |   const payable = page.getByText(/^Tổng thanh toán:/);
  186 |   if (!expected.accepted) {
  187 |     expect(result.status, 'Từ chối nghiệp vụ phải có phản hồi 4xx').toBeGreaterThanOrEqual(400);
  188 |     expect(result.status, 'Từ chối nghiệp vụ phải có phản hồi 4xx').toBeLessThan(500);
  189 |     expect(result.body.error, 'Phản hồi phải đúng nhóm lý do từ chối').toMatch(new RegExp(design.rejectionMessages[expected.reason], 'i'));
  190 |     await expect(page.getByText(result.body.error, { exact: true })).toBeVisible();
  191 |     await expect(discount).toHaveCount(0);
  192 |     await expect(payable).toHaveText(`Tổng thanh toán: ${await formatMoney(page, expected.total)}`);
  193 |     return;
  194 |   }
  195 | 
  196 |   expect(result.body.success, 'Phản hồi áp mã thành công').toBe(true);
  197 |   expect(result.body.coupon_id, 'Phản hồi phải nhận đúng mã fixture').toBe(result.couponId);
  198 |   const amounts = { discount: result.body.discount_amount, finalTotal: result.body.final_amount };
  199 |   expect(Number.isFinite(amounts.discount) && Number.isFinite(amounts.finalTotal), 'Phản hồi phải có hai số tiền hữu hạn').toBe(true);
  200 |   const finalAmount = page.getByText('Thành tiền:', { exact: false }).locator('strong');
  201 |   await expect(discount).toBeVisible();
  202 |   await expect(finalAmount).toBeVisible();
  203 |   const displayed = { discount: await discount.innerText(), finalTotal: await finalAmount.innerText(), payable: await payable.innerText() };
  204 |   await attachObservation(testInfo, 'tien-hien-thi', displayed);
  205 |   // Ca chỉ đo chấp nhận mã đối chiếu tính nhất quán khi hiển thị. Ca công thức dùng oracle độc lập trong JSON.
  206 |   const discountValue = expected.discount ?? amounts.discount;
  207 |   const totalValue = expected.total ?? amounts.finalTotal;
  208 |   const total = await formatMoney(page, totalValue);
  209 |   expect.soft(displayed.discount, 'Tiền giảm hiển thị').toBe(await formatMoney(page, discountValue));
  210 |   expect.soft(displayed.finalTotal, 'Thành tiền hiển thị').toBe(total);
  211 |   expect.soft(displayed.payable, 'Tổng xác nhận thanh toán').toBe(`Tổng thanh toán: ${total}`);
  212 | }
  213 | 
```