import { useState } from 'react';
import { BookmarkPlus, CheckSquare, Image as ImageIcon, PenLine, RotateCcw, Trophy } from 'lucide-react';
import type {
  AnswerRecord,
  QuestionEra,
  QuestionFormatCategory,
  QuizQuestion,
  SavedLeaderboardEntry,
} from '../types/quiz';

interface ScoreScreenProps {
  questions: QuizQuestion[];
  answers: Record<number, AnswerRecord>;
  leaderboard: SavedLeaderboardEntry[];
  bestStreak: number;
  isSavedCurrentRun: boolean;
  onPlayAgain: () => void;
  onOpenSaveScore: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'missed';

const ERA_LABELS: { era: QuestionEra; title: string }[] = [
  { era: '2008-2013', title: '2008–2013 · Inaugural Era' },
  { era: '2014-2019', title: '2014–2019 · Dynasty Era' },
  { era: '2020-2026', title: '2020–2026 · Modern Era' },
];

const FORMAT_LABELS: {
  category: QuestionFormatCategory;
  title: string;
  icon: 'mcq' | 'fib' | 'image';
}[] = [
  { category: 'mcq', title: 'Multiple Choice', icon: 'mcq' },
  { category: 'fib', title: 'Fill-in-the-Blank', icon: 'fib' },
  { category: 'image', title: 'Image-Based', icon: 'image' },
];

function getTierCopy(
  correctCount: number,
  answeredCount: number,
  total: number
): { headline: string; summary: string } {
  if (answeredCount === 0) {
    return {
      headline: 'Early Exit',
      summary:
        'You submitted before answering any questions. Start a fresh randomized 20-question run whenever you are ready.',
    };
  }
  const basis = answeredCount;
  const ratio = basis > 0 ? correctCount / basis : 0;
  const submittedNote =
    answeredCount < total ? ` (${answeredCount} of ${total} answered)` : '';
  if (ratio >= 0.85) {
    return {
      headline: 'IPL Archivist',
      summary: `Sharp mastery across deep-cut records, hat-tricks, and seasons from 2008 to 2026${submittedNote}.`,
    };
  }
  if (ratio >= 0.65) {
    return {
      headline: 'Championship Contender',
      summary: `Strong recall across challenging IPL trivia${submittedNote}, with only ${basis - correctCount} miss${basis - correctCount === 1 ? '' : 'es'} among answered questions.`,
    };
  }
  if (ratio >= 0.4) {
    return {
      headline: 'Playoff Regular',
      summary: `Solid command of tough archive questions${submittedNote}. Review the missed deliveries below and take another randomized run.`,
    };
  }
  return {
    headline: 'Rising Debutant',
    summary: `This bank digs well beyond headline stats${submittedNote}. Check the breakdown below and test yourself again.`,
  };
}

export function ScoreScreen({
  questions,
  answers,
  leaderboard,
  bestStreak,
  isSavedCurrentRun,
  onPlayAgain,
  onOpenSaveScore,
}: ScoreScreenProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const totalQuestions = questions.length;
  const answerList = questions
    .map((q) => ({ question: q, record: answers[q.id] }))
    .filter((entry) => Boolean(entry.record));

  const answeredCount = answerList.length;
  const correctCount = answerList.filter((e) => e.record.isCorrect).length;
  const missedCount = totalQuestions - correctCount;
  const isEarlySubmit = answeredCount < totalQuestions;
  const totalPoints = answerList.reduce((acc, e) => acc + e.record.pointsEarned, 0);
  const accuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const totalTime = answerList.reduce((acc, e) => acc + e.record.timeSpentSeconds, 0);
  const avgTimeSeconds =
    answeredCount > 0 ? (totalTime / answeredCount).toFixed(1) : '0.0';

  const tier = getTierCopy(correctCount, answeredCount, totalQuestions);

  const indexedQuestions = questions.map((q, idx) => ({
    question: q,
    orderCode: `Q${String(idx + 1).padStart(2, '0')}`,
  }));

  const filteredQuestions = indexedQuestions.filter(({ question }) => {
    const record = answers[question.id];
    const isCorrect = Boolean(record?.isCorrect);
    if (filter === 'correct') return isCorrect;
    if (filter === 'missed') return !isCorrect;
    return true;
  });

  function formatUserAnswer(q: QuizQuestion, rec?: AnswerRecord): string {
    if (!rec) return 'Not answered';
    if (rec.timedOut) return 'Timed out';
    if (q.inputType === 'mcq' && q.options) {
      const found = q.options.find((o) => o.key === rec.userAnswer);
      return found ? found.label : rec.userAnswer;
    }
    return rec.userAnswer;
  }

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-5 sm:py-gutter-lg flex flex-col gap-5 sm:gap-gutter-lg animate-panel-enter">
      {/* Hero Score Summary Card */}
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div className="p-5 sm:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-gutter-lg items-center">
          <div className="lg:col-span-7 flex flex-col gap-2 sm:gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`font-mono text-mono-sm px-2.5 py-0.5 rounded ${
                  isEarlySubmit
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                {isEarlySubmit
                  ? `SUBMITTED EARLY · ${answeredCount}/${totalQuestions} ANSWERED`
                  : 'INNINGS COMPLETE'}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                IPL ARCHIVE · 2008–2026
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {correctCount} / {isEarlySubmit ? answeredCount : totalQuestions} — {tier.headline}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {tier.summary}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end justify-end gap-2.5 sm:gap-gutter-sm">
            <button
              type="button"
              onClick={onPlayAgain}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Play Another 20-Question Run</span>
            </button>
            <button
              type="button"
              disabled={answeredCount === 0}
              onClick={onOpenSaveScore}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-50 whitespace-nowrap"
            >
              <BookmarkPlus className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>{isSavedCurrentRun ? 'Update Saved Email Score' : 'Save Score with Email'}</span>
            </button>
          </div>
        </div>

        {/* 4-Stat Tabular Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-light-outline-variant border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="p-4 sm:p-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Accuracy
            </span>
            <span className="font-mono text-mono-lg text-light-primary tabular-nums mt-0.5 block">
              {accuracyPercent}%
            </span>
          </div>
          <div className="p-4 sm:p-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Total Points
            </span>
            <span className="font-mono text-mono-lg text-light-on-surface tabular-nums mt-0.5 block">
              {totalPoints.toLocaleString()}
            </span>
          </div>
          <div className="p-4 sm:p-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Avg Time / Q
            </span>
            <span className="font-mono text-mono-lg text-light-on-surface tabular-nums mt-0.5 block">
              {avgTimeSeconds}s
            </span>
          </div>
          <div className="p-4 sm:p-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Best Streak
            </span>
            <span className="font-mono text-mono-lg text-success tabular-nums mt-0.5 block">
              {bestStreak} IN A ROW
            </span>
          </div>
        </div>
      </article>

      {/* Two-Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-gutter-lg items-start">
        {/* Left Column (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-4 sm:gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-4 py-3 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                Accuracy by IPL Era
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                2008–2026
              </span>
            </header>
            <div className="p-4 flex flex-col gap-4">
              {ERA_LABELS.map(({ era, title }) => {
                const eraQs = questions.filter((q) => q.era === era);
                const eraCorrect = eraQs.filter((q) => answers[q.id]?.isCorrect).length;
                const pct = eraQs.length > 0 ? Math.round((eraCorrect / eraQs.length) * 100) : 0;
                const isStrong = pct >= 80;
                return (
                  <div key={era}>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-label text-label-lg text-light-on-surface">
                        {title}
                      </span>
                      <span
                        className={`font-mono text-mono-sm sm:text-mono-md tabular-nums whitespace-nowrap ${
                          isStrong ? 'text-success' : 'text-light-on-surface'
                        }`}
                      >
                        {eraCorrect} / {eraQs.length} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-[width] duration-300 ${
                          isStrong ? 'bg-success' : 'bg-light-primary'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-4 py-3 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">Format Breakdown</h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {totalQuestions} QUESTIONS
              </span>
            </header>
            <div className="divide-y divide-light-outline-variant">
              {FORMAT_LABELS.map((item) => {
                const catQs = questions.filter((q) => q.formatCategory === item.category);
                const catCorrect = catQs.filter((q) => answers[q.id]?.isCorrect).length;
                return (
                  <div
                    key={item.category}
                    className="px-4 py-3 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon === 'mcq' && (
                        <CheckSquare className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                      )}
                      {item.icon === 'fib' && (
                        <PenLine className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                      )}
                      {item.icon === 'image' && (
                        <ImageIcon className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-body text-body-md text-light-on-surface">
                        {item.title}
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {catCorrect} / {catQs.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>

          {leaderboard.length > 0 && (
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <header className="px-4 py-3 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
                <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                  <span>Saved Season Runs</span>
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  TOP {Math.min(leaderboard.length, 5)}
                </span>
              </header>
              <div className="divide-y divide-light-outline-variant">
                {leaderboard.slice(0, 5).map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="px-4 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant w-5 tabular-nums">
                        {idx + 1}.
                      </span>
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {entry.displayName}
                        </p>
                        <p className="font-body text-body-md text-light-on-surface-variant truncate">
                          {entry.correctCount}/{entry.answeredCount ?? entry.totalQuestions} (
                          {entry.accuracyPercent}%)
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                      {entry.totalPoints.toLocaleString()} PTS
                    </span>
                  </div>
                ))}
              </div>
            </article>
          )}
        </section>

        {/* Right Column (7 cols): Delivery-by-Delivery Review in randomized order asked */}
        <section className="lg:col-span-7">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-4 py-3 border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-light-on-surface">
                Delivery-by-Delivery Review
              </h2>
              <div className="flex items-center gap-1" role="tablist" aria-label="Filter reviewed questions">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'all'}
                  onClick={() => setFilter('all')}
                  className={`px-2.5 py-1 rounded font-label text-label-sm transition-colors duration-150 whitespace-nowrap ${
                    filter === 'all'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                  }`}
                >
                  All ({totalQuestions})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'correct'}
                  onClick={() => setFilter('correct')}
                  className={`px-2.5 py-1 rounded font-label text-label-sm transition-colors duration-150 whitespace-nowrap ${
                    filter === 'correct'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                  }`}
                >
                  Correct ({correctCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'missed'}
                  onClick={() => setFilter('missed')}
                  className={`px-2.5 py-1 rounded font-label text-label-sm transition-colors duration-150 whitespace-nowrap ${
                    filter === 'missed'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                  }`}
                >
                  Missed ({missedCount})
                </button>
              </div>
            </header>

            <div className="divide-y divide-light-outline-variant">
              {filteredQuestions.length === 0 ? (
                <div className="p-8 text-center text-light-on-surface-variant font-body text-body-md">
                  No questions match this filter.
                </div>
              ) : (
                filteredQuestions.map(({ question: q, orderCode }) => {
                  const rec = answers[q.id];
                  const isCorrect = Boolean(rec?.isCorrect);
                  const formatName =
                    q.formatCategory === 'image'
                      ? 'Image-Based'
                      : q.formatCategory === 'fib'
                        ? 'Fill-in-the-Blank'
                        : 'Multiple Choice';

                  return (
                    <div
                      key={q.id}
                      className="p-4 flex items-start justify-between gap-3 sm:gap-gutter-md"
                    >
                      <div className="flex items-start gap-2.5 sm:gap-gutter-sm min-w-0">
                        <span
                          className={`font-mono text-mono-sm px-2 py-0.5 rounded shrink-0 tabular-nums ${
                            isCorrect
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-error-container text-light-on-error-container'
                          }`}
                        >
                          {orderCode}
                        </span>
                        <div className="min-w-0">
                          <p className="font-title text-title-md text-light-on-surface">
                            {q.reviewTitle}
                          </p>
                          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                            {isCorrect
                              ? `Your answer: ${formatUserAnswer(q, rec)} · ${formatName}`
                              : `Your answer: ${formatUserAnswer(q, rec)} · Correct: ${q.correctDisplay}`}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-mono-sm shrink-0 tabular-nums whitespace-nowrap ${
                          isCorrect ? 'text-success' : 'text-light-error'
                        }`}
                      >
                        {isCorrect ? `+${rec?.pointsEarned ?? q.points} PTS` : '0 PTS'}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
