import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  FileSpreadsheet,
  Flame,
  Grid3X3,
  Lock,
  Play,
  Route,
  Share2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  DAILY_CYCLE_DAYS,
  IMG_EDEN_NIGHT,
  PRACTICE_QUESTION_COUNT,
  TOTAL_COMBINED_BANK_SIZE,
  TOTAL_DAILY_BANK_SIZE,
  TOTAL_MEMBER_VAULT_SIZE,
} from '../data/questions';
import { GRID_BOARDS, MYSTERY_SCORECARDS, PLAYER_JOURNEYS } from '../data/specialModes';
import type { AnswerRecord, EraFilter, PlayerSession, QuizQuestion } from '../types/quiz';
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
  bonusQuestions: QuizQuestion[];
  dailyStreak: number;
  bestDailyStreak: number;
  todayRecord: DailyCompletionRecord | null;
  todayBonusRecord: DailyCompletionRecord | null;
  player: PlayerSession;
  onStartDaily: () => void;
  onViewTodayResults: () => void;
  onStartBonus: () => void;
  onViewBonusResults: () => void;
  onStartPractice: (era: EraFilter) => void;
  onOpenAuth: () => void;
  onOpenJourney: () => void;
  onOpenGrid: () => void;
  onOpenScorecard: () => void;
}

const ERA_OPTIONS: Array<{ value: EraFilter; label: string }> = [
  { value: 'ALL', label: 'All Eras' },
  { value: '2008-2013', label: '2008–2013' },
  { value: '2014-2019', label: '2014–2019' },
  { value: '2020-2026', label: '2020–2026' },
];

