# Review checklist

The self-review every pull request gets before Oz merges it (see "Code review" in `CLAUDE.md`).
Storywall is a React + Vite app on Railway with a Supabase backend (database, storage, Edge
Functions); `CLAUDE.md` has the working rules and the history behind them. Go through every item,
note which file and line each finding is on, and mark it blocking or optional.

## Security and privacy (highest priority)
- No secrets, keys or tokens in code, logs or test fixtures. The browser only holds public values
  (`VITE_SUPABASE_*`, the Umami website ID, the Turnstile site key).
- Tier checks (Premium, Lifetime) are enforced on the server: Edge Functions use `hasPremium` /
  `hasLifetime` (`supabase/functions/_shared/premium.ts`), database rules use `private.has_premium`
  / `private.has_lifetime`. Client-side access flags only show or hide UI.
- Every new table in `supabase/migrations/` has row-level security and a policy per operation, with
  pgTAP tests in `supabase/tests/database/`. Database functions are `security definer` with
  `set search_path = ''` and explicit grants.
- Edge Functions check who is calling before doing anything, validate their input and limit how
  often they can be called.
- User text is rendered as text (React escaping), never through `dangerouslySetInnerHTML`. Links
  from users go through `isSafeHttpUrl`.
- Anything new stored about visitors, or any new outside script or host, matches the Privacy Policy
  (`src/pages/Privacy.jsx`) and the CSP in `Caddyfile`.

## Rendering (the most common bug in this codebase)
- A card is drawn in three places that must stay in sync: `DraggableElement.jsx` (editor),
  `CardThumb.jsx` (thumbnails, preview and the published card) and `panels/TextPanel.jsx`. A change
  to how something looks goes through a shared helper (`src/lib/textEffects.js`,
  `src/lib/textLayout.js`, `WarpedText.jsx`), not a copy in one renderer.
- Positions are % of the card and sizes in reference px on a 320-wide card; height maths uses the
  card's own size (`useCardSize`), never a square.
- The AI never rewrites a person's words: it only splits them into cards and adds a title.

## Tests
- Business logic, data mapping (card and element fields), security and tier rules, and database
  policies come with tests; every bug fix comes with a regression test.
- Pure layout and wiring don't need unit tests, but the PR says how they were checked (for example a
  headless-browser run).

## Comments and docs
- Every file starts with a short comment saying what it is for and how it fits in.
- Every exported function and component has a JSDoc comment. Comments explain why, especially for
  business, privacy and security rules, and link the doc or decision the rule comes from
  (`docs/decisions.md`).
- Docs (`CLAUDE.md`, `docs/`, folder READMEs) change in the same pull request as the code.

## Front end
- Accessibility: WCAG AA contrast, real buttons and links, labels on inputs, `aria-label` on icon
  buttons, touch targets of at least 44 px.
- Phones first: no sideways scroll at 320 and 390 px wide; test on the builder and the wall.
- Performance: nothing new at page load that could wait; heavy libraries load lazily, as card export
  and HEIC conversion do.

## Review style
- Be specific and actionable, and explain why. Mark each finding as blocking or optional.
