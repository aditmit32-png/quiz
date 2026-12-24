import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildShuffledQuiz, QUIZ_TIME_SECONDS } from './data/questions';
import { PlayerSessionModal, SaveScoreModal, ScoreboardPreviewModal } from './components/Modals';
import { QuizScreen } from './components/QuizScreen';
import { ScoreScreen } from './components/ScoreScreen';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import type {
  AnswerRecord,
  PlayerSession,
  QuizQuestion,
  SavedLeaderboardEntry,
  ScreenView,
} from './types/quiz';
import {
  playCompleteSound,
  playCorrectSound,
  playSelectSound,
  playTickSound,
  playWrongSound,
} from './utils/audio';
import {
  loadLeaderboard,
  loadPlayerSession,
  loadSoundEnabled,
  saveLeaderboardEntry,
  savePlayerSession,
  saveSoundEnabled,
} from './utils/storage';

function evaluateAnswer(question: QuizQuestion, rawAnswer: string): boolean {
  if (question.inputType === 'mcq') {
    return rawAnswer.toUpperCase() === question.correctOption;
  }
  const normalized = rawAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return false;
  return (question.acceptedAnswers ?? []).some((accepted) => {
    const clean = accepted.toLowerCase();
    return normalized === clean || normalized.includes(clean);
  });
}

function computeBestStreak(deck: QuizQuestion[], answers: Record<number, AnswerRecord>): number {
  let max = 0;
  let running = 0;
  for (const q of deck) {
    const rec = answers[q.id];
    if (rec?.isCorrect) {
      running += 1;
      if (running > max) max = running;
    } else if (rec) {
      running = 0;
    }
  }
  return max;
}

