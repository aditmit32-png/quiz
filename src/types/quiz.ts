export type ScreenView = 'welcome' | 'quiz' | 'score' | 'journey' | 'grid' | 'scorecard';

export type QuizMode = 'daily' | 'bonus' | 'practice';

export type QuestionInputType = 'mcq' | 'fib';

export type QuestionFormatCategory = 'mcq' | 'fib' | 'image' | 'whoami' | 'timeline';

export type QuestionEra = '2008-2013' | '2014-2019' | '2020-2026';

export type EraFilter = 'ALL' | QuestionEra;

export interface QuizQuestion {
  id: number;
  inputType: QuestionInputType;
  formatCategory: QuestionFormatCategory;
  era: QuestionEra;
  season: number;
  matchContext: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageKind?: 'portrait' | 'venue';
  difficulty: 'EASY' | 'STANDARD' | 'EXPERT';
  points: number;
  prompt: string;
  reviewTitle: string;
  options?: { key: 'A' | 'B' | 'C' | 'D'; label: string }[];
  correctOption?: 'A' | 'B' | 'C' | 'D';
  acceptedAnswers?: string[];
  correctDisplay: string;
  fibLabel?: string;
  explanation: string;
}

export interface AnswerRecord {
  questionId: number;
  userAnswer: string;
  isCorrect: boolean;
  timedOut: boolean;
  pointsEarned: number;
  timeSpentSeconds: number;
}

export interface PlayerSession {
  mode: 'guest' | 'email';
  email: string;
  displayName: string;
}

export interface SavedLeaderboardEntry {
  id: string;
  displayName: string;
  email: string;
  correctCount: number;
  answeredCount: number;
  totalQuestions: number;
  totalPoints: number;
  accuracyPercent: number;
  bestStreak: number;
  avgTimeSeconds: number;
  savedAt: string;
}
