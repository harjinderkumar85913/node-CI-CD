const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/app');

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET / returns greeting', async () => {
  const res = await fetch(base + '/');
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Hello/);
});

test('GET /health returns ok', async () => {
  const res = await fetch(base + '/health');
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});
