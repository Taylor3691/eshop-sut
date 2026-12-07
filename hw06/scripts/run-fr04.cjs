const { execFileSync, spawn } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const { existsSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { createServer } = require('node:net');
const { join, resolve } = require('node:path');
const newman = require('newman');
const { caseId, cases, collection, folder } = require('./fr04-collection.cjs');

const root = join(__dirname, '..');
const local = join(root, '.local');
const backend = join(local, 'backend');
const reports = process.env.HW06_REPORT_DIR ? resolve(process.env.HW06_REPORT_DIR) : join(root, 'reports');
const environment = join(root, 'postman', 'local.postman_environment.json');
const studentFile = join(local, 'student-id.txt');
const suite = collection();
const profileFields = ['name', 'shipping_address', 'phone', 'email', 'role'];

function startBackend(fixturePassword) {
  return spawn(process.execPath, ['--require', join(__dirname, 'seed-fr04.cjs'), 'server.js'], {
    cwd: backend,
    env: { ...process.env, HW06_FIXTURE_PASSWORD: fixturePassword },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true
  });
}

function waitForBackend(server) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error(`Isolated backend did not start.\n${output}`)), 10000);
    server.once('error', (error) => { clearTimeout(timeout); reject(error); });
    server.once('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`Isolated backend exited with code ${code}.\n${output}`));
    });
    server.stderr.on('data', (chunk) => { output = (output + chunk).slice(-4000); });
    server.stdout.on('data', (chunk) => {
      output = (output + chunk).slice(-4000);
      if (output.includes('Server is running') && output.includes('FR-04 fixtures ready')) {
        clearTimeout(timeout);
        resolve();
      }
    });
  });
}

function checkPort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', (error) => reject(new Error(`Port 3000 must be free for the isolated run. ${error.message}`)));
    probe.listen(3000, () => probe.close(resolve));
  });
}

function run(folderName, variables, reportPath, onConsole) {
  return new Promise((resolve, reject) => {
    const reporter = { cli: { noConsole: true } };
    if (reportPath) reporter.htmlextra = { export: reportPath, skipSensitiveData: true };
    const execution = newman.run({
      collection: suite,
      environment,
      envVar: variables,
      folder: folderName,
      timeoutRequest: 5000,
      reporters: Object.keys(reporter),
      reporter
    }, (error, summary) => error ? reject(error) : resolve(summary));
    if (onConsole) execution.on('console', onConsole);
  });
}

function headerCheck(executions, studentId) {
  return executions.every(({ request }) => request?.headers.get('X-Student-Id') === studentId);
}

function responseData(response) {
  try { return response.json(); } catch { return undefined; }
}

function record(execution) {
  const { item, response } = execution;
  const [, stage, label] = item.name.split(' | ');
  const result = { stage, label, httpStatus: response?.code ?? null };
  if (stage === 'observe' && response) {
    const data = responseData(response);
    result.profile = Object.fromEntries(profileFields.filter((key) => Object.hasOwn(data ?? {}, key)).map((key) => [key, data[key]]));
  }
  if (stage === 'target' && response) {
    const data = responseData(response);
    result.mediaType = response.headers.get('Content-Type');
    result.shape = data && typeof data === 'object' && !Array.isArray(data)
      ? Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value]))
      : data === undefined ? 'non-JSON or empty' : Array.isArray(data) ? 'array' : data === null ? 'null' : typeof data;
  }
  return result;
}

function summarize(summary) {
  const tests = suite.item.find((item) => item.name === folder).item;
  return cases.map(({ number, title }, index) => {
    const id = caseId(number);
    const executions = summary.run.executions.filter(({ item }) => item.name.startsWith(`${id} | `));
    const failures = summary.run.failures.filter(({ source }) => source?.name?.startsWith(`${id} | `));
    const blocked = executions.length !== tests[index].item.length || executions.some(({ response }) => !response) ||
      failures.some(({ source }) => source.name.includes(' | setup | '));
    const status = blocked ? 'BLOCKED' : failures.length ? 'FAIL' : number >= 18 && number <= 35 ? 'OBSERVED' : 'PASS';
    return { id, title, status, requests: executions.map(record), failures: failures.map(({ source, error }) => ({
      request: source.name, message: error.message
    })) };
  });
}

async function main() {
  mkdirSync(local, { recursive: true });
  const exportPath = join(local, 'eshop-hw06-fr04.postman_collection.json');
  writeFileSync(exportPath, JSON.stringify(suite, null, 2) + '\n');
  if (process.argv.includes('--build')) {
    console.log(`Postman collection exported to ${exportPath}`);
    return;
  }

  const studentId = process.env.HW06_STUDENT_ID?.trim() ||
    (existsSync(studentFile) ? readFileSync(studentFile, 'utf8').split(/\r?\n/, 1)[0].trim() : '');
  if (!studentId) throw new Error('Provide your student ID in HW06_STUDENT_ID or hw06/.local/student-id.txt.');
  if (!existsSync(join(backend, 'node_modules', 'sqlite3'))) throw new Error('Run npm --prefix hw06 run setup:backend first.');

  await checkPort();
  const fixturePassword = randomBytes(18).toString('hex');
  const variables = [{ key: 'studentId', value: studentId }, { key: 'fr04FixturePassword', value: fixturePassword }];
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  mkdirSync(reports, { recursive: true });
  const server = startBackend(fixturePassword);

  try {
    await waitForBackend(server);
    const smokeLog = [];
    const smoke = await run('Environment smoke check', variables, undefined, (_error, { messages }) => smokeLog.push(...messages));
    if (smoke.run.failures.length || smoke.run.executions.length !== 1 || !headerCheck(smoke.run.executions, studentId)) {
      throw new Error('The catalog smoke check or the student header verification failed.');
    }
    writeFileSync(join(local, `fr04-smoke-console-${timestamp}.log`), smokeLog.join('\n') + '\n');
    if (process.argv.includes('--smoke-only')) {
      console.log(smokeLog.join('\n'));
      return;
    }

    const htmlPath = join(reports, `fr04-${timestamp}.html`);
    const summary = await run(folder, variables, htmlPath);
    const results = summarize(summary);
    const totals = Object.fromEntries(['PASS', 'FAIL', 'OBSERVED', 'BLOCKED'].map((status) => [
      status, results.filter((test) => test.status === status).length
    ]));
    const allTagged = headerCheck(summary.run.executions, studentId);
    const report = {
      started: timestamp,
      commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
      baseUrl: 'http://127.0.0.1:3000',
      requestCount: summary.run.executions.length,
      allRequestsCarryStudentId: allTagged,
      totals,
      results
    };
    const jsonPath = join(reports, `fr04-${timestamp}.json`);
    writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n');
    console.log(`Case results: ${JSON.stringify(totals)}`);
    console.log(`JSON report: ${jsonPath}`);
    if (!existsSync(htmlPath)) throw new Error('The Newman HTML reporter did not write the report.');
    console.log(`HTML report: ${htmlPath}`);
    if (!allTagged || totals.FAIL || totals.BLOCKED || summary.run.failures.length) process.exitCode = 1;
  } finally {
    server.kill();
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
