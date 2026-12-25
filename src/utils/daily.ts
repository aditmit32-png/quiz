import type { AnswerRecord, QuizQuestion } from '../types/quiz';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000; // UTC+5:30 (India has no DST)
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Day #1 = December 24, 2026 (00:00 IST)
const EPOCH_IST_DAY_INDEX = Math.floor(Date.UTC(2026, 11, 24) / MS_PER_DAY);

const DAILY_STORAGE_KEY = 'crease_crown_daily_state_v1';
const BONUS_STORAGE_KEY = 'crease_crown_member_bonus_v1';

export interface DailyCompletionRecord {
  dateKey: string;
  dayNumber: number;
  questionIds: number[];
  answers: Record<number, AnswerRecord>;
  correctCount: number;
  totalQuestions: number;
  totalPoints: number;
  bestStreak: number;
  completedAt: string;
}

export interface DailyStreakState {
  currentStreak: number;
  bestStreak: number;
  lastCompletedDay: number | null;
  todayRecord: DailyCompletionRecord | null;
  history: Record<string, DailyCompletionRecord>;
}

/** Absolute day index aligned strictly to 12:00 AM IST (UTC+5:30). */
export function getAbsoluteISTDay(now: Date = new Date()): number {
  return Math.floor((now.getTime() + IST_OFFSET_MS) / MS_PER_DAY);
}

/** Human-facing Daily Quiz number (1-indexed starting 2026-12-24 IST). */
export function getISTDayNumber(now: Date = new Date()): number {
  return Math.max(1, getAbsoluteISTDay(now) - EPOCH_IST_DAY_INDEX + 1);
}

/** YYYY-MM-DD key strictly in IST. */
export function getISTDateKey(now: Date = new Date()): string {
  const shifted = new Date(now.getTime() + IST_OFFSET_MS);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Formatted display date in IST, e.g. "24 Dec 2026". */
export function getISTFormattedDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);
}

/** Time remaining until the next 12:00 AM IST reset. */
export function getNextISTMidnightCountdown(now: Date = new Date()): {
  hours: string;
  minutes: string;
  seconds: string;
  msRemaining: number;
} {
  const shiftedNowMs = now.getTime() + IST_OFFSET_MS;
  const nextMidnightShiftedMs = (Math.floor(shiftedNowMs / MS_PER_DAY) + 1) * MS_PER_DAY;
  const msRemaining = Math.max(0, nextMidnightShiftedMs - shiftedNowMs);
  const totalSec = Math.floor(msRemaining / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return {
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    msRemaining,
  };
}

export function loadDailyState(todayDateKey: string = getISTDateKey()): DailyStreakState {
  try {
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) {
      return {
        currentStreak: 0,
        bestStreak: 0,
        lastCompletedDay: null,
        todayRecord: null,
        history: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<DailyStreakState>;
    const history = parsed.history ?? {};
    const todayDay = getAbsoluteISTDay();
    const lastDay = typeof parsed.lastCompletedDay === 'number' ? parsed.lastCompletedDay : null;
    const streakAlive = lastDay !== null && todayDay - lastDay <= 1;

    return {
      currentStreak: streakAlive ? parsed.currentStreak ?? 0 : 0,
      bestStreak: parsed.bestStreak ?? 0,
      lastCompletedDay: lastDay,
      todayRecord: history[todayDateKey] ?? null,
      history,
    };
  } catch {
    return {
      currentStreak: 0,
      bestStreak: 0,
      lastCompletedDay: null,
      todayRecord: null,
      history: {},
    };
  }
}

export function saveDailyCompletion(
  record: DailyCompletionRecord,
  now: Date = new Date()
): DailyStreakState {
  const prev = loadDailyState(record.dateKey);
  const absDay = getAbsoluteISTDay(now);

  // Already recorded today — keep existing streak unchanged
  let nextStreak = prev.currentStreak;
  if (prev.lastCompletedDay === absDay) {
    nextStreak = Math.max(1, prev.currentStreak);
  } else if (prev.lastCompletedDay === absDay - 1) {
    nextStreak = prev.currentStreak + 1;
  } else {
    nextStreak = 1;
  }

  const nextBest = Math.max(prev.bestStreak, nextStreak);
  const nextHistory: Record<string, DailyCompletionRecord> = {
    ...prev.history,
    [record.dateKey]: record,
  };

  // Retain latest 60 days to keep localStorage tidy
  const keys = Object.keys(nextHistory).sort();
  while (keys.length > 60) {
    const oldest = keys.shift();
    if (oldest) delete nextHistory[oldest];
  }

  const nextState: DailyStreakState = {
    currentStreak: nextStreak,
    bestStreak: nextBest,
    lastCompletedDay: absDay,
    todayRecord: record,
    history: nextHistory,
  };

  try {
    localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage quota errors
  }

  return nextState;
}

export function loadBonusDailyRecord(
  todayDateKey: string = getISTDateKey()
): DailyCompletionRecord | null {
  try {
    const raw = localStorage.getItem(BONUS_STORAGE_KEY);
    if (!raw) return null;
    const history = JSON.parse(raw) as Record<string, DailyCompletionRecord>;
    return history[todayDateKey] ?? null;
  } catch {
    return null;
  }
}

export function saveBonusDailyRecord(record: DailyCompletionRecord): DailyCompletionRecord {
  try {
    const raw = localStorage.getItem(BONUS_STORAGE_KEY);
    const history = raw ? (JSON.parse(raw) as Record<string, DailyCompletionRecord>) : {};
    history[record.dateKey] = record;
    const keys = Object.keys(history).sort();
    while (keys.length > 60) {
      const oldest = keys.shift();
      if (oldest) delete history[oldest];
    }
    localStorage.setItem(BONUS_STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
  return record;
}

export function buildDailyShareText(
  dayNumber: number,
  questions: QuizQuestion[],
  answers: Record<number, AnswerRecord>,
  dailyStreak: number,
  roundLabel: string = `Daily IPL #${dayNumber}`
): string {
  const correct = questions.filter((q) => answers[q.id]?.isCorrect).length;
  const grid = questions
    .map((q) => {
      const rec = answers[q.id];
      if (!rec) return '⬜';
      return rec.isCorrect ? '🟩' : '🟥';
    })
    .join('');

  const streakLine =
    dailyStreak > 0 && roundLabel.startsWith('Daily')
      ? `Streak: ${dailyStreak} day${dailyStreak === 1 ? '' : 's'}`
      : '';
  return [
    `Crease & Crown · ${roundLabel}`,
    `Score: ${correct}/${questions.length}  ${grid}`,
    streakLine,
    typeof window !== 'undefined' ? window.location.origin : '',
  ]
    .filter(Boolean)
    .join('\n');
}
