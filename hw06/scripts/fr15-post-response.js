const scenario = JSON.parse(pm.variables.get('fr15Scenario'));
const studentId = String(pm.environment.get('studentId') || '').trim();
const baseUrl = pm.environment.get('baseUrl');
const result = { id: scenario.id, title: scenario.title, requests: [], observations: {}, failures: [] };
const catalogPath = '/api/products';
const categoryPath = '/api/categories';
const fields = ['id', 'name', 'price', 'category_id', 'description', 'imageUrl'];
let eventOrder = 0;

function requireFixture(condition, message) {
  if (!condition) throw new Error(message);
}

function check(label, verify) {
  pm.test(`${scenario.id} | ${label}`, () => {
    try { verify(); } catch (error) {
      result.failures.push({ label, message: error.message });
      throw error;
    }
  });
}

function json(response) {
  try { return response.json(); } catch { return undefined; }
}

function shape(value) {
  if (value === undefined) return 'non-JSON or empty';
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (typeof value !== 'object') return typeof value;
  return Object.fromEntries(Object.entries(value).map(([key, field]) => [key,
    field === null ? 'null' : Array.isArray(field) ? 'array' : typeof field]));
}

function send(label, method, path, { auth = 'admin', body, raw } = {}) {
  requireFixture(Boolean(studentId), 'Student ID is required for supporting requests.');
  const header = { 'X-Student-Id': studentId };
  if (auth === 'invalid') header.Authorization = 'Bearer not-a-jwt';
  if (auth === 'admin' || auth === 'customer') {
    const token = pm.collectionVariables.get(`fr15_${auth}_token`);
    requireFixture(Boolean(token), `The ${auth} fixture token is missing.`);
    header.Authorization = `Bearer ${token}`;
  }
  const request = { url: baseUrl + path, method, header };
  if (body !== undefined || raw !== undefined) {
    header['Content-Type'] = 'application/json';
    request.body = { mode: 'raw', raw: raw ?? JSON.stringify(body) };
  }
  const evidence = { label, method, path, started: Date.now(), dispatchOrder: ++eventOrder, studentHeaderAttached: header['X-Student-Id'] === studentId };
  result.requests.push(evidence);
  return new Promise((resolve, reject) => {
    pm.sendRequest(request, (error, response) => {
      evidence.completed = Date.now();
      evidence.completionOrder = ++eventOrder;
      if (error || !response) {
        reject(new Error(`${label}: request did not receive an HTTP response.`));
        return;
      }
      evidence.status = response.code;
      evidence.mediaType = response.headers.get('Content-Type');
      evidence.responseShape = shape(json(response));
      resolve(response);
    });
  });
}

async function signIn(role) {
  const key = `fr15_${role}_token`;
  if (pm.collectionVariables.get(key)) return;
  const response = await send(`Sign in as ${role}`, 'POST', '/api/login', { auth: 'none', body: {
    email: pm.environment.get(`fr15_${role}_email`), password: pm.environment.get(`fr15_${role}_password`)
  } });
  const token = json(response)?.token;
  requireFixture(response.code === 200 && Boolean(token), `Could not sign in as the seeded ${role}.`);
  pm.collectionVariables.set(key, token);
}

function products(response) {
  const data = json(response);
  requireFixture(response.code === 200 && Array.isArray(data) && data.every((row) => Number.isInteger(row.id)),
    'Catalog readback did not return a product list with numeric IDs.');
  return data.map((row) => Object.fromEntries(fields.filter((field) => Object.hasOwn(row, field)).map((field) => [field, row[field]])))
    .sort((left, right) => left.id - right.id);
}

async function catalog(label) {
  return products(await send(label, 'GET', catalogPath, { auth: 'none' }));
}

async function categories(label) {
  const response = await send(label, 'GET', categoryPath, { auth: 'none' });
  const data = json(response);
  requireFixture(response.code === 200 && Array.isArray(data), 'Category readback failed.');
  return data;
}

function difference(previous, current) {
  const ids = new Set(previous.map(({ id }) => id));
  return current.filter(({ id }) => !ids.has(id));
}

