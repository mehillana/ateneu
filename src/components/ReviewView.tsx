import { useState } from 'react';
import { CheckCircle2, Heart, RotateCcw, Trash2 } from 'lucide-react';
import { Course, Exercise, Lesson, Unit, UserProgress } from '../types/curriculum';

interface ReviewViewProps {
  courses: Course[];
  progress: UserProgress;
  onStartMistakeDrill: (items: Array<{ course: Course; unit: Unit; lesson: Lesson; exercise: Exercise }>) => void;
  onRefillHearts: () => void;
  onResetProgress: () => void;
}

export function ReviewView({
  courses,
  progress,
  onStartMistakeDrill,
  onRefillHearts,
  onResetProgress
}: ReviewViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  // Resolve mistake items into actual Exercise references
  const resolvedMistakes = progress.mistakeQueue
    .map((m) => {
      const course = courses.find((c) => c.id === m.courseId);
      const unit = course?.units.find((u) => u.id === m.unitId);
      const lesson = unit?.lessons.find((l) => l.id === m.lessonId);
      const exercise = lesson?.exercises.find((e) => e.id === m.exerciseId);
      if (!course || !unit || !lesson || !exercise) return null;
      return { course, unit, lesson, exercise, wrongCount: m.wrongCount };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <section className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Centre de repàs i recuperació
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Reforça els exercicis on has comès errors prèviament i recupera vides d’examen sense sortir del teu navegador.
        </p>
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Mistake Queue Card */}
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Cua de repàs d’errors
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              {resolvedMistakes.length === 0
                ? 'Cap error pendent. Tens tots els conceptes consolidats.'
                : `Tens ${resolvedMistakes.length} ${
                    resolvedMistakes.length === 1 ? 'exercici' : 'exercicis'
                  } pendents de consolidar.`}
            </p>

            {resolvedMistakes.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {resolvedMistakes.slice(0, 4).map((item) => (
                  <li
                    key={`${item.lesson.id}-${item.exercise.id}`}
                    className="text-xs text-slate-600"
                  >
                    <span className="font-mono font-semibold text-slate-800">
                      {item.course.code} ({item.lesson.number})
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span className="line-clamp-1">{item.exercise.prompt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6">
            {resolvedMistakes.length > 0 ? (
              <button
                type="button"
                onClick={() => onStartMistakeDrill(resolvedMistakes)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Començar sessió de repàs ({resolvedMistakes.length})</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Cua neta. Segueix avançant pel temari!</span>
              </div>
            )}
          </div>
        </section>

        {/* Hearts & Local Storage Control */}
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Vides i dades locals
            </h2>
            <div className="mt-3 flex items-center gap-2 text-sm text-slate-700 tabular-nums">
              <Heart className="h-4 w-4 fill-rose-600 text-rose-600" aria-hidden="true" />
              <span>
                Actualment tens <strong>{progress.hearts}</strong> de{' '}
                {progress.maxHearts} vides disponibles.
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Si et quedes sense vides durant un examen de lliçó, pots restaurar-les aquí en qualsevol moment.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              disabled={progress.hearts >= progress.maxHearts}
              onClick={onRefillHearts}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              <Heart className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>
                {progress.hearts >= progress.maxHearts
                  ? 'Vides al màxim (5/5)'
                  : 'Restaurar totes les vides'}
              </span>
            </button>

            <div className="border-t border-slate-100 pt-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reiniciar tot el progrés local</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3">
                  <span className="text-xs font-medium text-rose-800">
                    Segur? S’esborraran XP, lliçons i apunts.
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      Cancel·lar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="rounded bg-rose-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-800"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
