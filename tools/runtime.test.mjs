import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Import the actual published modules without changing their .js extension
// or copying their implementation into the tests. Each import is isolated.
let importId = 0;
async function isolatedModule(file) {
  const source = await readFile(new URL(`../static/app/${file}`, import.meta.url));
  return import(`data:text/javascript;base64,${source.toString('base64')}#test-${++importId}`);
}

function fakeStorage(initial, blocked = false) {
  const data = new Map(Object.entries(initial));
  const writable = () => {
    if (blocked) throw new DOMException('Storage writes blocked', 'QuotaExceededError');
  };
  const methods = {
    get length() { return data.size; },
    key: index => [...data.keys()][index] ?? null,
    getItem: key => data.get(String(key)) ?? null,
    setItem(key, value) { writable(); data.set(String(key), String(value)); },
    removeItem(key) { writable(); data.delete(String(key)); },
    clear() { writable(); data.clear(); },
  };
  // Model native Storage's named properties, including direct writes/deletes.
  return new Proxy(methods, {
    get(target, key) { return key in target ? target[key] : data.get(key); },
    set(_, key, value) { methods.setItem(key, value); return true; },
    deleteProperty(_, key) { methods.removeItem(key); return true; },
    has(target, key) { return key in target || data.has(key); },
    ownKeys() { return [...data.keys()]; },
    getOwnPropertyDescriptor(_, key) {
      return data.has(key) ? { configurable: true, enumerable: true, value: data.get(key) } : undefined;
    },
  });
}

async function usingGlobals(bindings, run) {
  const previous = new Map();
  for (const [name, value] of Object.entries(bindings)) {
    previous.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  }
  try { return await run(); }
  finally {
    for (const [name, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  }
}

for (const blocked of [false, true]) {
  test(`storage supports methods and property syntax (writes ${blocked ? 'blocked' : 'allowed'})`, async () => {
    const actual = fakeStorage({ routeJitter: 'old', upgradeToVersion: '1' }, blocked);
    await usingGlobals({ window: { localStorage: actual } }, async () => {
      const { l: storage } = await isolatedModule('_43929e88.js');
      assert.equal(storage.routeJitter, 'old');
      storage.routeJitter = 42;
      assert.equal(storage.getItem('routeJitter'), '42');
      storage.setItem('featured_played', true);
      assert.equal(storage.featured_played, 'true');
      assert.equal(storage.length, 3);
      assert.deepEqual(Object.keys(storage).sort(), ['featured_played', 'routeJitter', 'upgradeToVersion']);
      delete storage.upgradeToVersion;
      assert.equal(storage.getItem('upgradeToVersion'), null);
      assert.equal('upgradeToVersion' in storage, false);
      storage.removeItem('featured_played');
      assert.equal(storage.featured_played, undefined);
      storage.clear();
      assert.equal(storage.length, 0);
      assert.deepEqual(Object.keys(storage), []);
      assert.equal(storage.key(0), null);
      assert.equal(storage.getItem('routeJitter'), null);
      if (blocked) assert.equal(actual.getItem('routeJitter'), 'old');
      else assert.equal(actual.getItem('routeJitter'), null);
    });
  });
}

test('storage still works when access itself is denied', async () => {
  const blockedWindow = { get localStorage() { throw new DOMException('Denied', 'SecurityError'); } };
  await usingGlobals({ window: blockedWindow }, async () => {
    const { l: storage } = await isolatedModule('_43929e88.js');
    assert.equal(storage.getItem('missing'), null);
    storage.featured_played = 'yes';
    assert.equal(storage.getItem('featured_played'), 'yes');
    delete storage.featured_played;
    assert.equal(storage.featured_played, undefined);
  });
});

async function usingRouter(run) {
  const location = new URL('https://example.test/santa-tracker/gumball.html?x=%&token=a=b');
  const history = { state: null, replacements: [], replaceState(state, _, url) {
    this.state = state; this.replacements.push(url);
  }, pushState(state, _, url) { this.replaceState(state, _, url); } };
  const window = { location, history, santaApp: {}, addEventListener() {} };
  window.top = window;
  await usingGlobals({ window, self: { EventTarget, WeakMap }, document: { referrer: '', body: { getAttribute: () => null } }, santaApp: window.santaApp }, async () => {
    const router = await isolatedModule('_7108bf0d.js');
    await run(router, history);
  });
}

test('URL parser retains malformed encodings without losing valid parameters', async () => {
  await usingRouter(({ r: read, e: build }) => {
    assert.deepEqual(read('?x=%&token=a=b=c'), { x: '%', token: 'a=b=c' });
    assert.deepEqual(read('?a=%E0%A4%A&b=hello%20world&b=later'), { a: '%E0%A4%A', b: 'hello world' });
    assert.deepEqual(read('?flag&empty='), { flag: '', empty: '' });
    const params = { a: 'à=b', b: '%' };
    assert.deepEqual(read(build(params)), params);
  });
});

test('router initializes on a malformed shared game link', async () => {
  await usingRouter(({ q: configureProdRouter }, history) => {
    let called = false;
    configureProdRouter((route, data) => {
      called = true;
      assert.equal(route, 'gumball');
      assert.deepEqual(data, { x: '%', token: 'a=b' });
    });
    assert.equal(called, true);
    assert.equal(history.state.route, 'gumball');
    assert.equal(history.replacements.length, 1);
    assert.equal(new URL(history.replacements[0]).searchParams.get('x'), '%');
  });
});
