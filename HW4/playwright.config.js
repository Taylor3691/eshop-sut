import { defineConfig } from '@playwright/test';

const studentId = process.env.STUDENT_ID?.trim();
if (!studentId || !/^\d{8}$/.test(studentId)) {
  throw new Error('Cần đặt STUDENT_ID là MSSV thực gồm 8 chữ số trước khi chạy.');
}

const startedAt = new Date().toISOString();

export default defineConfig({
  testDir: './automation',
  workers: 1,
  retries: 0,
  forbidOnly: true,
  reporter: [
    ['list'],
    ['html', { open: 'never', title: `Run by: ${studentId} | ${startedAt}` }],
  ],
  use: {
    baseURL: 'http://localhost:5173',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
