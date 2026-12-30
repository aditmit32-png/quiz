import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Home,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { GRID_BOARDS, GRID_PLAYERS, type GridCountry, type GridPlayer } from '../data/specialModes';
import { getTeamTheme, type TeamId } from '../data/teamThemes';
import { playCompleteSound, playCorrectSound, playWrongSound } from '../utils/audio';
import { CountryFlag, TeamLogo } from './CricketBadges';

interface IPLGridScreenProps {
  soundEnabled: boolean;
  onGoHome: () => void;
}

const MAX_GUESSES = 12;

interface CellKey {
  row: number;
  col: number;
}

export function IPLGridScreen({ soundEnabled, onGoHome }: IPLGridScreenProps) {
  const [boardIndex, setBoardIndex] = useState(0);
  const [cells, setCells] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, string[]>>({});
  const [guessesLeft, setGuessesLeft] = useState(MAX_GUESSES);
  const [activeCell, setActiveCell] = useState<CellKey | null>(null);
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const board = GRID_BOARDS[boardIndex];
  const solvedCount = Object.keys(cells).length;
  const usedPlayers = useMemo(() => new Set(Object.values(cells)), [cells]);
  const isBoardOver = solvedCount === 9 || guessesLeft === 0 || Object.keys(revealed).length > 0;

  useEffect(() => {
    if (activeCell) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [activeCell]);

  const filteredPlayers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (query.length < 2) return [];
    return GRID_PLAYERS.filter((p) => p.name.toLowerCase().includes(query)).slice(0, 12);
  }, [search]);

  function cellId(row: number, col: number): string {
    return `${row}-${col}`;
  }

  function resetBoardState(nextIndex: number) {
    setBoardIndex(nextIndex);
    setCells({});
    setRevealed({});
    setGuessesLeft(MAX_GUESSES);
    setActiveCell(null);
    setSearch('');
    setFeedback(null);
  }

  function handleGuessPlayer(player: GridPlayer) {
    if (!activeCell || isBoardOver) return;
    const key = cellId(activeCell.row, activeCell.col);
    if (cells[key]) return;

    if (usedPlayers.has(player.name)) {
      setFeedback({ kind: 'err', text: `${player.name} is already used in another square.` });
      return;
    }

    const rowTeam: TeamId = board.rows[activeCell.row];
    const colCountry: GridCountry = board.cols[activeCell.col];
    const isMatch = player.country === colCountry && player.teams.includes(rowTeam);
    const nextGuesses = Math.max(0, guessesLeft - 1);
    setGuessesLeft(nextGuesses);

    if (isMatch) {
      playCorrectSound(soundEnabled);
      const nextCells = { ...cells, [key]: player.name };
      setCells(nextCells);
      setFeedback({
        kind: 'ok',
        text: `${player.name} fits ${rowTeam} × ${colCountry}!`,
      });
      if (Object.keys(nextCells).length === 9) {
        playCompleteSound(soundEnabled);
      }
      setActiveCell(null);
      setSearch('');
    } else {
      playWrongSound(soundEnabled);
      setFeedback({
        kind: 'err',
        text: `${player.name} does not match ${rowTeam} × ${colCountry}.`,
      });
    }
  }

  function handleRevealAnswers() {
    const nextRevealed: Record<string, string[]> = {};
    board.rows.forEach((team, r) => {
      board.cols.forEach((country, c) => {
        const key = cellId(r, c);
        if (!cells[key]) {
          nextRevealed[key] = GRID_PLAYERS.filter(
            (p) => p.country === country && p.teams.includes(team)
          )
            .slice(0, 3)
            .map((p) => p.name);
        }
      });
    });
    setRevealed(nextRevealed);
    setActiveCell(null);
    setFeedback(null);
  }

  const activeTeam = activeCell ? getTeamTheme(board.rows[activeCell.row]) : null;
  const activeCountry = activeCell ? board.cols[activeCell.col] : null;

  return (
    <main className="flex-1 max-w-[980px] w-full mx-auto px-4 sm:px-page-margin py-5 sm:py-gutter-lg flex flex-col gap-5 animate-panel-enter">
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
          <span className="font-title text-title-md text-light-on-surface">IPL Grid</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-mono-md tabular-nums">
          <span className="text-light-on-surface">{solvedCount}/9 Filled</span>
          <span className="text-light-outline-variant" aria-hidden="true">·</span>
          <span className={guessesLeft <= 3 ? 'text-light-error' : 'text-light-primary'}>
            {guessesLeft} Guesses Left
          </span>
        </div>
      </div>

      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <header className="px-5 sm:px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-mono-sm text-light-primary">
              Board {boardIndex + 1} of {GRID_BOARDS.length}
            </p>
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface leading-tight">
              {board.title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              {board.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => resetBoardState((boardIndex + 1) % GRID_BOARDS.length)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm border border-light-outline-variant hover:border-light-primary whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4 shrink-0" />
              <span>Next Board</span>
            </button>
            <button
              type="button"
              onClick={() => resetBoardState(boardIndex)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm border border-light-outline-variant hover:border-light-primary whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Reset</span>
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-6 flex flex-col gap-4">
          {feedback && (
            <div
              role="status"
              className={`p-3 rounded border font-body text-body-md ${
                feedback.kind === 'ok'
                  ? 'bg-success-container border-success text-on-success-container'
                  : 'bg-light-error-container border-light-error text-light-on-error-container'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* 3x3 Grid Table */}
          <div className="overflow-x-auto">
            <div className="grid grid-cols-4 gap-2 sm:gap-2.5 min-w-[460px]">
              {/* Top-left empty label */}
              <div className="flex items-center justify-center p-2 text-center">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  Franchise × Country
                </span>
              </div>

              {/* Column Country Headers */}
              {board.cols.map((country) => (
                <div
                  key={country}
                  className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center gap-2 text-center"
                >
                  <CountryFlag country={country} className="w-6 h-4" />
                  <span className="font-headline text-title-lg text-light-on-surface leading-tight">
                    {country}
                  </span>
                </div>
              ))}

              {/* Rows: Franchise Header + 3 Interactive Cells */}
              {board.rows.map((teamId, rIdx) => {
                const theme = getTeamTheme(teamId);
                return (
                  <div key={teamId} className="contents">
                    <div
                      className="p-3 rounded flex flex-col items-center justify-center gap-1.5 text-center border border-black/10 min-h-[88px] sm:min-h-[108px]"
                      style={{
                        backgroundColor: theme.swatchPrimary,
                        color: theme.vars.onPrimary,
                        boxShadow: `inset 0 -4px 0 ${theme.swatchSecondary}`,
                      }}
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <TeamLogo teamId={teamId} className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm" />
                        <span className="font-headline text-headline-md leading-none">
                          {theme.shortName}
                        </span>
                      </div>
                      <span className="font-body text-xs opacity-90 leading-tight">
                        {theme.city}
                      </span>
                    </div>

                    {board.cols.map((country, cIdx) => {
                      const key = cellId(rIdx, cIdx);
                      const filledPlayer = cells[key];
                      const revealedList = revealed[key];
                      const isSelected = activeCell?.row === rIdx && activeCell?.col === cIdx;

                      if (filledPlayer) {
                        return (
                          <div
                            key={key}
                            className="p-3 rounded bg-success-container border border-success flex flex-col items-center justify-center text-center min-h-[88px] sm:min-h-[104px] animate-correct-pop"
                          >
                            <CheckCircle2 className="w-4 h-4 text-success mb-1 shrink-0" />
                            <span className="font-title text-body-md font-semibold text-on-success-container leading-snug">
                              {filledPlayer}
                            </span>
                          </div>
                        );
                      }

                      if (revealedList) {
                        return (
                          <div
                            key={key}
                            className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center justify-center text-center min-h-[88px] sm:min-h-[104px]"
                          >
                            <span className="font-mono text-[11px] text-light-on-surface-variant mb-1">
                              Valid answers
                            </span>
                            <span className="font-body text-xs text-light-on-surface leading-snug">
                              {revealedList.join(', ')}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={isBoardOver}
                          onClick={() => {
                            setActiveCell({ row: rIdx, col: cIdx });
                            setSearch('');
                            setFeedback(null);
                          }}
                          className={`p-3 rounded border text-center min-h-[88px] sm:min-h-[104px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            isSelected
                              ? 'bg-light-surface-container border-2 border-light-primary'
                              : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                          } disabled:opacity-60`}
                          aria-label={`Select player for ${teamId} and ${country}`}
                        >
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            {isBoardOver ? '—' : 'Pick player'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Past names like Delhi Daredevils &amp; Kings XI Punjab count as DC and PBKS.
            </span>
            {guessesLeft === 0 && solvedCount < 9 && Object.keys(revealed).length === 0 && (
              <button
                type="button"
                onClick={handleRevealAnswers}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest text-light-secondary font-label text-label-sm border border-light-outline-variant hover:border-light-secondary whitespace-nowrap"
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>View Missed Answers</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Player Search Modal when a Grid Cell is Clicked */}
      {activeCell && activeTeam && activeCountry && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="grid-picker-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCell(null);
          }}
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden animate-panel-enter">
            <header className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-mono-sm text-light-primary mb-0.5">
                  <TeamLogo teamId={activeTeam.id} className="w-5 h-5" />
                  <span>{activeTeam.shortName}</span>
                  <span aria-hidden="true">×</span>
                  <CountryFlag country={activeCountry} className="w-5 h-3.5" />
                  <span>{activeCountry}</span>
                </div>
                <h2 id="grid-picker-title" className="font-headline text-headline-md text-light-on-surface">
                  Search a Cricketer
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCell(null)}
                aria-label="Close player picker"
                className="w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container inline-flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="p-4 flex flex-col gap-3">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Type player name..."
                  autoComplete="off"
                  className="w-full min-h-[44px] rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="max-h-64 overflow-y-auto divide-y divide-light-outline-variant border border-light-outline-variant rounded">
                {search.trim().length < 2 ? (
                  <p className="p-4 text-center font-body text-body-md text-light-on-surface-variant">
                    Type at least 2 letters to search for a player.
                  </p>
                ) : filteredPlayers.length === 0 ? (
                  <p className="p-4 text-center font-body text-body-md text-light-on-surface-variant">
                    No matching player found.
                  </p>
                ) : (
                  filteredPlayers.map((player) => {
                    const alreadyUsed = usedPlayers.has(player.name);
                    return (
                      <button
                        key={player.name}
                        type="button"
                        disabled={alreadyUsed}
                        onClick={() => handleGuessPlayer(player)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between gap-2 hover:bg-light-surface-container-low disabled:opacity-45 transition-colors"
                      >
                        <span className="font-title text-title-md text-light-on-surface">
                          {player.name}
                        </span>
                        {alreadyUsed && (
                          <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                            Used
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
