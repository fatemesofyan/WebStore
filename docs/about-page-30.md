# Step 30 — About Memora editorial page

Redesign the existing /about route using an original layout and Memora design tokens:
- Responsive introductory image and copy, using an existing local Memora photograph through Next.js Image.
- Six native in-page anchor links with sticky-header-safe scroll margins.
- Brand story, purpose, three values, discovery steps, identity, vision and a closing CTA.
- Discovery links target the existing blog, products and favorites routes.
- No invented founding date, company milestones, certifications or guarantees.
- AboutPreview on the home page and the public layout remain unchanged.
- Server components and scoped CSS; no new dependencies or client-side state.

Validation: 58 unit tests, production build, modified-file lint, about-page browser tests at 320/390/768/1024/1440, existing editorial and home editorial regression checks.
