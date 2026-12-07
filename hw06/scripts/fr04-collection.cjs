const starter = require('../postman/eshop-hw06.postman_collection.json');

const folder = 'FR-04 profile update';
const baseA = { name: 'Nguyen Minh An', shipping_address: '45 Nguyen Trai, Q1, TP.HCM', phone: '0900000000' };
const baseB = { name: 'Pham Thu Ha', shipping_address: '16 Nguyen Hue, Q1, TP.HCM', phone: '0900000001' };
const update = { name: 'Nguyen Van A', shipping_address: '123 Le Loi, Q1, TP.HCM', phone: '0912345678' };
const updateB = { name: 'Le Quoc Bao', shipping_address: '88 Pasteur, Q3, TP.HCM', phone: '0987654321' };
const updateAgain = { ...update, name: 'Tran Minh Anh' };
const originalPhone = { phone: baseA.phone };
const profileUrl = '{{baseUrl}}/api/users/me';
const invalidShort = { ...update, phone: '091234567' };
const caseId = (number) => `TC-PROFILE-${String(number).padStart(3, '0')}`;
const email = (number, user) => `fr04-${number}-${user.toLowerCase()}@example.invalid`;

function profiles() {
  return cases.flatMap(({ number, twoUsers }) => {
    const users = [{ ...baseA, email: email(number, 'A') }];
    if (twoUsers) users.push({ ...baseB, email: email(number, 'B') });
    return users;
  });
}

function request(name, method, url, headers, body, script) {
  return {
    name,
    request: { method, url, header: headers, ...(body === undefined ? {} : { body: { mode: 'raw', raw: body } }) },
    event: [{ listen: 'test', script: { type: 'text/javascript', exec: script } }]
  };
}

const header = (key, value) => ({ key, value });
const json = header('Content-Type', 'application/json');
const token = (number, user) => `fr04_${number}_${user}_token`;
const bearer = (number, user) => header('Authorization', `Bearer {{${token(number, user)}}}`);

function authenticated(number, user, stage, label, expected = {}) {
  const name = `${caseId(number)} | ${stage} | ${label}`;
  return request(name, 'GET', profileUrl, [bearer(number, user)], undefined, [
    `pm.test(${JSON.stringify(name)}, () => {`,
    '  pm.expect(pm.response.code).to.be.within(200, 299);',
    '  const profile = pm.response.json();',
    '  pm.expect(profile).to.be.an("object");',
    ...Object.entries(expected).map(([field, value]) => `  pm.expect(profile[${JSON.stringify(field)}], ${JSON.stringify(field)}).to.eql(${JSON.stringify(value)});`),
    '});'
  ]);
}

function login(number, user, label = `Sign in as ${user}`) {
  const variable = token(number, user);
  const name = `${caseId(number)} | setup | ${label}`;
  return request(name, 'POST', '{{baseUrl}}/api/login', [json], JSON.stringify({
    email: email(number, user), password: '{{fr04FixturePassword}}'
  }), [
    `pm.collectionVariables.unset(${JSON.stringify(variable)});`,
    `pm.test(${JSON.stringify(name)}, () => {`,
    '  pm.expect(pm.response.code).to.be.within(200, 299);',
    '  const data = pm.response.json();',
    '  pm.expect(Boolean(data.token), "Login returned a token").to.equal(true);',
    `  pm.collectionVariables.set(${JSON.stringify(variable)}, data.token);`,
    '});'
  ]);
}

function put(fields, { label = 'Update profile', user = 'A', auth = 'bearer', status, raw } = {}) {
  return (number) => {
    const name = `${caseId(number)} | target | ${label}`;
    const headers = [json];
    if (auth === 'bearer') headers.push(bearer(number, user));
    if (auth === 'bare') headers.push(header('Authorization', `{{${token(number, user)}}}`));
    if (auth === 'invalid') headers.push(header('Authorization', 'Bearer not-a-jwt'));
    const assertions = status ? [
      `pm.test(${JSON.stringify(name)}, () => pm.expect(pm.response.code).to.be.within(${status}, ${status + 99}));`
    ] : [];
    return request(name, 'PUT', profileUrl, headers, raw ?? JSON.stringify(fields), assertions);
  };
}

const ok = (fields, options) => put(fields, { ...options, status: 200 });
const denied = (auth) => put(update, { auth, status: 400 });
const read = (expected, user = 'A', label = `Read back ${user}`) =>
  (number) => authenticated(number, user, 'verify', label, expected);
const observe = (number) => authenticated(number, 'A', 'observe', 'Read back profile for observation');
const reLogin = (number) => login(number, 'A', 'Sign in again as A');
const phone = (value) => ({ ...update, phone: value });
const omit = (field) => Object.fromEntries(Object.entries(update).filter(([key]) => key !== field));

