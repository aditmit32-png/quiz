import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Image as ImageIcon,
  Send,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { AnswerRecord, QuizQuestion } from '../types/quiz';
import { ImageWithFallback } from './ImageWithFallback';

interface QuizScreenProps {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, AnswerRecord>;
  liveScore: number;
  currentStreak: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLockAnswer: (question: QuizQuestion, rawAnswer: string) => void;
  onNextQuestion: () => void;
  onOpenSubmitConfirm: () => void;
}

export function QuizScreen({
  questions,
  currentIndex,
  answers,
  liveScore,
  currentStreak,
  soundEnabled,
  onToggleSound,
  onLockAnswer,
  onNextQuestion,
  onOpenSubmitConfirm,
}: QuizScreenProps) {
  const question = questions[currentIndex];
  const existingRecord = answers[question.id];
  const isLocked = Boolean(existingRecord);
  const hasImage = Boolean(question.image);

  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [fibValue, setFibValue] = useState('');
  const [validationError, setValidationError] = useState('');
  const fibInputRef = useRef<HTMLInputElement>(null);

  // Reset local input state whenever moving to a new question
  useEffect(() => {
    setSelectedOption(null);
    setFibValue('');
    setValidationError('');
    if (!answers[question.id] && question.inputType === 'fib') {
      const id = window.setTimeout(() => fibInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [question.id, question.inputType, answers]);

  // Keyboard shortcuts: A-D / 1-4 for MCQ, Enter to lock or advance
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') {
        if (e.key === 'Enter' && question.inputType === 'fib') {
          e.preventDefault();
          if (isLocked) {
            onNextQuestion();
          } else {
            const val = fibValue.trim();
            if (!val) {
              setValidationError('Type an answer before locking it in.');
              return;
            }
            setValidationError('');
            onLockAnswer(question, val);
          }
        }
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (isLocked) {
          onNextQuestion();
        } else if (question.inputType === 'mcq' && selectedOption) {
          onLockAnswer(question, selectedOption);
        }
        return;
      }

      if (!isLocked && question.inputType === 'mcq') {
        const keyMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          a: 'A',
          b: 'B',
          c: 'C',
          d: 'D',
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
        };
        const mapped = keyMap[e.key.toLowerCase()];
        if (mapped) {
          setSelectedOption(mapped);
          setValidationError('');
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question, isLocked, selectedOption, fibValue, onLockAnswer, onNextQuestion]);

  function handlePrimaryAction() {
    if (isLocked) {
      onNextQuestion();
      return;
    }

    if (question.inputType === 'mcq') {
      if (!selectedOption) {
        setValidationError('Select an option to lock in your answer.');
        return;
      }
      setValidationError('');
      onLockAnswer(question, selectedOption);
    } else {
      const trimmed = fibValue.trim();
      if (!trimmed) {
        setValidationError('Enter your answer before locking it in.');
        fibInputRef.current?.focus();
        return;
      }
      setValidationError('');
      onLockAnswer(question, trimmed);
    }
  }

  const isLastQuestion = currentIndex === questions.length - 1;
  const difficultyBadgeClass =
    question.difficulty === 'EXPERT'
      ? 'bg-light-error-container text-light-on-error-container'
      : question.difficulty === 'STANDARD'
        ? 'bg-warning-container text-on-warning-container'
        : 'bg-success-container text-on-success-container';

  const currentFormatLabel =
    question.formatCategory === 'image'
      ? 'Image-Based'
      : question.formatCategory === 'whoami'
        ? 'Who Am I? Riddle'
        : question.formatCategory === 'timeline'
          ? 'Timeline Duel'
          : question.formatCategory === 'fib'
            ? 'Recall Challenge'
            : 'Multiple Choice';

  const canLock =
    question.inputType === 'mcq' ? Boolean(selectedOption) : Boolean(fibValue.trim());

  const questionCard = (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
      <header className="px-4 sm:px-gutter-lg py-4 sm:py-gutter-md border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-mono-sm px-2 py-0.5 rounded tabular-nums whitespace-nowrap ${difficultyBadgeClass}`}
            >
              {question.difficulty} · {question.points} PTS
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              {currentFormatLabel}
            </span>
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
            {question.matchContext}
          </span>
        </div>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface text-balance leading-snug">
          {question.prompt}
        </h1>
      </header>

      <div className="p-4 sm:p-gutter-lg flex flex-col gap-3 sm:gap-gutter-sm">
        {/* MCQ Options */}
        {question.inputType === 'mcq' && question.options && (
          <div className="flex flex-col gap-2.5 sm:gap-gutter-sm">
            {question.options.map((opt) => {
              const isCorrectOpt = opt.key === question.correctOption;
              const isPicked = existingRecord
                ? existingRecord.userAnswer === opt.key
                : selectedOption === opt.key;

              let cardClass =
                'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low';
              let keyClass = 'bg-light-surface-container text-light-on-surface';

              if (isLocked) {
                if (isCorrectOpt) {
                  cardClass = 'bg-success-container border-2 border-success animate-correct-pop';
                  keyClass = 'bg-success text-on-success';
                } else if (isPicked && !isCorrectOpt) {
                  cardClass = 'bg-light-error-container border-2 border-light-error animate-wrong-shake';
                  keyClass = 'bg-light-error text-light-on-error';
                } else {
                  cardClass =
                    'bg-light-surface-container-lowest border border-light-outline-variant opacity-65';
                }
              } else if (isPicked) {
                cardClass = 'bg-light-surface-container-low border-2 border-light-primary';
                keyClass = 'bg-light-primary text-light-on-primary';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={isLocked}
                  onClick={() => {
                    if (isLocked) return;
                    setSelectedOption(opt.key);
                    setValidationError('');
                  }}
                  className={`w-full min-h-[48px] text-left rounded p-3 sm:p-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary flex items-center justify-between gap-2 ${cardClass}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-mono-md w-7 h-7 rounded flex items-center justify-center shrink-0 ${keyClass}`}
                    >
                      {opt.key}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {opt.label}
                    </span>
                  </div>
                  {isLocked && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                  )}
                  {isLocked && isPicked && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-light-error shrink-0" aria-hidden="true" />
                  )}
                  {!isLocked && isPicked && (
                    <CheckCircle2
                      className="w-5 h-5 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill-in-the-Blank Input (no example names) */}
        {question.inputType === 'fib' && (
          <div className="flex flex-col gap-2">
            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-lg text-light-on-surface">
                {question.fibLabel || 'Your Answer'}
              </span>
              <input
                ref={fibInputRef}
                type="text"
                disabled={isLocked}
                value={isLocked ? existingRecord.userAnswer : fibValue}
                onChange={(e) => {
                  setFibValue(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Type your answer"
                autoComplete="off"
                aria-describedby="fib-note"
                className="w-full min-h-[48px] rounded bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant"
              />
              <span id="fib-note" className="font-body text-body-md text-light-on-surface-variant">
                Case-insensitive. Full name or surname accepted.
              </span>
            </label>
          </div>
        )}

        {/* Validation Prompt */}
        {validationError && !isLocked && (
          <p role="alert" className="font-body text-body-md text-light-error">
            {validationError}
          </p>
        )}

        {/* Feedback Banner (after locking) */}
        {isLocked && existingRecord && (
          <div
            role="status"
            className={`p-3.5 rounded border ${
              existingRecord.isCorrect
                ? 'border-success bg-success-container text-on-success-container animate-correct-pop'
                : 'border-light-error bg-light-error-container text-light-on-error-container animate-wrong-shake'
            }`}
          >
            <p className="font-title text-title-md flex items-center gap-1.5">
              {existingRecord.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Correct! +{existingRecord.pointsEarned} PTS</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {existingRecord.timedOut
                      ? `Time expired — Answer: ${question.correctDisplay}`
                      : `Missed — Answer: ${question.correctDisplay}`}
                  </span>
                </>
              )}
            </p>
            <p className="font-body text-body-md mt-1">{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <footer className="px-4 sm:px-gutter-lg py-3 sm:py-gutter-md bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-2">
        <button
          type="button"
          disabled={!isLocked && !canLock}
          onClick={handlePrimaryAction}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg border border-light-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:hover:bg-light-primary whitespace-nowrap"
        >
          <span>
            {isLocked
              ? isLastQuestion
                ? 'View Final Score'
                : 'Next Question'
              : 'Lock Answer'}
          </span>
        </button>
        {question.inputType === 'mcq' && (
          <span className="hidden sm:block text-center font-mono text-mono-sm text-light-on-surface-variant">
            {isLocked ? 'Press Enter to continue' : 'Shortcut: Keys A–D · Enter to lock'}
          </span>
        )}
      </footer>
    </article>
  );

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-page-margin py-4 sm:py-gutter-lg flex flex-col gap-4 sm:gap-gutter-lg animate-panel-enter">
      {/* Compact Mobile Question Counter Strip */}
      <div className="flex md:hidden items-center justify-between text-mono-sm font-mono text-light-on-surface-variant">
        <span>
          QUESTION{' '}
          <strong className="text-light-primary tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {questions.length}
          </strong>
        </span>
        <span className="tabular-nums text-light-on-surface">
          {liveScore.toLocaleString()} PTS · {currentStreak} STREAK
        </span>
      </div>

      {/* Round Mode, Live Match Stats & Direct Submit Quiz Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-gutter-md">
        <div className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
          <span className="text-light-primary font-bold">
            QUESTION {String(currentIndex + 1).padStart(2, '0')} OF {questions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>Season {question.season}</span>
        </div>

        <div className="hidden md:flex items-center gap-gutter-md">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-label text-label-sm text-light-on-surface-variant">SCORE</span>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {liveScore.toLocaleString()} PTS
            </span>
          </div>
          <span className="text-light-outline-variant" aria-hidden="true">
            |
          </span>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <Flame
              className={`w-4 h-4 text-warning ${currentStreak >= 2 ? 'animate-streak-pulse' : ''}`}
              aria-hidden="true"
            />
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {currentStreak >= 3 ? `${currentStreak} ON FIRE` : `${currentStreak} STREAK`}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="w-8 h-8 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary hover:border-light-primary flex items-center justify-center transition-colors duration-150"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenSubmitConfirm}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-secondary font-label text-label-sm border border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Submit Quiz</span>
          </button>
        </div>
      </div>

      {/* Conditional Layout: 2-column when the question has a relevant image; focused centered card for text-only */}
      {hasImage && question.image ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-gutter-lg items-start">
          {/* Left Column (5 cols): Question-Specific Photograph */}
          <section className="lg:col-span-5">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <div className="relative bg-light-surface-container-high">
                <ImageWithFallback
                  src={question.image}
                  alt={question.imageAlt ?? question.reviewTitle}
                  className={`w-full block ${
                    question.imageKind === 'portrait'
                      ? 'h-72 sm:h-96 object-cover object-top'
                      : 'h-56 sm:h-80 object-cover object-center'
                  }`}
                  fallbackLabel={question.reviewTitle}
                />
              </div>
              <div className="px-4 py-3 bg-light-inverse-surface text-light-inverse-on-surface flex items-center justify-between gap-2">
                <span className="font-body text-body-md truncate">{question.imageCaption}</span>
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm opacity-80 whitespace-nowrap shrink-0">
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{question.imageKind === 'portrait' ? 'PLAYER' : 'VENUE'}</span>
                </span>
              </div>
            </article>
          </section>

          {/* Right Column (7 cols): Prompt & Answer Card */}
          <section className="lg:col-span-7">{questionCard}</section>
        </div>
      ) : (
        <div className="w-full max-w-3xl mx-auto">{questionCard}</div>
      )}

      {/* Compact Mobile Controls: Sound Toggle + Direct Submit Quiz */}
      <div className="flex md:hidden items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-1.5 text-label-sm font-label text-light-on-surface-variant"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>
        <button
          type="button"
          onClick={onOpenSubmitConfirm}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-secondary font-label text-label-sm border border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Submit Quiz</span>
        </button>
      </div>
    </main>
  );
}
