import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import vm from 'node:vm';
import express from 'express';
import cookieParser from 'cookie-parser';
import { validate as isUuid } from 'uuid';
import { transformWithOxc } from 'vite';

// Exercise the real HTTP middleware and route with an isolated database fixture.
test('selected lead API authenticates, validates IDs, and scopes queries to the account', async (t) => {
  const id = randomUUID();
  const lead = { id, owner: 'owner@example.invalid', fullName: 'Actual Borrower', creditScore: '640' };
  const DB = {
    getUserByToken: async () => ({ email: lead.owner }),
    getLead: async (requestedId, owner) => requestedId === id && owner === lead.owner ? lead : null,
  };
  const source = (await readFile(new URL('../index.js', import.meta.url), 'utf8'))
    .replace(/^import .*;\n/gm, '');
  const context = vm.createContext({ express, cookieParser, DB, isUuid, process,
    createHash: () => ({ update: () => ({ digest: () => 'hashed' }) }), console });
  vm.runInContext(source.slice(0, source.indexOf('// FRONTEND FALLBACK')), context);
  const server = vm.runInContext('app', context).listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  async function request(path, authenticated = true) {
    return fetch(`http://127.0.0.1:${server.address().port}/api/leads/${path}`, {
      headers: authenticated ? { Cookie: `token=${'a'.repeat(64)}` } : {},
    });
  }
  assert.equal((await request(id, false)).status, 401);
  assert.equal((await request('invalid')).status, 400);
  assert.equal((await request(randomUUID())).status, 404);
  const response = await request(id);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), lead);
  DB.getUserByToken = async () => ({ email: 'other@example.invalid' });
  assert.equal((await request(id)).status, 404);
});

// Render the actual component with deterministic hook state and JSX elements.
async function pricingHarness(leadId) {
  const source = (await readFile(new URL('../../src/pages/Pricing.jsx', import.meta.url), 'utf8'))
    .replace(/^import .*;\n/gm, '').replace('export default function', 'function');
  const { code } = await transformWithOxc(source, 'Pricing.jsx', {
    jsx: { runtime: 'classic', pragma: 'h' },
  });
  const states = [];
  let cursor;
  let effect;
  let cleanup;
  const requests = [];
  const redirects = [];
  const context = vm.createContext({
    useParams: () => ({ leadId }),
    useNavigate: () => (path) => redirects.push(path),
    useState: (initial) => {
      const index = cursor++;
      if (!(index in states)) states[index] = initial;
      return [states[index], (next) => { states[index] = typeof next === 'function' ? next(states[index]) : next; }];
    },
    useEffect: (fn) => { effect = fn; },
    h: (type, props, ...children) => ({ type, props: props ?? {}, children: children.flat(Infinity) }),
    PageLayout: 'layout', Link: 'link', FormInput: 'input', AbortController,
    fetch: (url, options) => new Promise((resolve) => requests.push({ url, options, resolve })),
  });
  vm.runInContext(code, context);
  const render = () => { cursor = 0; return vm.runInContext('Pricing()', context); };
  const tick = () => new Promise((resolve) => setImmediate(resolve));
  const reply = async (index, data, status = 200) => {
    requests[index].resolve({ status, ok: status < 400, json: async () => data });
    await tick();
  };
  return { render, requests, redirects, reply,
    mount: () => { cleanup = effect(); },
    changeId: (id) => { cleanup?.(); leadId = id; },
  };
}
function nodes(tree) {
  if (!tree || typeof tree !== 'object') return [];
  return [tree, ...tree.children.flatMap(nodes)];
}
const input = (tree, id) => nodes(tree).find((node) => node.props.id === id);

test('pricing loads the URL borrower, leaves missing fields blank, and evaluates actual credit', async () => {
  const page = await pricingHarness('selected-id');
  assert.match(JSON.stringify(page.render()), /Loading borrower/);
  page.mount();
  assert.equal(page.requests[0].url, '/api/leads/selected-id');
  await page.reply(0, { fullName: 'Actual Borrower', address: 'Actual Address', loanType: 'Purchase', loanAmount: '200000', creditScore: '640' });
  let tree = page.render();
  assert.equal(input(tree, 'borrower-fullName').props.value, 'Actual Borrower');
  assert.equal(input(tree, 'borrower-address').props.value, 'Actual Address');
  for (const id of ['borrower-phone', 'borrower-email', 'propertyValue', 'propertyType', 'loanProduct']) {
    assert.equal(input(tree, id).props.value, '');
  }
  assert.equal(input(tree, 'purchase').props.checked, true);
  assert.equal(input(tree, 'loanAmount').props.value, '200000');
  assert.equal(input(tree, 'creditScore').props.value, '640');
  for (const [id, value] of [['propertyValue', '300000'], ['propertyType', 'singleFamily'], ['loanProduct', 'dscr']]) {
    input(tree, id).props.onChange({ target: { value } });
  }
  tree = page.render();
  assert.match(JSON.stringify(tree), /Minimum credit score: 660/);
  page.changeId('next-id');
  assert.match(JSON.stringify(page.render()), /Loading borrower/);
  page.mount();
  await page.reply(1, { fullName: 'Next Borrower', loanType: 'Refinance' });
  tree = page.render();
  assert.equal(input(tree, 'borrower-fullName').props.value, 'Next Borrower');
  assert.equal(input(tree, 'creditScore').props.value, '');
  assert.equal(input(tree, 'refinanceType').props.value, '');
  assert.equal(input(tree, 'refinance').props.checked, true);
});

test('pricing handles missing IDs, errors, unauthorized sessions, and abandoned requests', async () => {
  const missing = await pricingHarness(undefined);
  assert.match(JSON.stringify(missing.render()), /Select a borrower/);
  missing.mount();
  assert.equal(missing.requests.length, 0);
  for (const [status, message] of [[400, 'Invalid lead ID'], [404, 'Lead not found'], [500, 'Unable to load']]) {
    const page = await pricingHarness('id');
    page.render(); page.mount();
    await page.reply(0, {}, status);
    assert.match(JSON.stringify(page.render()), new RegExp(message));
  }
  const page = await pricingHarness('id');
  page.render(); page.mount();
  await page.reply(0, {}, 401);
  assert.deepEqual(page.redirects, ['/']);
  const stale = await pricingHarness('old');
  stale.render(); stale.mount();
  stale.changeId('new'); stale.render(); stale.mount();
  await stale.reply(1, { fullName: 'New' });
  await stale.reply(0, { fullName: 'Old' });
  assert.equal(input(stale.render(), 'borrower-fullName').props.value, 'New');
});


test('MongoDB single-lead lookup includes owner and excludes the database ID', async () => {
  const source = (await readFile(new URL('../database.js', import.meta.url), 'utf8'))
    .replace(/^import .*;\n/gm, '').replace(/export /g, '').replaceAll('import.meta.url', '"file:///unused"');
  let query;
  let projection;
  const context = vm.createContext({ fixture: {
    findOne: (filter, options) => { query = filter; projection = options.projection; return null; },
  } });
  vm.runInContext(`${source}\nleads = fixture; getLead('selected-id', 'owner@example.invalid');`, context);
  assert.deepEqual(JSON.parse(JSON.stringify(query)), { id: 'selected-id', owner: 'owner@example.invalid' });
  assert.deepEqual(JSON.parse(JSON.stringify(projection)), { _id: 0 });
});
