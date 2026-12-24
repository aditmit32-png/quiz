import { useState, type FormEvent } from 'react';
import { LogIn, Mail, User } from 'lucide-react';
import { IMG_EDEN_NIGHT } from '../data/questions';
import type { PlayerSession, SavedLeaderboardEntry } from '../types/quiz';
import { ImageWithFallback } from './ImageWithFallback';

interface WelcomeScreenProps {
  initialPlayer: PlayerSession;
  savedRuns: SavedLeaderboardEntry[];
  onStartEmail: (email: string, displayName: string) => void;
  onStartGuest: () => void;
}

export function WelcomeScreen({
  initialPlayer,
  savedRuns,
  onStartEmail,
  onStartGuest,
}: WelcomeScreenProps) {
  const [email, setEmail] = useState(initialPlayer.mode === 'email' ? initialPlayer.email : '');
  const [displayName, setDisplayName] = useState(
    initialPlayer.mode === 'email' ? initialPlayer.displayName : ''
  );
  const [errorMsg, setErrorMsg] = useState('');

  const topSavedRun = savedRuns[0];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = displayName.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(
        'Please provide a valid email address to save your score, or choose Play as Guest below.'
      );
      return;
    }
    setErrorMsg('');
    onStartEmail(trimmedEmail, trimmedName || trimmedEmail.split('@')[0]);
  }

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-6 lg:py-gutter-xl flex items-center animate-panel-enter">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-center">
        {/* Left Column (7 cols): Editorial Pitch & Real Stadium Visual */}
        <section className="lg:col-span-7 flex flex-col gap-5 lg:gap-gutter-lg">
          <div className="flex flex-col gap-2 sm:gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wide">
              Indian Premier League Trivia · 2008 to 2026
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Test Your Command of Every IPL Season, 2008 to 2026.
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Twenty difficult, randomized questions across 19 championship campaigns—no hints,
              mixing multiple-choice, fill-in-the-blank, and player- or venue-specific image
              rounds against a 25-second clock. Submit anytime if you want to finish early.
            </p>
          </div>

          {/* Stadium Hero Card */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <div className="relative bg-light-surface-container-high">
              <ImageWithFallback
                src={IMG_EDEN_NIGHT}
                alt="Eden Gardens cricket stadium packed under night floodlights during a match"
                className="w-full h-44 sm:h-64 object-cover block"
                fallbackLabel="Eden Gardens · Kolkata"
              />
            </div>
            <div className="grid grid-cols-3 divide-x divide-light-outline-variant bg-light-surface-container-lowest">
              <div className="p-3 sm:p-gutter-md text-center sm:text-left">
                <span className="font-mono text-mono-md sm:text-mono-lg text-light-primary tabular-nums block">
                  20
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Random Questions
                </span>
              </div>
              <div className="p-3 sm:p-gutter-md text-center sm:text-left">
                <span className="font-mono text-mono-md sm:text-mono-lg text-light-secondary tabular-nums block">
                  25s
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Countdown Timer
                </span>
              </div>
              <div className="p-3 sm:p-gutter-md text-center sm:text-left">
                <span className="font-mono text-mono-md sm:text-mono-lg text-light-on-surface tabular-nums block">
                  3
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Image &amp; Text Formats
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Right Column (5 cols): Email Login or Play as Guest Card */}
        <section className="lg:col-span-5">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-5 sm:px-gutter-lg py-4 sm:py-gutter-md border-b border-light-outline-variant bg-light-surface-container-low">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Step to the Crease
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-0.5 text-balance">
                Sign in with your email to save your score, or play immediately as a guest.
              </p>
            </header>

            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-gutter-lg flex flex-col gap-4 sm:gap-gutter-md"
              noValidate
            >
              {/* Email Input */}
              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-label-lg text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="welcome-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Enter email address"
                    inputMode="email"
                    autoComplete="email"
                    aria-describedby="email-hint"
                    className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
                <span id="email-hint" className="font-body text-body-md text-light-on-surface-variant">
                  Used to track your 20-question score and season accuracy.
                </span>
              </label>

              {/* Optional Player Display Name */}
              <label className="flex flex-col gap-1 w-full">
                <span className="font-label text-label-lg text-light-on-surface">
                  Display Name (Optional)
                </span>
                <input
                  id="welcome-name-input"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter display name"
                  autoComplete="nickname"
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              {/* Validation Error */}
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded border border-light-error bg-light-error-container text-light-on-error-container"
                >
                  <p className="font-title text-title-md">Enter a valid email address</p>
                  <p className="font-body text-body-md mt-0.5">{errorMsg}</p>
                </div>
              )}

              {/* Primary Email Sign-In CTA */}
              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sign In with Email &amp; Start</span>
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-light-outline-variant" />
                <span className="font-mono text-mono-sm text-light-on-surface-variant">OR</span>
                <div className="flex-1 h-px bg-light-outline-variant" />
              </div>

              {/* Secondary Guest CTA */}
              <button
                type="button"
                onClick={onStartGuest}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
              >
                <User className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <span>Play as Guest</span>
              </button>

              {/* Returning Player High Score Summary */}
              {topSavedRun && (
                <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2 text-light-on-surface-variant">
                  <span className="font-body text-body-md truncate">
                    Best saved:{' '}
                    <strong className="text-light-on-surface">{topSavedRun.displayName}</strong>
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                    {topSavedRun.correctCount}/{topSavedRun.totalQuestions} ·{' '}
                    {topSavedRun.totalPoints.toLocaleString()} PTS
                  </span>
                </div>
              )}
            </form>

            <footer className="px-5 sm:px-gutter-lg py-3 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Submit anytime to view your score
              </span>
              <span className="font-mono text-mono-sm text-light-primary whitespace-nowrap">
                NO PASSWORD NEEDED
              </span>
            </footer>
          </article>
        </section>
      </div>
    </main>
  );
}
