const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const starter = require('../postman/eshop-hw06.postman_collection.json');

const folder = 'FR-09 discount coupons';
const caseId = (number) => `TC-COUPON-${String(number).padStart(3, '0')}`;
const email = (number, user) => `fr09-${number}-${user.toLowerCase()}@example.invalid`;
const json = { key: 'Content-Type', value: 'application/json' };
const token = (number, user) => `fr09_${number}_${user}_token`;
const userId = (number, user) => `fr09_${number}_${user}_id`;
const bearer = (number, user) => ({ key: 'Authorization', value: `Bearer {{${token(number, user)}}}` });
const twoUsers = new Set([21, 35, 37, 39]);
const cartFixtureName = 'FR09 Cart Fixture';
const cartFixturePrice = 600000;
const storedUsage = {
  17: [['SAVE10', 'A', 1]], 18: [['VIP100', 'A', 1]], 19: [['VIP100', 'A', 2]],
  20: [['VIP100', 'A', 3]], 21: [['VIP100', 'B', 2], ['VIP100', 'A', 0]],
  22: [['VIP100', 'A', 2], ['SAVE10', 'A', 0]], 31: [['SAVE10', 'A', 0]],
  32: [['SAVE10', 'A', 0]], 34: [['SAVE10', 'A', 0]],
  37: [['VIP100', 'A', 0], ['VIP100', 'B', 2]], 40: [['VIP100', 'A', 1]]
};

function request(name, method, path, headers, raw, exec) {
  return {
    name,
    request: { method, url: '{{baseUrl}}' + path, header: headers, ...(raw === undefined ? {} : { body: { mode: 'raw', raw } }) },
    event: [{ listen: 'test', script: { type: 'text/javascript', exec } }]
  };
}

function login(number, user) {
  const name = `${caseId(number)} | setup | Sign in as ${user}`;
  return request(name, 'POST', '/api/login', [json], JSON.stringify({ email: email(number, user), password: '{{fr09FixturePassword}}' }), [
    `pm.test(${JSON.stringify(name)}, () => {`,
    '  pm.response.to.have.status(200);',
    '  const body = pm.response.json();',
    '  pm.expect(Boolean(body.token), "Login returned a token").to.equal(true);',
    '  pm.expect(body.user.id).to.be.a("number");',
    '  pm.expect(body.user.role).to.equal("user");',
    `  pm.collectionVariables.set(${JSON.stringify(token(number, user))}, body.token);`,
    `  pm.collectionVariables.set(${JSON.stringify(userId(number, user))}, String(body.user.id));`,
    '});'
  ]);
}

function apply(patch = {}, { expect, user = 'A', bodyUser = user, omit, auth = 'valid', malformed = false, label = 'Apply coupon' } = {}) {
  return (number) => {
    const name = `${caseId(number)} | target | ${label}`;
    const body = { code: 'SAVE10', total_amount: 600000, user_id: '__FR09_USER_ID__', ...patch };
    if (omit) delete body[omit];
    let raw = JSON.stringify(body).replace('"__FR09_USER_ID__"', `{{${userId(number, bodyUser)}}}`);
    if (malformed) raw = raw.slice(0, -1);
    const headers = [json];
    if (auth === 'valid') headers.push(bearer(number, user));
    if (auth === 'invalid') headers.push({ key: 'Authorization', value: 'Bearer not-a-jwt' });
    const checks = expect === 'reject' ? [
      '  pm.expect(hasAmounts, "Response supplies a usable discount").to.equal(false);',
      '  pm.expect(clientRejection || appRejection, "Request was declined").to.equal(true);'
    ] : expect ? [
      '  pm.expect(pm.response.code).to.be.within(200, 299);',
      '  pm.expect(hasAmounts, "Both monetary amounts are present").to.equal(true);',
      ...(Array.isArray(expect) ? [
        `  pm.expect(Number(data.discount_amount), 'discount_amount').to.eql(${expect[0]});`,
        `  pm.expect(Number(data.final_amount), 'final_amount').to.eql(${expect[1]});`
      ] : [])
    ] : ['  pm.expect(pm.response.code, "HTTP response observed").to.be.within(200, 599);'];
    return request(name, 'POST', '/api/apply-coupon', headers, raw, [
      `pm.test(${JSON.stringify(name)}, () => {`,
      '  let data;',
      '  try { data = pm.response.json(); } catch { data = {}; }',
      '  const amount = (value) => (typeof value === "number" || (typeof value === "string" && value.trim())) && Number.isFinite(Number(value));',
      '  const hasAmounts = Boolean(data && amount(data.discount_amount) && amount(data.final_amount));',
      '  const clientRejection = pm.response.code >= 400 && pm.response.code < 500;',
      '  const appRejection = pm.response.code >= 200 && pm.response.code < 300 && Boolean(data && (data.success === false || data.error));',
      ...checks, '});'
    ]);
  };
}

