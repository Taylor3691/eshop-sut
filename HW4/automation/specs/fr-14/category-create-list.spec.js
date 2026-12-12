import { expect, test } from '@playwright/test';
import {
  attachObservation, cases, expectRows, openCategoryTable, reachTarget, readRows, reloadCategoryTable,
  rowsById, waitForCategories, waitForCategoryWrite, withCategoryFixture,
} from '../../support/fr-14.js';

async function checkListing({ input, expected }, { before }, { table, rowsFromServer }, testInfo) {
  reachTarget(testInfo, 'Đã tải xong dữ liệu danh mục và mở bảng Admin.');
  try {
    if (expected.exactFixtureRows) {
      expect.soft(rowsById(rowsFromServer), 'Danh sách trả về phải khớp fixture').toEqual(before);
      await expectRows(table, before);
    }
    await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
  } finally {
    await attachObservation(testInfo, 'danh-sach', {
      fixtureCount: input.categoryCount, served: rowsFromServer, observed: await readRows(table),
    });
  }
}

async function checkCreation({ input, expected }, { before }, { section, table }, page, testInfo) {
  await expectRows(table, before);
  const field = section.getByPlaceholder('Tên danh mục mới', { exact: true });
  await field.fill(input.name);
  await expect(field).toHaveValue(input.name);
  const [created] = await Promise.all([
    waitForCategoryWrite(page, 'POST'),
    section.getByRole('button', { name: 'Thêm mới', exact: true }).click(),
  ]);
  reachTarget(testInfo, 'Đã gửi thao tác Thêm qua Web Admin.');
  const submittedName = created.request().postDataJSON().name;
  await attachObservation(testInfo, 'phan-hoi-them', { before, submittedName, status: created.status() });
  expect(submittedName).toBe(input.name);
  expect(created.ok(), 'Yêu cầu thêm danh mục phải thành công').toBe(true);
  const { id } = await created.json();
  expect(Number.isInteger(id) && before.every((row) => row.id !== id), 'Danh mục mới phải có ID riêng').toBe(true);
  const next = [...before, { id, name: input.name }];
  try {
    await expectRows(table, next);
    await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
    if (expected.nameFoundExactlyOnce) {
      await expect(table.getByRole('cell', { name: input.name, exact: true })).toHaveCount(1);
    }
  } finally {
    await attachObservation(testInfo, 'bang-sau-them', { added: { id, name: input.name }, actual: await readRows(table) });
  }

  const reloaded = await reloadCategoryTable(page);
  try {
    if (expected.foundAfterReload) {
      expect.soft(rowsById(reloaded.rowsFromServer)).toEqual(rowsById(next));
      await expectRows(reloaded.table, next);
    }
    if (expected.existingRowsPreserved) {
      expect(await readRows(reloaded.table)).toEqual(expect.arrayContaining(before));
    }
  } finally {
    await attachObservation(testInfo, 'them-va-tai-lai', {
      before, added: { id, name: input.name }, served: reloaded.rowsFromServer, after: await readRows(reloaded.table),
    });
  }
}

async function checkRequiredName({ input, expected }, { before }, { section, table }, page, testInfo) {
  await expectRows(table, before);
  const field = section.getByPlaceholder('Tên danh mục mới', { exact: true });
  const submit = section.getByRole('button', { name: 'Thêm mới', exact: true });
  await field.fill(input.name);
  await expect(field).toHaveValue(input.name);

  let response;
  let refreshedStatus;
  const disabled = await submit.isDisabled();
  if (!disabled) {
    const required = await field.evaluate((element) => element.validity.valueMissing);
    if (required) {
      await field.evaluate((element) => element.addEventListener('invalid', () => {
        element.setAttribute('data-fr14-invalid', 'true');
      }, { once: true }));
      await submit.click();
      await expect(field).toHaveAttribute('data-fr14-invalid', 'true');
    } else {
      // Dùng lượt tải nền nếu có để lấy trạng thái bảng trước khi reload.
      const refreshed = waitForCategories(page, 3_000).catch(() => null);
      [response] = await Promise.all([
        waitForCategoryWrite(page, 'POST'), submit.click(),
      ]);
      if (response.ok()) {
        const refresh = await refreshed;
        if (refresh) {
          await refresh.finished();
          refreshedStatus = refresh.status();
          await table.evaluate(() => new Promise((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(resolve));
          }));
        }
      }
    }
  }
  reachTarget(testInfo, 'Đã quan sát nút bị vô hiệu hóa, kiểm tra của trình duyệt hoặc phản hồi khi thử thêm tên rỗng.');

  const submittedName = response?.request().postDataJSON().name ?? null;
  const beforeReload = await readRows(table);
  await attachObservation(testInfo, 'ten-rong-truoc-tai-lai', {
    before, disabled, submittedName, status: response?.status() ?? null, refreshedStatus, actual: beforeReload,
  });
  if (response) expect.soft(submittedName, 'Giá trị gửi từ form tên rỗng').toBe(input.name);
  expect.soft(beforeReload, 'Số dòng ngay sau thao tác tên rỗng').toHaveLength(expected.rowCount);
  expect.soft(beforeReload.filter(({ name }) => name === ''), 'Dòng tên rỗng trước tải lại').toHaveLength(expected.blankRows);
  if (expected.existingRowsPreserved) expect.soft(beforeReload).toEqual(expect.arrayContaining(before));

  const reloaded = await reloadCategoryTable(page);
  const served = reloaded.rowsFromServer;
  const blankRowsOnServer = served.filter(({ name }) => name === '').length;
  expect.soft(served, 'Số dòng lưu sau khi thử thêm tên rỗng').toHaveLength(expected.rowCount);
  expect.soft(blankRowsOnServer, 'Dòng tên rỗng đã lưu').toBe(expected.blankRows);
  if (expected.unchangedAfterReload) {
    expect.soft(rowsById(served), 'Tập ID và tên đã lưu phải giữ nguyên sau tải lại').toEqual(before);
  }
  try {
    if (expected.unchangedAfterReload) await expectRows(reloaded.table, before);
  } finally {
    const actual = await readRows(reloaded.table);
    await attachObservation(testInfo, 'ten-rong-sau-tai-lai', {
      before, disabled, submittedName, status: response?.status() ?? null, served, actual,
      blankRows: actual.filter(({ name }) => name === '').length,
    });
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
