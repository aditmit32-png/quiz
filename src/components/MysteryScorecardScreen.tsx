import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Home, RotateCcw, XCircle } from 'lucide-react';
import { MYSTERY_SCORECARDS } from '../data/specialModes';
import { playCompleteSound, playCorrectSound, playWrongSound } from '../utils/audio';

interface MysteryScorecardScreenProps {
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

export function MysteryScorecardScreen({ soundEnabled, onGoHome }: MysteryScorecardScreenProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [roundSeed, setRoundSeed] = useState(1);

  const card = MYSTERY_SCORECARDS[index];
  const isLocked = selected !== null;

  const shuffledOptions = useMemo(
    () => shuffleDeterministic(card.options, card.id * 113 + roundSeed * 29),
    [card, roundSeed]
  );

  function handlePick(option: string) {
    if (isLocked) return;
    setSelected(option);
    if (option === card.correctPlayer) {
      setScore((prev) => prev + 1);
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  }

  function handleNext() {
    if (index < MYSTERY_SCORECARDS.length - 1) {
      setIndex((prev) => prev + 1);
      setSelected(null);
    } else {
      playCompleteSound(soundEnabled);
      setFinished(true);
    }
  }

  function handleRestart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setRoundSeed((prev) => prev + 1);
  }

  if (finished) {
    return (
      <main className="flex-1 max-w-[760px] w-full mx-auto px-4 sm:px-page-margin py-8 flex flex-col justify-center animate-panel-enter">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5 text-center items-center">
          <span className="font-mono text-mono-sm text-light-primary">
            Mystery Scorecard Complete
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
            {score} / {MYSTERY_SCORECARDS.length} Scorecards Solved
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
            {score === MYSTERY_SCORECARDS.length
              ? 'Photographic memory of every classic IPL match sheet.'
              : score >= Math.ceil(MYSTERY_SCORECARDS.length * 0.6)
                ? 'Sharp eye for final-day numbers and match-turning spells.'
                : 'Replay the iconic scorecards to master every hidden name.'}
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
      {/* Sub-Header */}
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
          <span className="font-title text-title-md text-light-on-surface">Mystery Scorecard</span>
        </div>
        <div className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          <span>
            {index + 1} / {MYSTERY_SCORECARDS.length}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="text-light-primary">Score: {score}</span>
        </div>
      </div>

      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <header className="px-5 sm:px-6 py-4 border-b border-light-outline-variant bg-light-primary text-light-on-primary flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-mono text-mono-sm opacity-90 block">{card.matchMeta}</span>
            <h1 className="font-headline text-headline-md sm:text-headline-lg leading-tight mt-0.5">
              {card.matchTitle}
            </h1>
          </div>
          <span className="font-mono text-mono-md tabular-nums opacity-95">{card.totalLine}</span>
        </header>

        <div className="p-4 sm:p-6 flex flex-col gap-5">
          {/* Authentic Cricket Scorecard Table */}
          <div>
            <p className="font-title text-title-md text-light-on-surface mb-2.5">
              {card.inningsTitle}
            </p>
            <div className="overflow-x-auto border border-light-outline-variant rounded">
              {card.kind === 'batting' && card.batterRows && (
                <table className="w-full text-left border-collapse min-w-[520px]">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr className="font-mono text-mono-sm text-light-on-surface-variant">
                      <th className="py-2.5 px-3 font-bold">Batter</th>
                      <th className="py-2.5 px-3 font-bold">Status</th>
                      <th className="py-2.5 px-3 font-bold text-right">R</th>
                      <th className="py-2.5 px-3 font-bold text-right">B</th>
                      <th className="py-2.5 px-3 font-bold text-right">4s</th>
                      <th className="py-2.5 px-3 font-bold text-right">6s</th>
                      <th className="py-2.5 px-3 font-bold text-right">SR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {card.batterRows.map((row, rowIdx) => {
                      const isTarget = Boolean(row.isHidden);
                      return (
                        <tr
                          key={`${row.r}-${row.b}-${rowIdx}`}
                          className={
                            isTarget
                              ? isLocked
                                ? 'bg-success-container text-on-success-container font-semibold'
                                : 'bg-light-surface-container font-semibold text-light-primary'
                              : 'text-light-on-surface'
                          }
                        >
                          <td className="py-2.5 px-3 font-title text-body-md whitespace-nowrap">
                            {isTarget ? (isLocked ? card.correctPlayer : 'Hidden Player') : row.name}
                          </td>
                          <td className="py-2.5 px-3 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                            {row.dismissal}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-md text-right tabular-nums">
                            {row.r}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.b}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.fours}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.sixes}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.sr}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {card.kind === 'bowling' && card.bowlerRows && (
                <table className="w-full text-left border-collapse min-w-[480px]">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr className="font-mono text-mono-sm text-light-on-surface-variant">
                      <th className="py-2.5 px-3 font-bold">Bowler</th>
                      <th className="py-2.5 px-3 font-bold text-right">O</th>
                      <th className="py-2.5 px-3 font-bold text-right">M</th>
                      <th className="py-2.5 px-3 font-bold text-right">R</th>
                      <th className="py-2.5 px-3 font-bold text-right">W</th>
                      <th className="py-2.5 px-3 font-bold text-right">ECON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {card.bowlerRows.map((row, rowIdx) => {
                      const isTarget = Boolean(row.isHidden);
                      return (
                        <tr
                          key={`${row.o}-${row.r}-${row.w}-${rowIdx}`}
                          className={
                            isTarget
                              ? isLocked
                                ? 'bg-success-container text-on-success-container font-semibold'
                                : 'bg-light-surface-container font-semibold text-light-primary'
                              : 'text-light-on-surface'
                          }
                        >
                          <td className="py-2.5 px-3 font-title text-body-md whitespace-nowrap">
                            {isTarget ? (isLocked ? card.correctPlayer : 'Hidden Player') : row.name}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.o}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.m}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.r}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-md text-right tabular-nums">
                            {row.w}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-mono-sm text-right tabular-nums">
                            {row.econ}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <h2 className="font-title text-title-lg text-light-on-surface text-balance">
            {card.questionPrompt}
          </h2>

          {/* Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {shuffledOptions.map((option) => {
              const isCorrect = option === card.correctPlayer;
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
                selected === card.correctPlayer
                  ? 'bg-success-container border-success text-on-success-container'
                  : 'bg-light-error-container border-light-error text-light-on-error-container'
              }`}
            >
              <strong className="font-title text-title-md">
                {selected === card.correctPlayer
                  ? `Correct — ${card.correctPlayer}`
                  : `Missed — It was ${card.correctPlayer}`}
              </strong>
              <p className="font-body text-body-md">{card.explanation}</p>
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
                {index < MYSTERY_SCORECARDS.length - 1 ? 'Next Scorecard' : 'View Final Score'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </footer>
        )}
      </article>
    </main>
  );
}
