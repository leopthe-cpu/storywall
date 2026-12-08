# e2e: end-to-end tests (Playwright)

Browser tests that click through the real app: public pages, sign-in, the builder, publishing, roles. Files ending in `.write.spec.js` create or change data, so run them only against staging with the test accounts (see decision 32 in `docs/decisions.md`).

Run: `npm run test:e2e`. `BASE_URL` picks the site (default production, read-only tests only); test account sign-ins come from environment variables, never from code.
