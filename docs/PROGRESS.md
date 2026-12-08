---
project: Storywall
updated: 2026-12-08
summary: Launch prep. On staging, not yet released: everything since 21 October, now with Umami site analytics, the launch Privacy Policy, sign-up protection (Turnstile, on in staging) and an automatic reload when a release replaces files under an open tab. Production's database matches main and its GitHub integration is reconnected. Next: Oz's launch checklist below, then the release.
---

## Doing
- [ ] View counting: all and unique views per story and card, with traffic sources @claude #analytics
  On in staging (2026-10-30; a test view with a source was counted, then deleted). Production waits for the privacy wording and Oz's OK. Location and link clicks come later.
  Source: docs/decisions.md 34, 50, 51, 53; PRs 155, 164

## To do
- [ ] LAUNCH 1. Merge the last open Storywall PRs (this file, then the docs rules) @me #launch
  One at a time; each is green before it reaches you.
- [ ] LAUNCH 2. Test on a phone (staging) @me #launch #testing
  Pins, highlights, long paste, HEIC photo, copy/paste; Settings: Profile, Theme, leaving with unsaved changes; publish and share (link, caption, images, PDF); views from a private tab and Analytics. Also: does a left text box reopen with two taps?
- [ ] LAUNCH 4. OK for Claude to set the production Umami website ID on Railway (VITE_UMAMI_WEBSITE_ID) @me #launch #analytics
  Staging's is set and live. Also check that your staging visits show in Umami (this sandbox can't reach it).
- [ ] LAUNCH 5. Turnstile in production: after the release, OK for Claude to set the site key on Railway production, then you put the same secret key in production Supabase (Auth → Bot and Abuse Protection) @me #launch #security
  On and tested on staging (2026-12-08). Same widget and keys for both sites. Secret key in Supabase only after production has rebuilt with the site key, or every sign-in is refused.
- [ ] LAUNCH 6. Release develop to production @me #launch #release
  Then Claude runs the Popmart audits and Lighthouse and sends one line with the results.
- [ ] LAUNCH 7. OK for Claude to deploy getPublicProfile and recordView to production, then set VIEW_TRACKING_ENABLED = true in production Supabase @me #launch
  Only once the new Privacy Policy is live.
- [ ] Staging test account: its sign-in is refused in Claude's new session ("invalid credentials"); check it and update it in the cloud environment's settings @me #testing
  Claude's signed-in browser checks need it.
- [ ] LAUNCH 8. Decide: launch free (tiers granted by admins) or paid (needs a payment provider) @me #launch #decision
- [ ] After launch: lawyer review and business name in the Terms; Base44 shutdown; OK to import your own stories (decision 47) @me #legal
- [ ] Every story starts with a cover, and a new editorial design system @claude #builder #design
  Source: docs/decisions.md 44
- [ ] Send the "ticket" style reference image and editorial carousel examples @me #design
  Source: docs/decisions.md 44–45
- [ ] Review Oz's four story drafts on staging, then OK the production import @me #content
  Planned to be re-made at 4:5 first.
  Source: docs/decisions.md 47
- [ ] Upgrade React Router from v6 to v7 @claude #security #dependencies
  Clears 2 medium findings in the Popmart security audit (open redirect via a backslash in links, and a server-rendering issue). Low risk today: the only redirect target (`from` after sign-in) is set by the app, never read from a URL, and there is no server rendering. Major version: one PR after Railway builds resume, then a full staging test (sign-in, walls, builder, Generate).
  Source: Popmart security audit, 2026-10-22
- [ ] Move to Tailwind CSS v4 @claude #dependencies #later
  Clears the 5 high and 3 medium audit findings, all in Tailwind v3's build tools (never shipped to browsers). No fix exists within Tailwind v3. Bigger change, so planned for later.
  Source: Popmart security audit, 2026-10-22
- [ ] Faster AI steps: picture model and size, structuring model @claude #performance #ai
  Needs a small paid test (about $1–2) and Oz's OK first. Sonnet is kept unless a faster model passes the word-for-word check.
  Source: docs/performance-plan.md §B
