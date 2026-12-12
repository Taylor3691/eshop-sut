import { expect, test } from '@playwright/test';
import {
  attachObservation, cases, categoriesUrl, categoryResponseRows, expectRows, openCategoryTable,
  reachTarget, readRows, reloadCategoryTable, waitForCategories, withCategoryFixture,
} from '../../support/fr-14.js';

async function checkListing({ input, expected }, { before }, { table, rowsFromServer }, testInfo) {
  reachTarget(testInfo, 'Đã tải xong dữ liệu danh mục và mở bảng Admin.');
  await attachObservation(testInfo, 'danh-sach', {
    fixtureCount: input.categoryCount, served: rowsFromServer, observed: await readRows(table),
  });
  await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
  if (expected.exactFixtureRows) {
    expect(rowsFromServer).toEqual(expect.arrayContaining(before));
    expect(rowsFromServer).toHaveLength(before.length);
    await expectRows(table, before);
  }
}

async function checkCreation({ input, expected }, { before }, { section, table }, page, testInfo) {
  await expectRows(table, before);
  const field = section.getByPlaceholder('Tên danh mục mới', { exact: true });
  await field.fill(input.name);
  await expect(field).toHaveValue(input.name);
  const refreshed = waitForCategories(page).catch(() => null);
  const [created] = await Promise.all([
    page.waitForResponse((response) => response.url() === categoriesUrl && response.request().method() === 'POST'),
    section.getByRole('button', { name: 'Thêm mới', exact: true }).click(),
  ]);
  reachTarget(testInfo, 'Đã gửi thao tác Thêm qua Web Admin.');
  expect(created.request().postDataJSON().name).toBe(input.name);
  expect(created.ok(), 'Yêu cầu thêm danh mục phải thành công').toBe(true);
  const { id } = await created.json();
  expect(Number.isInteger(id) && before.every((row) => row.id !== id), 'Danh mục mới phải có ID riêng').toBe(true);
  const next = [...before, { id, name: input.name }];
  const refresh = await refreshed;
  expect(refresh, 'Admin phải tải lại danh mục sau khi thêm').not.toBeNull();
  const refreshedRows = await categoryResponseRows(refresh);
  expect(refreshedRows).toHaveLength(expected.rowCount);
  await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
  const named = table.getByRole('cell', { name: input.name, exact: true });
  if (expected.nameFoundExactlyOnce) await expect(named).toHaveCount(1);
  await expectRows(table, next);

  const reloaded = await reloadCategoryTable(page);
  if (expected.foundAfterReload) {
    expect(reloaded.rowsFromServer).toHaveLength(expected.rowCount);
    expect(reloaded.rowsFromServer).toEqual(expect.arrayContaining(next));
    await expectRows(reloaded.table, next);
  }
  await attachObservation(testInfo, 'them-va-tai-lai', { before, added: { id, name: input.name }, after: await readRows(reloaded.table) });
}

const normalCreateIds = ['C-FR14-04', 'C-FR14-05', 'C-FR14-12'];
for (const scenario of cases.filter(({ id, fixture }) => fixture === 'seededList' || normalCreateIds.includes(id))) {
  test(`${scenario.id} — ${scenario.title}`, async ({ page, request }, testInfo) => {
    await withCategoryFixture(request, scenario.input, async (fixture) => {
      const view = await openCategoryTable(page);
      if (scenario.fixture === 'seededList') await checkListing(scenario, fixture, view, testInfo);
      else await checkCreation(scenario, fixture, view, page, testInfo);
    });
  });
}
