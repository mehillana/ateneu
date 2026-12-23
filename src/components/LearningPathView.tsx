import { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  Heart,
  Lock,
  Play,
  RotateCcw
} from 'lucide-react';
import { Course, Lesson, Unit, UserProgress } from '../types/curriculum';
import { getAllLessonsForCourse } from '../data/courses';
import { CertificateView } from './CertificateView';

interface LearningPathViewProps {
  courses: Course[];
  course: Course;
  progress: UserProgress;
  onSelectCourse: (courseId: string) => void;
  onToggleFreeAudit: () => void;
  onStartLesson: (unit: Unit, lesson: Lesson) => void;
  onOpenSyllabus: () => void;
  onOpenReview: () => void;
}

export function LearningPathView({
  courses,
  course,
  progress,
  onSelectCourse,
  onToggleFreeAudit,
  onStartLesson,
  onOpenSyllabus,
  onOpenReview
}: LearningPathViewProps) {
  const [certificatObert, setCertificatObert] = useState(false);
  const flatLessons = getAllLessonsForCourse(course);
  const completedCount = flatLessons.filter(
    (item) => Boolean(progress.completedLessons[item.lesson.id])
  ).length;
  const masteryPct = Math.round((completedCount / flatLessons.length) * 100);

  const courseMistakes = progress.mistakeQueue.filter(
    (m) => m.courseId === course.id
  );

  // Determine the next uncompleted lesson in linear progression
  const firstUncompletedIndex = flatLessons.findIndex(
    (item) => !progress.completedLessons[item.lesson.id]
  );

  const dailyPct = Math.min(
    100,
    Math.round((progress.dailyXp / progress.dailyGoalXp) * 100)
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Course selector strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {courses.map((c) => {
            const isActive = c.id === course.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCourse(c.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {c.code} · {c.title.split(':')[0]}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Mode d'accés al temari"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
        >
          <button
            type="button"
            onClick={() => {
              if (progress.freeAuditMode) onToggleFreeAudit();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              !progress.freeAuditMode
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ruta guiada
          </button>
          <button
            type="button"
            onClick={() => {
              if (!progress.freeAuditMode) onToggleFreeAudit();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              progress.freeAuditMode
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Temari obert
          </button>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left column: Units & Duolingo-style University Path */}
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>
                {course.department} · {course.ects} crèdits ECTS · {course.level}
              </span>
              <span className="font-mono text-slate-900">
                {completedCount}/{flatLessons.length} lliçons ({masteryPct}%)
              </span>
            </div>
            <h1 className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl [text-wrap:balance]">
              {course.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {course.subtitle}
            </p>
            {completedCount === flatLessons.length ? (
              <button
                type="button"
                onClick={() => setCertificatObert(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                style={{ backgroundColor: course.accentColor }}
              >
                <Award className="h-4 w-4" /> Has acabat el curs! Obtén el certificat
              </button>
            ) : (
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                <Award className="h-4 w-4" />
                {flatLessons.length - completedCount === 1 ? 'Acaba l’última lliçó per obtenir el certificat imprimible.' : `Acaba les ${flatLessons.length - completedCount} lliçons que falten per obtenir el certificat imprimible.`}
              </p>
            )}
          </div>
          {certificatObert && (
            <CertificateView course={course} progress={progress} onClose={() => setCertificatObert(false)} />
          )}

          <div className="mt-6 space-y-6">
            {course.units.map((unit) => {
              const unitLessonsCompleted = unit.lessons.filter(
                (l) => Boolean(progress.completedLessons[l.id])
              ).length;

              return (
                <section
                  key={unit.id}
                  aria-labelledby={`unit-title-${unit.id}`}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        Unitat {unit.number}
                      </span>
                      <h2
                        id={`unit-title-${unit.id}`}
                        className="font-display mt-0.5 text-xl font-bold text-slate-900"
                      >
                        {unit.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">{unit.objective}</p>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                      {unitLessonsCompleted} / {unit.lessons.length} completades
                    </span>
                  </div>

                  {/* Lesson nodes along the unit path */}
                  <ol className="mt-5 space-y-3">
                    {unit.lessons.map((lesson) => {
                      const flatIdx = flatLessons.findIndex(
                        (item) => item.lesson.id === lesson.id
                      );
                      const completion = progress.completedLessons[lesson.id];
                      const isCompleted = Boolean(completion);
                      const isNext =
                        firstUncompletedIndex === -1
                          ? false
                          : flatIdx === firstUncompletedIndex;
                      const isUnlocked =
                        progress.freeAuditMode ||
                        isCompleted ||
                        isNext ||
                        flatIdx === 0;

                      return (
                        <li key={lesson.id}>
                          <div
                            className={`flex flex-col gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                              isNext
                                ? 'border-blue-700 bg-blue-50/40'
                                : isCompleted
                                  ? 'border-slate-200 bg-slate-50/70'
                                  : isUnlocked
                                    ? 'border-slate-200 bg-white'
                                    : 'border-slate-200/80 bg-slate-50/40 opacity-75'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold tabular-nums ${
                                  isCompleted
                                    ? 'bg-emerald-600 text-white'
                                    : isNext
                                      ? 'bg-blue-700 text-white'
                                      : isUnlocked
                                        ? 'border border-slate-300 bg-white text-slate-700'
                                        : 'border border-slate-200 bg-slate-100 text-slate-400'
                                }`}
                              >
                                {isCompleted ? (
                                  <Check className="h-5 w-5" aria-hidden="true" />
                                ) : !isUnlocked ? (
                                  <Lock className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  lesson.number
                                )}
                              </div>

                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                                  <span className="font-mono font-medium text-slate-700">
                                    Lliçó {lesson.number}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{lesson.durationMinutes} min</span>
                                  <span aria-hidden="true">·</span>
                                  <span>+{lesson.xpReward} XP</span>
                                  {isCompleted && completion && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-medium text-emerald-700">
                                        Dominada ({completion.bestAccuracy}%)
                                      </span>
                                    </>
                                  )}
                                  {isNext && !isCompleted && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-semibold text-blue-700">
                                        Següent recomanada
                                      </span>
                                    </>
                                  )}
                                </div>
                                <h3 className="mt-1 text-base font-semibold text-slate-900">
                                  {lesson.title}
                                </h3>
                                <p className="mt-0.5 text-xs text-slate-600">
                                  {lesson.exercises.length} exercicis interactius i fitxa de càtedra
                                </p>
                              </div>
                            </div>

                            <div className="shrink-0 self-end sm:self-center">
                              {isUnlocked ? (
                                <button
                                  type="button"
                                  onClick={() => onStartLesson(unit, lesson)}
                                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                                    isNext
                                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                                      : isCompleted
                                        ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                        : 'bg-slate-900 text-white hover:bg-blue-700'
                                  }`}
                                >
                                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>
                                    {isCompleted ? 'Repassar' : 'Començar'}
                                  </span>
                                </button>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-400 whitespace-nowrap">
                                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                  Completa l’anterior
                                </span>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              );
            })}
          </div>
        </div>

        {/* Right sidebar: Daily goals, Hearts, Mistakes & Course Syllabus shortcut */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <img src={`${import.meta.env.BASE_URL}il/ateneu-xp.webp`} alt="" width={900} height={636} loading="lazy" className="mb-4 w-full rounded-lg bg-white" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Seguiment diari
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
                  <span>Objectiu d’avui</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {progress.dailyXp} / {progress.dailyGoalXp} XP
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-700 transition-all duration-300"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <span className="text-xs text-slate-500">Ratxa activa</span>
                  <p className="font-mono mt-0.5 text-lg font-semibold text-slate-900 tabular-nums">
                    {progress.streakDays} {progress.streakDays === 1 ? 'dia' : 'dies'}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Vides d’examen</span>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    <Heart
                      className={`h-4 w-4 ${
                        progress.hearts > 0
                          ? 'fill-rose-600 text-rose-600'
                          : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {progress.hearts} / {progress.maxHearts}
                    </span>
                  </p>
                </div>
              </div>

              {courseMistakes.length > 0 && (
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-medium text-amber-700 tabular-nums">
                    Tens {courseMistakes.length}{' '}
                    {courseMistakes.length === 1
                      ? 'concepte pendent'
                      : 'conceptes pendents'}{' '}
                    de repàs en aquesta assignatura.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenReview}
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Practicar errors</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Competències de l’assignatura
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
              {course.learningOutcomes.map((outcome, index) => (
                <li key={index} className="flex gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onOpenSyllabus}
              className="mt-5 inline-flex w-full items-center justify-between rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
                Obrir temari, glossari i apunts
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