- [ ] Smaller picture copies for Drafts and walls @claude #performance
  Check the stored sizes first. Supabase image resizing may need a paid plan.
  Source: docs/performance-plan.md §C; CLAUDE.md backlog "Image perf"
- [ ] Measure page load on a real phone, before and after @me #performance #testing
  Source: docs/performance-plan.md §C
- [ ] Generate input as an open canvas @claude #generate #later
  Freeform-style canvas with drag-and-drop pictures and a + button. Marked "later".
  Source: docs/generate-roadmap.md §B
- [ ] Data inventory: what is collected and where it goes @claude #legal
  Step 1 (research on PIPEDA, Law 25, CASL, CCPA, COPPA, GDPR, AI Act, DSA) is done and kept in Oz's Google Drive, not in this public repo. Step 2 is still to do.
  Source: docs/legal-and-privacy-plan.md Steps 1–2
- [ ] Check with the lawyer that untagged AI pictures meet the EU AI Act @me #legal #ai
  The in-app AI notice on the Generate screen is done (PR 118).
  Source: docs/legal-and-privacy-plan.md Step 3
- [ ] GDPR follow-up: records of processing, rights requests, DPIA, breach plan @claude #legal #later
  Source: docs/legal-and-privacy-plan.md Step 5
- [ ] Dark mode (Lifetime), light/dark mode and glass profile effect (Premium) @claude #wall
  Source: docs/decisions.md 50
- [ ] Links on cards (text link and preview widget) with safety checks, also for profile links @claude #sharing #security
  Needs Oz's Google Cloud account for the link check (Web Risk).
  Source: feature brief from the Popmart chat, 2026-10-29
- [ ] Payments for Lifetime (CA$4.99 one-time) and Premium (CA$8.99/month) @claude #payments #later
  Until then, admins grant tiers.
  Source: docs/decisions.md 50
- [ ] Google Cloud account (for link safety checks) and a payment provider @me #later
  Source: docs/decisions.md 50
- [ ] Per-person link previews for shared walls @claude #sharing
  Also replace Base44's old stored description.
  Source: docs/migration-plan.md "After migration" 1; docs/decisions.md 10
- [ ] Profile, skill and story search @claude #discovery
  Source: docs/migration-plan.md "After migration" 2; docs/decisions.md 11
- [ ] Phase 7: LibreChat agent for Storywall @claude #infra
  Invite w0rkstufff, a staging-only Supabase token, a "StoryWall dev" agent, and an operating guide given in chat.
  Source: docs/migration-plan.md Phase 7
- [ ] Doc 111: split a card by hand when text overflows @claude #builder
  Source: CLAUDE.md "Open items / backlog"
- [ ] Rich text in cards (colour and style per word): half-day spike first, then an estimate @claude #builder #later
  Source: chat with Oz, 2026-10-17
- [ ] Reconcile the original doc 108 (Text FX) spec @me #builder
  Oz pastes the spec. Status unclear.
  Source: CLAUDE.md "Open items / backlog"
- [ ] Test the Sept image and text changes on real phones @me #testing
  Source: CLAUDE.md "Open items / backlog"

## Waiting
- [ ] Shut down Base44 after the fallback period @me #migration
  Keep it untouched for an agreed period, archive the source, cancel, and delete its copy of user data. Planned around 24 Oct, depending on tests.
  Source: docs/migration-plan.md Phase 6; CLAUDE.md on develop; docs/legal-and-privacy-plan.md Step 2
- [ ] OK the paid test spend for faster AI models @me #ai #decision
  About $1–2 of test runs. "Ask Oz before running."
  Source: docs/performance-plan.md §B
- [ ] Register the business name (sole proprietorship, Ontario) @me #legal
  Check the name against the Canadian Trademarks Database first: "Popmart" is close to the POP MART toy brand. The Terms name the business once registered.
  Source: chat with Oz, 2026-10-19
- [ ] Find a lawyer to review the Terms and Privacy Policy @me #legal
  A Canadian lawyer with EU/US privacy experience, before launch.
  Source: docs/legal-and-privacy-plan.md note and "Order"
