const { spawn } = require('node:child_process');
const { existsSync, readFileSync, writeFileSync } = require('node:fs');
const { createServer } = require('node:net');
const { join, resolve } = require('node:path');
const newman = require('newman');

const root = join(__dirname, '..');
const local = join(root, '.local');
const backend = join(local, 'backend');
const reports = process.env.HW06_REPORT_DIR ? resolve(process.env.HW06_REPORT_DIR) : join(root, 'reports');
const environment = join(root, 'postman', 'local.postman_environment.json');

function readStudentId() {
  const file = join(local, 'student-id.txt');
  const id = process.env.HW06_STUDENT_ID?.trim() ||
    (existsSync(file) ? readFileSync(file, 'utf8').split(/\r?\n/, 1)[0].trim() : '');
  if (!id) throw new Error('Provide the student ID in HW06_STUDENT_ID or hw06/.local/student-id.txt.');
  return id;
}

function checkBackend() {
  if (!existsSync(join(backend, 'node_modules', 'sqlite3'))) throw new Error('Run npm --prefix hw06 run setup:backend first.');
  for (const file of ['server.js', 'database.js']) {
    if (!readFileSync(join(root, '..', 'backend', file)).equals(readFileSync(join(backend, file)))) {
      throw new Error(`The isolated ${file} differs from the checkout. Run npm --prefix hw06 run setup:backend.`);
    }
  }
}

function checkPort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', () => reject(new Error('Port 3000 must be free for the isolated backend.')));
    probe.listen(3000, () => probe.close(resolve));
  });
}

function waitForBackend(server, readyMessage) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error(`The isolated backend did not start.\n${output}`)), 10000);
    server.once('error', (error) => { clearTimeout(timer); reject(error); });
    server.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Backend exited with code ${code}.\n${output}`)); });
    server.stderr.on('data', (chunk) => { output = (output + chunk).slice(-4000); });
    server.stdout.on('data', (chunk) => {
      output = (output + chunk).slice(-4000);
      if (output.includes('Server is running') && output.includes(readyMessage)) {
        clearTimeout(timer);
        resolve();
      }
    });
  });
}

async function withBackend(run, { preload, env = {}, readyMessage = 'Database initialized and seeded' } = {}) {
  checkBackend();
  await checkPort();
  const args = preload ? ['--require', preload, 'server.js'] : ['server.js'];
  const server = spawn(process.execPath, args, { cwd: backend, env: { ...process.env, ...env },
    windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    await waitForBackend(server, readyMessage);
    return await run();
  } finally {
    server.kill();
  }
}

function runCollection(collection, folder, variables, { onConsole, onBeforeItem, onItem, onRequest, html } = {}) {
  return new Promise((resolve, reject) => {
    const reporter = { cli: { noConsole: true } };
    if (html) reporter.htmlextra = { export: html, skipSensitiveData: true };
    const execution = newman.run({ collection, environment, envVar: variables, folder,
      timeoutRequest: 5000, timeoutScript: 30000, reporters: Object.keys(reporter), reporter },
    (error, summary) => error ? reject(error) : resolve(summary));
    if (onConsole) execution.on('console', (_error, { messages }) => onConsole(messages));
    if (onBeforeItem) execution.on('beforeItem', (_error, args) => onBeforeItem(args));
    if (onItem) execution.on('item', (_error, args) => onItem(args));
    if (onRequest) execution.on('request', (_error, args) => onRequest(args));
  });
}

function tagged(executions, studentId) {
  return executions.every(({ request }) => request?.headers.get('X-Student-Id') === studentId);
}

async function smoke(collection, variables, studentId, name, timestamp) {
  const lines = [];
  const summary = await runCollection(collection, 'Environment smoke check', variables, { onConsole: (messages) => lines.push(...messages) });
  if (summary.run.failures.length || summary.run.executions.length !== 1 || !tagged(summary.run.executions, studentId)) {
    throw new Error('The catalog smoke check or student header verification failed.');
  }
  const output = lines.join('\n');
  writeFileSync(join(local, `${name}-smoke-console-${timestamp}.log`), output + '\n');
  return output;
}

module.exports = { root, local, backend, reports, readStudentId, withBackend, runCollection, tagged, smoke };