async function restore(baseline, current) {
  for (const { id } of difference(baseline, current)) {
    const response = await send(`Clean up product ${id}`, 'DELETE', `${catalogPath}/${id}`);
    requireFixture(response.code >= 200 && response.code < 300, `Cleanup failed for fixture product ${id}.`);
  }
  const restored = await catalog('Verify restored catalog');
  requireFixture(JSON.stringify(restored) === JSON.stringify(baseline), 'Catalog cleanup did not restore the case baseline.');
}

async function create(body, label = 'Target product create', auth = 'admin') {
  return send(label, 'POST', catalogPath, { auth, body });
}

async function detail(id, label) {
  const response = await send(label, 'GET', `${catalogPath}/${id}`, { auth: 'none' });
  const row = json(response);
  requireFixture(response.code === 200 && row?.id === id, 'Product detail readback failed.');
  return row;
}

function checkProduct(row, body) {
  check('Product name matches', () => pm.expect(row.name?.normalize('NFC')).to.eql(body.name.normalize('NFC')));
  check('Numeric price matches', () => {
    pm.expect(row.price).not.to.equal(null);
    pm.expect(Number(row.price)).to.eql(body.price);
  });
  check('Category matches', () => pm.expect(row.category_id).to.eql(body.category_id));
}

async function fixtureProduct(body, baseline, label) {
  await create(body, label);
  const current = await catalog('Read back fixture catalog');
  const added = difference(baseline, current);
  requireFixture(added.length === 1 && added[0].name === body.name, 'Expected fixture product was not established.');
  return { id: added[0].id, catalog: current };
}

async function runScenario(baseline, control, ids) {
  const body = { ...control, ...scenario.patch };
  if (scenario.omit) delete body[scenario.omit];
  if (scenario.number === 18) body.category_id = Math.max(...ids) + 10000;
  if (scenario.number === 19) body.category_id = ids[1];
  if (scenario.number === 29) body.category_id = String(ids[0]);

  let response;
  let checkpoint = baseline;
  let fixtureBefore;
  if (scenario.mode === 'stale') {
    const name = 'FR15 Temporary Category';
    await send('Create disposable category', 'POST', categoryPath, { body: { name } });
    const temporary = (await categories('Confirm category exists')).find((category) => category.name === name);
    requireFixture(Number.isInteger(temporary?.id), 'Disposable category was not created.');
    await send('Delete disposable category', 'DELETE', `${categoryPath}/${temporary.id}`);
    requireFixture(!(await categories('Confirm category was removed')).some(({ id }) => id === temporary.id), 'Disposable category was not removed.');
    body.category_id = temporary.id;
  }
  if (scenario.mode === 'duplicate' || scenario.mode === 'preserve') {
    const fixtureBody = scenario.mode === 'duplicate' ? control : { ...control, name: 'FR15 Existing Fixture' };
    const fixture = await fixtureProduct(fixtureBody, baseline, 'Create initial product');
    checkpoint = fixture.catalog;
    fixtureBefore = await detail(fixture.id, 'Read existing product before second create');
    Object.assign(body, scenario.mode === 'duplicate' ? { price: 200000 } : {
      name: fixtureBody.name, price: 0, category_id: ids[1], description: 'FR15 rejected create description'
    });
  }
  if (scenario.mode === 'schema') {
    await create(control, 'Valid input response');
    const validCatalog = await catalog('Observe catalog after valid input');
    result.observations.validAdded = difference(baseline, validCatalog);
    await restore(baseline, validCatalog);
    body.price = 0;
  }

  if (scenario.mode === 'concurrent') {
    const first = { ...control, name: 'FR15 Concurrent A' };
    const second = { ...control, name: 'FR15 Concurrent B', price: 200000, category_id: ids[1] };
    const pending = [create(first, 'Concurrent create A'), create(second, 'Concurrent create B')];
    const settled = await Promise.allSettled(pending);
    requireFixture(settled.every(({ status }) => status === 'fulfilled'), 'A concurrent request did not complete.');
    const sends = result.requests.filter(({ label }) => label.startsWith('Concurrent create'));
    result.observations.clientOverlap = Math.max(...sends.map(({ dispatchOrder }) => dispatchOrder)) <
      Math.min(...sends.map(({ completionOrder }) => completionOrder));
    requireFixture(result.observations.clientOverlap, 'Client overlap was not established.');
    check('Both concurrent POST responses report success', () => settled.forEach(({ value }) => pm.expect(value.code).to.be.within(200, 299)));
    const current = await catalog('Read back both concurrently created products');
    const added = difference(baseline, current);
    result.observations.added = added;
    check('Exactly two distinct products were added', () => pm.expect(added.length).to.eql(2));
    for (const input of [first, second]) {
      const row = added.find(({ name }) => name === input.name);
      check(`Readback locates ${input.name}`, () => pm.expect(Boolean(row)).to.equal(true));
      if (row) checkProduct(await detail(row.id, `Read detail for ${input.name}`), input);
    }
    return;
  }

  if (scenario.mode === 'malformed') {
    response = await send('Target malformed create', 'POST', catalogPath, { raw: JSON.stringify(body).slice(0, -1) });
  } else {
    response = await create(body, scenario.mode === 'schema' ? 'Invalid input response' : 'Target product create', scenario.auth);
  }
  const current = await catalog('Read back catalog after target');
  const added = difference(checkpoint, current);
  result.observations.added = added;

  if (scenario.mode === 'create') {
    check('Create response reports success', () => pm.expect(response.code).to.be.within(200, 299));
    check('Exactly one new product was added', () => pm.expect(added.length).to.eql(1));
    if (added.length === 1) checkProduct(await detail(added[0].id, 'Read created product detail'), body);
  }
  if (['reject', 'denied', 'malformed', 'stale', 'preserve'].includes(scenario.mode)) {
    check('Rejected create leaves catalog unchanged', () => pm.expect(current).to.eql(checkpoint));
  }
  if (['denied', 'malformed', 'stale'].includes(scenario.mode)) {
    check('Response rejects the request', () => pm.expect(response.code).to.be.within(400, 499));
  }
  if (fixtureBefore) {
    const fixtureAfter = await detail(fixtureBefore.id, 'Read existing product after second create');
    result.observations.existingProductUnchanged = JSON.stringify(fixtureBefore) === JSON.stringify(fixtureAfter);
    if (scenario.mode === 'preserve') check('Existing product remains unchanged', () => pm.expect(fixtureAfter).to.eql(fixtureBefore));
  }
  if (scenario.number === 28) {
    for (const row of added) check('Saved fractional test price remains positive', () => pm.expect(Number(row.price)).to.be.above(0));
  }
  if (scenario.number === 40) {
    for (const row of added) checkProduct(row, control);
  }
}

