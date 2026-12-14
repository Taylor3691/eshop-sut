import path from 'node:path';
import { defineConfig } from '@playwright/test';

const feature = process.env.RUN_FEATURE ?? 'local';
const browser = process.env.RUN_BROWSER ?? 'all';
const startedAt = process.env.RUN_TIMESTAMP ?? new Date().toISOString();
const artifactRoot = process.env.RUN_ARTIFACT_ROOT ?? process.cwd();

export default defineConfig({
  testDir: './tests',
  metadata: { runBy: 'Run by: 23120117', runTimestamp: startedAt },
  timeout: 20_000,
  expect: { timeout: 4_000 },
  workers: 1,
  retries: 0,
  outputDir: path.join(artifactRoot, 'test-results', feature, browser),
  reporter: [
    ['line'],
    ['html', {
      open: 'never',
      outputFolder: path.join(artifactRoot, 'reports', feature, browser),
      title: `Run by: 23120117 | ${feature} | ${browser} | ${startedAt}`,
    }],
    ['json', { outputFile: path.join(artifactRoot, 'results', feature, `${browser}.json`) }],
  ],
  use: {
    screenshot: 'only-on-failure',
    trace: 'off',
  },
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'edge', use: { browserName: 'chromium', channel: 'msedge' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
});
