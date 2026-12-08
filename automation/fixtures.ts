import { test as base } from '@playwright/test';
import { resetDb } from './helpers/db';

export const test = base.extend<{ resetDatabase: void }>({
  resetDatabase: [async ({}, use) => {
    await resetDb();
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';
