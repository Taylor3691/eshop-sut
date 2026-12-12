import { expect, test } from '@playwright/test';
import {
  attachObservation, cases, categoriesUrl, categoryResponseRows, expectRows, openCategoryTable,
  reachTarget, readRows, reloadCategoryTable, waitForCategories, withCategoryFixture,
} from '../../support/fr-14.js';

for (const { id, title, input, expected } of cases.filter(({ fixture }) => fixture === 'deleteCategory')) {
  test(`${id} — ${title}`, async ({ page, request }, testInfo) => {
    await withCategoryFixture(request, input, async ({ before, target }) => {
      const { table } = await openCategoryTable(page);
      await expectRows(table, before);
      if (input.targetRowPosition) {
        const displayed = await readRows(table);
        expect(displayed[input.targetRowPosition - 1], 'Điều kiện đầu: đúng vị trí danh mục đích').toEqual(target);
      }

      page.on('dialog', async (dialog) => {
        if (dialog.type() === 'confirm') await dialog.accept();
        else await dialog.dismiss();
      });
      const rowForId = (currentTable) => currentTable.getByRole('row').filter({
        has: page.getByRole('cell', { name: `#${target.id}`, exact: true }),
      });
      const targetRow = rowForId(table);
      await expect(targetRow.getByRole('cell', { name: target.name, exact: true })).toBeVisible();
      const refreshed = waitForCategories(page).catch(() => null);
      const [deleted] = await Promise.all([
        page.waitForResponse((response) => response.url().startsWith(`${categoriesUrl}/`) && response.request().method() === 'DELETE'),
        targetRow.getByRole('button', { name: 'Xóa', exact: true }).click(),
      ]);
      reachTarget(testInfo, 'Đã bấm Xóa tại dòng được định vị bằng ID và tên.');
      await attachObservation(testInfo, 'xoa-danh-muc', {
        before, target, requestedId: new URL(deleted.url()).pathname.split('/').at(-1), status: deleted.status(),
      });
      expect(deleted.url(), 'Yêu cầu Xóa phải nhắm đúng ID đã chọn').toBe(`${categoriesUrl}/${target.id}`);
      expect(deleted.ok(), 'Yêu cầu Xóa phải thành công').toBe(true);

      const survivors = before.filter(({ id: rowId }) => rowId !== target.id);
      const refresh = await refreshed;
      expect(refresh, 'Admin phải tải lại danh sách sau khi xóa').not.toBeNull();
      const refreshedRows = await categoryResponseRows(refresh);
      expect(refreshedRows).toHaveLength(expected.rowCount);
      await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
      if (expected.targetAbsent) await expect(rowForId(table)).toHaveCount(0);
      if (expected.otherRowsPreserved) await expectRows(table, survivors);

      const reloaded = await reloadCategoryTable(page);
      if (expected.absentAfterReload) await expect(rowForId(reloaded.table)).toHaveCount(0);
      expect(reloaded.rowsFromServer).toHaveLength(expected.rowCount);
      expect(reloaded.rowsFromServer).toEqual(expect.arrayContaining(survivors));
      await expectRows(reloaded.table, survivors);
      await attachObservation(testInfo, 'sau-tai-lai', { deleted: target, remaining: await readRows(reloaded.table) });
    });
  });
}
