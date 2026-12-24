import { useEffect, useState } from 'react';
import { Check, Clock, Home, Share2 } from 'lucide-react';
import type { AnswerRecord, QuizQuestion } from '../types/quiz';
import { buildDailyShareText, getNextISTMidnightCountdown } from '../utils/daily';

interface ScoreScreenProps {
  dayNumber: number;
  questions: QuizQuestion[];
  answers: Record<number, AnswerRecord>;
  dailyStreak: number;
  onGoHome: () => void;
}

function getTierCopy(correctCount: number, answeredCount: number): { headline: string; summary: string } {
  if (answeredCount === 0) {
    return {
      headline: 'Early Exit',
      summary: 'Today’s run ended early. Come back at 12:00 AM IST for 5 fresh IPL questions.',
    };
  }
  if (correctCount === 5) {
    return {
      headline: 'Perfect Over!',
      summary: 'Five out of five across Easy, Standard, and the Expert stumper. Share it with your group!',
    };
  }
  if (correctCount >= 4) {
    return {
      headline: 'Match Winner',
      summary: 'Clinical daily knock—only one delivery slipped past the bat today.',
    };
  }
  if (correctCount >= 2) {
    return {
      headline: 'Solid Start',
      summary: 'Good grip on today’s set. Check the answers below and come back tomorrow at 12:00 AM IST.',
    };
  }
  return {
    headline: 'Tough Pitch Today',
    summary: 'Brush up on today’s answers below—a fresh 5-question set drops at midnight IST.',
  };
}

export function ScoreScreen({
  dayNumber,
  questions,
  answers,
  dailyStreak,
  onGoHome,
}: ScoreScreenProps) {
  const [countdown, setCountdown] = useState(() => getNextISTMidnightCountdown());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNextISTMidnightCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const totalQuestions = questions.length;
  const answerList = questions
    .map((q) => ({ question: q, record: answers[q.id] }))
    .filter((entry) => Boolean(entry.record));

  const answeredCount = answerList.length;
  const correctCount = answerList.filter((e) => e.record.isCorrect).length;
  const totalPoints = answerList.reduce((acc, e) => acc + e.record.pointsEarned, 0);
  const accuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const totalTime = answerList.reduce((acc, e) => acc + e.record.timeSpentSeconds, 0);
  const avgTimeSeconds = answeredCount > 0 ? (totalTime / answeredCount).toFixed(1) : '0.0';

  const tier = getTierCopy(correctCount, answeredCount);

  async function handleShare() {
    const text = buildDailyShareText(dayNumber, questions, answers, dailyStreak);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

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
    <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-page-margin py-5 sm:py-gutter-lg flex flex-col gap-5 sm:gap-gutter-lg animate-panel-enter">
      {/* Daily Score Hero Card */}
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div className="p-5 sm:p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded bg-success-container text-on-success-container">
                DAILY #{dayNumber} COMPLETE
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                RESETS 12:00 AM IST
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
              {correctCount} / {totalQuestions} — {tier.headline}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {tier.summary}
            </p>
            {/* Visual emoji-free clean color blocks */}
            <div className="flex items-center gap-1.5 pt-1" aria-label="Question result summary">
              {questions.map((q, idx) => {
                const rec = answers[q.id];
                const bg = !rec
                  ? 'bg-light-surface-container-high border-light-outline-variant'
                  : rec.isCorrect
                    ? 'bg-success border-success'
                    : 'bg-light-error border-light-error';
                return (
                  <span
                    key={q.id}
                    title={`Question ${idx + 1}: ${rec ? (rec.isCorrect ? 'Correct' : 'Missed') : 'Unanswered'}`}
                    className={`w-8 h-3 rounded-[2px] border ${bg}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleShare}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Share Daily Result</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </button>

            <div className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant uppercase">
                <Clock className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                Next Quiz
              </span>
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                {countdown.hours}:{countdown.minutes}:{countdown.seconds}
              </span>
            </div>
          </div>
        </div>

        {/* 4-Stat Tabular Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-light-outline-variant border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Score
            </span>
            <span className="font-mono text-mono-lg text-light-primary tabular-nums mt-0.5 block">
              {accuracyPercent}%
            </span>
          </div>
          <div className="p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Points
            </span>
            <span className="font-mono text-mono-lg text-light-on-surface tabular-nums mt-0.5 block">
              {totalPoints.toLocaleString()}
            </span>
          </div>
          <div className="p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Avg Time / Q
            </span>
            <span className="font-mono text-mono-lg text-light-on-surface tabular-nums mt-0.5 block">
              {avgTimeSeconds}s
            </span>
          </div>
          <div className="p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
              Daily Streak
            </span>
            <span className="font-mono text-mono-lg text-success tabular-nums mt-0.5 block">
              {dailyStreak} {dailyStreak === 1 ? 'DAY' : 'DAYS'}
            </span>
          </div>
        </div>
      </article>

      {/* Today's 5-Question Answer Review */}
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <header className="px-4 sm:px-gutter-lg py-3 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">
            Daily #{dayNumber} Answer Breakdown
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {totalQuestions} QUESTIONS
          </span>
        </header>

        <div className="divide-y divide-light-outline-variant">
          {questions.map((q, idx) => {
            const rec = answers[q.id];
            const isCorrect = Boolean(rec?.isCorrect);
            const tierBadge =
              q.difficulty === 'EXPERT'
                ? 'bg-light-error-container text-light-on-error-container'
                : q.difficulty === 'STANDARD'
                  ? 'bg-warning-container text-on-warning-container'
                  : 'bg-success-container text-on-success-container';

            return (
              <div key={q.id} className="p-4 sm:p-5 flex flex-col gap-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-mono-sm px-2 py-0.5 rounded shrink-0 tabular-nums ${
                        isCorrect
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-error-container text-light-on-error-container'
                      }`}
                    >
                      Q{idx + 1}
                    </span>
                    <span className={`font-mono text-mono-sm px-2 py-0.5 rounded shrink-0 ${tierBadge}`}>
                      {q.difficulty}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {q.reviewTitle}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-mono-sm shrink-0 tabular-nums whitespace-nowrap ${
                      isCorrect ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {isCorrect ? `+${rec?.pointsEarned ?? q.points} PTS` : '0 PTS'}
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {isCorrect
                    ? `Your answer: ${formatUserAnswer(q, rec)}`
                    : `Your answer: ${formatUserAnswer(q, rec)} · Correct: ${q.correctDisplay}`}
                </p>
                <p className="font-body text-body-md text-light-on-surface">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </article>
    </main>
  );
}
