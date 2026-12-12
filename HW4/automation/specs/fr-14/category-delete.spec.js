import { expect, test } from '@playwright/test';
import {
  attachObservation, cases, categoriesUrl, expectRows, openCategoryTable, reachTarget, readRows,
  reloadCategoryTable, rowsById, waitForCategoryWrite, withCategoryFixture,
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
      const [deleted] = await Promise.all([
        waitForCategoryWrite(page, 'DELETE'),
        targetRow.getByRole('button', { name: 'Xóa', exact: true }).click(),
      ]);
      reachTarget(testInfo, 'Đã bấm Xóa tại dòng được định vị bằng ID và tên.');
      await attachObservation(testInfo, 'xoa-danh-muc', {
        before, target, requestedId: new URL(deleted.url()).pathname.split('/').at(-1), status: deleted.status(),
      });
      expect(deleted.url(), 'Yêu cầu Xóa phải nhắm đúng ID đã chọn').toBe(`${categoriesUrl}/${target.id}`);
      expect(deleted.ok(), 'Yêu cầu Xóa phải thành công').toBe(true);

      const survivors = before.filter(({ id: rowId }) => rowId !== target.id);
      try {
        await expect(table.locator('tbody tr')).toHaveCount(expected.rowCount);
        if (expected.targetAbsent) await expect(rowForId(table)).toHaveCount(0);
        if (expected.otherRowsPreserved) await expectRows(table, survivors);
      } finally {
        await attachObservation(testInfo, 'bang-sau-xoa', { deleted: target, actual: await readRows(table) });
      }

      const reloaded = await reloadCategoryTable(page);
      try {
        expect.soft(rowsById(reloaded.rowsFromServer)).toEqual(survivors);
        if (expected.absentAfterReload) await expect(rowForId(reloaded.table)).toHaveCount(0);
        await expectRows(reloaded.table, survivors);
      } finally {
        await attachObservation(testInfo, 'sau-tai-lai', {
          deleted: target, served: reloaded.rowsFromServer, remaining: await readRows(reloaded.table),
        });
      }
    });
  });
}
