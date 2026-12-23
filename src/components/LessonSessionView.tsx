import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Heart,
  RotateCcw,
  X
} from 'lucide-react';
import { Course, Exercise, Lesson, Unit } from '../types/curriculum';
import { InteractiveLab } from './InteractiveLabs';

export interface ActiveSession {
  mode: 'lesson' | 'review';
  course: Course;
  unit?: Unit;
  lesson?: Lesson;
  items: Array<{
    courseId: string;
    unitId: string;
    lessonId: string;
    exercise: Exercise;
  }>;
}

interface LessonSessionViewProps {
  session: ActiveSession;
  hearts: number;
  maxHearts: number;
  onLoseHeart: () => void;
  onRefillHearts: () => void;
  onRecordMistake: (item: {
    courseId: string;
    unitId: string;
    lessonId: string;
    exerciseId: string;
  }) => void;
  onResolveMistake: (lessonId: string, exerciseId: string) => void;
  onCompleteLesson: (lessonId: string, xpEarned: number, accuracy: number) => void;
  onCompleteReview: (xpEarned: number) => void;
  onExit: () => void;
}

export function LessonSessionView({
  session,
  hearts,
  maxHearts,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onResolveMistake,
  onCompleteLesson,
  onCompleteReview,
  onExit
}: LessonSessionViewProps) {
  const isLessonMode = session.mode === 'lesson';
  const [showBriefFirst, setShowBriefFirst] = useState<boolean>(isLessonMode);
  const [showBriefDrawer, setShowBriefDrawer] = useState<boolean>(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [checkedState, setCheckedState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [isFinished, setIsFinished] = useState(false);

  // Per-exercise interactive state
  const [selectedMcIndex, setSelectedMcIndex] = useState<number | null>(null);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [selectedBlank, setSelectedBlank] = useState<string | null>(null);
  const [labValid, setLabValid] = useState<boolean>(false);

  // Matching state
  const [matchLeftActive, setMatchLeftActive] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchWrongFlash, setMatchWrongFlash] = useState<string | null>(null);

  const activeItem = session.items[currentIdx];
  const exercise = activeItem?.exercise;

  const shuffledTokens = useMemo(() => {
    if (!exercise || exercise.type !== 'token-builder') return [];
    const copy = [...exercise.tokens];
    // Deterministic-friendly shuffle seeded slightly differently from correct order
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + currentIdx + 3) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.every((t, idx) => t === exercise.correctSequence[idx]) && copy.length > 1) {
      [copy[0], copy[copy.length - 1]] = [copy[copy.length - 1], copy[0]];
    }
    return copy;
  }, [exercise, currentIdx]);

  const shuffledRightPairs = useMemo(() => {
    if (!exercise || exercise.type !== 'matching') return [];
    const copy = [...exercise.pairs];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + currentIdx + 1) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [exercise, currentIdx]);

  const resetPerQuestionState = () => {
    setCheckedState('idle');
    setSelectedMcIndex(null);
    setSelectedTokens([]);
    setSelectedBlank(null);
    setLabValid(false);
    setMatchLeftActive(null);
    setMatchedIds([]);
    setMatchWrongFlash(null);
  };

  const canCheck = (): boolean => {
    if (!exercise || checkedState !== 'idle') return false;
    switch (exercise.type) {
      case 'multiple-choice':
        return selectedMcIndex !== null;
      case 'token-builder':
        return selectedTokens.length > 0;
      case 'fill-blank':
        return selectedBlank !== null;
      case 'matching':
        return matchedIds.length === exercise.pairs.length;
      case 'interactive-lab':
        return true;
    }
  };

  const handleCheck = () => {
    if (!exercise || checkedState !== 'idle') return;
    let isCorrect = false;

    if (exercise.type === 'multiple-choice') {
      isCorrect = selectedMcIndex === exercise.correctIndex;
    } else if (exercise.type === 'token-builder') {
      isCorrect =
        selectedTokens.length === exercise.correctSequence.length &&
        selectedTokens.every((t, idx) => t === exercise.correctSequence[idx]);
    } else if (exercise.type === 'fill-blank') {
      isCorrect = selectedBlank === exercise.correctChoice;
    } else if (exercise.type === 'matching') {
      isCorrect = matchedIds.length === exercise.pairs.length;
    } else if (exercise.type === 'interactive-lab') {
      isCorrect = labValid;
    }

    if (isCorrect) {
      setCheckedState('correct');
      setCorrectCount((prev) => prev + 1);
      if (session.mode === 'review') {
        onResolveMistake(activeItem.lessonId, exercise.id);
      }
    } else {
      setCheckedState('wrong');
      if (isLessonMode) {
        onLoseHeart();
        onRecordMistake({
          courseId: activeItem.courseId,
          unitId: activeItem.unitId,
          lessonId: activeItem.lessonId,
          exerciseId: exercise.id
        });
      }
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= session.items.length) {
      const accuracy = Math.round((correctCount / session.items.length) * 100);
      if (isLessonMode && session.lesson) {
        const earned = session.lesson.xpReward;
        onCompleteLesson(session.lesson.id, earned, accuracy);
      } else {
        onCompleteReview(15);
      }
      setIsFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      resetPerQuestionState();
    }
  };

  const handlePairRightClick = (rightId: string) => {
    if (!matchLeftActive || checkedState !== 'idle') return;
    if (matchLeftActive === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setMatchLeftActive(null);
      setMatchWrongFlash(null);
    } else {
      setMatchWrongFlash(rightId);
      setMatchLeftActive(null);
      setTimeout(() => setMatchWrongFlash(null), 500);
    }
  };

  // Out of hearts screen (only in lesson mode)
  if (isLessonMode && hearts === 0 && !isFinished && !showBriefFirst) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
          <Heart className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
          <h2 className="font-display mt-4 text-2xl font-bold text-slate-900">
            T’has quedat sense vides d’examen
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Pots consultar la fitxa de càtedra per repassar la teoria i restaurar les 5 vides per continuar aquesta lliçó.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                onRefillHearts();
                setShowBriefDrawer(true);
              }}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Recuperar vides i obrir fitxa
            </button>
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Tornar a la ruta
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Academic Briefing screen before starting exercises
  if (showBriefFirst && session.lesson) {
    const { brief } = session.lesson;
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-700">
              {session.course.code} · Lliçó {session.lesson.number}
            </span>
            <span aria-hidden="true"> · </span>
            <span>Fitxa de càtedra</span>
          </div>
          <button
            type="button"
            onClick={onExit}
            aria-label="Tancar lliçó"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {session.lesson.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            {brief.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {brief.keyConcepts.map((kc, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <h2 className="text-sm font-bold text-slate-900">{kc.term}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {kc.definition}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-900 p-4 text-white">
            <span className="text-xs font-medium text-slate-300">
              {brief.formulaOrExample.label}
            </span>
            <pre
              className={`mt-1.5 whitespace-pre-wrap text-sm leading-relaxed ${
                brief.formulaOrExample.isCode ? 'font-mono text-sky-200' : 'font-sans text-white'
              }`}
            >
              {brief.formulaOrExample.content}
            </pre>
          </div>

          {brief.commonPitfall && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
              <span className="font-semibold">Criteri d’excel·lència i error freqüent: </span>
              <span>{brief.commonPitfall}</span>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <span className="text-xs text-slate-500 tabular-nums">
              {session.items.length} exercicis pràctics · +{session.lesson.xpReward} XP
            </span>
            <button
              type="button"
              onClick={() => setShowBriefFirst(false)}
              className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
            >
              Començar pràctica
            </button>
          </div>
        </article>
      </div>
    );
  }

  // Lesson completion summary
  if (isFinished) {
    const accuracy = Math.round((correctCount / session.items.length) * 100);
    const earnedXp = isLessonMode && session.lesson ? session.lesson.xpReward : 15;
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
          <h2 className="font-display mt-4 text-2xl font-bold text-slate-900">
            {isLessonMode ? 'Lliçó completada!' : 'Sessió de repàs completada!'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {isLessonMode && session.lesson
              ? `${session.course.code} · ${session.lesson.number} ${session.lesson.title}`
              : 'Has consolidat els conceptes pendents i restaurat les vides.'}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div>
              <dt className="text-xs text-slate-500">Experiència obtinguda</dt>
              <dd className="font-mono mt-1 text-2xl font-bold text-blue-700 tabular-nums">
                +{earnedXp} XP
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Precisió</dt>
              <dd className="font-mono mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {accuracy}%
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onExit}
            className="mt-6 w-full rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Continuar
          </button>
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  const progressPct = Math.round(((currentIdx + (checkedState !== 'idle' ? 1 : 0)) / session.items.length) * 100);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-between px-4 py-6 sm:px-6">
      {/* Top session progress bar */}
      <div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onExit}
            aria-label="Sortir de la sessió"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/60 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {isLessonMode && session.lesson && (
            <button
              type="button"
              onClick={() => setShowBriefDrawer((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
              <span>{showBriefDrawer ? 'Amagar fitxa' : 'Fitxa'}</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-slate-800 tabular-nums shrink-0">
            <Heart className="h-4 w-4 fill-rose-600 text-rose-600" aria-hidden="true" />
            <span>
              {hearts}/{maxHearts}
            </span>
          </div>
        </div>

        {/* Collapsible reference brief drawer */}
        {showBriefDrawer && session.lesson && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">
              Resum: {session.lesson.title}
            </p>
            <p className="mt-1 leading-relaxed text-slate-600">
              {session.lesson.brief.summary}
            </p>
            <p className="mt-2 rounded bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-slate-800">
              {session.lesson.brief.formulaOrExample.label}:{' '}
              {session.lesson.brief.formulaOrExample.content}
            </p>
          </div>
        )}

        {/* Active Exercise Area */}
        <div className="mt-8">
          <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
            Exercici {currentIdx + 1} de {session.items.length}
          </p>
          <h2 className="font-display mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
            {exercise.prompt}
          </h2>

          {/* Type 1: Multiple Choice */}
          {exercise.type === 'multiple-choice' && (
            <div className="mt-6 space-y-3">
              {exercise.options.map((opt, idx) => {
                const isSelected = selectedMcIndex === idx;
                const showCorrect = checkedState !== 'idle' && idx === exercise.correctIndex;
                const showWrong = checkedState === 'wrong' && isSelected;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={checkedState !== 'idle'}
                    onClick={() => setSelectedMcIndex(idx)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors ${
                      showCorrect
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : showWrong
                          ? 'border-rose-600 bg-rose-50 text-rose-950'
                          : isSelected
                            ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${
                        isSelected
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Type 2: Token Builder */}
          {exercise.type === 'token-builder' && (
            <div className="mt-6 space-y-5">
              <p className="text-sm text-slate-600">{exercise.instruction}</p>

              {/* Answer tray */}
              <div className="min-h-20 rounded-xl border border-dashed border-slate-300 bg-white p-4">
                {selectedTokens.length === 0 ? (
                  <span className="text-sm text-slate-400">
                    Toca els blocs inferiors en ordre per construir la resposta...
                  </span>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedTokens.map((tok, idx) => (
                      <button
                        key={`${tok}-${idx}`}
                        type="button"
                        disabled={checkedState !== 'idle'}
                        onClick={() =>
                          setSelectedTokens((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-900 hover:bg-blue-100"
                      >
                        {tok}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Available pool */}
              <div className="flex flex-wrap gap-2">
                {shuffledTokens.map((tok, idx) => {
                  const usedCount = selectedTokens.filter((t) => t === tok).length;
                  const totalCount = shuffledTokens.filter((t) => t === tok).length;
                  const isUsed = usedCount >= totalCount;
                  return (
                    <button
                      key={`${tok}-${idx}`}
                      type="button"
                      disabled={isUsed || checkedState !== 'idle'}
                      onClick={() => setSelectedTokens((prev) => [...prev, tok])}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                        isUsed
                          ? 'border-slate-200 bg-slate-100 text-slate-300'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>

              {selectedTokens.length > 0 && checkedState === 'idle' && (
                <button
                  type="button"
                  onClick={() => setSelectedTokens([])}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buidar selecció</span>
                </button>
              )}
            </div>
          )}

          {/* Type 3: Fill Blank */}
          {exercise.type === 'fill-blank' && (
            <div className="mt-6 space-y-5">
              <div
                className={`rounded-xl border border-slate-200 bg-white p-5 text-base leading-relaxed text-slate-900 ${
                  exercise.isCode ? 'font-mono text-sm' : ''
                }`}
              >
                <span>{exercise.before}</span>
                <span className="mx-1 inline-block min-w-24 rounded-md border border-blue-300 bg-blue-50 px-2.5 py-0.5 text-center font-semibold text-blue-900">
                  {selectedBlank ?? '______'}
                </span>
                <span>{exercise.after}</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {exercise.choices.map((choice) => {
                  const isSelected = selectedBlank === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={checkedState !== 'idle'}
                      onClick={() => setSelectedBlank(choice)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                        exercise.isCode ? 'font-mono' : ''
                      } ${
                        isSelected
                          ? 'border-blue-700 bg-blue-50 text-blue-950'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Type 4: Matching Pairs */}
          {exercise.type === 'matching' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2.5">
                {exercise.pairs.map((pair) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isActive = matchLeftActive === pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched || checkedState !== 'idle'}
                      onClick={() => setMatchLeftActive(pair.id)}
                      className={`w-full rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                        isMatched
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : isActive
                            ? 'border-blue-700 bg-blue-50 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {pair.left}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                {shuffledRightPairs.map((pair) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isFlash = matchWrongFlash === pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched || checkedState !== 'idle'}
                      onClick={() => handlePairRightClick(pair.id)}
                      className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                        isMatched
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : isFlash
                            ? 'border-rose-500 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pair.right}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Type 5: Interactive Lab */}
          {exercise.type === 'interactive-lab' && (
            <div className="mt-6 space-y-3">
              <img src={`${import.meta.env.BASE_URL}il/ateneu-labos.webp`} alt="" width={900} height={636} loading="lazy" className="w-full max-w-[260px] rounded-lg bg-white" />
              <p className="text-sm text-slate-600">{exercise.instruction}</p>
              <p className="font-mono text-xs font-semibold text-blue-700">
                {exercise.targetDescription}
              </p>
              <InteractiveLab
                labType={exercise.labType}
                disabled={checkedState !== 'idle'}
                onValidChange={setLabValid}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action & Feedback Banner */}
      <div className="mt-8 border-t border-slate-200 pt-5">
        {checkedState === 'idle' ? (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={!canCheck()}
              onClick={handleCheck}
              className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Comprova
            </button>
          </div>
        ) : (
          <div
            className={`flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
              checkedState === 'correct'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {checkedState === 'correct' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-bold">
                  {checkedState === 'correct' ? 'Correcte' : 'Revisa-ho'}
                </p>
                <p className="mt-1 text-sm leading-relaxed opacity-90">
                  {exercise.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`shrink-0 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap ${
                checkedState === 'correct'
                  ? 'bg-emerald-700 hover:bg-emerald-800'
                  : 'bg-rose-700 hover:bg-rose-800'
              }`}
            >
              {currentIdx + 1 >= session.items.length ? 'Finalitzar' : 'Següent'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
