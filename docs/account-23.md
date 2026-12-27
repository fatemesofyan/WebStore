# Step 23 — Profile & Customer Account

## Architecture

- `AuthContext`: session state and mutation coordination; auth service boundary in `features/auth/services`.
- `ProfileMenu`: responsive navigation only; `AccountLinks` and `LogoutButton` reused in desktop, mobile and customer layout.
- `AccountGuard`: UI access gate; `AccountShell`: responsive customer navigation; `DemoAccountContext`: isolated in-memory address state.
- `FormField`: shared input and password visibility UI, existing AuthField delegates to it.
- `returnTo` validates destinations against existing storefront routes; no arbitrary external redirects.
- Existing theme tokens, dependencies, product/carousel logic and route groups are preserved.

## Delivery limitations

This is a frontend implementation with a development-only UX simulator and proposed integration adapters. See `auth-data-contract.md`. OTP, actual account creation, real server session security, actual customer mutations, order history, cart merge and support remain backend/integration work. No production-readiness claim is made.

## Observed checks

- Node unit suite: 35 passed, 0 failed (27 existing, 8 new).
- Source syntax and local import resolution checked with the installed TypeScript parser; this is not a Next.js compilation.
- `npm ci` attempted, blocked by npm registry DNS (`EAI_AGAIN`); local Next.js documentation and executables were not installed.
- `npm run lint` and `npm run build` attempted, blocked by missing executables.
- Browser smoke test attempted, blocked by missing Playwright; actual responsive and interactive behavior remains to be verified on the user's system.
