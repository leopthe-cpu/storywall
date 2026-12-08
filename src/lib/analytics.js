// Site analytics (Oz, 2026-11-02/03): visits, pages, sources, devices and the
// sign-up-to-publish funnel, counted by Umami, an open-source, cookie-free
// tool Popmart runs for all its products at analytics.popmart.studio.
// Separate from the story views authors see (viewTracking.js), which stay in
// our own database.
//
// Off unless VITE_UMAMI_WEBSITE_ID is set at build time (one website per
// environment, so staging and production never mix). Umami's script follows
// page changes in a single-page app on its own (History API); query strings
// are left out (data-exclude-search) so the ?via= tag and anything else in a
// URL is never sent. Custom events carry a name only: no personal data.

export const ANALYTICS_HOST = 'https://analytics.popmart.studio';
const WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID;

let pending = [];

export function loadAnalytics() {
  if (!WEBSITE_ID || typeof document === 'undefined' || document.getElementById('umami-tracker')) return;
  const script = document.createElement('script');
  script.id = 'umami-tracker';
  script.defer = true;
  script.src = `${ANALYTICS_HOST}/script.js`;
  script.dataset.websiteId = WEBSITE_ID;
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  // Events sent before the script arrived (e.g. right after sign-up).
  script.addEventListener('load', () => {
    const queued = pending;
    pending = [];
    queued.forEach((name) => trackEvent(name));
  });
  document.head.appendChild(script);
}

// Funnel and key-action events. Never throws: analytics must not break
// anything, and blocked trackers (ad blockers) are normal.
export function trackEvent(name) {
  if (!WEBSITE_ID) return;
  try {
    if (window.umami?.track) window.umami.track(name);
    else if (pending.length < 20) pending.push(name);
  } catch { /* ignore */ }
}