export function WelcomeScreen({
  dayNumber,
  dailyQuestions,
  bonusQuestions,
  dailyStreak,
  bestDailyStreak,
  todayRecord,
  todayBonusRecord,
  player,
  onStartDaily,
  onViewTodayResults,
  onStartBonus,
  onViewBonusResults,
  onStartPractice,
  onOpenAuth,
  onOpenJourney,
  onOpenGrid,
  onOpenScorecard,
}: WelcomeScreenProps) {
  const [countdown, setCountdown] = useState(() => getNextISTMidnightCountdown());
  const [copiedDaily, setCopiedDaily] = useState(false);
  const [copiedBonus, setCopiedBonus] = useState(false);
  const [selectedEra, setSelectedEra] = useState<EraFilter>('ALL');

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNextISTMidnightCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateLabel = getISTFormattedDate();
  const hasCompletedToday = Boolean(todayRecord);
  const hasCompletedBonus = Boolean(todayBonusRecord);
  const isMember = player.mode === 'email';

  async function handleShareToday() {
    if (!todayRecord) return;
    const text = buildDailyShareText(
      dayNumber,
      dailyQuestions,
      todayRecord.answers as Record<number, AnswerRecord>,
      dailyStreak,
      `Daily IPL #${dayNumber}`
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDaily(true);
      window.setTimeout(() => setCopiedDaily(false), 2200);
    } catch {
      setCopiedDaily(false);
    }
  }

  async function handleShareBonus() {
    if (!todayBonusRecord) return;
    const text = buildDailyShareText(
      dayNumber,
      bonusQuestions,
      todayBonusRecord.answers as Record<number, AnswerRecord>,
      0,
      `Member Bonus #${dayNumber}`
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBonus(true);
      window.setTimeout(() => setCopiedBonus(false), 2200);
    } catch {
      setCopiedBonus(false);
    }
  }

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-6 lg:py-gutter-lg flex flex-col gap-6 lg:gap-gutter-lg justify-center animate-panel-enter">
      {/* Main Daily Quiz Row */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-stretch">
        {/* Left Column (7 cols): Daily Hero */}
        <section className="lg:col-span-7 flex flex-col">
          <article className="relative bg-light-inverse-surface border border-light-outline-variant rounded-md overflow-hidden flex-1 flex flex-col justify-between min-h-[320px] sm:min-h-[390px]">
            <ImageWithFallback
              src={IMG_EDEN_NIGHT}
              alt="Eden Gardens cricket stadium packed under floodlights at night"
              className="absolute inset-0 w-full h-full object-cover block"
              fallbackLabel="Eden Gardens · Kolkata"
            />
            <div
              className="absolute inset-0 transition-colors duration-300"
              style={{
                background:
                  'linear-gradient(to top, var(--team-hero-from), var(--team-hero-via), var(--team-hero-to))',
              }}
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
                Five fresh, verified IPL questions every day—the same set for everyone, refreshing
                automatically at 12:00 AM IST with zero repeats for {DAILY_CYCLE_DAYS} straight
                days ({TOTAL_DAILY_BANK_SIZE}-question daily bank).
              </p>

              <div className="pt-3 mt-1 border-t border-white/20 grid grid-cols-3 gap-3 sm:gap-gutter-lg">
                <div>
                  <span className="font-mono text-mono-lg text-white tabular-nums block leading-tight">
                    {DAILY_CYCLE_DAYS} Days
                  </span>
                  <span className="font-label text-label-sm text-white/75 uppercase">
                    No-Repeat Cycle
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
                    {hasCompletedToday
                      ? `Score: ${todayRecord?.correctCount} / ${todayRecord?.totalQuestions}`
                      : 'Step to the Crease'}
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
                        for 5 fresh questions.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleShareToday}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      {copiedDaily ? (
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
                      Today’s 5-question line-up uses a balanced mix built for quick daily play—no
                      login required.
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

      {/* Separate Challenge Modes */}
      <section className="w-full flex flex-col gap-3.5" aria-labelledby="special-modes-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="special-modes-heading"
            className="font-headline text-headline-md text-light-on-surface leading-tight"
          >
            Play Separate Challenge Modes
          </h2>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Open to everyone · Play any time
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-gutter-lg items-stretch">
          {/* Mode 1: Player Journey */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded bg-light-surface-container text-light-primary inline-flex items-center justify-center shrink-0">
                  <Route className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                  {PLAYER_JOURNEYS.length} timelines
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface leading-tight">
                Player Journey
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Trace a cricketer’s franchise moves year by year and guess who made the journey.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenJourney}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap"
            >
              <span>Play Journeys</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 2: IPL Grid */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded bg-light-surface-container text-light-primary inline-flex items-center justify-center shrink-0">
                  <Grid3X3 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                  {GRID_BOARDS.length} boards · 3×3
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface leading-tight">
                IPL Grid
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Fill each cell with a player who represented both the IPL franchise and the country.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGrid}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap"
            >
              <span>Play IPL Grid</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Mode 3: Mystery Scorecard */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded bg-light-surface-container text-light-primary inline-flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                  {MYSTERY_SCORECARDS.length} match cards
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface leading-tight">
                Mystery Scorecard
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Read a real IPL match scorecard with one name hidden and identify the performer.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenScorecard}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap"
            >
              <span>Play Scorecards</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* Member Vault Row: Locked Preview for Guests / Unlocked Bonus & Practice Modes for Signed-In Members */}
      <section className="w-full">
        {!isMember ? (
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 sm:p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm px-2.5 py-0.5 rounded bg-light-primary text-light-on-primary uppercase tracking-wide">
                  <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Member Pass</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  +{TOTAL_MEMBER_VAULT_SIZE} Exclusive Vault Questions ({TOTAL_COMBINED_BANK_SIZE}{' '}
                  Total)
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface leading-tight">
                Sign in to unlock Daily Bonus Rounds &amp; Unlimited Practice
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Guests get today’s 5 daily questions. Sign in with your email to also unlock{' '}
                <strong className="text-light-on-surface">
                  3 extra questions daily in exclusive formats
                </strong>{' '}
                (Who Am I? riddles, Timeline Duels &amp; Recall Challenges) plus unlimited{' '}
                <strong className="text-light-on-surface">Practice Mode</strong> with Era filters.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAuth}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg border border-light-secondary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sign In to Unlock Extras</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </article>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-stretch">
            {/* Member Exclusive 1: Daily 3-Question Bonus Round */}
            <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
              <div className="p-5 sm:p-gutter-lg flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm px-2.5 py-0.5 rounded bg-light-primary text-light-on-primary uppercase">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Member Bonus #{dayNumber}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    {hasCompletedBonus ? 'Completed Today' : '3 Extra Today'}
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface leading-tight">
                    Daily Exclusive Formats
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    Signed in as <strong className="text-light-on-surface">{player.displayName}</strong>.
                    Play 1 <strong>Who Am I?</strong> riddle, 1 <strong>Timeline Duel</strong>, and
                    1 <strong>Recall Challenge</strong>—fresh every day at 12:00 AM IST.
                  </p>
                </div>

                {hasCompletedBonus && todayBonusRecord ? (
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleShareBonus}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      {copiedBonus ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copied Bonus</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            Share {todayBonusRecord.correctCount}/{todayBonusRecord.totalQuestions}
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onViewBonusResults}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                    >
                      <span>View Answers</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onStartBonus}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                    <span>Play Bonus Round (3 Qs)</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>

            {/* Member Exclusive 2: Endless 195-Question Practice Mode */}
            <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
              <div className="p-5 sm:p-gutter-lg flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm px-2.5 py-0.5 rounded bg-light-secondary text-light-on-secondary uppercase">
                    <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Practice Mode
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    {TOTAL_COMBINED_BANK_SIZE}-Question Bank
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface leading-tight">
                    Unlimited Net Session
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    Don’t want to wait until midnight? Play randomized {PRACTICE_QUESTION_COUNT}
                    -question sessions from the full {TOTAL_COMBINED_BANK_SIZE}-question archive.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter practice era">
                  {ERA_OPTIONS.map((opt) => {
                    const active = selectedEra === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedEra(opt.value)}
                        className={`px-3 py-1.5 rounded font-mono text-mono-sm border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onStartPractice(selectedEra)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap"
                >
                  <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Start {PRACTICE_QUESTION_COUNT}-Q Practice</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        )}
      </section>
    </main>
  );
}