- [ ] Set up privacy@storywall.io and name a privacy officer @me #legal
  Source: docs/legal-and-privacy-plan.md Step 3
- [ ] Accept each provider's DPA @me #legal
  Supabase, Railway, Cloudflare, Resend, SendGrid, OpenRouter and the model providers.
  Source: docs/legal-and-privacy-plan.md Steps 2–3
- [ ] Decide: likes, follows, saves and comments @me #decision
  The tables exist in Base44 only, with no screens or data.
  Source: docs/migration-plan.md "After migration" 6
- [ ] Decide: reserve the app's own page names as usernames @me #decision
  create, verify, onboarding, prompt-test.
  Source: docs/migration-plan.md "After migration" 8
- [ ] Decide: unused fields and the multi-textbox "coordinated shrink" @me #decision #builder
  panX, panY, zoomLevel, isPannable; keep or remove the coordinated shrink.
  Source: CLAUDE.md "Open items / backlog"

## Done
- [x] Production database checked before reconnecting its GitHub integration: the same 9 migrations as main, nothing missing @claude #release (2026-12-08)
  Read-only query with Oz's OK; Oz then reconnected the integration.
- [x] Site analytics with Popmart's Umami: page views and the sign-up-to-publish funnel, live on staging @claude #analytics (2026-12-08)
  Source: PR 174
- [x] Launch Privacy Policy: view counts, visit sources, Umami, Turnstile @claude #legal (2026-12-08)
  Approved by Oz's merge. Source: PR 175
- [x] Sign-up protection code: Cloudflare Turnstile on sign-up, sign-in and password reset (off until its keys are set) @claude #security #auth (2026-12-08)
  Source: docs/decisions.md 40; PR 176
- [x] Turnstile switched on in staging: site key on Railway, secret key in Supabase; Oz tested sign-in, sign-up and reset on staging @me @claude #security #auth (2026-12-08)
- [x] A tab open during a release reloads once instead of "Something went wrong" @claude #bug (2026-12-08)
  Source: PR 177
- [x] Card sizes per card: 1:1, 4:5, 9:16, 16:9; format chooser in the Cards gallery @claude #builder (2026-10-27)
  Source: docs/decisions.md 45, 48; PRs 141–145
- [x] Wall colours as named tokens (no visible change) @claude #wall (2026-10-28)
  Source: docs/decisions.md 49; PR 146
- [x] A paste too long for its text box continues on new cards; pastes come in as plain text @claude #builder (2026-10-28)
  Source: PR 147
- [x] iPhone (HEIC) photos converted to JPEG before upload @claude #builder (2026-10-28)
  Source: PR 148
- [x] Copy an element and paste it onto any card (menu and Ctrl/Cmd+C/V) @claude #builder (2026-10-29)
  Source: PR 149
- [x] Loading-screen percentage uses Micro 5 (free, SIL OFL), picked by Oz @claude #brand (2026-10-29)
  Source: PR 150
- [x] Open-source licences page at /about/licenses @claude #legal (2026-10-29)
  Source: PR 151
- [x] Decisions 50–52: tiers and prices, views, pins, highlights, cover rule @me #decision (2026-10-30)
  Source: PR 152
- [x] Access tiers: Lifetime grant next to Premium, enforced on the server @claude #access (2026-10-30)
  Live on staging.
  Source: docs/decisions.md 50; PR 153
- [x] Pin up to 3 stories to the top of a wall @claude #wall (2026-10-30)
  Live on staging (getPublicProfile redeployed there).
  Source: docs/decisions.md 51; PR 154
- [x] Text highlights (marker), colour picked by the user @claude #builder (2026-10-30)
  Live on staging. Still needs a check on a real iPhone.
  Source: docs/decisions.md 51; PR 156
- [x] Settings in sections (Your wall, Stories, Your account with tier pills, Your perks, About); Profile edited inside Settings with a live miniature of the wall; "Save your changes?" prompt on Profile and Theme; grid on the legal pages @claude #settings (2026-10-30)
  On staging. Not yet checked on a real phone.
  Source: PRs 168, 169, 170
