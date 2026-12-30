import type { TeamId } from '../data/teamThemes';
import type { PlayerSession, SavedLeaderboardEntry } from '../types/quiz';

const SESSION_KEY = 'crease_crown_player_session';
const LEADERBOARD_KEY = 'crease_crown_leaderboard';
const SOUND_KEY = 'crease_crown_sound_enabled';
const TEAM_KEY = 'crease_crown_favorite_team';

const VALID_TEAMS: TeamId[] = ['CSK', 'MI', 'RCB', 'KKR', 'SRH', 'RR', 'DC', 'PBKS', 'GT', 'LSG'];

export function loadSelectedTeam(): TeamId | null {
  try {
    const raw = localStorage.getItem(TEAM_KEY);
    if (!raw) return null;
    return VALID_TEAMS.includes(raw as TeamId) ? (raw as TeamId) : null;
  } catch {
    return null;
  }
}

export function saveSelectedTeam(teamId: TeamId): void {
  try {
    localStorage.setItem(TEAM_KEY, teamId);
  } catch {
    // ignore storage quota errors
  }
}

export function loadPlayerSession(): PlayerSession {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return { mode: 'guest', email: '', displayName: 'Guest' };
    const parsed = JSON.parse(raw) as Partial<PlayerSession>;
    if (parsed.mode === 'email' && typeof parsed.email === 'string' && parsed.email.includes('@')) {
      return {
        mode: 'email',
        email: parsed.email,
        displayName: parsed.displayName?.trim() || parsed.email.split('@')[0],
      };
    }
    return { mode: 'guest', email: '', displayName: 'Guest' };
  } catch {
    return { mode: 'guest', email: '', displayName: 'Guest' };
  }
}

export function savePlayerSession(session: PlayerSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore storage quota errors
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    // ignore
  }
}

export function loadLeaderboard(): SavedLeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedLeaderboardEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .slice()
      .sort((a, b) => b.totalPoints - a.totalPoints || b.correctCount - a.correctCount);
  } catch {
    return [];
  }
}

export function saveLeaderboardEntry(entry: SavedLeaderboardEntry): SavedLeaderboardEntry[] {
  const existing = loadLeaderboard().filter((item) => item.id !== entry.id);
  const updated = [entry, ...existing]
    .sort((a, b) => b.totalPoints - a.totalPoints || b.correctCount - a.correctCount)
    .slice(0, 12);
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}
