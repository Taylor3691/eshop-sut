const { execFileSync } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const { existsSync, mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { root, local, backend, reports, readStudentId, withBackend, runCollection, smoke } = require('./newman-runtime.cjs');
const { cases, collection, folder, email, storedUsage, cartFixtureName, cartFixturePrice } = require('./fr09-collection.cjs');

const suite = collection();
const timeZone = 'Asia/Ho_Chi_Minh';
const testDate = (instant) => new Intl.DateTimeFormat('sv-SE', { timeZone }).format(instant);

function usageReader(db) {
  const query = db.prepare(`SELECT COUNT(*) AS count FROM coupon_usage
    JOIN coupons ON coupons.id = coupon_usage.coupon_id
    JOIN users ON users.id = coupon_usage.user_id
    WHERE coupons.code = ? AND users.email = ?`);
  return (number) => (storedUsage[number] ?? []).map(([code, user]) => ({ code, user, count: query.get(code, email(number, user)).count }));
}

function verifyFixtures(db) {
  const coupons = db.prepare('SELECT code, type, discount_value, min_order_amount, expired_at, is_active, max_uses_per_user FROM coupons ORDER BY code').all();
  const names = new Set(coupons.map(({ code }) => code));
  if (names.has('FR09_UNKNOWN') || !['SAVE10', 'BIGBUY', 'VIP100', 'INACTIVE10', 'DATE10-PREV', 'DATE10-TODAY', 'DATE10-NEXT', 'EQUAL100', 'OVER150'].every((code) => names.has(code))) {
    throw new Error('The coupon catalog does not contain the required isolated fixture set.');
  }
  const product = db.prepare('SELECT id, name, price FROM products WHERE name = ?').get(cartFixtureName);
  if (!product || product.price !== cartFixturePrice) throw new Error('The controlled cart fixture is missing or has the wrong price.');
  const readUsage = usageReader(db);
  const usageBefore = new Map();
  for (const { number } of cases) {
    if (!storedUsage[number]) continue;
    const actual = readUsage(number);
    if (actual.some(({ count }, index) => count !== storedUsage[number][index][2])) {
      throw new Error(`Initial usage counts did not match the fixture plan for case ${number}.`);
    }
    usageBefore.set(number, actual);
  }
  return { coupons, cartItem: { ...product, quantity: 1 }, readUsage, usageBefore };
}

function json(response) {
  try { return response.json(); } catch { return undefined; }
}

function responseRecord(name, { request, response }) {
  const [, stage, label] = name.split(' | ');
  const path = request?.url.getPath();
  const record = { stage, label, method: request?.method, path, status: response?.code ?? null };
  if (!response) return record;
  if (path === '/api/apply-coupon') {
    const data = json(response);
    record.mediaType = response.headers.get('Content-Type');
    record.responseShape = data && typeof data === 'object' && !Array.isArray(data)
      ? Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value]))
      : data === undefined ? 'non-JSON or empty' : typeof data;
    record.values = Object.fromEntries(['success', 'coupon_id', 'discount_amount', 'final_amount', 'error'].filter((key) => Object.hasOwn(data ?? {}, key)).map((key) => [key, data[key]]));
  }
  if (path === '/api/cart' && request.method === 'GET') {
    const data = json(response);
    if (Array.isArray(data)) record.cartSubtotal = data.reduce((sum, row) => sum + row.price * row.quantity, 0);
  }
  return record;
}

function summarize(summary, requests, witnesses, capturedParallel, crossesDate) {
  return cases.map(({ number, id, title, observe, steps }) => {
    const executions = requests.get(id) ?? [];
    const failures = summary.run.failures.filter(({ source }) => source?.name?.startsWith(`${id} | `)).map(({ source, error }) => ({
      request: source.name, type: error.name, message: error.message
    }));
    const snapshots = witnesses.get(number);
    const parallel = number === 40 ? capturedParallel : undefined;
    let blocker;
    if (executions.filter(({ stage }) => stage === 'target').length + (number === 40 ? 1 : 0) !==
        steps.filter((step) => !step(number).name.includes(' | setup | ')).length || executions.some(({ status }) => status === null)) {
      blocker = 'An expected case request did not complete.';
    }
    if (failures.some(({ request }) => request.includes(' | setup | '))) blocker = 'A fixture setup assertion failed.';
    else if (failures.some(({ type }) => type !== 'AssertionError')) blocker = 'A Newman script or transport error prevented a reliable result.';
    if (snapshots && snapshots.after.length !== (number === 34 ? 2 : number === 21 || number === 22 ? 2 : 1)) {
      blocker = snapshots.error || 'Expected usage readbacks were not captured.';
    }
    if (number === 40 && (!parallel?.overlap || executions.filter(({ path }) => path === '/api/apply-coupon').length !== 2)) {
      blocker = parallel?.blocker || 'Both concurrent requests and their overlap were not recorded.';
    }
    if (crossesDate && number >= 12 && number <= 14) blocker = 'Evaluation date changed during the run.';

    const finalUsage = snapshots?.after.at(-1)?.counts;
    if (number === 37 && finalUsage && finalUsage.find(({ user }) => user === 'B').count !== 2) {
      failures.push({ request: 'Independent usage readback', message: 'The other fixture account\'s usage changed.' });
    }
    if (number === 40 && finalUsage && finalUsage[0].count > 2) {
      failures.push({ request: 'Independent usage readback', message: 'Concurrent applications exceeded the coupon usage limit.' });
    }
    return { id, title, status: blocker ? 'BLOCKED' : failures.length ? 'FAIL' : observe ? 'OBSERVED' : 'PASS',
      blocker, requests: executions, usage: snapshots, parallel, failures };
  });
}

