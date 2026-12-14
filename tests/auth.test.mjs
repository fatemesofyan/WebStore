import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeMobile, validateLogin, validateRegistration } from '../src/features/auth/utils/authValidation.js';
import { createAuthService, isAuthEndpoint } from '../src/features/auth/services/authService.js';

function form(values) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}
const registration = { firstName: '  سارا ', lastName: '  احمدی ', email: 'sara@example.com', mobile: '۰۹۱۲۳۴۵۶۷۸۹', password: 'a strong pass', confirmPassword: 'a strong pass' };

test('login validates an email or Iranian mobile and preserves password characters', () => {
  const result = validateLogin(form({ identifier: ' +۹۸ ۹۱۲ ۳۴۵ ۶۷۸۹ ', password: ' my pass ', rememberMe: 'on' }));
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.payload, { identifier: '09123456789', password: ' my pass ', rememberMe: true });
  assert.deepEqual(validateLogin(form({ identifier: 'user@example.com', password: 'x' })).errors, {});
  assert.equal(normalizeMobile('٠٠٩٨٩١٢٣٤٥٦٧٨٩'), '09123456789');
  assert.deepEqual(Object.keys(validateLogin(form({ identifier: 'bad' })).errors), ['identifier', 'password']);
});

test('registration trims names, normalizes mobile and never submits confirmation', () => {
  const result = validateRegistration(form(registration));
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.payload, { firstName: 'سارا', lastName: 'احمدی', email: 'sara@example.com', mobile: '09123456789', password: 'a strong pass' });
  const optional = validateRegistration(form({ ...registration, mobile: '' }));
  assert.deepEqual(optional.errors, {});
  assert.equal('mobile' in optional.payload, false);
});

test('registration rejects invalid fields and mismatched or blank passwords', () => {
  const result = validateRegistration(form({ firstName: '', lastName: '', email: 'bad', mobile: '123', password: 'short', confirmPassword: 'different' }));
  assert.deepEqual(Object.keys(result.errors), ['firstName', 'lastName', 'email', 'mobile', 'password', 'confirmPassword']);
  assert.ok(validateRegistration(form({ ...registration, password: '        ', confirmPassword: '        ' })).errors.password);
  assert.ok(validateRegistration(form({ ...registration, password: 'x'.repeat(129), confirmPassword: 'x'.repeat(129) })).errors.password);
});

test('service without a configured safe endpoint never sends credentials or succeeds', async () => {
  let calls = 0;
  const fetcher = async () => { calls++; throw Error('unexpected'); };
  for (const endpoint of [undefined, 'https://other.example/login', '//other.example/login', '/\\other.example/login', '/api/../login', '/api/login?redirect=other']) {
    assert.equal(isAuthEndpoint(endpoint), false);
    assert.equal((await createAuthService({ loginUrl: endpoint, fetcher }).login({ password: 'test' })).success, false);
  }
  assert.equal(calls, 0);
});

test('configured service posts JSON with same-origin credentials and requires explicit success', async () => {
  let captured;
  const service = createAuthService({ loginUrl: '/api/auth/login', registerUrl: '/api/auth/register', fetcher: async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ success: true, token: 'not-exposed' }), { status: 200 });
  } });
  const payload = { identifier: 'user@example.com', password: 'example' };
  assert.deepEqual(await service.login(payload), { success: true });
  assert.equal(captured.url, '/api/auth/login');
  assert.equal(captured.options.credentials, 'same-origin');
  assert.equal(captured.options.redirect, 'error');
  assert.equal(captured.options.method, 'POST');
  assert.deepEqual(JSON.parse(captured.options.body), payload);
  assert.deepEqual(await service.register({ email: 'user@example.com' }), { success: true });
  assert.equal(captured.url, '/api/auth/register');
});

test('failed responses, invalid JSON and network failures never produce success', async () => {
  const responses = [
    () => new Response('{"success":false}', { status: 200 }),
    () => new Response('{}', { status: 200 }),
    () => new Response('<html>unexpected</html>', { status: 200 }),
    () => new Response('{"success":true}', { status: 401 }),
    () => new Response('', { status: 429 }),
    () => new Response('', { status: 500 }),
    () => { throw Error('sensitive backend details'); },
  ];
  for (const fetcher of responses) {
    const result = await createAuthService({ loginUrl: '/api/auth/login', fetcher }).login({});
    assert.equal(result.success, false);
    assert.ok(result.message);
    assert.ok(!result.message.includes('sensitive backend details'));
  }
});