- [x] Settings redesign: short home list; Account (with Download my data, kept free, and Delete account), Theme with 8 ready-made themes, legal pages in one entry @claude #settings (2026-10-30)
  On staging. Mock-ups approved by Oz first. Not yet checked on a real phone.
  Source: PR 166
- [x] Share screen "Share your story" after publishing and in the story menu: link, editable caption; images and LinkedIn PDF for Premium @claude #sharing (2026-10-30)
  On staging. Not yet checked on a real phone.
  Source: docs/decisions.md 45, 53; PRs 161, 162, 163
- [x] Traffic sources in Premium analytics (?via= tag on shared links, referring site otherwise) @claude #analytics (2026-10-30)
  On staging (migration applied, recordView redeployed there).
  Source: docs/decisions.md 53; PR 164
- [x] Profile colours for Lifetime supporters: stored, shown on the wall, picked in Settings ("Profile theme") @claude #wall (2026-10-30)
  Live on staging (migration applied, getPublicProfile redeployed there).
  Source: docs/decisions.md 49–50; PRs 157, 158
- [x] Premium analytics screen (first version: totals, a 30-day chart per story, views per card, where readers stop) @claude #analytics (2026-10-30)
  On staging. Tested in a browser with made-up numbers; real numbers need view counting on.
  Source: docs/decisions.md 34, 50, 51; PR 159
- [x] Release the staging batch to production @me #release
  Released 2026-10-21 to 2026-10-23 (PRs 126, 129, 137): loading screens, templates, theme picker, data export, account deletion, age gate and consent box, Terms/Privacy, change password, www redirect, faster loads, text-box move fix. Live on storywall.io (Railway deploy of main, 2026-10-23).
  Source: PRs 126, 129, 137
- [x] Confirm the facts the Privacy Policy states @me #legal
  Production Supabase is in ca-central-1 (checked 2026-10-22 through the Management API); OpenRouter input & output logging is off and no trace destination is connected (Oz, 2026-10-22). Nothing in src/lib/legal.js needed to change.
  Source: PR 116
- [x] Phase 0: inventory, GitHub as the only source of truth @claude #migration (2026-10-09)
  Source: docs/migration-plan.md Phase 0
- [x] Phase 0.5: Playwright tests and screenshots of the live Base44 app @claude #testing (2026-10-09)
  Source: docs/migration-plan.md Phase 0.5
- [x] Environments: protected branches, CI, Railway, Supabase staging @claude #infra (2026-10-10)
  Source: docs/migration-plan.md Phase 1; docs/decisions.md 21
- [x] Resend email with 6-digit codes, staging then production @claude #email (2026-10-15)
  Source: docs/migration-plan.md Phases 1 and 6; docs/decisions.md 24–26
- [x] Database, storage and access rules on Supabase, with pgTAP tests @claude #database (2026-10-15)
  Source: docs/migration-plan.md Phases 2 and 6; docs/decisions.md 19
- [x] All 10 server functions ported, AI moved to OpenRouter @claude #ai (2026-10-10)
  Source: docs/migration-plan.md Phase 3; docs/decisions.md 20, 22
- [x] Frontend off Base44: auth, walls, builder, publish, Generate @claude #app (2026-10-14)
  Source: docs/migration-plan.md Phase 4; commit "Remove Base44 from the app" (PR 36)
- [x] Phase 5 parity run and approved intentional differences @me #testing (2026-10-14)
  Source: docs/migration-plan.md Phase 5; docs/decisions.md 36
- [x] Go live: storywall.io on Railway, DNS moved to Cloudflare @me #launch (2026-10-15)
  Source: docs/migration-plan.md Phase 6; docs/decisions.md 37–39
- [x] Production test run: 85 passed @claude #testing (2026-10-15)
  Source: docs/migration-plan.md Phase 6; docs/decisions.md 39
- [x] Generate layout engine and three card styles @claude #generate (2026-10-15)
  Source: commits PRs 52–55
- [x] Generate as a server job that keeps running when the tab closes @claude #generate #performance (2026-10-16)
  generation_jobs, startGeneration, generateJobImage; the old pipeline is kept as a backup.
  Source: docs/performance-plan.md §A; commits PRs 75–79, released in PR 92
