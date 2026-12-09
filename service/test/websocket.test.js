import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { WebSocket } from 'ws';
import { peerProxy, broadcastToOwner } from '../peerProxy.js';

const hash = (token) => createHash('sha256').update(token).digest('hex');

test('cookie authentication, origin validation, owner isolation, and revocation', async (t) => {
  const sessions = new Map([
    [hash('a'.repeat(64)), { email: 'a@example.invalid' }],
    [hash('b'.repeat(64)), { email: 'b@example.invalid' }],
  ]);
  const lookup = async (token) => sessions.get(token);
  const server = createServer();
  const wss = peerProxy(server, { getUserByToken: lookup });
  const clients = [];
  t.after(async () => {
    for (const client of clients) client.terminate();
    for (const client of wss.clients) client.terminate();
    await new Promise((resolve) => wss.close(resolve));
    await new Promise((resolve) => server.close(resolve));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const host = `127.0.0.1:${server.address().port}`;
  async function connect(token, origin = `http://${host}`) {
    const client = new WebSocket(`ws://${host}/ws`, {
      headers: { Origin: origin, Cookie: `token=${token}` },
    });
    clients.push(client);
    const message = once(client, 'message');
    await once(client, 'open');
    assert.equal(JSON.parse((await message)[0]).type, 'connected');
    return client;
  }
  async function rejected(token, origin) {
    const client = new WebSocket(`ws://${host}/ws`, {
      headers: { Origin: origin, Cookie: `token=${token}` },
    });
    client.on('error', () => {});
    clients.push(client);
    const [, response] = await once(client, 'unexpected-response');
    assert.equal(response.statusCode, 401);
    response.resume();
    client.terminate();
  }
  await rejected('bad', `http://${host}`);
  await rejected('c'.repeat(64), `http://${host}`);
  await rejected('a'.repeat(64), 'https://attacker.invalid');
  const a = await connect('a'.repeat(64));
  const otherTab = await connect('a'.repeat(64), `https://${host}`);
  const b = await connect('b'.repeat(64));
  let leaked = false;
  b.on('message', () => { leaked = true; });
  for (const type of ['leadCreated', 'leadDeleted']) {
    const messages = [once(a, 'message'), once(otherTab, 'message')];
    await broadcastToOwner(wss, 'a@example.invalid', { type }, lookup);
    for (const message of messages) assert.equal(JSON.parse((await message)[0]).type, type);
  }
  assert.equal(leaked, false);
  const closed = once(a, 'close');
  sessions.delete(hash('a'.repeat(64)));
  await broadcastToOwner(wss, 'a@example.invalid', { type: 'leadCreated' }, lookup);
  await closed;
});

test('hook uses WSS, dispatches every event, reconnects, and cleans up', async () => {
  let effect;
  let cleanup;
  let nextTimer;
  let timerCleared = false;
  const sockets = [];
  const messages = [];
  class Socket {
    constructor(url) { this.url = url; sockets.push(this); }
    close() { this.onclose?.(); }
  }
  const source = (await readFile(new URL('../../src/hooks/useWebSocket.js', import.meta.url), 'utf8'))
    .replace(/^import .*;\n/, '')
    .replace('export default function', 'function');
  const context = vm.createContext({
    useEffect: (fn) => { effect = fn; },
    useRef: (value) => ({ current: value }),
    useState: (value) => [value, () => {}],
    WebSocket: Socket,
    window: { location: { protocol: 'https:', host: 'startup.example' } },
    setTimeout: (fn) => { nextTimer = fn; return 1; },
    clearTimeout: () => { timerCleared = true; },
    console, handler: (message) => messages.push(message),
  });
  vm.runInContext(`${source}\nuseWebSocket(handler);`, context);
  cleanup = effect();
  assert.equal(sockets.length, 1);
  assert.equal(sockets[0].url, 'wss://startup.example/ws');
  sockets[0].onopen();
  for (const type of ['connected', 'leadCreated', 'leadDeleted']) {
    sockets[0].onmessage({ data: JSON.stringify({ type }) });
  }
  assert.equal(messages.length, 3);
  sockets[0].onclose();
  nextTimer();
  assert.equal(sockets.length, 2);
  cleanup();
  assert.equal(timerCleared, true);
  nextTimer();
  assert.equal(sockets.length, 2);
});

test('lead snapshots reject stale responses and duplicate submissions', async () => {
  const source = (await readFile(new URL('../../src/pages/Leads.jsx', import.meta.url), 'utf8'))
    .replace(/^import .*;\n/gm, '')
    .replace('export default function', 'function');
  const body = source.slice(0, source.indexOf('  return (\n    <PageLayout>')) +
    '  return { refreshLeads, handleAddLead, handleDeleteLead, leads, statistics };\n}';
  const states = [];
  const refs = [];
  let stateIndex = 0;
  let refIndex = 0;
  const requests = [];
  let receive;
  const context = vm.createContext({
    useState: (value) => {
      const index = stateIndex++;
      if (!(index in states)) states[index] = value;
      return [states[index], (next) => { states[index] = typeof next === 'function' ? next(states[index]) : next; }];
    },
    useRef: (value) => refs[refIndex++] ??= { current: value },
    useCallback: (fn) => fn,
    useMemo: (fn) => fn(),
    useEffect: () => {},
    useNavigate: () => () => {},
    useWebSocket: (fn) => { receive = fn; return {}; },
    AbortController,
    fetch: (url, options) => new Promise((resolve) => requests.push({ url, options, resolve })),
  });
  vm.runInContext(body, context);
  function render() {
    stateIndex = 0; refIndex = 0;
    return vm.runInContext('Leads()', context);
  }
  const reply = (request, data, status = 200) => request.resolve({
    ok: status < 400, status, json: async () => data,
  });
  let page = render();
  const old = page.refreshLeads();
  const latest = page.refreshLeads();
  reply(requests[1], [{ id: 'current', loanType: 'Purchase', loanAmount: 100 }]);
  await latest;
  reply(requests[0], [{ id: 'stale' }]);
  await old;
  page = render();
  assert.equal(page.leads[0].id, 'current');
  assert.equal(page.statistics.totalVolume, 100);
  const saving = page.handleAddLead({ fullName: 'Test', address: 'Test' });
  await page.handleAddLead({ fullName: 'Test', address: 'Test' });
  assert.equal(requests.filter((request) => request.options.method === 'POST').length, 1);
  reply(requests[2], { id: 'new' }, 201);
  await new Promise((resolve) => setImmediate(resolve));
  reply(requests[3], [{ id: 'new', loanAmount: 200 }]);
  await saving;
  page = render();
  assert.equal(page.leads.length, 1);
  const deleting = page.handleDeleteLead('new');
  reply(requests[4], null, 204);
  await new Promise((resolve) => setImmediate(resolve));
  reply(requests[5], []);
  await deleting;
  page = render();
  assert.equal(page.statistics.total, 0);
  receive({ type: 'connected' });
  assert.equal(requests.length, 7); // Reconnect recovers changes missed offline.
  reply(requests[6], []);
});

test('Vite forwards browser host, origin, and session cookies on /ws', async (t) => {
  const { createServer: createViteServer } = await import('vite');
  const config = (await import('../../vite.config.js')).default;
  const server = createServer();
  const wss = peerProxy(server, {
    getUserByToken: async (token) => token === hash('a'.repeat(64)) ? { email: 'a@example.invalid' } : null,
    heartbeatMs: 20,
  });
  let vite;
  let client;
  t.after(async () => {
    client?.terminate();
    for (const socket of wss.clients) socket.terminate();
    await vite?.close();
    await new Promise((resolve) => wss.close(resolve));
    await new Promise((resolve) => server.close(resolve));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  vite = await createViteServer({
    ...config, configFile: false, root: fileURLToPath(new URL('../..', import.meta.url)),
    server: {
      host: '127.0.0.1', port: 0, hmr: false,
      proxy: { ...config.server.proxy, '/ws': { ...config.server.proxy['/ws'], target: `ws://127.0.0.1:${server.address().port}` } },
    },
  });
  await vite.listen();
  const host = `127.0.0.1:${vite.httpServer.address().port}`;
  client = new WebSocket(`ws://${host}/ws`, {
    headers: { Origin: `http://${host}`, Cookie: `token=${'a'.repeat(64)}` },
  });
  const message = once(client, 'message');
  await once(client, 'open');
  assert.equal(JSON.parse((await message)[0]).type, 'connected');
});

test('heartbeat closes expired sessions', async (t) => {
  let valid = true;
  const server = createServer();
  const wss = peerProxy(server, {
    getUserByToken: async () => valid ? { email: 'a@example.invalid' } : null,
    heartbeatMs: 20,
  });
  let client;
  t.after(async () => {
    client?.terminate();
    for (const socket of wss.clients) socket.terminate();
    await new Promise((resolve) => wss.close(resolve));
    await new Promise((resolve) => server.close(resolve));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const host = `127.0.0.1:${server.address().port}`;
  client = new WebSocket(`ws://${host}/ws`, {
    headers: { Origin: `https://${host}`, Cookie: `token=${'a'.repeat(64)}` },
  });
  await once(client, 'open');
  const closed = once(client, 'close');
  valid = false;
  await closed;
});