async function execute() {
  let baseline;
  try {
    baseline = products(pm.response);
    const controlBaseline = pm.collectionVariables.get('fr15_seed_catalog');
    requireFixture(!controlBaseline || JSON.stringify(baseline) === controlBaseline, 'Catalog differs from the initial seed baseline.');
    pm.collectionVariables.set('fr15_seed_catalog', JSON.stringify(baseline));
    await signIn('admin');
    if (scenario.auth === 'customer') await signIn('customer');
    const ids = (await categories('Read allowed categories')).map(({ id }) => id).filter(Number.isInteger);
    requireFixture(ids.length >= 2, 'Expected two seeded categories.');
    const imageUrl = baseline.find((item) => typeof item.imageUrl === 'string' && item.imageUrl)?.imageUrl;
    requireFixture(Boolean(imageUrl), 'Expected a seeded product with an image URL.');
    const control = { name: 'FR15 Sample Product', price: 100000, category_id: ids[0], description: 'FR15 product fixture description', imageUrl };
    await runScenario(baseline, control, ids);
  } catch (error) {
    result.blocker = error.message;
    check('Case fixture and run complete', () => { throw error; });
  } finally {
    if (baseline && pm.collectionVariables.get('fr15_admin_token')) {
      try { await restore(baseline, await catalog('Read catalog for cleanup')); } catch (error) {
        result.cleanupError = error.message;
        check('Restore isolated catalog', () => { throw error; });
      }
    }
    const observed = ['observe', 'duplicate', 'schema'].includes(scenario.mode);
    result.status = result.blocker || result.cleanupError ? 'BLOCKED' : result.failures.length ? 'FAIL' : observed ? 'OBSERVED' : 'PASS';
    check(`Completed case as ${result.status}`, () => pm.expect(result.requests.length).to.be.above(0));
    console.log('FR15_RESULT', JSON.stringify(result));
  }
}

execute();
