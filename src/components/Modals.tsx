import { useEffect, useState, type FormEvent } from 'react';
import { Mail, Volume2, VolumeX, X } from 'lucide-react';
import type { PlayerSession } from '../types/quiz';

interface PlayerSessionModalProps {
  open: boolean;
  player: PlayerSession;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onClose: () => void;
  onSaveEmail: (email: string, displayName: string) => void;
  onContinueGuest: () => void;
  onReturnHome: () => void;
}

export function PlayerSessionModal({
  open,
  player,
  soundEnabled,
  onToggleSound,
  onClose,
  onSaveEmail,
  onContinueGuest,
  onReturnHome,
}: PlayerSessionModalProps) {
  const [email, setEmail] = useState(player.email);
  const [name, setName] = useState(player.mode === 'email' ? player.displayName : '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setEmail(player.email);
      setName(player.mode === 'email' ? player.displayName : '');
      setError('');
    }
  }, [open, player]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address to save your progress.');
      return;
    }
    onSaveEmail(trimmed, name.trim() || trimmed.split('@')[0]);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden animate-panel-enter">
        <header className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 id="auth-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Player Session
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
          <div className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wide">
              Member Pass Perks
            </span>
            <ul className="font-body text-body-md text-light-on-surface-variant space-y-1 list-disc pl-4">
              <li>Daily 3-question Bonus Round (Who Am I?, Timeline Duel &amp; Recall)</li>
              <li>45 exclusive Member Vault questions (195 total bank)</li>
              <li>Unlimited Practice Mode with Era filters (2008–2026)</li>
            </ul>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">Email Address</span>
            <div className="relative flex items-center">
              <Mail
                className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="Enter email address"
                inputMode="email"
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">
              Display Name (Optional)
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter display name"
              className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          {error && <p className="font-body text-body-md text-light-error">{error}</p>}

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="submit"
              className="w-full min-h-[44px] py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Sign In with Email
            </button>
            <button
              type="button"
              onClick={() => {
                onContinueGuest();
                onClose();
              }}
              className="w-full min-h-[44px] py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors"
            >
              Continue as Guest
            </button>
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Sound effects on' : 'Sound effects muted'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReturnHome();
              }}
              className="font-label text-label-sm text-light-secondary hover:underline"
            >
              Exit to Welcome
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ScoreboardPreviewModalProps {
  open: boolean;
  answeredCount: number;
  correctCount: number;
  totalQuestions: number;
  totalPoints: number;
  onClose: () => void;
  onFinishEarly: () => void;
}

export function ScoreboardPreviewModal({
  open,
  answeredCount,
  correctCount,
  totalQuestions,
  totalPoints,
  onClose,
  onFinishEarly,
}: ScoreboardPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden animate-panel-enter">
        <header className="px-6 py-4 border-b border-light-outline-variant bg-light-primary text-light-on-primary flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-mono-sm opacity-90 block">
              EARLY SUBMISSION · 2008–2026
            </span>
            <h2 id="summary-modal-title" className="font-headline text-headline-lg leading-tight">
              Submit Quiz Now?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary flex items-center justify-center hover:opacity-90 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant block">
                ANSWERED
              </span>
              <span className="font-mono text-mono-lg text-light-primary tabular-nums">
                {answeredCount} / {totalQuestions}
              </span>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant block">
                ACCURACY
              </span>
              <span className="font-mono text-mono-lg text-light-on-surface tabular-nums">
                {accuracy}%
              </span>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant block">
                POINTS
              </span>
              <span className="font-mono text-mono-lg text-success tabular-nums">
                {totalPoints.toLocaleString()}
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant">
            You have answered {answeredCount} of {totalQuestions} questions (
            {totalQuestions - answeredCount} remaining). Submit now to end this run and view your
            score breakdown right away.
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors"
            >
              Continue Quiz
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onFinishEarly();
              }}
              className="flex-1 min-h-[44px] py-2.5 px-4 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg border border-light-secondary hover:opacity-90 transition-opacity"
            >
              Submit &amp; View Score
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SaveScoreModalProps {
  open: boolean;
  correctCount: number;
  totalQuestions: number;
  player: PlayerSession;
  onClose: () => void;
  onSaveScore: (email: string, displayName: string) => void;
}

export function SaveScoreModal({
  open,
  correctCount,
  totalQuestions,
  player,
  onClose,
  onSaveScore,
}: SaveScoreModalProps) {
  const [email, setEmail] = useState(player.email);
  const [name, setName] = useState(player.mode === 'email' ? player.displayName : '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setEmail(player.email);
      setName(player.mode === 'email' ? player.displayName : '');
      setError('');
    }
  }, [open, player]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address to save this run.');
      return;
    }
    onSaveScore(trimmed, name.trim() || trimmed.split('@')[0]);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden animate-panel-enter">
        <header className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 id="save-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Save Your {correctCount}/{totalQuestions} Score
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="Enter email address"
              inputMode="email"
              className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-light-on-surface">
              Display Name (Optional)
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter display name"
              className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          {error && <p className="font-body text-body-md text-light-error">{error}</p>}

          <button
            type="submit"
            className="w-full min-h-[44px] py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            Save to Season Leaderboard
          </button>
        </form>
      </div>
    </div>
  );
}
