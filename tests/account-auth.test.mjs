import test from 'node:test';
import assert from 'node:assert/strict';
import { safeReturnTo, authHref } from '../src/features/auth/utils/returnTo.js';
import { createDemoAuthService, DEMO_LOGIN, DEMO_DURATION, DEMO_SESSION_KEY } from '../src/features/auth/services/demoAuthService.js';
import { createAuthService } from '../src/features/auth/services/authService.js';
import { validateAddress, validateProfile } from '../src/features/account/utils/accountValidation.js';
import { accountLinks } from '../src/features/account/utils/accountNavigation.js';

const form = values => { const data = new FormData(); for (const [k,v] of Object.entries(values)) data.set(k,v); return data; };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

test('return destinations are limited to actual storefront routes', () => {
  for (const path of ['/', '/products?sort=new', '/products/coco-mademoiselle', '/account/orders', '/account/addresses#form']) assert.equal(safeReturnTo(path), path);
  for (const path of [undefined, '', '//evil.test', '/\\evil.test', 'https://evil.test', '/%2f%2fevil.test', '/products/..', '/products/%2e%2e', '/login', '/register', '/dashboard', '/unknown', '/\n/evil.test', ['/cart']]) assert.equal(safeReturnTo(path), '/account');
  assert.equal(authHref('/login', '/products?sort=new'), '/login?returnTo=%2Fproducts%3Fsort%3Dnew');
  assert.equal(authHref('/register', undefined), '/register');
});

test('demo login is explicit, expires, restores only a synthetic marker and logs out', async () => {
  let time = 1000;
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key,value) => values.set(key,value), removeItem: key => values.delete(key) };
  const service = createDemoAuthService({ storage, now: () => time });
  assert.deepEqual(await service.session(), { status: 'guest' });
  assert.equal((await service.login({ identifier: DEMO_LOGIN.identifier, password: 'wrong' })).success, false);
  assert.equal((await service.register({ email: 'not-stored@example.com', password: 'not-stored' })).success, true);
  assert.equal(values.size, 0);
  assert.equal((await service.login(DEMO_LOGIN)).success, true);
  assert.deepEqual([...values], [[DEMO_SESSION_KEY, String(time + DEMO_DURATION)]]);
  const restored = createDemoAuthService({ storage, now: () => time });
  assert.equal((await restored.session()).user.id, 'demo-customer');
  time += DEMO_DURATION;
  assert.deepEqual(await restored.session(), { status: 'guest' });
  assert.equal(values.size, 0);
  await restored.login(DEMO_LOGIN);
  await restored.logout();
  assert.deepEqual(await restored.session(), { status: 'guest' });
});

test('demo falls back to memory when storage is denied', async () => {
  const storage = { getItem: () => null, setItem: () => { throw Error('denied'); }, removeItem: () => {} };
  const service = createDemoAuthService({ storage });
  await service.login(DEMO_LOGIN);
  assert.equal((await service.session()).status, 'authenticated');
  await service.logout();
  assert.equal((await service.session()).status, 'guest');
});

test('session adapter requires an explicit authenticated user and drops unrelated fields', async () => {
  let request;
  const service = createAuthService({ sessionUrl: '/api/auth/session', fetcher: async (url, options) => {
    request = { url, options };
    return json({ authenticated: true, user: { id: '1', firstName: 'Test', lastName: 'User', email: 'test@example.com', token: 'never expose' } });
  } });
  assert.deepEqual(await service.session(), { status: 'authenticated', user: { id: '1', firstName: 'Test', lastName: 'User', email: 'test@example.com', mobile: '' } });
  assert.equal(request.url, '/api/auth/session');
  assert.equal(request.options.method, 'GET');
  assert.equal(request.options.credentials, 'same-origin');
  assert.equal(request.options.cache, 'no-store');
  assert.equal(request.options.redirect, 'error');
  for (const body of [{}, { authenticated: true }, { authenticated: true, user: { id: '1' } }]) {
    assert.equal((await createAuthService({ sessionUrl: '/api/session', fetcher: async () => json(body) }).session()).status, 'unavailable');
  }
  assert.equal((await createAuthService({ sessionUrl: '/api/session', fetcher: async () => json({}, 401) }).session()).status, 'guest');
  assert.equal((await createAuthService({ sessionUrl: '/api/session', fetcher: async () => json({}, 503) }).session()).status, 'unavailable');
  assert.equal((await createAuthService().session()).status, 'guest');
});

