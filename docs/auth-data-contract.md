# Authentication & customer account — Step 23

## Scope and modes

The existing password-based login and registration UI remains in place. `/login` is the common entry with a link to `/register`; registration returns to login, preserving the validated return destination. OTP, social sign-in, password recovery, actual customer mutations and real order history are not implemented. No new dependency or Redux store is required.

Default mode is fail-closed: no configured endpoint means no authentication or registration. For a local **UX simulation only**, start the development server with:

```bash
NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3023
```

Demo is disabled in production builds even if the public environment variable is set. Use `demo@example.com` / `MemoraDemo123` (public sample credentials, never real credentials). Registration demonstrates validation and success but creates no account; use the sample login afterward. The 30-minute demo session stores only a synthetic expiration timestamp in sessionStorage, with an in-memory fallback. It stores no password, access/refresh token, or real account data. Profile edits and address CRUD are memory-only and cleared on logout/expiry/reload. The sample email is immutable. No real orders or addresses are fabricated. The demo is not an authentication/security boundary. Use only synthetic inputs.

## User journeys

- Guest profile icon: `/login?returnTo=...` using the current pathname (query parameters are not captured by the header). Direct `/login` defaults to `/account` after success. Registration preserves a validated return target.
- Authenticated desktop: click disclosure, normal navigation links (not an ARIA application menu), close on outside click, Escape, focus leaving, breakpoint or route change.
- Authenticated mobile: native modal bottom sheet with focus containment, close button, Escape, backdrop and scroll lock. When already inside the categories modal, the account shortcut closes that modal and navigates to account/login instead of nesting dialogs.
- Account: `/account`, `/account/profile`, `/account/orders`, `/account/addresses` inherit noindex. The client guard waits for session state, redirects guests, hides protected UI on unavailable session and offers retry. Logout goes home. Session is checked on focus, visibility and at 60-second intervals; demo expiry also has a timer. The real server remains responsible for authorization.
- Favorites link points to the existing public `/favorites` placeholder. Cart and favorites persistence/merge, real order status and support are not implemented in the supplied baseline. No fake support route is added. No cart/product logic is changed.

## Proposed real integration boundary (not confirmed against the Memora backend)

Configure same-origin **relative paths** through `NEXT_PUBLIC_MEMORA_LOGIN_URL`, `NEXT_PUBLIC_MEMORA_REGISTER_URL`, `NEXT_PUBLIC_MEMORA_SESSION_URL`, `NEXT_PUBLIC_MEMORA_LOGOUT_URL` only after a real server/BFF route exists. For example `/api/auth/login` and `/api/auth/session` are illustrative, not implemented endpoints. Restart development or rebuild after changing these public variables. `authService.js` owns adaptation; credentials use same-origin cookies, no redirects and no-store requests with a 15-second timeout.

- Login POST `{ identifier, password, rememberMe }`; registration POST `{ firstName, lastName, email, mobile?, password }`; confirmation is frontend-only. Registration password length 8–128 and optional Iranian mobile are provisional UI policies. Successful HTTP status and JSON `{ "success": true }` required. Login is not considered authenticated until the session endpoint confirms it.
- Session GET: `401` or `{ "authenticated": false }` means guest. Successful `{ "authenticated": true, "user": { "id": "...", "firstName": "...", "lastName": "...", "email": "...", "mobile": "..." } }` means authenticated. Missing/malformed response or network/server failure means unavailable. Only allowlisted user fields enter client state. User ID is a string in this proposed contract.
- Logout POST `{}` requires explicit success or 401 (already expired). On failure the UI reports an error instead of pretending the server session ended.
- Production must create and verify real sessions with appropriately configured Secure/HttpOnly/SameSite cookies, protect mutations against CSRF, enforce rate limits and authorization on every protected endpoint, and provide recovery, verification, renewal, account CRUD and order services. The client guard is **not** server-side route protection. No private customer data is included in static HTML. Do not configure endpoints that simply return unconditional success. Never put secrets/tokens in public env variables or logs.

## Verification

```bash
npm ci
node --test tests/*.test.mjs
npm run lint
npm run build
```

`tests/auth.browser.mjs` targets the default unconfigured mode. `tests/account.browser.mjs` targets the explicit demo mode. Both require Playwright available locally and an already-running server; set `MEMORA_BASE_URL=http://localhost:3023` as needed. Browser tests are not part of the Node unit suite. See `docs/account-23.md` for delivery scope and observed validation.