function computeCurrentStreak(
  deck: QuizQuestion[],
  answers: Record<number, AnswerRecord>,
  currentIndex: number
): number {
  let running = 0;
  for (let i = currentIndex; i >= 0; i -= 1) {
    const rec = answers[deck[i].id];
    if (!rec) {
      if (i === currentIndex) continue;
      break;
    }
    if (rec.isCorrect) running += 1;
    else break;
  }
  return running;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenView>('welcome');
  const [player, setPlayer] = useState<PlayerSession>(() => loadPlayerSession());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [leaderboard, setLeaderboard] = useState<SavedLeaderboardEntry[]>(() => loadLeaderboard());

  const [deck, setDeck] = useState<QuizQuestion[]>(() => buildShuffledQuiz());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [secondsLeft, setSecondsLeft] = useState(QUIZ_TIME_SECONDS);
  const [runId, setRunId] = useState(() => String(Date.now()));
  const [savedRunId, setSavedRunId] = useState<string | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [saveScoreModalOpen, setSaveScoreModalOpen] = useState(false);

  const questionStartRef = useRef<number>(Date.now());
  const currentQuestion = deck[currentIndex];
  const isCurrentLocked = Boolean(answers[currentQuestion.id]);

  const { liveScore, correctCount, answeredCount } = useMemo(() => {
    const list = Object.values(answers);
    return {
      liveScore: list.reduce((sum, r) => sum + r.pointsEarned, 0),
      correctCount: list.filter((r) => r.isCorrect).length,
      answeredCount: list.length,
    };
  }, [answers]);

  const currentStreak = useMemo(
    () => computeCurrentStreak(deck, answers, currentIndex),
    [deck, answers, currentIndex]
  );

  const bestStreak = useMemo(() => computeBestStreak(deck, answers), [deck, answers]);

  const lockAnswer = useCallback(
    (question: QuizQuestion, rawAnswer: string, timedOut = false) => {
      setAnswers((prev) => {
        if (prev[question.id]) return prev;
        const isCorrect = !timedOut && evaluateAnswer(question, rawAnswer);
        const spent = Math.min(
          QUIZ_TIME_SECONDS,
          Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000))
        );
        const earned = isCorrect ? question.points : 0;

        if (isCorrect) playCorrectSound(soundEnabled);
        else playWrongSound(soundEnabled);

        return {
          ...prev,
          [question.id]: {
            questionId: question.id,
            userAnswer: timedOut ? '' : rawAnswer.trim(),
            isCorrect,
            timedOut,
            pointsEarned: earned,
            timeSpentSeconds: timedOut ? QUIZ_TIME_SECONDS : spent,
          },
        };
      });
    },
    [soundEnabled]
  );

  // Per-question countdown timer (pauses while modal is open or after answer is locked)
  useEffect(() => {
    if (screen !== 'quiz' || isCurrentLocked || authModalOpen || summaryModalOpen) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          lockAnswer(currentQuestion, '', true);
          return 0;
        }
        if (prev <= 6) {
          playTickSound(soundEnabled);
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, isCurrentLocked, currentQuestion, authModalOpen, summaryModalOpen, soundEnabled, lockAnswer]);

  // Auto-save finished runs when signed in with email
  useEffect(() => {
    if (screen === 'score' && player.mode === 'email' && savedRunId !== runId && answeredCount > 0) {
      const totalTime = Object.values(answers).reduce((s, r) => s + r.timeSpentSeconds, 0);
      const entry: SavedLeaderboardEntry = {
        id: runId,
        displayName: player.displayName,
        email: player.email,
        correctCount,
        answeredCount,
        totalQuestions: deck.length,
        totalPoints: liveScore,
        accuracyPercent: answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0,
        bestStreak,
        avgTimeSeconds: Number((totalTime / Math.max(1, answeredCount)).toFixed(1)),
        savedAt: new Date().toISOString(),
      };
      setLeaderboard(saveLeaderboardEntry(entry));
      setSavedRunId(runId);
    }
  }, [
    screen,
    player,
    savedRunId,
    runId,
    deck.length,
    answers,
    answeredCount,
    correctCount,
    liveScore,
    bestStreak,
  ]);

  function resetQuizRun() {
    setDeck(buildShuffledQuiz());
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(QUIZ_TIME_SECONDS);
    questionStartRef.current = Date.now();
    setRunId(String(Date.now()));
    setSavedRunId(null);
    setScreen('quiz');
  }

  function handleStartEmail(email: string, displayName: string) {
    const next: PlayerSession = { mode: 'email', email, displayName };
    setPlayer(next);
    savePlayerSession(next);
    playSelectSound(soundEnabled);
    resetQuizRun();
  }

  function handleStartGuest() {
    const next: PlayerSession = { mode: 'guest', email: '', displayName: 'Guest' };
    setPlayer(next);
    savePlayerSession(next);
    playSelectSound(soundEnabled);
    resetQuizRun();
  }

  function handleUpdateEmail(email: string, displayName: string) {
    const next: PlayerSession = { mode: 'email', email, displayName };
    setPlayer(next);
    savePlayerSession(next);
  }

  function handleContinueGuest() {
    const next: PlayerSession = { mode: 'guest', email: '', displayName: 'Guest' };
    setPlayer(next);
    savePlayerSession(next);
  }

  function handleToggleSound() {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      return next;
    });
  }

  function handleNextQuestion() {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSecondsLeft(QUIZ_TIME_SECONDS);
      questionStartRef.current = Date.now();
      return;
    }
    playCompleteSound(soundEnabled);
    setScreen('score');
  }

  function handleFinishEarly() {
    playCompleteSound(soundEnabled);
    setScreen('score');
  }

  function handleSaveScoreModalSubmit(email: string, displayName: string) {
    const next: PlayerSession = { mode: 'email', email, displayName };
    setPlayer(next);
    savePlayerSession(next);

    const totalTime = Object.values(answers).reduce((s, r) => s + r.timeSpentSeconds, 0);
    const entry: SavedLeaderboardEntry = {
      id: runId,
      displayName,
      email,
      correctCount,
      answeredCount,
      totalQuestions: deck.length,
      totalPoints: liveScore,
      accuracyPercent: answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0,
      bestStreak,
      avgTimeSeconds: Number((totalTime / Math.max(1, answeredCount)).toFixed(1)),
      savedAt: new Date().toISOString(),
    };
    setLeaderboard(saveLeaderboardEntry(entry));
    setSavedRunId(runId);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <TopBar
        screen={screen}
        questions={deck}
        currentIndex={currentIndex}
        answers={answers}
        secondsLeft={secondsLeft}
        maxSeconds={QUIZ_TIME_SECONDS}
        player={player}
        onLogoClick={() => setScreen('welcome')}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSaveScore={() => setSaveScoreModalOpen(true)}
      />

      {screen === 'welcome' && (
        <WelcomeScreen
          initialPlayer={player}
          savedRuns={leaderboard}
          onStartEmail={handleStartEmail}
          onStartGuest={handleStartGuest}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          questions={deck}
          currentIndex={currentIndex}
          answers={answers}
          liveScore={liveScore}
          currentStreak={currentStreak}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onLockAnswer={(q, ans) => lockAnswer(q, ans, false)}
          onNextQuestion={handleNextQuestion}
          onOpenSubmitConfirm={() => setSummaryModalOpen(true)}
        />
      )}

      {screen === 'score' && (
        <ScoreScreen
          questions={deck}
          answers={answers}
          leaderboard={leaderboard}
          bestStreak={bestStreak}
          isSavedCurrentRun={savedRunId === runId}
          onPlayAgain={resetQuizRun}
          onOpenSaveScore={() => setSaveScoreModalOpen(true)}
        />
      )}

      <PlayerSessionModal
        open={authModalOpen}
        player={player}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onClose={() => setAuthModalOpen(false)}
        onSaveEmail={handleUpdateEmail}
        onContinueGuest={handleContinueGuest}
        onReturnHome={() => setScreen('welcome')}
      />

      <ScoreboardPreviewModal
        open={summaryModalOpen}
        answeredCount={answeredCount}
        correctCount={correctCount}
        totalQuestions={deck.length}
        totalPoints={liveScore}
        onClose={() => setSummaryModalOpen(false)}
        onFinishEarly={handleFinishEarly}
      />

      <SaveScoreModal
        open={saveScoreModalOpen}
        correctCount={correctCount}
        totalQuestions={answeredCount > 0 ? answeredCount : deck.length}
        player={player}
        onClose={() => setSaveScoreModalOpen(false)}
        onSaveScore={handleSaveScoreModalSubmit}
      />
    </div>
  );
}
