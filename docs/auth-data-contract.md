# Authentication frontend contract

The `/login` and `/register` pages implement the forms and UI. No actual user account, access token, refresh token or password is stored by this frontend. By default neither form sends requests; it reports that the account service is not configured.

## Integration boundary (proposed, not confirmed against the Memora backend)

Configure same-origin **relative paths** through `NEXT_PUBLIC_MEMORA_LOGIN_URL` and `NEXT_PUBLIC_MEMORA_REGISTER_URL` only after a real server/BFF route exists. For example `/api/auth/login` and `/api/auth/register` are illustrative paths, not implemented endpoints. Restart development or rebuild after changing these public variables. `authService.js` owns the request and response adaptation. JSON is sent using POST, same-origin cookies, and no redirects. A successful response must have a successful HTTP status and JSON `{ "success": true }`. A production implementation must check the actual backend DTO/status codes and adapt this contract as necessary. Do not configure a path that simply returns an unconditional success response.

Login input: `{ identifier, password, rememberMe }` (identifier is email or normalized Iranian mobile). Registration input: `{ firstName, lastName, email, mobile?, password }`. Confirmation is frontend-only. The registration password length range 8–128 and optional Iranian mobile are provisional UI policies. Backend validation and policy enforcement remain mandatory.

A successful login navigates to `/account`; registration success offers login rather than assuming a session. The account page is currently a presentation-only page, not an authenticated or protected route. A production same-origin server/BFF must create and verify the actual session, use appropriately configured Secure/HttpOnly/SameSite cookies, protect mutations against CSRF, implement rate limiting, enforce authentication/authorization on every protected endpoint, and provide logout, recovery, verification and renewal if required. Neither localStorage nor sessionStorage is used for credentials. Do not expose credentials or tokens in public environment variables or logs. Social sign-in and password recovery are intentionally unavailable until implemented.

## Verification

`node --test tests/*.test.mjs` covers validation and service behavior with injected fetch responses. `npm run lint && npm run build` and real-browser form interaction should also be run in the target application. See `tests/auth.browser.mjs` for a development-server browser smoke test (requires an available Playwright installation; no mandatory dependency added).
