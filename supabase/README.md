# supabase: database, server functions and their tests

- `migrations/`: every database change, in order. The Supabase GitHub integration applies them: `develop` to staging, `main` to production. Never change the database by hand.
- `functions/`: Edge Functions (server code), deployed by hand, staging first; production only with Oz's OK. `_shared/` holds what several functions use, such as tier checks (`premium.ts`) and rate limits.
- `tests/database/`: pgTAP tests for tables, access rules and database functions; CI runs them on every PR.
- `config.toml`: local settings, including which functions can be called without signing in.

See "Supabase access" and "Access tiers" in `CLAUDE.md`.