const cases = [
  [1, 'Accept 10 digits', [ok(update), read(update)]],
  [2, 'Accept 11 digits', [ok(phone('09123456789')), read({ phone: '09123456789' })]],
  [3, 'Decline 9 digits', [put(invalidShort), read(originalPhone)]],
  [4, 'Decline 12 digits', [put(phone('091234567890')), read(originalPhone)]],
  [5, 'Require a leading zero', [put(phone('1912345678')), read(originalPhone)]],
  [6, 'Decline a letter in the phone', [put(phone('09123a45678')), read(originalPhone)]],
  [7, 'Require authorization', [denied('none'), read(baseA)]],
  [8, 'Require Bearer scheme', [denied('bare'), read(baseA)]],
  [9, 'Require a valid JWT', [denied('invalid'), read(baseA)]],
  [10, 'Keep profiles independent', [ok(update), read(update), read(baseB, 'B')], { twoUsers: true }],
  [11, 'Keep role during an ordinary update', [ok(update), read({ ...update, role: 'user' })]],
  [12, 'Persist the latest update', [ok(update), read({ name: update.name }), ok(updateAgain), read(updateAgain)]],
  [13, 'Accept a valid update after invalid phone', [put({ ...baseA, phone: '1912345678' }), read(originalPhone), ok(update), read(update)]],
  [14, 'Persist across sign-ins', [ok(update), read(update), reLogin, read(update)]],
  [15, 'Change only name', [ok({ ...baseA, name: update.name }), read({ ...baseA, name: update.name })]],
  [16, 'Change only shipping address', [ok({ ...baseA, shipping_address: update.shipping_address }), read({ ...baseA, shipping_address: update.shipping_address })]],
  [17, 'Change only phone', [ok({ ...baseA, phone: update.phone }), read({ ...baseA, phone: update.phone })]],
  [18, 'Observe full-width digits', [put(phone('0９１２３４５６７８')), observe]],
  [19, 'Observe omitted name', [put(omit('name')), observe]],
  [20, 'Observe omitted address', [put(omit('shipping_address')), observe]],
  [21, 'Observe omitted phone', [put(omit('phone')), observe]],
  [22, 'Observe empty object', [put({}), observe]],
  [23, 'Observe empty name', [put({ ...update, name: '' }), observe]],
  [24, 'Observe empty address', [put({ ...update, shipping_address: '' }), observe]],
  [25, 'Observe empty phone', [put(phone('')), observe]],
  [26, 'Observe null name', [put({ ...update, name: null }), observe]],
  [27, 'Observe null address', [put({ ...update, shipping_address: null }), observe]],
  [28, 'Observe null phone', [put(phone(null)), observe]],
  [29, 'Observe numeric name', [put({ ...update, name: 123 }), observe]],
  [30, 'Observe list-valued address', [put({ ...update, shipping_address: ['123 Le Loi', 'TP.HCM'] }), observe]],
  [31, 'Observe numeric phone', [put(phone(912345678)), observe]],
  [32, 'Observe padded phone', [put(phone(' 0912345678 ')), observe]],
  [33, 'Observe phone separator', [put(phone('0912-345678')), observe]],
  [34, 'Observe extra email', [put({ ...update, email: 'fr04-observation@example.invalid' }), observe]],
  [35, 'Observe response shapes', [put(update, { label: 'Valid input' }), put(invalidShort, { label: 'Invalid input' })]],
  [36, 'Retry identical update', [ok(update), read(update), ok(update, { label: 'Retry identical update' }), read(update)]],
  [37, 'Interleave two users', [
    ok(update), read(update), read(baseB, 'B'),
    ok(updateB, { user: 'B', label: 'Update as B' }), read(update), read(updateB, 'B'),
    ok(updateAgain), read(updateAgain), read(updateB, 'B')
  ], { twoUsers: true }],
  [38, 'Reject malformed JSON', [put(null, { raw: JSON.stringify(update).slice(0, -1), status: 400 }), read(baseA)]],
  [39, 'Preserve Vietnamese diacritics', [
    ok({ ...baseA, name: 'Nguyễn Thị Minh Châu' }), read({ ...baseA, name: 'Nguyễn Thị Minh Châu' })
  ]],
  [40, 'Observe partial write after invalid phone', [put(invalidShort),
    (number) => authenticated(number, 'A', 'observe', 'Check phone and observe other fields', originalPhone)
  ]]
].map(([number, title, steps, options]) => ({ number, title, steps, ...options }));

function collection() {
  const fr04 = cases.map(({ number, title, steps, twoUsers }) => {
    const setup = [login(number, 'A'), authenticated(number, 'A', 'setup', 'Verify baseline A', {
      ...baseA, email: email(number, 'A'), role: 'user'
    })];
    if (twoUsers) setup.push(login(number, 'B'), authenticated(number, 'B', 'setup', 'Verify baseline B', {
      ...baseB, email: email(number, 'B')
    }));
    return { name: `${caseId(number)} ${title}`, item: [...setup, ...steps.map((step) => step(number))] };
  });
  return { ...starter, item: [...starter.item, { name: folder, item: fr04 }] };
}

module.exports = { caseId, cases, collection, folder, profiles };
