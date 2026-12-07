const { execFileSync } = require('node:child_process');
const { existsSync, mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { root, local, reports, readStudentId, withBackend, runCollection, tagged, smoke } = require('./newman-runtime.cjs');
const { cases, collection, folder } = require('./fr15-collection.cjs');

const suite = collection();

async function main() {
  mkdirSync(local, { recursive: true });
  const collectionPath = join(local, 'eshop-hw06-fr15.postman_collection.json');
  writeFileSync(collectionPath, JSON.stringify(suite, null, 2) + '\n');
  if (process.argv.includes('--build')) {
    console.log(`Postman collection exported to ${collectionPath}`);
    return;
  }

  const studentId = readStudentId();
  const variables = Object.entries({
    studentId,
    fr15_admin_email: 'admin@eshop.com',
    fr15_admin_password: 'Admin123!',
    fr15_customer_email: 'test@eshop.com',
    fr15_customer_password: 'Test1234!'
  }).map(([key, value]) => ({ key, value }));
  mkdirSync(reports, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await withBackend(async () => {
    const output = await smoke(suite, variables, studentId, 'fr15', timestamp);
    if (process.argv.includes('--smoke-only')) {
      console.log(output);
      return;
    }

    const evidence = new Map();
    const html = join(reports, `fr15-${timestamp}.html`);
    const summary = await runCollection(suite, folder, variables, {
      html,
      onConsole: ([type, payload]) => {
        if (type === 'FR15_RESULT') {
          const result = JSON.parse(payload);
          evidence.set(result.id, result);
        }
      }
    });
    const casesById = cases.map(({ id, title }) => evidence.get(id) ?? {
      id, title, status: 'BLOCKED', blocker: 'The Newman case script produced no evidence record.', requests: []
    });
    const totals = Object.fromEntries(['PASS', 'FAIL', 'OBSERVED', 'BLOCKED'].map((status) => [
      status, casesById.filter((test) => test.status === status).length
    ]));
    const executions = summary.run.executions;
    const nested = casesById.flatMap(({ requests }) => requests);
    const completedNested = nested.filter(({ status }) => status !== undefined);
    const directCount = executions.length - completedNested.length;
    const allTagged = tagged(executions, studentId) && nested.every(({ studentHeaderAttached }) => studentHeaderAttached);
    const report = {
      started: timestamp,
      commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
      baseUrl: 'http://127.0.0.1:3000',
      requestCount: executions.length,
      newmanDirectRequestCount: directCount,
      scriptRequestCount: completedNested.length,
      allRequestsCarryStudentId: allTagged,
      assertions: summary.run.stats.assertions,
      totals,
      newmanFailures: summary.run.failures.map(({ source, error }) => ({ case: source?.name, message: error.message })),
      results: casesById
    };
    const jsonPath = join(reports, `fr15-${timestamp}.json`);
    writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n');
    console.log(`Case results: ${JSON.stringify(totals)}`);
    console.log(`JSON report: ${jsonPath}`);
    if (!existsSync(html)) throw new Error('The HTML reporter did not write its output.');
    console.log(`HTML report: ${html}`);
    if (!allTagged || directCount !== cases.length || totals.FAIL || totals.BLOCKED || summary.run.failures.length) process.exitCode = 1;
  });
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
