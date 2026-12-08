import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Sign-up protection (decision 40): Cloudflare Turnstile on sign-up, sign-in
// and password reset, checked by Supabase Auth (its CAPTCHA setting holds
// the secret key). The code ships first and stays off until
// VITE_TURNSTILE_SITE_KEY is set at build time; switching CAPTCHA on in
// Supabase before that would block every sign-in, so the order is: this
// code live, then the site key on Railway, then the secret in Supabase.
//
// Explicit rendering (Cloudflare's docs): the script loads only on these
// screens. Tokens are single-use and expire after about 5 minutes, so a form
// resets the widget after every attempt (reset()).

export const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
export const CAPTCHA_ENABLED = !!SITE_KEY;
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let scriptPromise = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.async = true;
      s.onload = () => resolve(window.turnstile);
      s.onerror = () => { scriptPromise = null; reject(new Error('Turnstile failed to load')); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

// The widget, placed inside a form. onToken(token | null) reports the
// current token; ref.reset() asks for a fresh one after each attempt.
// Renders nothing when CAPTCHA is off.
export const CaptchaWidget = forwardRef(function CaptchaWidget({ onToken }, ref) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;
  const [failed, setFailed] = useState(false);

  useImperativeHandle(ref, () => ({
    reset() {
      onTokenRef.current?.(null);
      try { if (widgetIdRef.current != null) window.turnstile?.reset(widgetIdRef.current); } catch { /* ignore */ }
    },
  }), []);

  useEffect(() => {
    if (!CAPTCHA_ENABLED) return undefined;
    let cancelled = false;
    loadTurnstile().then((turnstile) => {
      if (cancelled || !containerRef.current || !turnstile) return;
      widgetIdRef.current = turnstile.render(containerRef.current, {
        sitekey: SITE_KEY,
        theme: 'light',
        callback: (t) => onTokenRef.current?.(t),
        'expired-callback': () => onTokenRef.current?.(null),
        'error-callback': () => onTokenRef.current?.(null),
      });
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      if (widgetIdRef.current != null) {
        try { window.turnstile?.remove(widgetIdRef.current); } catch { /* already gone */ }
        widgetIdRef.current = null;
      }
      onTokenRef.current?.(null);
    };
  }, []);

  if (!CAPTCHA_ENABLED) return null;
  return (
    <div className="flex flex-col items-center gap-1">
      <div ref={containerRef} />
      {failed && <p className="text-xs text-red-600">The security check didn&apos;t load. Check your connection and reload the page.</p>}
    </div>
  );
});

// A form's CAPTCHA state: { token, ready, ref, onToken }. `ready` is true
// when the form may be sent (always, when CAPTCHA is off).
export function useCaptchaToken() {
  const [token, setToken] = useState(null);
  const ref = useRef(null);
  const reset = useCallback(() => ref.current?.reset(), []);
  return { token: CAPTCHA_ENABLED ? (token || undefined) : undefined, ready: !CAPTCHA_ENABLED || !!token, ref, onToken: setToken, reset };
}
