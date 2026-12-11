import { defineConfig } from '@playwright/test';

const feature = process.env.RUN_FEATURE ?? 'local';
const browser = process.env.RUN_BROWSER ?? 'all';
const startedAt = process.env.RUN_TIMESTAMP ?? new Date().toISOString();

export default defineConfig({
  testDir: './tests',
  timeout: 20_000,
  expect: { timeout: 4_000 },
  workers: 1,
  retries: 0,
  outputDir: `test-results/${feature}/${browser}`,
  reporter: [
    ['line'],
    ['html', {
      open: 'never',
      outputFolder: `reports/${feature}/${browser}`,
      title: `Run by: 23120117 | ${feature} | ${browser} | ${startedAt}`,
    }],
    ['json', { outputFile: `results/${feature}/${browser}.json` }],
  ],
  use: {
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'edge', use: { browserName: 'chromium', channel: 'msedge' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
});
