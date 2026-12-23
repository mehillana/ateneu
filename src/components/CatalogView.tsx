import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Course, CourseArea, UserProgress } from '../types/curriculum';
import { getAllLessonsForCourse } from '../data/courses';

interface CatalogViewProps {
  courses: Course[];
  progress: UserProgress;
  onSelectCourse: (courseId: string) => void;
  onOpenSyllabus: (courseId: string) => void;
}

export function CatalogView({
  courses,
  progress,
  onSelectCourse,
  onOpenSyllabus
}: CatalogViewProps) {
  const [areaFilter, setAreaFilter] = useState<'Totes' | CourseArea>('Totes');

  const filteredCourses =
    areaFilter === 'Totes'
      ? courses
      : courses.filter((c) => c.area === areaFilter);

  const activeCourse =
    courses.find((c) => c.id === progress.selectedCourseId) ?? courses[0];

  const totalCompleted = Object.keys(progress.completedLessons).length;
  const totalLessonsAcrossPlatform = courses.reduce(
    (acc, c) => acc + getAllLessonsForCourse(c).length,
    0
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      {/* Hero section */}
      <section className="grid gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-blue-700">
            Campus d’aprenentatge modular · 5 assignatures completes · 80 lliçons
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl [text-wrap:balance]">
            Formació universitària profunda amb pràctica diària interactiva.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Cada assignatura s’estructura en 4 unitats de càtedra i 16 lliçons progressives amb fonament teòric, criteris d’expert, glossari tècnic, laboratoris interactius i quadern d’apunts desat localment al teu navegador.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectCourse(activeCourse.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>Anar a {activeCourse.code}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSyllabus(activeCourse.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Consultar guia docent</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <img src={`${import.meta.env.BASE_URL}il/ateneu-general.webp`} alt="" width={1400} height={990} className="w-full rounded-xl border border-slate-200 bg-white" />
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Expedient acadèmic actual
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <dt className="text-xs font-medium text-slate-500">Experiència acumulada</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
                  {progress.xp} XP
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Ratxa d’estudi</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
                  {progress.streakDays} {progress.streakDays === 1 ? 'dia' : 'dies'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Lliçons superades</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
                  {totalCompleted} / {totalLessonsAcrossPlatform}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Objectiu d’avui</dt>
                <dd className="font-mono mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
                  {progress.dailyXp} / {progress.dailyGoalXp} XP
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Assignatures del pla d’estudis
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              4 unitats docents per matèria, de fonaments teòrics fins a aplicacions avançades.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar per àrea acadèmica"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-200/70 p-1"
          >
            {(['Totes', 'Ciència i Tècnica', 'Llengua i Cultura'] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setAreaFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    areaFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        {/* Pure typographic Course Grid (zero images) */}
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {filteredCourses.map((course) => {
            const lessons = getAllLessonsForCourse(course);
            const completedCount = lessons.filter(
              (item) => Boolean(progress.completedLessons[item.lesson.id])
            ).length;
            const pct = Math.round((completedCount / lessons.length) * 100);
            const isSelected = course.id === progress.selectedCourseId;

            return (
              <article
                key={course.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors ${
                  isSelected
                    ? 'border-blue-700 ring-1 ring-blue-700/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                    <span className="font-mono font-semibold text-blue-700">
                      {course.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.ects} ECTS</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl font-bold leading-snug text-slate-900">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {course.description}
                  </p>

                  {/* Typographic syllabus overview inside card */}
                  <ol className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {course.units.map((u) => (
                      <li key={u.id} className="flex items-baseline gap-2">
                        <span className="font-mono font-semibold text-slate-400 tabular-nums">
                          U{u.number}
                        </span>
                        <span className="truncate font-medium text-slate-700">
                          {u.title}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                    <span>
                      {completedCount} de {lessons.length} lliçons completades
                    </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-700 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course.id)}
                      className="flex-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      {completedCount > 0 ? 'Continuar curs' : 'Començar curs'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSyllabus(course.id)}
                      className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      Temari i apunts
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
