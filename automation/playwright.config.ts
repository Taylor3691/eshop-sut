import { defineConfig, devices } from '@playwright/test';
import { CONFIG } from './utils/config';

const STUDENT_ID = CONFIG.studentId;
const RUN_TIMESTAMP = new Date().toISOString();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // Run with 1 worker to avoid SQLite state collisions (lockout counters, cart, orders) across browsers
  workers: 1,
  timeout: 30_000,
  expect: {
    timeout: 7_000,
  },

  metadata: {
    runBy: `Run by: ${STUDENT_ID}`,
    studentId: STUDENT_ID,
    timestamp: RUN_TIMESTAMP,
    sut: 'EShop (Storefront + Admin)',
  },

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'reports/html-report',
        open: 'never',
      },
    ],
    [
      './reporters/stamp-html-reporter.ts',
      {
        reportDir: 'reports/html-report',
        studentId: STUDENT_ID,
        timestamp: RUN_TIMESTAMP,
      },
    ],
  ],

  use: {
    baseURL: CONFIG.storefrontUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