async function main() {
  mkdirSync(local, { recursive: true });
  const collectionPath = join(local, 'eshop-hw06-fr09.postman_collection.json');
  writeFileSync(collectionPath, JSON.stringify(suite, null, 2) + '\n');
  if (process.argv.includes('--build')) {
    console.log(`Postman collection exported to ${collectionPath}`);
    return;
  }

  const studentId = readStudentId();
  const started = new Date();
  const timestamp = started.toISOString().replace(/[:.]/g, '-');
  const date = testDate(started);
  const password = randomBytes(18).toString('hex');
  const variables = [{ key: 'studentId', value: studentId }, { key: 'fr09FixturePassword', value: password }];
  mkdirSync(reports, { recursive: true });

  await withBackend(async () => {
    const output = await smoke(suite, variables, studentId, 'fr09', timestamp);
    if (process.argv.includes('--smoke-only')) {
      console.log(output);
      return;
    }

    const db = new DatabaseSync(join(backend, 'database.sqlite'), { readOnly: true });
    try {
      const fixtures = verifyFixtures(db);
      variables.push({ key: 'fr09CartItem', value: JSON.stringify(fixtures.cartItem) });
      const witnesses = new Map([...fixtures.usageBefore].map(([number, before]) => [number, { before, after: [] }]));
      const requests = new Map();
      let requestCount = 0;
      let allTagged = true;
      let activeItemName;
      let parallel;
      const html = join(reports, `fr09-${timestamp}.html`);
      const summary = await runCollection(suite, folder, variables, {
        html,
        onConsole: ([type, payload]) => { if (type === 'FR09_PARALLEL') parallel = JSON.parse(payload); },
        onBeforeItem: ({ item }) => { activeItemName = item.name; },
        onRequest: (event) => {
          requestCount++;
          allTagged = allTagged && event.request?.headers.get('X-Student-Id') === studentId;
          const name = event.item?.name || activeItemName;
          if (!name) return;
          const id = name.split(' | ', 1)[0];
          if (!requests.has(id)) requests.set(id, []);
          requests.get(id).push(responseRecord(name, event));
        },
        onItem: ({ item }) => {
          const match = /^TC-COUPON-(\d+) \| (?:target|parallel) \| (.+)$/.exec(item.name);
          if (!match) return;
          const number = Number(match[1]);
          const record = witnesses.get(number);
          if (!record) return;
          try { record.after.push({ step: match[2], counts: fixtures.readUsage(number) }); } catch (error) { record.error = error.message; }
        }
      });
      const crossedDate = date !== testDate(new Date());
      const results = summarize(summary, requests, witnesses, parallel, crossedDate);
      const totals = Object.fromEntries(['PASS', 'FAIL', 'OBSERVED', 'BLOCKED'].map((status) => [
        status, results.filter((test) => test.status === status).length
      ]));
      const report = { started: started.toISOString(), evaluationDate: date, timeZone,
        commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
        baseUrl: 'http://127.0.0.1:3000', requestCount,
        allRequestsCarryStudentId: allTagged, assertions: summary.run.stats.assertions, totals,
        couponFixtures: fixtures.coupons, results };
      const jsonPath = join(reports, `fr09-${timestamp}.json`);
      writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n');
      console.log(`Case results: ${JSON.stringify(totals)}`);
      console.log(`JSON report: ${jsonPath}`);
      if (!existsSync(html)) throw new Error('The Newman HTML reporter did not write its report.');
      console.log(`HTML report: ${html}`);
      if (!allTagged || requestCount !== summary.run.stats.requests.total || totals.FAIL || totals.BLOCKED || summary.run.failures.length) process.exitCode = 1;
    } finally {
      db.close();
    }
  }, { preload: join(__dirname, 'seed-fr09.cjs'), readyMessage: 'FR-09 fixtures ready',
    env: { HW06_FR09_FIXTURE_PASSWORD: password, HW06_FR09_DATE: date } });
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
