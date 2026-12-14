import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  testDir: path.join(here, 'tests'),
  testMatch: 'fr17.spec.js',
  timeout: 20_000,
  expect: { timeout: 4_000 },
  workers: 1,
  retries: 0,
  outputDir: path.join(here, 'run', 'test-results'),
  reporter: [['line']],
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'edge', use: { browserName: 'chromium', channel: 'msedge' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
});
