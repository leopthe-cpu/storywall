# .github: CI and review

- `workflows/ci.yml`: on every PR: lint and build, secret scan, Edge Functions load check and database tests.
- `workflows/popmart-audit-*.yml`: performance and security audits, run after each production deploy (see "Release checks" in `CLAUDE.md`).
