const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const starter = require('../postman/eshop-hw06.postman_collection.json');

const folder = 'FR-15 product creation';
const caseId = (n) => `TC-PRODUCT-${String(n).padStart(3, '0')}`;
const cases = [
  [1, 'Create a valid product', 'create'],
  [2, 'Require the name key', 'reject', {}, 'name'],
  [3, 'Require a name value', 'reject', { name: null }],
  [4, 'Reject an empty name', 'reject', { name: '' }],
  [5, 'Accept a one-character name', 'create', { name: 'Q' }],
  [6, 'Accept a two-character name', 'create', { name: 'QZ' }],
  [7, 'Accept a 254-character name', 'create', { name: 'A'.repeat(254) }],
  [8, 'Accept a 255-character name', 'create', { name: 'A'.repeat(255) }],
  [9, 'Reject a 256-character name', 'reject', { name: 'A'.repeat(256) }],
  [10, 'Require the price key', 'reject', {}, 'price'],
  [11, 'Require a price value', 'reject', { price: null }],
  [12, 'Reject a negative price', 'reject', { price: -1 }],
  [13, 'Reject zero price', 'reject', { price: 0 }],
  [14, 'Accept a positive price of one', 'create', { price: 1 }],
  [15, 'Reject a nonnumeric price', 'reject', { price: 'free' }],
  [16, 'Require the category key', 'reject', {}, 'category_id'],
  [17, 'Require a category value', 'reject', { category_id: null }],
  [18, 'Require an existing category', 'reject'],
  [19, 'Save the selected category', 'create'],
  [20, 'Require authentication', 'denied', {}, null, 'none'],
  [21, 'Require a valid JWT', 'denied', {}, null, 'invalid'],
  [22, 'Require the admin role', 'denied', {}, null, 'customer'],
  [23, 'Reject malformed JSON', 'malformed'],
  [24, 'Observe a whitespace-only name', 'observe', { name: '   ' }],
  [25, 'Observe a numeric name', 'observe', { name: 123 }],
  [26, 'Observe Unicode name length', 'observe', { name: 'A'.repeat(254) + 'e\u0301' }],
  [27, 'Observe numeric-string price', 'observe', { price: '100000' }],
  [28, 'Observe fractional price', 'observe', { price: 0.5 }],
  [29, 'Observe string category ID', 'observe'],
  [30, 'Observe omitted description', 'observe', {}, 'description'],
  [31, 'Observe numeric description', 'observe', { description: 123 }],
  [32, 'Observe omitted image URL', 'observe', {}, 'imageUrl'],
  [33, 'Observe malformed image URL', 'observe', { imageUrl: 'not a URL' }],
  [34, 'Observe a duplicate name', 'duplicate'],
  [35, 'Observe valid and invalid response shapes', 'schema'],
  [36, 'Reject a stale category ID', 'stale'],
  [37, 'Preserve existing product after rejection', 'preserve'],
  [38, 'Save a Vietnamese product name', 'create', { name: 'Ấm đun nước điện' }],
  [39, 'Create two distinct products concurrently', 'concurrent'],
  [40, 'Observe explicitly empty image URL', 'observe', { imageUrl: '' }]
].map(([number, title, mode, patch = {}, omit, auth = 'admin']) => ({
  number, id: caseId(number), title, mode, patch, omit, auth
}));

function collection() {
  const script = { type: 'text/javascript', exec: readFileSync(join(__dirname, 'fr15-post-response.js'), 'utf8').split(/\r?\n/) };
  const items = cases.map((scenario) => ({
    name: `${scenario.id} ${scenario.title}`,
    request: { method: 'GET', url: '{{baseUrl}}/api/products' },
    event: [{ listen: 'prerequest', script: { type: 'text/javascript', exec: [
      `pm.variables.set('fr15Scenario', ${JSON.stringify(JSON.stringify(scenario))});`
    ] } }]
  }));
  return { ...starter, item: [...starter.item, { name: folder, event: [{ listen: 'test', script }], item: items }] };
}

module.exports = { cases, collection, folder };
