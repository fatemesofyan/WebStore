# Mobile category data contract

`HeaderPublic` awaits `getMobileCategories()` in `services/mobileCategoryService.js`, and passes the resulting links to `MobileNavbar` and `MobileCategoriesModal`. Neither component owns a catalog list or fetches categories on open.

The mock data is currently the source. Map the real public catalog API response to records with stable `id`, `name`, `slug`, `displayOrder` and optional `active` (boolean). The adapter filters inactive or malformed records and duplicate IDs, builds encoded frontend URLs through `ROUTES`, and sorts by order. The brands link is static frontend navigation, not a catalog category. The existing flat modal is intentionally preserved; nested navigation is not introduced.

When connecting the actual API, add request error handling, caching/revalidation and a verified mapping for the backend DTO in the service. Do not put fetch logic into the modal. Existing `/category/...`, `/brands` and `/search` links remain unchanged; routes must be implemented separately if absent. No backend endpoint is assumed or contacted by this version.
