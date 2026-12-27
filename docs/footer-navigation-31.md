# Step 31 — Footer navigation and support pages

The existing footer layout, responsive three-group accordion, typography, spacing, hover classes, brand block, newsletter, trust badges and social icons are unchanged. Only the three navigation groups are updated, and their repeated link markup is consolidated.

## Links

- Related: offers, women's perfume, men's perfume, gift sets, perfume catalog and existing magazine.
- Contact: store terms, existing About page, contact.
- Shopping: returns, shipping, authenticity/physical condition, payment.

Catalog collections use the current demo catalog. The discount filter derives a valid original-price markdown from the existing pricing utility and excludes out-of-stock / preview-only records. Women/men use explicit demo audience metadata on the four current perfume entries. Existing unfiltered catalog and homepage selections are unchanged.

## Information pages

Five statically generated help pages use a common server component and CSS module; unknown slugs return 404. Contact is a separate page. Terms, return, shipping, guarantee and payment content are clearly marked as non-final draft because real checkout, shipping and payment are not connected. Do not publish these as final commercial or legal policies without business approval.

Configure actual contact information (do not use placeholder contact details):
- `MEMORA_SUPPORT_EMAIL`
- `MEMORA_SUPPORT_PHONE`

Set these in `.env.local` before development/build. A production static contact page uses the build-time values. If neither value is valid, the page explains that official contact channels have not been configured and provides relevant existing account/guide links. Social profile links and newsletter behavior are outside this update and unchanged.

No new dependencies. Validation: unit tests, production build, changed-file lint, footer browser navigation and regression tests.
