import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildDailyQuiz,
  buildMemberBonusQuiz,
  buildPracticeQuiz,
  PRACTICE_QUESTION_COUNT,
  QUIZ_TIME_SECONDS,
} from './data/questions';
import { applyTeamTheme, DEFAULT_TEAM_ID, type TeamId } from './data/teamThemes';
import { IPLGridScreen } from './components/IPLGridScreen';
import { PlayerSessionModal, ScoreboardPreviewModal } from './components/Modals';
import { MysteryScorecardScreen } from './components/MysteryScorecardScreen';
import { PlayerJourneyScreen } from './components/PlayerJourneyScreen';
import { QuizScreen } from './components/QuizScreen';
import { ScoreScreen } from './components/ScoreScreen';
import { TeamPickerModal } from './components/TeamPickerModal';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import type {
  AnswerRecord,
  EraFilter,
  PlayerSession,
  QuizMode,
  QuizQuestion,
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
  getISTDateKey,
  getISTDayNumber,
  loadBonusDailyRecord,
  loadDailyState,
  saveBonusDailyRecord,
  saveDailyCompletion,
  type DailyCompletionRecord,
  type DailyStreakState,
} from './utils/daily';
import {
  loadPlayerSession,
  loadSelectedTeam,
  loadSoundEnabled,
  savePlayerSession,
  saveSelectedTeam,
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
  const [dateKey, setDateKey] = useState<string>(() => getISTDateKey());
  const [dayNumber, setDayNumber] = useState<number>(() => getISTDayNumber());
  const [dailyState, setDailyState] = useState<DailyStreakState>(() => loadDailyState(getISTDateKey()));
  const [bonusRecord, setBonusRecord] = useState<DailyCompletionRecord | null>(() =>
    loadBonusDailyRecord(getISTDateKey())
  );

  const [screen, setScreen] = useState<ScreenView>('welcome');
  const [quizMode, setQuizMode] = useState<QuizMode>('daily');
  const [practiceEra, setPracticeEra] = useState<EraFilter>('ALL');

  const [player, setPlayer] = useState<PlayerSession>(() => loadPlayerSession());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());

  const dailyDeck = useMemo(() => buildDailyQuiz(dayNumber), [dayNumber]);
  const bonusDeck = useMemo(() => buildMemberBonusQuiz(dayNumber), [dayNumber]);

  const [deck, setDeck] = useState<QuizQuestion[]>(() => buildDailyQuiz(getISTDayNumber()));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [secondsLeft, setSecondsLeft] = useState(QUIZ_TIME_SECONDS);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  const [selectedTeam, setSelectedTeam] = useState<TeamId>(
    () => loadSelectedTeam() ?? DEFAULT_TEAM_ID
  );
  const [isFirstVisitTeamPick, setIsFirstVisitTeamPick] = useState<boolean>(
    () => loadSelectedTeam() === null
  );
  const [teamPickerOpen, setTeamPickerOpen] = useState<boolean>(
    () => loadSelectedTeam() === null
  );

  // Sync CSS theme variables across the entire app whenever the favorite team changes
  useEffect(() => {
    applyTeamTheme(selectedTeam);
  }, [selectedTeam]);

  const questionStartRef = useRef<number>(Date.now());
  const currentQuestion = deck[currentIndex];
  const isCurrentLocked = Boolean(currentQuestion && answers[currentQuestion.id]);

  // Auto-refresh cleanly if the user keeps the tab open across 12:00 AM IST
  useEffect(() => {
    const id = window.setInterval(() => {
      const liveDateKey = getISTDateKey();
      if (liveDateKey !== dateKey) {
        const liveDayNumber = getISTDayNumber();
        setDateKey(liveDateKey);
        setDayNumber(liveDayNumber);
        setDailyState(loadDailyState(liveDateKey));
        setBonusRecord(loadBonusDailyRecord(liveDateKey));
        setDeck(buildDailyQuiz(liveDayNumber));
        setQuizMode('daily');
        setAnswers({});
        setCurrentIndex(0);
        setSecondsLeft(QUIZ_TIME_SECONDS);
        setScreen('welcome');
      }
    }, 15000);
    return () => window.clearInterval(id);
  }, [dateKey]);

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

  const bestQuestionStreak = useMemo(() => computeBestStreak(deck, answers), [deck, answers]);

  const finalizeRun = useCallback(
    (finalAnswers: Record<number, AnswerRecord>) => {
      const earned = deck.reduce((sum, q) => sum + (finalAnswers[q.id]?.pointsEarned ?? 0), 0);
      const correct = deck.filter((q) => finalAnswers[q.id]?.isCorrect).length;
      const record: DailyCompletionRecord = {
        dateKey,
        dayNumber,
        questionIds: deck.map((q) => q.id),
        answers: finalAnswers,
        correctCount: correct,
        totalQuestions: deck.length,
        totalPoints: earned,
        bestStreak: computeBestStreak(deck, finalAnswers),
        completedAt: new Date().toISOString(),
      };

      if (quizMode === 'daily') {
        setDailyState(saveDailyCompletion(record));
      } else if (quizMode === 'bonus') {
        setBonusRecord(saveBonusDailyRecord(record));
      }

      playCompleteSound(soundEnabled);
      setScreen('score');
    },
    [deck, dateKey, dayNumber, quizMode, soundEnabled]
  );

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

  // Per-question countdown timer (pauses while modal is open or after locking)
  useEffect(() => {
    if (
      screen !== 'quiz' ||
      isCurrentLocked ||
      authModalOpen ||
      submitModalOpen ||
      teamPickerOpen ||
      !currentQuestion
    ) {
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
  }, [
    screen,
    isCurrentLocked,
    currentQuestion,
    authModalOpen,
    submitModalOpen,
    teamPickerOpen,
    soundEnabled,
    lockAnswer,
  ]);

  function handleStartDaily() {
    setQuizMode('daily');
    setDeck(dailyDeck);
    if (dailyState.todayRecord) {
      setAnswers(dailyState.todayRecord.answers);
      setScreen('score');
      return;
    }
    playSelectSound(soundEnabled);
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(QUIZ_TIME_SECONDS);
    questionStartRef.current = Date.now();
    setScreen('quiz');
  }

  function handleViewTodayResults() {
    if (!dailyState.todayRecord) return;
    setQuizMode('daily');
    setDeck(dailyDeck);
    setAnswers(dailyState.todayRecord.answers);
    setScreen('score');
  }

  function handleStartBonus() {
    if (player.mode !== 'email') {
      setAuthModalOpen(true);
      return;
    }
    setQuizMode('bonus');
    setDeck(bonusDeck);
    if (bonusRecord) {
      setAnswers(bonusRecord.answers);
      setScreen('score');
      return;
    }
    playSelectSound(soundEnabled);
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(QUIZ_TIME_SECONDS);
    questionStartRef.current = Date.now();
    setScreen('quiz');
  }

  function handleViewBonusResults() {
    if (!bonusRecord) return;
    setQuizMode('bonus');
    setDeck(bonusDeck);
    setAnswers(bonusRecord.answers);
    setScreen('score');
  }

  function handleStartPractice(era: EraFilter) {
    if (player.mode !== 'email') {
      setAuthModalOpen(true);
      return;
    }
    playSelectSound(soundEnabled);
    setPracticeEra(era);
    setQuizMode('practice');
    setDeck(buildPracticeQuiz(era, PRACTICE_QUESTION_COUNT));
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(QUIZ_TIME_SECONDS);
    questionStartRef.current = Date.now();
    setScreen('quiz');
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
    if (quizMode !== 'daily') {
      setQuizMode('daily');
      setDeck(dailyDeck);
      setAnswers({});
      setCurrentIndex(0);
      setScreen('welcome');
    }
  }

  function handleToggleSound() {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      return next;
    });
  }

  function handleSelectTeam(teamId: TeamId) {
    setSelectedTeam(teamId);
    saveSelectedTeam(teamId);
  }

  function handleCloseTeamPicker() {
    saveSelectedTeam(selectedTeam);
    setIsFirstVisitTeamPick(false);
    setTeamPickerOpen(false);
  }

  function handleNextQuestion() {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSecondsLeft(QUIZ_TIME_SECONDS);
      questionStartRef.current = Date.now();
      return;
    }
    finalizeRun(answers);
  }

  function handleFinishEarly() {
    finalizeRun(answers);
  }

  const scoreAnswers =
    quizMode === 'daily'
      ? dailyState.todayRecord?.answers ?? answers
      : quizMode === 'bonus'
        ? bonusRecord?.answers ?? answers
        : answers;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <TopBar
        screen={screen}
        quizMode={quizMode}
        dayNumber={dayNumber}
        questions={deck}
        currentIndex={currentIndex}
        answers={answers}
        secondsLeft={secondsLeft}
        maxSeconds={QUIZ_TIME_SECONDS}
        player={player}
        selectedTeam={selectedTeam}
        onLogoClick={() => setScreen('welcome')}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenTeamPicker={() => setTeamPickerOpen(true)}
      />

      {screen === 'welcome' && (
        <WelcomeScreen
          dayNumber={dayNumber}
          dailyQuestions={dailyDeck}
          bonusQuestions={bonusDeck}
          dailyStreak={dailyState.currentStreak}
          bestDailyStreak={dailyState.bestStreak}
          todayRecord={dailyState.todayRecord}
          todayBonusRecord={bonusRecord}
          player={player}
          onStartDaily={handleStartDaily}
          onViewTodayResults={handleViewTodayResults}
          onStartBonus={handleStartBonus}
          onViewBonusResults={handleViewBonusResults}
          onStartPractice={handleStartPractice}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenJourney={() => {
            playSelectSound(soundEnabled);
            setScreen('journey');
          }}
          onOpenGrid={() => {
            playSelectSound(soundEnabled);
            setScreen('grid');
          }}
          onOpenScorecard={() => {
            playSelectSound(soundEnabled);
            setScreen('scorecard');
          }}
        />
      )}

      {screen === 'quiz' && currentQuestion && (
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
          onOpenSubmitConfirm={() => setSubmitModalOpen(true)}
        />
      )}

      {screen === 'score' && (
        <ScoreScreen
          quizMode={quizMode}
          dayNumber={dayNumber}
          questions={deck}
          answers={scoreAnswers}
          dailyStreak={dailyState.currentStreak || (bestQuestionStreak > 0 ? 1 : 0)}
          onGoHome={() => setScreen('welcome')}
          onPlayPracticeAgain={() => handleStartPractice(practiceEra)}
        />
      )}

      {screen === 'journey' && (
        <PlayerJourneyScreen
          soundEnabled={soundEnabled}
          onGoHome={() => setScreen('welcome')}
        />
      )}

      {screen === 'grid' && (
        <IPLGridScreen
          soundEnabled={soundEnabled}
          onGoHome={() => setScreen('welcome')}
        />
      )}

      {screen === 'scorecard' && (
        <MysteryScorecardScreen
          soundEnabled={soundEnabled}
          onGoHome={() => setScreen('welcome')}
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
        open={submitModalOpen}
        answeredCount={answeredCount}
        correctCount={correctCount}
        totalQuestions={deck.length}
        totalPoints={liveScore}
        onClose={() => setSubmitModalOpen(false)}
        onFinishEarly={handleFinishEarly}
      />

      <TeamPickerModal
        open={teamPickerOpen}
        selectedTeam={selectedTeam}
        isFirstVisit={isFirstVisitTeamPick}
        onSelectTeam={handleSelectTeam}
        onClose={handleCloseTeamPicker}
      />
    </div>
  );
}