const accepted = (patch, expect = 'apply', options) => apply(patch, { ...options, expect });
const decline = (patch, options) => apply(patch, { ...options, expect: 'reject' });

function cartCheck(subtotal) {
  return (number) => {
    const name = `${caseId(number)} | setup | Verify cart subtotal`;
    return request(name, 'GET', '/api/cart', [bearer(number, 'A')], undefined, [
      `pm.test(${JSON.stringify(name)}, () => {`,
      '  pm.response.to.have.status(200);',
      '  const cart = pm.response.json();',
      `  pm.expect(cart).to.be.an('array').with.lengthOf(${subtotal ? 1 : 0});`,
      `  pm.expect(cart.reduce((sum, item) => sum + item.price * item.quantity, 0)).to.eql(${subtotal});`,
      '});'
    ]);
  };
}

function addCartItem(number) {
  const name = `${caseId(number)} | setup | Add fixture product to cart`;
  return request(name, 'POST', '/api/cart', [json, bearer(number, 'A')], '{{fr09CartItem}}', [
    `pm.test(${JSON.stringify(name)}, () => pm.expect(pm.response.code).to.be.within(200, 299));`
  ]);
}

function parallel(number) {
  const script = readFileSync(join(__dirname, 'fr09-parallel.js'), 'utf8').split(/\r?\n/);
  return request(`${caseId(number)} | parallel | Apply twice with one use remaining`, 'GET', '/api/cart', [bearer(number, 'A')], undefined, [
    `const authToken = pm.collectionVariables.get(${JSON.stringify(token(number, 'A'))});`,
    `const numericUserId = Number(pm.collectionVariables.get(${JSON.stringify(userId(number, 'A'))}));`,
    ...script
  ]);
}

