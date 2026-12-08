import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { signIn, resendSignupCode } from '@/api/storywallApi';
import { useAuth } from '@/lib/AuthContext';
import { ImagePanel } from '@/components/signup/SidePanel';
import { AuthColumn, AuthInput, AuthButton, VerifyCodeForm, authErrorMessage, finishAuth } from '@/components/auth/AuthShared';
import useDocumentTitle from '@/lib/useDocumentTitle';
import PageLoader from '@/components/ui/PageLoader';
import { CaptchaWidget, useCaptchaToken } from '@/components/auth/Captcha';

// Sign-in page at /signin — StoryWall's own split-screen sign-in (replaces
// Base44's hosted login page). After login, the user is returned to the
// `from` path (passed via navigation state by RequireAuth), else /onboarding
// (which forwards already-onboarded users to their profile).
export default function SignIn() {
  useDocumentTitle('Sign In | storywall');
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const from = location.state?.from || '/onboarding';

  const [stage, setStage] = useState('form'); // 'form' | 'verify'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const captcha = useCaptchaToken();

  // Already signed in — nothing to do here.
  useEffect(() => {
    if (!isLoadingAuth && isAuthenticated) navigate(from, { replace: true });
  }, [isLoadingAuth, isAuthenticated, from, navigate]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password || !captcha.ready) return;
    setBusy(true);
    setError('');
    try {
      await signIn(email.trim(), password, captcha.token);
      finishAuth(from);
      return;
    } catch (err) {
      const msg = authErrorMessage(err, "Couldn't sign you in. Try again.");
      // Account exists but its email was never confirmed — send a fresh code.
      if (/verif|confirm/i.test(msg)) {
        // The CAPTCHA token was used by the sign-in; the code screen has its
        // own check for sending another code.
        try { await resendSignupCode(email.trim()); } catch { /* shown on the code screen via resend */ }
        setStage('verify');
      } else {
        setError(msg);
      }
    }
    captcha.reset();
    setBusy(false);
  };

  // Our own code-based reset screen (Base44's hosted page goes away).
  const handleForgot = () => navigate('/signin/reset', { state: { from, email: email.trim() } });

  if (isLoadingAuth || isAuthenticated) {
    return <PageLoader />;
  }

  // The email-code step renders itself as a standalone full-bleed screen,
  // so it's returned outside the split-screen form layout below.
  if (stage === 'verify') {
    return <VerifyCodeForm email={email.trim()} target={from} onBack={() => setStage('form')} />;
  }

  return (
    <div className="min-h-screen bg-[#F4F2EC]">
      <ImagePanel caption="Your wall is waiting." />
      <AuthColumn>
        <form onSubmit={handleSignIn} className="flex flex-col gap-5">
          <div className="text-center">
            <h1 className="font-display text-[28px] leading-tight font-medium text-[#262624]">Welcome back</h1>
            <p className="text-[#6B6964] text-sm mt-1">Sign in to your wall.</p>
          </div>
          <AuthInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" autoFocus />
          <AuthInput label="Password" type="password" value={password} onChange={setPassword} placeholder="Your password" autoComplete="current-password" />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <CaptchaWidget ref={captcha.ref} onToken={captcha.onToken} />
          <AuthButton disabled={!email.trim() || !password || !captcha.ready} busy={busy} busyLabel="Signing in…">Sign in</AuthButton>
          <div className="flex justify-between text-sm">
            <button type="button" onClick={handleForgot} className="text-[#6B6964] hover:text-[#262624]">Forgot password?</button>
            <span className="text-[#8A877F]">
              New here? <Link to="/signup" className="text-[#262624] font-medium underline">Sign up</Link>
            </span>
          </div>
        </form>
      </AuthColumn>
    </div>
  );
}
