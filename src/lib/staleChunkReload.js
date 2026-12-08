// Reload once when a new release has replaced the app's files under an open tab.
//
// Each build gives the app's files new names (a content hash), and Railway
// serves only the newest build. A tab opened before a release still asks
// for the old names when it loads a part of the app on demand (the share
// screen's download buttons, the builder, onboarding), gets a 404 and shows
// "Something went wrong: Failed to fetch dynamically imported module"
// (Oz hit this on staging, 2026-12-08). Vite reports these failures as a
// `vite:preloadError` event and recommends reloading the page (Vite docs,
// "Load error handling", via Context7). index.html is served with
// Cache-Control: no-cache (Caddyfile), so the reload gets the new build.
//
// At most one reload per RETRY_WINDOW_MS: if the file is still missing right
// after a reload, something else is wrong, so the error is shown as before
// instead of reloading in a loop. The builder saves the draft when the page
// unloads (StoryCreator), as on any reload.

const KEY = 'storywall:stale-chunk-reload-at';
const RETRY_WINDOW_MS = 30_000;

/**
 * Listens for Vite's `vite:preloadError` and reloads the page once.
 * Call once at start-up (main.jsx).
 * @param {Window} [win] The window to listen on (a parameter for tests).
 */
export function reloadOnStaleChunks(win = window) {
  win.addEventListener('vite:preloadError', (event) => {
    let last = 0;
    try { last = Number(win.sessionStorage.getItem(KEY)) || 0; } catch { /* storage blocked */ }
    if (Date.now() - last < RETRY_WINDOW_MS) return; // just reloaded: let the error show
    try { win.sessionStorage.setItem(KEY, String(Date.now())); } catch { /* reload anyway */ }
    event.preventDefault(); // don't throw; the page is about to reload
    win.location.reload();
  });
}
