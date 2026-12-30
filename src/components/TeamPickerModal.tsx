import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { IPL_TEAM_THEMES, type TeamId } from '../data/teamThemes';
import { TeamLogo } from './CricketBadges';

interface TeamPickerModalProps {
  open: boolean;
  selectedTeam: TeamId;
  isFirstVisit: boolean;
  onSelectTeam: (teamId: TeamId) => void;
  onClose: () => void;
}

export function TeamPickerModal({
  open,
  selectedTeam,
  isFirstVisit,
  onSelectTeam,
  onClose,
}: TeamPickerModalProps) {
  useEffect(() => {
    if (!open || isFirstVisit) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, isFirstVisit, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-picker-title"
      onClick={(e) => {
        if (!isFirstVisit && e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden animate-panel-enter max-h-[90vh] flex flex-col">
        <header className="px-5 sm:px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-3 bg-light-surface-container-low">
          <div>
            <span className="font-mono text-mono-sm text-light-primary block">
              Personalize your colors
            </span>
            <h2
              id="team-picker-title"
              className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface leading-tight"
            >
              Pick Your Favorite IPL Team
            </h2>
          </div>
          {!isFirstVisit && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close team selector"
              className="w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container inline-flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </header>

        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">
            The entire quiz updates instantly to match your franchise’s colors. You can switch
            teams anytime from the top bar.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-2.5 sm:gap-3">
            {IPL_TEAM_THEMES.map((team) => {
              const active = team.id === selectedTeam;
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onSelectTeam(team.id)}
                  className={`group text-left p-3.5 rounded border transition-colors flex items-center justify-between gap-3 min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    active
                      ? 'bg-light-surface-container-low border-2 border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <TeamLogo teamId={team.id} className="w-10 h-10" />
                    <div className="min-w-0">
                      <span className="font-title text-title-md text-light-on-surface block truncate leading-tight">
                        {team.name}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant block leading-tight">
                        {team.city}
                      </span>
                    </div>
                  </div>
                  {active && (
                    <span className="w-6 h-6 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <footer className="px-5 sm:px-6 py-3.5 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            {isFirstVisit ? `Continue with ${selectedTeam}` : 'Done'}
          </button>
        </footer>
      </div>
    </div>
  );
}