test('logout requires explicit success or an already expired session', async () => {
  let request;
  const service = createAuthService({ logoutUrl: '/api/auth/logout', fetcher: async (url, options) => { request = { url, options }; return json({ success: true }); } });
  assert.deepEqual(await service.logout(), { success: true });
  assert.equal(request.options.method, 'POST');
  assert.equal(request.options.credentials, 'same-origin');
  assert.equal((await createAuthService({ logoutUrl: '/api/logout', fetcher: async () => json({}, 401) }).logout()).success, true);
  assert.equal((await createAuthService({ logoutUrl: '/api/logout', fetcher: async () => json({ success: false }) }).logout()).success, false);
  assert.equal((await createAuthService().logout()).success, false);
});

test('profile validation trims names and normalizes mobile without accepting an email mutation', () => {
  const result = validateProfile(form({ firstName: '  نام ', lastName: ' نمونه ', mobile: '۰۹۱۲۳۴۵۶۷۸۹', email: 'other@example.com' }));
  assert.deepEqual(result, { errors: {}, payload: { firstName: 'نام', lastName: 'نمونه', mobile: '09123456789' } });
  assert.deepEqual(Object.keys(validateProfile(form({ firstName: '', lastName: 'x'.repeat(81), mobile: '123' })).errors), ['firstName','lastName','mobile']);
});

test('address validation normalizes Persian digits and rejects invalid required fields', () => {
  const values = { title: 'منزل', recipient: 'مشتری نمونه', mobile: '۰۹۱۲۳۴۵۶۷۸۹', province: 'تهران', city: 'تهران', postalCode: '۱۲۳۴۵۶۷۸۹۰', address: 'نشانی نمونه' };
  const result = validateAddress(form(values));
  assert.deepEqual(result.errors, {});
  assert.equal(result.payload.postalCode, '1234567890');
  assert.equal(result.payload.mobile, '09123456789');
  assert.equal(Object.keys(validateAddress(form({})).errors).length, 7);
  assert.ok(validateAddress(form({ ...values, postalCode: '+98123456789' })).errors.postalCode);
  assert.ok(validateAddress(form({ ...values, address: 'x'.repeat(501) })).errors.address);
});

test('account navigation only points to implemented routes', () => {
  assert.deepEqual(accountLinks.map(link => link.href), ['/account','/account/orders','/favorites','/account/addresses','/account/profile']);
});

test('logout supports HTTP 204 without attempting to read an empty JSON body', async () => {
  const service = createAuthService({ logoutUrl: '/api/logout', fetcher: async () => new Response(null, { status: 204 }) });
  assert.deepEqual(await service.logout(), { success: true });
});

test('session refresh coalesces concurrent requests and can retry after completion', async () => {
  const { createSessionRefreshCoordinator } = await import('../src/features/auth/services/sessionRefreshCoordinator.js');
  let calls = 0, release;
  const coordinator = createSessionRefreshCoordinator(() => {
    calls++;
    return new Promise(resolve => { release = resolve; });
  });
  const received = [];
  const a = coordinator.refresh(value => received.push(value));
  const b = coordinator.refresh(value => received.push(value));
  assert.equal(a, b);
  await Promise.resolve();
  assert.equal(calls, 1);
  release({ status: 'guest' });
  await a;
  assert.deepEqual(received, [{ status: 'guest' }]);
  const retry = coordinator.refresh(value => received.push(value));
  await Promise.resolve();
  assert.equal(calls, 2);
  release({ status: 'unavailable' });
  await retry;
  assert.equal(received.at(-1).status, 'unavailable');
});

test('session refresh ignores an invalidated response without clearing a newer request', async () => {
  const { createSessionRefreshCoordinator } = await import('../src/features/auth/services/sessionRefreshCoordinator.js');
  const resolvers = [];
  const coordinator = createSessionRefreshCoordinator(() => new Promise(resolve => resolvers.push(resolve)));
  const received = [];
  const stale = coordinator.refresh(value => received.push(value));
  await Promise.resolve();
  coordinator.invalidate();
  const current = coordinator.refresh(value => received.push(value));
  await Promise.resolve();
  resolvers[0]({ status: 'authenticated' });
  await stale;
  assert.deepEqual(received, []);
  assert.equal(coordinator.refresh(value => received.push(value)), current);
  resolvers[1]({ status: 'guest' });
  await current;
  assert.deepEqual(received, [{ status: 'guest' }]);
});

test('session refresh converts rejected requests to unavailable and remains retryable', async () => {
  const { createSessionRefreshCoordinator } = await import('../src/features/auth/services/sessionRefreshCoordinator.js');
  let calls = 0;
  const coordinator = createSessionRefreshCoordinator(async () => {
    if (++calls === 1) throw Error('network');
    return { status: 'guest' };
  });
  const received = [];
  await coordinator.refresh(value => received.push(value));
  await coordinator.refresh(value => received.push(value));
  assert.deepEqual(received, [{ status: 'unavailable' }, { status: 'guest' }]);
});
