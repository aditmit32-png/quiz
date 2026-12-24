import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  Share2,
} from 'lucide-react';
import { IMG_EDEN_NIGHT } from '../data/questions';
import type { AnswerRecord, QuizQuestion } from '../types/quiz';
import {
  buildDailyShareText,
  getISTFormattedDate,
  getNextISTMidnightCountdown,
  type DailyCompletionRecord,
} from '../utils/daily';
import { ImageWithFallback } from './ImageWithFallback';

interface WelcomeScreenProps {
  dayNumber: number;
  dailyQuestions: QuizQuestion[];
  dailyStreak: number;
  bestDailyStreak: number;
  todayRecord: DailyCompletionRecord | null;
  onStartDaily: () => void;
  onViewTodayResults: () => void;
}

export function WelcomeScreen({
  dayNumber,
  dailyQuestions,
  dailyStreak,
  bestDailyStreak,
  todayRecord,
  onStartDaily,
  onViewTodayResults,
}: WelcomeScreenProps) {
  const [countdown, setCountdown] = useState(() => getNextISTMidnightCountdown());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNextISTMidnightCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateLabel = getISTFormattedDate();
  const hasCompletedToday = Boolean(todayRecord);

  async function handleShareToday() {
    if (!todayRecord) return;
    const text = buildDailyShareText(
      dayNumber,
      dailyQuestions,
      todayRecord.answers as Record<number, AnswerRecord>,
      dailyStreak
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-6 lg:py-gutter-xl flex flex-col justify-center animate-panel-enter">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-stretch">
        {/* Left Column (7 cols): Daily Hero */}
        <section className="lg:col-span-7 flex flex-col">
          <article className="relative bg-light-inverse-surface border border-light-outline-variant rounded-md overflow-hidden flex-1 flex flex-col justify-between min-h-[340px] sm:min-h-[420px]">
            <ImageWithFallback
              src={IMG_EDEN_NIGHT}
              alt="Eden Gardens cricket stadium packed under floodlights at night"
              className="absolute inset-0 w-full h-full object-cover block"
              fallbackLabel="Eden Gardens · Kolkata"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#001438]/95 via-[#002465]/75 to-[#001438]/50"
              aria-hidden="true"
            />

            {/* Top Tag */}
            <div className="relative z-10 p-5 sm:p-gutter-lg flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-secondary text-light-on-secondary font-mono text-mono-sm font-bold tracking-wider uppercase">
                <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Daily #{dayNumber}</span>
              </span>
              <span className="font-mono text-mono-sm text-white/85 uppercase tracking-wide">
                {dateLabel}
              </span>
            </div>

            {/* Bottom Headline & Daily Strip */}
            <div className="relative z-10 p-5 sm:p-gutter-lg pt-10 flex flex-col gap-3">
              <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-white leading-[1.02] text-balance">
                Today’s Daily IPL Quiz
              </h1>
              <p className="font-body text-body-md sm:text-body-lg text-white/90 max-w-xl text-pretty">
                Five fresh, verified IPL questions every single day—the same set for everyone,
                resetting automatically at 12:00 AM IST with zero repeats across the cycle.
              </p>

              <div className="pt-3 mt-1 border-t border-white/20 grid grid-cols-3 gap-3 sm:gap-gutter-lg">
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    5
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    Questions Today
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    25s
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    Per Question
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    12 AM
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    IST Refresh
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Right Column (5 cols): Daily Entry / Completed State */}
        <section className="lg:col-span-5 flex flex-col">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <header className="px-5 sm:px-gutter-lg py-5 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wide block mb-0.5">
                    {hasCompletedToday ? 'Completed Today' : 'Ready to Play'}
                  </span>
                  <h2 className="font-headline text-headline-lg text-light-on-surface leading-tight">
                    {hasCompletedToday ? `Score: ${todayRecord?.correctCount} / 5` : 'Step to the Crease'}
                  </h2>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <span className="inline-flex items-center gap-1 font-mono text-mono-md text-warning tabular-nums">
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    {dailyStreak}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Day Streak
                  </span>
                </div>
              </header>

              <div className="p-5 sm:p-gutter-lg flex flex-col gap-4">
                {hasCompletedToday && todayRecord ? (
                  <>
                    <div className="p-3.5 rounded bg-success-container border border-success flex items-center gap-2.5 text-on-success-container">
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                      <p className="font-body text-body-md">
                        You finished <strong>Daily #{dayNumber}</strong> with{' '}
                        <strong>
                          {todayRecord.correctCount}/{todayRecord.totalQuestions}
                        </strong>{' '}
                        ({todayRecord.totalPoints.toLocaleString()} PTS). Come back at 12:00 AM IST
                        for 5 brand-new questions.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleShareToday}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copied Score to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Share Today’s Result</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={onViewTodayResults}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                    >
                      <span>View Answer Breakdown</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Today’s 5-question line-up includes a balanced mix built for quick daily play
                      with friends—no login required.
                    </p>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-3 rounded bg-success-container/60 border border-success/30">
                        <span className="font-mono text-mono-lg text-on-success-container tabular-nums block">
                          2
                        </span>
                        <span className="font-label text-label-sm text-on-success-container uppercase">
                          Easy
                        </span>
                      </div>
                      <div className="p-3 rounded bg-warning-container/70 border border-warning/30">
                        <span className="font-mono text-mono-lg text-on-warning-container tabular-nums block">
                          2
                        </span>
                        <span className="font-label text-label-sm text-on-warning-container uppercase">
                          Standard
                        </span>
                      </div>
                      <div className="p-3 rounded bg-light-error-container/70 border border-light-error/30">
                        <span className="font-mono text-mono-lg text-light-on-error-container tabular-nums block">
                          1
                        </span>
                        <span className="font-label text-label-sm text-light-on-error-container uppercase">
                          Expert
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onStartDaily}
                      className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                      <span>Play Daily #{dayNumber}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </>
                )}

                {/* Next Daily Quiz Live IST Countdown */}
                <div className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-light-on-surface-variant">
                    <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase">Next quiz in</span>
                  </div>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                  </span>
                </div>
              </div>
            </div>

            <footer className="px-5 sm:px-gutter-lg py-3 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-2 text-light-on-surface-variant">
              <span className="font-body text-body-md">
                Best streak: <strong className="text-light-on-surface">{bestDailyStreak}d</strong>
              </span>
              <span className="font-mono text-mono-sm text-light-primary whitespace-nowrap">
                RESETS 12:00 AM IST
              </span>
            </footer>
          </article>
        </section>
      </div>
    </main>
  );
}
