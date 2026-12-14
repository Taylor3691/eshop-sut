import fs from 'node:fs';
import { test, expect } from '@playwright/test';

const data = JSON.parse(fs.readFileSync(new URL('../data/fr07.json', import.meta.url), 'utf8'));
const web = 'http://127.0.0.1:5173';

async function addFromHome(page, product) {
  await page.goto(web);
  const card = page.getByRole('heading', { name: product.name, exact: true }).locator('..');
  await card.getByRole('button', { name: 'Thêm vào giỏ' }).click();
}

async function addWithQuantity(page, product, quantity) {
  await page.goto(`${web}/product/${product.id}`);
  await page.locator('input[type="number"]').fill(String(quantity));
  const add = page.getByRole('button', { name: 'Thêm vào giỏ hàng' });
  // The first click on the detail page currently does nothing. This setup
  // workaround keeps FR-07 assertions focused on cart behavior.
  await add.click();
  await add.click();
  await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
}

function rows(page) {
  return page.locator('table tbody tr');
}

async function checkCartColumns(page) {
  const headers = page.locator('table thead th');
  await expect.soft(headers).toHaveCount(5);
  for (const name of ['Sản phẩm', 'Đơn giá', 'Số lượng', 'Thành tiền', 'Thao tác']) {
    expect.soft(await headers.filter({ hasText: name }).count(), `Cột ${name} phải hiển thị`).toBe(1);
  }
}

test.describe('FR-07 giỏ hàng', () => {
  for (const item of data.cases) {
    test(`${item.id} ${item.title}`, async ({ page }) => {
      test.info().annotations.push({ type: 'test-case', description: `Test_Cases/F07/${item.id}.md` });
      const product = item.product ? data.products[item.product] : null;

      if (item.scenario === 'full_cart' || item.scenario === 'increase' || item.scenario === 'decrease') {
        await addWithQuantity(page, product, item.quantity);
      } else if (item.scenario === 'same_product') {
        await addFromHome(page, product);
        const card = page.getByRole('heading', { name: product.name, exact: true }).locator('..');
        await card.getByRole('button', { name: 'Thêm vào giỏ' }).click();
      } else if (item.product) {
        await addFromHome(page, product);
      } else if (item.products) {
        await page.goto(web);
        for (const key of item.products) {
          const card = page.getByRole('heading', { name: data.products[key].name, exact: true }).locator('..');
          await card.getByRole('button', { name: 'Thêm vào giỏ' }).click();
        }
      } else {
        await page.goto(web);
      }

      await page.getByRole('link', { name: 'Giỏ hàng' }).click();

      switch (item.scenario) {
        case 'full_cart': {
          await expect(rows(page)).toHaveCount(1);
          await checkCartColumns(page);
          await expect(rows(page).first()).toContainText(product.name);
          await expect(rows(page).first().locator('td').nth(2)).toContainText(String(item.quantity));
          const quantityCell = rows(page).first().locator('td').nth(2);
          expect.soft(await quantityCell.getByRole('button', { name: '+', exact: true }).count(), 'Nút cộng phải hiển thị').toBe(1);
          expect.soft(await quantityCell.getByRole('button', { name: '-', exact: true }).count(), 'Nút trừ phải hiển thị').toBe(1);
          expect.soft(await page.getByText('Tổng cộng').count(), 'Nhãn tổng tiền phải là Tổng cộng').toBe(1);
          break;
        }
        case 'empty_state':
        case 'empty_boundary': {
          await expect(page.getByText('Giỏ hàng của bạn đang trống')).toBeVisible();
          expect(await page.locator('main img').count(), 'Giỏ trống phải có hình minh họa').toBeGreaterThan(0);
          break;
        }
        case 'same_product': {
          await expect(rows(page)).toHaveCount(1);
          const quantity = Number(await rows(page).first().locator('td').nth(2).textContent());
          expect(quantity).toBeGreaterThan(1);
          break;
        }
        case 'increase':
        case 'decrease': {
          const before = Number(await rows(page).first().locator('td').nth(2).textContent());
          const button = item.scenario === 'increase' ? '+' : '-';
          const quantityButton = rows(page).first().locator('td').nth(2).getByRole('button', { name: button, exact: true });
          await expect(quantityButton, `Nút ${button} phải hiển thị trong cột Số lượng`).toBeVisible();
          await quantityButton.click();
          const after = Number(await rows(page).first().locator('td').nth(2).textContent());
          if (item.scenario === 'increase') expect(after).toBeGreaterThan(before);
          else expect(after).toBeLessThan(before);
          break;
        }
        case 'confirm_dialog':
        case 'confirm_delete':
        case 'cancel_delete': {
          let sawDialog = false;
          page.once('dialog', async dialog => {
            sawDialog = true;
            if (item.scenario === 'confirm_delete') await dialog.accept();
            else await dialog.dismiss();
          });
          await rows(page).first().getByRole('button', { name: 'Xóa' }).click();
          expect(sawDialog, 'Phải hiện xác nhận trước khi xóa').toBe(true);
          if (item.scenario === 'confirm_delete') await expect(rows(page)).toHaveCount(0);
          else await expect(rows(page)).toHaveCount(1);
          break;
        }
        case 'continue_shopping': {
          await page.getByRole('link', { name: 'Tiếp tục mua sắm' }).click();
          await expect(page).toHaveURL(web + '/');
          break;
        }
        case 'one_line':
        case 'two_lines': {
          await expect(rows(page)).toHaveCount(item.products.length);
          await checkCartColumns(page);
          break;
        }
        default:
          throw new Error(`Unknown scenario: ${item.scenario}`);
      }
    });
  }
});
