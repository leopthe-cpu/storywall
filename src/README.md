# src: the Storywall web app

React + Vite + Tailwind. Start with `main.jsx` (entry) and `App.jsx` (routes).

- `pages/`: one file per screen: the landing page, sign-in and sign-up, onboarding, the builder (`StoryCreator.jsx`), a person's wall (`PublicProfile.jsx`) and the legal pages.
- `components/`: building blocks, grouped by area:
  - `creator/`: the builder: canvas, panels, card thumbnails, publish flow;
  - `profile/`: the wall, Settings and the share screen;
  - `auth/`, `signup/`: sign-in and sign-up screens;
  - `landing/`, `legal/`;
  - `ui/`: shared parts such as buttons, loaders and dialogs.
- `lib/`: logic without screens: card geometry and layout, text effects, exports, view counting, analytics, themes. Shared by the three card renderers (see "Rendering model" in `CLAUDE.md`).
- `api/storywallApi.js`: every call to Supabase (auth, database, storage, Edge Functions) goes through here.
- `hooks/`, `utils/`: small React hooks and helpers. `dev/`: developer-only pages (card lab).
