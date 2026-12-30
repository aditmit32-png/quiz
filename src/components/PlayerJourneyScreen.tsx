import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Home, RotateCcw, XCircle } from 'lucide-react';
import { PLAYER_JOURNEYS } from '../data/specialModes';
import { playCompleteSound, playCorrectSound, playWrongSound } from '../utils/audio';
import { CountryFlag, TeamLogo } from './CricketBadges';

const ACTIVE_IPL_CODES = new Set(['CSK', 'MI', 'RCB', 'KKR', 'SRH', 'RR', 'DC', 'PBKS', 'GT', 'LSG']);

interface PlayerJourneyScreenProps {
  soundEnabled: boolean;
  onGoHome: () => void;
}

function shuffleDeterministic(items: string[], seed: number): string[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function PlayerJourneyScreen({ soundEnabled, onGoHome }: PlayerJourneyScreenProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [roundSeed, setRoundSeed] = useState(1);

  const journey = PLAYER_JOURNEYS[index];
  const isLocked = selected !== null;

  const shuffledOptions = useMemo(
    () => shuffleDeterministic(journey.options, journey.id * 97 + roundSeed * 31),
    [journey, roundSeed]
  );

  function handlePick(option: string) {
    if (isLocked) return;
    setSelected(option);
    if (option === journey.correctPlayer) {
      setScore((prev) => prev + 1);
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  }

  function handleNext() {
    if (index < PLAYER_JOURNEYS.length - 1) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setShowHint(false);
    } else {
      playCompleteSound(soundEnabled);
      setFinished(true);
    }
  }

  function handleRestart() {
    setIndex(0);
    setSelected(null);
    setShowHint(false);
    setScore(0);
    setFinished(false);
    setRoundSeed((prev) => prev + 1);
  }

  if (finished) {
    return (
      <main className="flex-1 max-w-[760px] w-full mx-auto px-4 sm:px-page-margin py-8 flex flex-col justify-center animate-panel-enter">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5 text-center items-center">
          <span className="font-mono text-mono-sm text-light-primary">
            Player Journey Complete
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
            {score} / {PLAYER_JOURNEYS.length} Journeys Solved
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
            {score === PLAYER_JOURNEYS.length
              ? 'Flawless recall of every franchise switch from 2008 to 2026.'
              : score >= Math.ceil(PLAYER_JOURNEYS.length * 0.65)
                ? 'Strong command of IPL player transfers and career arcs.'
                : 'Tough transfers—play again to lock every franchise move into memory.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg border border-light-outline-variant hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Back to Home</span>
            </button>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-page-margin py-5 sm:py-gutter-lg flex flex-col gap-5 animate-panel-enter">
      {/* Mode Sub-Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-body-md text-light-on-surface-variant">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Home</span>
          </button>
          <span aria-hidden="true">·</span>
          <span className="font-title text-title-md text-light-on-surface">Player Journey</span>
        </div>
        <div className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          <span>
            {index + 1} / {PLAYER_JOURNEYS.length}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="text-light-primary">Score: {score}</span>
        </div>
      </div>

      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <header className="px-5 sm:px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant flex items-center gap-2">
              <span>{journey.role}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <CountryFlag country={journey.country} className="w-5 h-3.5" />
                <span>{journey.country}</span>
              </span>
            </p>
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface leading-tight mt-0.5">
              Trace the Franchise Journey
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowHint(true)}
            disabled={showHint || isLocked}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm border border-light-outline-variant hover:border-light-primary disabled:opacity-50 whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{showHint ? 'Hint shown' : 'Show hint'}</span>
          </button>
        </header>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Chronological Timeline */}
          <ol className="flex flex-col gap-0" aria-label="Chronological IPL career stops">
            {journey.stops.map((stop, stopIdx) => {
              const isLast = stopIdx === journey.stops.length - 1;
              return (
                <li key={`${stop.years}-${stop.team}-${stopIdx}`} className="flex items-stretch gap-3.5">
                  <div className="flex flex-col items-center shrink-0 w-10">
                    {ACTIVE_IPL_CODES.has(stop.teamCode) ? (
                      <TeamLogo teamId={stop.teamCode} className="w-10 h-10" />
                    ) : (
                      <span
                        className="w-10 h-10 rounded flex items-center justify-center font-headline text-xs font-bold text-white border border-black/10 shrink-0"
                        style={{ backgroundColor: stop.color }}
                      >
                        {stop.teamCode}
                      </span>
                    )}
                    {!isLast && (
                      <span className="w-px flex-1 min-h-[16px] bg-light-outline-variant my-1" aria-hidden="true" />
                    )}
                  </div>
                  <div className={`min-w-0 flex-1 ${!isLast ? 'pb-4' : 'pb-1'}`}>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        {stop.years}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        {stop.team}
                      </span>
                    </div>
                    {stop.note && (
                      <span className="font-body text-body-md text-light-on-surface-variant block mt-0.5">
                        {stop.note}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {showHint && (
            <div className="p-3.5 rounded bg-warning-container/70 border border-warning/40 text-on-warning-container font-body text-body-md">
              Hint: {journey.hint}
            </div>
          )}

          {/* Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-light-outline-variant">
            {shuffledOptions.map((option) => {
              const isCorrect = option === journey.correctPlayer;
              const isPicked = selected === option;

              let btnClass =
                'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low text-light-on-surface';
              if (isLocked) {
                if (isCorrect) {
                  btnClass =
                    'bg-success-container border-2 border-success text-on-success-container animate-correct-pop';
                } else if (isPicked && !isCorrect) {
                  btnClass =
                    'bg-light-error-container border-2 border-light-error text-light-on-error-container animate-wrong-shake';
                } else {
                  btnClass =
                    'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant opacity-60';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handlePick(option)}
                  className={`min-h-[48px] px-4 py-3 rounded font-title text-title-md flex items-center justify-between gap-2 text-left transition-colors ${btnClass}`}
                >
                  <span>{option}</span>
                  {isLocked && isCorrect && <CheckCircle2 className="w-5 h-5 text-success shrink-0" />}
                  {isLocked && isPicked && !isCorrect && (
                    <XCircle className="w-5 h-5 text-light-error shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {isLocked && (
            <div
              role="status"
              className={`p-3.5 rounded border flex flex-col gap-1 ${
                selected === journey.correctPlayer
                  ? 'bg-success-container border-success text-on-success-container'
                  : 'bg-light-error-container border-light-error text-light-on-error-container'
              }`}
            >
              <strong className="font-title text-title-md">
                {selected === journey.correctPlayer
                  ? `Correct — ${journey.correctPlayer}`
                  : `Missed — It was ${journey.correctPlayer}`}
              </strong>
              <p className="font-body text-body-md">{journey.explanation}</p>
            </div>
          )}
        </div>

        {isLocked && (
          <footer className="px-5 sm:px-6 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span>
                {index < PLAYER_JOURNEYS.length - 1 ? 'Next Journey' : 'View Final Score'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </footer>
        )}
      </article>
    </main>
  );
}
