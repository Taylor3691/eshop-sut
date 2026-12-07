const studentId = String(pm.environment.get('studentId') || '').trim();
const baseUrl = pm.environment.get('baseUrl');
const events = [];
let order = 0;

function quote(label) {
  const event = { label, dispatchedAt: Date.now(), dispatchedOrder: ++order };
  events.push(event);
  return new Promise((resolve, reject) => {
    pm.sendRequest({
      url: baseUrl + '/api/apply-coupon',
      method: 'POST',
      header: { 'Content-Type': 'application/json', 'X-Student-Id': studentId, Authorization: `Bearer ${authToken}` },
      body: { mode: 'raw', raw: JSON.stringify({ code: 'VIP100', total_amount: 600000, user_id: numericUserId }) }
    }, (error, response) => {
      event.completedAt = Date.now();
      event.completedOrder = ++order;
      if (error || !response) {
        reject(new Error(`${label} did not receive an HTTP response.`));
        return;
      }
      event.status = response.code;
      resolve(response);
    });
  });
}

async function runParallel() {
  if (!studentId || !authToken || !Number.isInteger(numericUserId) || pm.response.code !== 200) {
    throw new Error('The parallel case lacks its verified student header or authenticated fixture.');
  }
  const settled = await Promise.allSettled([quote('Quote A'), quote('Quote B')]);
  if (settled.some(({ status }) => status === 'rejected')) throw new Error('A parallel request did not complete.');
  const overlap = Math.max(...events.map(({ dispatchedOrder }) => dispatchedOrder)) <
    Math.min(...events.map(({ completedOrder }) => completedOrder));
  if (!overlap) throw new Error('Client-side overlap was not established.');
  for (const [index, { value: response }] of settled.entries()) {
    pm.test(`TC-COUPON-040 | ${events[index].label} | Record response and verify applied amounts`, () => {
      pm.expect(response.code).to.be.within(200, 499);
      if (response.code >= 300) return;
      const body = response.json();
      if (body.success === false || body.error) return;
      pm.expect(Number(body.discount_amount)).to.eql(100000);
      pm.expect(Number(body.final_amount)).to.eql(500000);
    });
  }
  console.log('FR09_PARALLEL', JSON.stringify({ overlap, events }));
}

runParallel().catch((error) => {
  console.log('FR09_PARALLEL', JSON.stringify({ blocker: error.message, events }));
  pm.test('TC-COUPON-040 | Establish concurrent fixture and overlap', () => { throw error; });
});
