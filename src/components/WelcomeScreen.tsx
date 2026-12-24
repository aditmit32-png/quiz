import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Play,
  ShieldAlert,
  Trophy,
  XCircle,
} from 'lucide-react';
import { IMG_EDEN_NIGHT } from '../data/questions';
import type { PlayerSession, SavedLeaderboardEntry } from '../types/quiz';
import { ImageWithFallback } from './ImageWithFallback';

interface WelcomeScreenProps {
  initialPlayer: PlayerSession;
  savedRuns: SavedLeaderboardEntry[];
  onStartEmail: (email: string, displayName: string) => void;
  onStartGuest: () => void;
}

const TEASER_QUESTION = {
  prompt:
    'In the IPL’s very first match (April 18, 2008), Brendon McCullum struck the tournament’s first-ever six off which RCB bowler?',
  options: ['Praveen Kumar', 'Zaheer Khan', 'Ashley Noffke', 'Jacques Kallis'],
  answer: 'Zaheer Khan',
  note: 'Praveen Kumar bowled the first over; McCullum edged Zaheer Khan over third man for six on the fourth ball of the second over.',
};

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
  const [teaserPick, setTeaserPick] = useState<string | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(initialPlayer.mode === 'email');

  const topSavedRun = savedRuns[0];
  const teaserCorrect = teaserPick === TEASER_QUESTION.answer;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = displayName.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Enter a valid email address to save your score, or play instantly below.');
      return;
    }
    setErrorMsg('');
    onStartEmail(trimmedEmail, trimmedName || trimmedEmail.split('@')[0]);
  }

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-6 lg:py-gutter-xl flex flex-col justify-center gap-6 animate-panel-enter">
      {/* Main Cover Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-stretch">
        {/* Left Column (7 cols): High-Impact Hard-Mode Cover Hero */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <article className="relative bg-light-inverse-surface border border-light-outline-variant rounded-md overflow-hidden flex-1 flex flex-col justify-between min-h-[300px] sm:min-h-[360px]">
            <ImageWithFallback
              src={IMG_EDEN_NIGHT}
              alt="Eden Gardens cricket stadium packed under floodlights at night"
              className="absolute inset-0 w-full h-full object-cover block"
              fallbackLabel="Eden Gardens · Kolkata"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#001438]/95 via-[#002465]/75 to-[#001438]/55"
              aria-hidden="true"
            />

            {/* Top Hero Tag */}
            <div className="relative z-10 p-5 sm:p-gutter-lg flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-secondary text-light-on-secondary font-mono text-mono-sm font-bold tracking-wider uppercase">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>IPL Quiz Challenge</span>
              </span>
              <span className="font-mono text-mono-sm text-white/85 uppercase tracking-wide">
                2008–2026
              </span>
            </div>

            {/* Bottom Hero Headline & Challenge Copy */}
            <div className="relative z-10 p-5 sm:p-gutter-lg pt-10 flex flex-col gap-3">
              <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-white leading-[1.02] text-balance">
                Think You Actually Know the IPL?
              </h1>
              <p className="font-body text-body-md sm:text-body-lg text-white/90 max-w-xl text-pretty">
                A balanced 20-question test built for every cricket fan—classic champions and
                headline records, regular-fan memories, and a final tier of deep-cut stumper
                questions. No hints, 25 seconds on the clock.
              </p>

              {/* Balanced Difficulty Strip */}
              <div className="pt-3 mt-1 border-t border-white/20 grid grid-cols-3 gap-3 sm:gap-gutter-lg">
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    6
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    Easy Warm-Ups
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    8
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    Regular Fan
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    6
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    Expert Cuts
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Interactive Warm-Up Teaser (separate from the 20-question deck) */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-mono-sm font-bold text-light-secondary uppercase tracking-wide">
                Warm-Up Question · Try One
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {teaserPick
                  ? teaserCorrect
                    ? '1/1 · Ready for the real test'
                    : 'Missed · It gets harder'
                  : 'Not counted in your score'}
              </span>
            </div>

            <p className="font-title text-title-md text-light-on-surface text-balance">
              {TEASER_QUESTION.prompt}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TEASER_QUESTION.options.map((opt) => {
                const isAnswer = opt === TEASER_QUESTION.answer;
                const isPicked = opt === teaserPick;
                let btnClass =
                  'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:border-light-primary hover:bg-light-surface-container';

                if (teaserPick) {
                  if (isAnswer) {
                    btnClass =
                      'bg-success-container border-success text-on-success-container animate-correct-pop';
                  } else if (isPicked) {
                    btnClass =
                      'bg-light-error-container border-light-error text-light-on-error-container animate-wrong-shake';
                  } else {
                    btnClass =
                      'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant opacity-60';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(teaserPick)}
                    onClick={() => setTeaserPick(opt)}
                    className={`min-h-[40px] px-3 py-2 rounded border text-left font-label text-label-sm flex items-center justify-between gap-1.5 transition-colors duration-150 ${btnClass}`}
                  >
                    <span className="truncate">{opt}</span>
                    {teaserPick && isAnswer && (
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                    )}
                    {teaserPick && isPicked && !isAnswer && (
                      <XCircle className="w-4 h-4 text-light-error shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {teaserPick && (
              <p className="font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-2.5">
                <strong className={teaserCorrect ? 'text-success' : 'text-light-error'}>
                  {teaserCorrect ? 'Spot on!' : `Answer: ${TEASER_QUESTION.answer}.`}
                </strong>{' '}
                {TEASER_QUESTION.note}
              </p>
            )}
          </article>
        </section>

        {/* Right Column (5 cols): Frictionless Entry Card */}
        <section className="lg:col-span-5 flex flex-col">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <header className="px-5 sm:px-gutter-lg py-5 border-b border-light-outline-variant bg-light-surface-container-low">
                <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wide block mb-1">
                  Beat the Benchmark
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface leading-tight">
                  Step to the Crease
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Questions and answer choices shuffle every run. You can submit early at any time.
                </p>
              </header>

              <div className="p-5 sm:p-gutter-lg flex flex-col gap-4">
                {/* Primary Instant-Play CTA */}
                <button
                  type="button"
                  onClick={onStartGuest}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Start Quiz Now</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                {/* Benchmark Targets */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums block">
                      8+
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Regular
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                    <span className="font-mono text-mono-md text-warning tabular-nums block">
                      13+
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Contender
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                    <span className="font-mono text-mono-md text-success tabular-nums block">
                      17+
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Archivist
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex-1 h-px bg-light-outline-variant" />
                  <button
                    type="button"
                    onClick={() => setShowEmailForm((prev) => !prev)}
                    className="font-mono text-mono-sm text-light-primary hover:underline whitespace-nowrap"
                  >
                    {showEmailForm ? 'HIDE EMAIL SIGN-IN' : 'SAVE SCORE WITH EMAIL'}
                  </button>
                  <div className="flex-1 h-px bg-light-outline-variant" />
                </div>

                {/* Optional Email Sign-In Form */}
                {showEmailForm && (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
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
                          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        />
                      </div>
                    </label>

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

                    {errorMsg && (
                      <p role="alert" className="font-body text-body-md text-light-error">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg border border-light-secondary hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <span>Sign In &amp; Start Quiz</span>
                    </button>
                  </form>
                )}

                {/* Returning Player Best Score */}
                {topSavedRun && (
                  <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Trophy className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-md text-light-on-surface-variant truncate">
                        Best:{' '}
                        <strong className="text-light-on-surface">{topSavedRun.displayName}</strong>
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                      {topSavedRun.correctCount}/{topSavedRun.answeredCount ?? topSavedRun.totalQuestions}{' '}
                      · {topSavedRun.totalPoints.toLocaleString()} PTS
                    </span>
                  </div>
                )}
              </div>
            </div>

            <footer className="px-5 sm:px-gutter-lg py-3 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-2 text-light-on-surface-variant">
              <span className="font-body text-body-md">No password required</span>
              <span className="font-mono text-mono-sm text-light-primary whitespace-nowrap">
                RANDOMIZED RUN
              </span>
            </footer>
          </article>
        </section>
      </div>
    </main>
  );
}