- [x] Drafts placeholder, "story ready" toast and email @claude #generate (2026-10-16)
  Source: docs/performance-plan.md "Decided"; commits PRs 84–89
- [x] AI pictures stored as WebP @claude #performance (2026-10-16)
  Source: commit PR 91
- [x] Security: CSP header, shared rate limits, daily AI limits @claude #security (2026-10-16)
  Source: commits PRs 63, 65, 68–70
- [x] One shared loading screen, grid behind full-page loaders, "Sit back" card @claude #ux (2026-10-17)
  On staging only.
  Source: docs/generate-roadmap.md §A, §A2; commits PRs 93–95, 103–105
- [x] Colours take turns across a story's cards; theme picker @claude #generate (2026-10-17)
  On staging only.
  Source: docs/generate-roadmap.md §A3, §B (colours); commits PRs 96, 106–109
- [x] One template per story framework (11) @claude #templates (2026-10-17)
  On staging only.
  Source: docs/generate-roadmap.md §A4; commits PRs 97–98
- [x] "Download my data" and "Delete my account" in Settings @claude #privacy #legal (2026-10-17)
  On staging only.
  Source: docs/legal-and-privacy-plan.md Step 3; commits PRs 100–101
- [x] AI text requests only go to providers that don't store or train on data @claude #privacy #ai (2026-10-17)
  On staging only.
  Source: docs/legal-and-privacy-plan.md Step 2; commit PR 99

- [x] Minimum age 16, governing law Ontario, Canada @me #legal #decision (2026-10-19)
  Storywall is run by Oz as a sole proprietor in Ontario.
  Source: chat with Oz, 2026-10-19
- [x] Loading-screen percentage uses Pixelify Sans (free, SIL OFL) instead of FK Raster Grotesk @claude #brand (2026-10-17)
  Oz asked for a free pixel font, so the FK Raster licence check is no longer needed.
  Source: commit PR 104
- [x] More font pairings, brighter colours, slightly bigger text @claude #generate (2026-10-17)
  On staging only.
  Source: commits PRs 106–108

- [x] 16+ age gate and Terms/Privacy consent at sign-up, stored with version and date @claude #legal #app (2026-10-21)
  On staging only.
  Source: PRs 113, 117
- [x] Terms of Service and Privacy Policy pages, with report-content contact @claude #legal (2026-10-21)
  Draft for the lawyer's review. On staging only.
  Source: PR 116
- [x] AI notice on the Generate notes screen @claude #legal #ai (2026-10-21)
  Source: PR 118
- [x] Change password in Settings @claude #auth (2026-10-21)
  Source: PR 119
- [x] www.storywall.io redirects to storywall.io; "Storywall" spelling on screen @claude #infra #brand (2026-10-21)
  Source: PRs 114, 115
- [x] JavaScript split by page: main file 330 KB → 240 KB gzipped @claude #performance (2026-10-21)
  Source: PR 120
- [x] Profile picture: delayed spinner, loads first @claude #ux (2026-10-21)
  Source: PR 121
- [x] Compact slider style everywhere (already the default; the one other slider, ImageCropModal, is unused code) @claude #builder (2026-10-21)
  Source: src/components/creator/MinimalSlider.jsx

- [x] Scoped Supabase tokens per environment (staging and production), CLI deploys @me #infra (2026-10-21)
  Replaces the claude.ai Supabase connector for Storywall work; see CLAUDE.md "Supabase access".
  Source: PR 124
- [x] Production functions updated: startGeneration (theme), deleteAccount (new), structureStory and suggestSkills (no-training AI routing) @claude #release (2026-10-21)
  Deployed with the Supabase CLI from develop, staging first; all active, sign-in required. The frontend that uses the theme and account deletion reaches production with the develop → main release.
  Source: chat, 2026-10-21

- [x] privacy@storywall.io receives mail @me #legal (2026-10-21)
  Cloudflare Email Routing forwards it to Oz's inbox; test email arrived.
  Source: chat, 2026-10-21

## Marketing
- [ ] Plan marketing (nothing documented yet) @me