const cases = [
  [1, 'Calculate the percentage discount', [accepted({}, [60000, 540000])]],
  [2, 'Calculate the fixed discount', [accepted({ code: 'BIGBUY' }, [50000, 550000])]],
  [3, 'Require an existing coupon', [decline({ code: 'FR09_UNKNOWN' })]],
  [4, 'Require an active coupon', [decline({ code: 'INACTIVE10' })]],
  [5, 'Require a coupon code', [decline({}, { omit: 'code' })]],
  [6, 'SAVE10 below minimum', [decline({ total_amount: 299999 })]],
  [7, 'SAVE10 at minimum', [accepted({ total_amount: 300000 }, [30000, 270000])]],
  [8, 'SAVE10 above minimum', [accepted({ total_amount: 300001 })]],
  [9, 'BIGBUY below minimum', [decline({ code: 'BIGBUY', total_amount: 499999 })]],
  [10, 'BIGBUY at minimum', [accepted({ code: 'BIGBUY', total_amount: 500000 }, [50000, 450000])]],
  [11, 'BIGBUY above minimum', [accepted({ code: 'BIGBUY', total_amount: 500001 }, [50000, 450001])]],
  [12, 'Expiry yesterday', [decline({ code: 'DATE10-PREV' })]],
  [13, 'Expiry on evaluation date', [decline({ code: 'DATE10-TODAY' })]],
  [14, 'Expiry tomorrow', [accepted({ code: 'DATE10-NEXT' })]],
  [15, 'Require authenticated access', [decline({}, { auth: 'none' })]],
  [16, 'Require a valid JWT', [decline({}, { auth: 'invalid' })]],
  [17, 'Enforce the single-use limit', [decline()]],
  [18, 'Allow one use below the limit', [accepted({ code: 'VIP100' }, [100000, 500000])]],
  [19, 'Decline at the two-use limit', [decline({ code: 'VIP100' })]],
  [20, 'Decline an above-limit count', [decline({ code: 'VIP100' })]],
  [21, 'Keep availability per user', [decline({ code: 'VIP100' }, { user: 'B', label: 'Apply as B' }),
    accepted({ code: 'VIP100' }, [100000, 500000], { label: 'Apply as A' })]],
  [22, 'Keep availability per coupon', [decline({ code: 'VIP100' }, { label: 'Apply exhausted VIP100' }),
    accepted({}, [60000, 540000], { label: 'Apply unused SAVE10' })]],
  [23, 'Decline when two rules fail', [decline({ code: 'INACTIVE10', total_amount: 299999 })]],
  [24, 'Decline malformed JSON', [decline({}, { malformed: true })]],
  [25, 'Fixed discount equal to total', [accepted({ code: 'EQUAL100', total_amount: 100000 }, [100000, 0])]],
  [26, 'Observe lowercase code', [apply({ code: 'save10' })], true],
  [27, 'Observe padded code', [apply({ code: ' SAVE10 ' })], true],
  [28, 'Observe numeric-string total', [apply({ total_amount: '600000' })], true],
  [29, 'Observe omitted total', [cartCheck(0), apply({}, { omit: 'total_amount' })], true],
  [30, 'Observe nonnumeric total', [apply({ total_amount: 'free' })], true],
  [31, 'Observe omitted user ID', [apply({}, { omit: 'user_id' })], true],
  [32, 'Observe null user ID', [apply({ user_id: null })], true],
  [33, 'Observe fractional discount rounding', [apply({ total_amount: 333333 })], true],
  [34, 'Observe whether quotes consume a use', [apply({}, { label: 'First quote' }), apply({}, { label: 'Second quote' })], true],
  [35, 'Observe response shapes', [accepted({}, 'apply', { label: 'Applied response' }),
    apply({ code: 'FR09_UNKNOWN' }, { user: 'B', label: 'Unknown-code response' })], true],
  [36, 'Observe null total', [cartCheck(0), apply({ total_amount: null })], true],
  [37, 'Observe mismatched body user ID', [apply({ code: 'VIP100' }, { bodyUser: 'B' })], true],
  [38, 'Observe mismatch between cart and body totals', [addCartItem, cartCheck(cartFixturePrice), apply({ total_amount: 299999 })], true],
  [39, 'Observe potential negative final amount', [apply({ code: 'OVER150', total_amount: 100000 }, { label: 'Planned input at minimum' }),
    apply({ code: 'OVER150', total_amount: 100001 }, { user: 'B', label: 'Diagnostic input above minimum' })], true],
  [40, 'Observe simultaneous quotes at a usage boundary', [parallel], true]
].map(([number, title, steps, observe = false]) => ({ number, id: caseId(number), title, steps, observe }));

function collection() {
  const items = cases.map(({ number, id, title, steps }) => {
    const setup = [login(number, 'A')];
    if (twoUsers.has(number)) setup.push(login(number, 'B'));
    return { name: `${id} ${title}`, item: [...setup, ...steps.map((step) => step(number))] };
  });
  return { ...starter, item: [...starter.item, { name: folder, item: items }] };
}

module.exports = { cases, collection, folder, email, twoUsers, storedUsage, cartFixtureName, cartFixturePrice };
