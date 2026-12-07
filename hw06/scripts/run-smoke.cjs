const { join } = require('node:path');

const studentId = process.env.HW06_STUDENT_ID?.trim();

if (!studentId) {
  console.error('Set HW06_STUDENT_ID to your student ID before running the smoke check.');
  process.exit(1);
}

const newman = require('newman');
const rootDir = join(__dirname, '..');
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const reportPath = join(rootDir, 'reports', `smoke-${timestamp}.html`);

newman.run({
  collection: join(rootDir, 'postman', 'eshop-hw06.postman_collection.json'),
  environment: join(rootDir, 'postman', 'local.postman_environment.json'),
  envVar: [{ key: 'studentId', value: studentId }],
  folder: 'Environment smoke check',
  timeoutRequest: 5000,
  reporters: ['cli', 'htmlextra'],
  reporter: { htmlextra: { export: reportPath, skipSensitiveData: true } }
}, (error, summary) => {
  if (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  if (summary.run.failures.length > 0 || summary.run.stats.assertions.total === 0) {
    process.exitCode = 1;
  }
});
