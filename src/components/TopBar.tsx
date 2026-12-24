import { Mail, Timer, Trophy, User } from 'lucide-react';
import type { AnswerRecord, PlayerSession, QuizQuestion, ScreenView } from '../types/quiz';

interface TopBarProps {
  screen: ScreenView;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, AnswerRecord>;
  secondsLeft: number;
  maxSeconds: number;
  player: PlayerSession;
  onLogoClick: () => void;
  onOpenAuth: () => void;
  onOpenSaveScore?: () => void;
}

function CricketMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 19l8-8" />
      <path d="M13 11l3.5-3.5a2 2 0 0 1 2.83 0l.17.17a2 2 0 0 1 0 2.83L16 14" />
      <path d="M11 9l4 4" />
      <circle cx="7" cy="7" r="2.2" />
    </svg>
  );
}

export function TopBar({
  screen,
  questions,
  currentIndex,
  answers,
  secondsLeft,
  maxSeconds,
  player,
  onLogoClick,
  onOpenAuth,
  onOpenSaveScore,
}: TopBarProps) {
  const answeredCount = Object.keys(answers).length;
  const total = questions.length;
  const formattedSeconds = String(Math.max(0, secondsLeft)).padStart(2, '0');
  const timerPercent = Math.max(0, Math.min(100, Math.round((secondsLeft / maxSeconds) * 100)));
  const isUrgent = screen === 'quiz' && secondsLeft <= 7;

  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-page-margin py-3 flex items-center justify-between gap-3 sm:gap-gutter-md">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2 sm:gap-gutter-sm text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          aria-label="Crease and Crown Home"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <CricketMark className="w-5 h-5" />
          </span>
          <span className="flex items-center gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tracking-tight leading-none whitespace-nowrap">
              CREASE &amp; CROWN
            </span>
            <span className="hidden sm:inline font-mono text-mono-sm px-2 py-0.5 rounded bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant whitespace-nowrap">
              2008–2026
            </span>
          </span>
        </button>

        {/* Center Progress Zone (non-clickable sequential progress bar for a proper quiz) */}
        {screen === 'quiz' && (
          <div className="hidden md:flex items-center gap-gutter-md">
            <div className="flex items-center gap-gutter-sm whitespace-nowrap">
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Question
              </span>
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')} / {total}
              </span>
            </div>
            <div className="flex items-center gap-1" aria-label={`${total} question progress`}>
              {questions.map((q, idx) => {
                const record = answers[q.id];
                const isCurrent = idx === currentIndex;
                let bgClass = 'bg-light-surface-container-high';
                if (record?.isCorrect) {
                  bgClass = 'bg-success';
                } else if (record && !record.isCorrect) {
                  bgClass = 'bg-light-error';
                }
                if (isCurrent) {
                  bgClass = 'bg-light-primary';
                }
                return (
                  <span
                    key={q.id}
                    aria-hidden="true"
                    className={`h-2 rounded-[2px] ${isCurrent ? 'w-4' : 'w-2.5'} ${bgClass}`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {screen === 'score' && (
          <div className="hidden md:flex items-center gap-gutter-md">
            <div className="flex items-center gap-gutter-sm whitespace-nowrap">
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Completed
              </span>
              <span className="font-mono text-mono-md text-success tabular-nums">
                {answeredCount} / {total}
              </span>
            </div>
            <div className="flex items-center gap-1" aria-label="20 question final summary">
              {questions.map((q) => {
                const record = answers[q.id];
                let bgClass = 'bg-light-surface-container-high';
                if (record?.isCorrect) bgClass = 'bg-success';
                else if (record) bgClass = 'bg-light-error';
                return <span key={q.id} className={`w-2.5 h-2 rounded-[2px] ${bgClass}`} />;
              })}
            </div>
          </div>
        )}

        {/* Right Zone */}
        {screen === 'welcome' && (
          <div className="flex items-center gap-2 px-3 py-1 rounded bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-mono text-mono-sm whitespace-nowrap shrink-0">
            <Trophy className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
            <span className="hidden sm:inline">19 SEASONS ARCHIVE</span>
            <span className="sm:hidden">2008–2026</span>
          </div>
        )}

        {screen === 'quiz' && (
          <div className="flex items-center gap-2 sm:gap-gutter-md shrink-0">
            <div
              className={`flex items-center gap-1.5 sm:gap-gutter-sm px-2.5 sm:px-3 py-1.5 rounded border transition-colors duration-150 ${
                isUrgent
                  ? 'bg-light-error-container border-light-error text-light-on-error-container'
                  : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface'
              }`}
              aria-live="polite"
            >
              <Timer
                className={`w-4 h-4 shrink-0 ${isUrgent ? 'text-light-error' : 'text-light-secondary'}`}
                aria-hidden="true"
              />
              <span className="font-mono text-mono-md tabular-nums whitespace-nowrap">
                00:{formattedSeconds}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 sm:gap-gutter-sm px-2.5 sm:px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
            >
              <User className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="max-w-[140px] truncate">
                {player.mode === 'email' ? player.displayName : 'Guest · Sign In'}
              </span>
            </button>
          </div>
        )}

        {screen === 'score' && (
          <button
            type="button"
            onClick={onOpenSaveScore}
            className="inline-flex items-center gap-1.5 sm:gap-gutter-sm px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="max-w-[160px] truncate">
              {player.mode === 'email' ? `Saved · ${player.displayName}` : 'Guest · Save Score'}
            </span>
          </button>
        )}
      </div>

      {/* Thin Timer Progress Track during Active Quiz */}
      {screen === 'quiz' && (
        <div className="w-full h-1 bg-light-surface-container-high overflow-hidden">
          <div
            className={`h-1 transition-[width] duration-700 ease-linear ${
              isUrgent ? 'bg-light-error' : 'bg-light-secondary'
            }`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      )}
    </header>
  );
}
