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

async function checkRequiredName({ input, expected }, { before }, { section, table }, page, testInfo) {
  await expectRows(table, before);
  const field = section.getByPlaceholder('Tên danh mục mới', { exact: true });
  const submit = section.getByRole('button', { name: 'Thêm mới', exact: true });
  await field.fill(input.name);
  await expect(field).toHaveValue(input.name);

  let response;
  const disabled = await submit.isDisabled();
  if (!disabled) {
    const required = await field.evaluate((element) => element.validity.valueMissing);
    if (required) {
      await submit.click();
      await expect.poll(() => field.evaluate((element) => element.matches(':user-invalid'))).toBe(true);
    } else {
      const refreshed = waitForCategories(page).catch(() => null);
      [response] = await Promise.all([
        page.waitForResponse((item) => item.url() === categoriesUrl && item.request().method() === 'POST'),
        submit.click(),
      ]);
      expect(response.request().postDataJSON().name).toBe(input.name);
      if (response.ok()) {
        const refresh = await refreshed;
        expect(refresh, 'Admin phải tải lại danh sách khi phản hồi Thêm thành công').not.toBeNull();
        await categoryResponseRows(refresh);
      }
    }
  }
  reachTarget(testInfo, 'Đã quan sát nút bị vô hiệu hóa, kiểm tra của trình duyệt hoặc phản hồi khi thử thêm tên rỗng.');

  const reloaded = await reloadCategoryTable(page);
  await expectRows(reloaded.table, reloaded.rowsFromServer);
  const actual = await readRows(reloaded.table);
  const blankRows = actual.filter(({ name }) => name === '').length;
  await attachObservation(testInfo, 'ten-rong-sau-tai-lai', {
    before, disabled, submittedName: response?.request().postDataJSON().name ?? null,
    status: response?.status() ?? null, served: reloaded.rowsFromServer, actual, blankRows,
  });
  expect.soft(actual, 'Số dòng sau khi thử thêm tên rỗng').toHaveLength(expected.rowCount);
  expect.soft(blankRows, 'Số dòng có tên rỗng').toBe(expected.blankRows);
  if (expected.existingRowsPreserved) expect.soft(actual).toEqual(expect.arrayContaining(before));
  if (expected.unchangedAfterReload) {
    expect.soft([...actual].sort((a, b) => a.id - b.id), 'Tập ID và tên phải giữ nguyên sau tải lại').toEqual(before);
  }
}

const listOrCreate = cases.filter(({ fixture }) => fixture === 'seededList' || fixture === 'addCategory');
for (const scenario of listOrCreate) {
  test(`${scenario.id} — ${scenario.title}`, async ({ page, request }, testInfo) => {
    await withCategoryFixture(request, scenario.input, async (fixture) => {
      const view = await openCategoryTable(page);
      if (scenario.fixture === 'seededList') await checkListing(scenario, fixture, view, testInfo);
      else if (scenario.input.name === '') await checkRequiredName(scenario, fixture, view, page, testInfo);
      else await checkCreation(scenario, fixture, view, page, testInfo);
    });
  });
}
