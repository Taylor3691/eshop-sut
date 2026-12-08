import { resolve } from 'node:path';
import type { APIRequestContext, Page } from '@playwright/test';
import fixture from '../data/fr16-cases.json';
import { expect, test } from '../fixtures';
import { loginUserAPI } from '../helpers/auth';
import { readProducts } from '../helpers/db';
import { AdminProductsPage } from '../pages/AdminProductsPage';

type ImportCase = (typeof fixture.cases)[number];
type Expected = ImportCase['expected'];

const dataDir = resolve(__dirname, '../data');
const apiBaseUrl = 'http://localhost:3000';

async function checkApi(request: APIRequestContext, scenario: ImportCase): Promise<void> {
  const { request: input, expected } = scenario;
  if (!input || !expected.apiStatusIn) {
    throw new Error(scenario.id + ' thiếu cấu hình yêu cầu API hoặc mã HTTP mong đợi');
  }

  const headers: Record<string, string> = {};
  const authorization = input.authorization;
  if (authorization.mode === 'literal' && authorization.value) {
    headers.Authorization = authorization.value;
  } else if (authorization.mode === 'userToken') {
    headers.Authorization = 'Bearer ' + await loginUserAPI(request, apiBaseUrl);
  } else if (authorization.mode !== 'omit') {
    throw new Error(scenario.id + ' có cấu hình Authorization không hợp lệ');
  }

  const response = await request.fetch(new URL(input.path, apiBaseUrl).href, {
    method: input.method,
    headers,
    data: input.body,
  });
  expect.soft(expected.apiStatusIn, 'Mã HTTP của yêu cầu không có quyền').toContain(response.status());
  if (expected.errorPattern) {
    expect.soft(await response.text(), 'Lý do API từ chối')
      .toMatch(new RegExp(expected.errorPattern, expected.errorFlags));
  }
}

async function checkImportMessage(products: AdminProductsPage, expected: Expected): Promise<void> {
  if (expected.errorPattern) {
    await expect.soft(products.importMessage, 'Thông báo lỗi nhập CSV')
      .toContainText(new RegExp(expected.errorPattern, expected.errorFlags));
  }

  if (expected.report) {
    const { successfulRows, failedRows } = expected.report;
    const successfulCount = new RegExp(
      '\\b' + successfulRows + '\\s*/\\s*\\d+'
      + '|\\b' + successfulRows + '\\s*(?:(?:dòng|sản phẩm)\\s+)?(?:thành công|(?:được|đã) thêm)'
      + '|thành công\\s*[:=]?\\s*' + successfulRows + '\\b',
      'i',
    );
    await expect.soft(products.importMessage, 'Số dòng thành công trên báo cáo').toContainText(successfulCount);

    const summary = await products.importMessage.innerText();
    const failedCount = summary.match(/(\d+)\s*(?:dòng\s+)?(?:bị\s+)?(?:lỗi|thất bại)|(?:lỗi|thất bại)\s*[:=]\s*(\d+)/i);
    if (failedCount) {
      expect.soft(Number(failedCount[1] ?? failedCount[2]), 'Số dòng lỗi trên báo cáo').toBe(failedRows);
    } else {
      await expect.soft(products.importErrors, 'Số lỗi từng dòng trên báo cáo').toHaveCount(failedRows);
    }
  }

  for (const rowError of expected.rowErrors ?? []) {
    const { dataRow, fileLine, reasonPattern, reasonFlags } = rowError;
    const line = new RegExp(
      '(?:dòng dữ liệu|data row)\\s*#?\\s*' + dataRow + '\\b'
      + '|(?:dòng|hàng|line|row)(?:\\s+trong tệp)?\\s*#?\\s*' + fileLine + '\\b',
      'i',
    );
    const reason = new RegExp(reasonPattern, reasonFlags);
    const matchingError = products.importErrors.or(products.importMessage)
      .filter({ hasText: line })
      .filter({ hasText: reason });
    await expect.soft(matchingError.first(), 'Lý do lỗi ở dòng tệp ' + fileLine).toBeVisible();
  }
}

async function checkUi(page: Page, scenario: ImportCase): Promise<void> {
  const products = new AdminProductsPage(page);
  const { expected } = scenario;
  await products.login();
  await products.openProducts();

  if (scenario.id === 'TC-22') {
    // Observe a transition so a disabled button before CSV parsing cannot satisfy this case.
    await products.selectCsv(resolve(dataDir, 'fr16-csv/tc-01.csv'));
    await expect(products.importButton).toBeEnabled();
    await products.selectCsv(resolve(dataDir, scenario.file));
    await expect(products.importButton, 'Tệp chỉ có tiêu đề cột').toBeDisabled();
    return;
  }

  await products.selectCsv(resolve(dataDir, scenario.file));
  if (expected.rejected || expected.rowErrors) {
    // The app may reject the file during selection or after submitting it.
    const enabledImport = products.importButton.and(page.locator(':enabled'));
    await expect(enabledImport.or(products.importMessage).first()).toBeVisible();
    if (await products.importMessage.isVisible()) {
      await checkImportMessage(products, expected);
      return;
    }
  }

  const response = await products.submitImport();
  if (expected.addedProducts.length > 0) {
    expect.soft(response.ok(), 'Mã HTTP của lượt nhập hợp lệ').toBe(true);
  }
  await checkImportMessage(products, expected);
}

async function checkProducts(scenario: ImportCase, run: () => Promise<void>): Promise<void> {
  const { expected } = scenario;
  const seed = await readProducts();
  expect(seed, 'Số sản phẩm seed trước khi nhập').toHaveLength(fixture.preconditions.seedProductCount);
  const seedIds = new Set(seed.map(product => product.id));

  try {
    await run();
  } finally {
    const after = await readProducts();
    expect.soft(after, 'Tổng số sản phẩm trong DB').toHaveLength(seed.length + expected.addedProducts.length);
    if (expected.seedUnchanged) {
      expect.soft(after.filter(product => seedIds.has(product.id)), 'Dữ liệu sản phẩm seed').toEqual(seed);
    }
    const added = after.filter(product => !seedIds.has(product.id)).map(({ id, ...product }) => product);
    const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);
    expect.soft(added.sort(byName), 'Dữ liệu sản phẩm được nhập')
      .toEqual([...expected.addedProducts].sort(byName));
    for (const name of expected.absentProductNames ?? []) {
      expect.soft(after.map(product => product.name), 'Sản phẩm phải được hoàn tác').not.toContain(name);
    }
  }
}

for (const scenario of fixture.cases) {
  const title = scenario.id + ' — ' + scenario.title;
  if (scenario.type === 'API') {
    test(title, async ({ request }) => checkProducts(scenario, () => checkApi(request, scenario)));
  } else {
    test(title, async ({ page }) => checkProducts(scenario, () => checkUi(page, scenario)));
  }
}
