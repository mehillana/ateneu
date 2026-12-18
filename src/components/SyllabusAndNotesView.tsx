import { useState } from 'react';
import { Download, Play, Search } from 'lucide-react';
import { Course, Lesson, Unit, UserProgress } from '../types/curriculum';

interface SyllabusAndNotesViewProps {
  courses: Course[];
  course: Course;
  progress: UserProgress;
  onSelectCourse: (courseId: string) => void;
  onStartLesson: (unit: Unit, lesson: Lesson) => void;
  onUpdateNote: (courseId: string, content: string) => void;
}

export function SyllabusAndNotesView({
  courses,
  course,
  progress,
  onSelectCourse,
  onStartLesson,
  onUpdateNote
}: SyllabusAndNotesViewProps) {
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const noteValue = progress.notesByCourse[course.id] ?? '';

  const filteredGlossary = course.glossary.filter((g) => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      g.term.toLowerCase().includes(q) ||
      g.definition.toLowerCase().includes(q)
    );
  });

  const handleDownloadNotes = () => {
    const content = `# ${course.code} — ${course.title}\n\n${noteValue || '(Sense apunts redactats encara)'}\n`;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apunts-${course.id}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Course switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-5">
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

      {/* Header */}
      <section className="mt-8 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
          <span className="font-mono font-semibold text-blue-700">{course.code}</span>
          <span aria-hidden="true">·</span>
          <span>{course.department}</span>
          <span aria-hidden="true">·</span>
          <span>{course.ects} crèdits ECTS</span>
          <span aria-hidden="true">·</span>
          <span>{course.level}</span>
        </div>
        <h1 className="font-display mt-2 text-3xl font-bold text-slate-900 [text-wrap:balance]">
          Guia docent i temari: {course.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          {course.description}
        </p>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Complete Syllabus + Glossary + Bibliography */}
        <div className="space-y-8 lg:col-span-7">
          {/* Syllabus Breakdown */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Desplegament complet del temari
            </h2>
            <div className="mt-5 space-y-6">
              {course.units.map((unit) => (
                <div key={unit.id} className="border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Unitat {unit.number}. {unit.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{unit.objective}</p>

                  <ul className="mt-3 space-y-2.5">
                    {unit.lessons.map((lesson) => {
                      const done = Boolean(progress.completedLessons[lesson.id]);
                      return (
                        <li
                          key={lesson.id}
                          className="flex items-start justify-between gap-4 rounded-lg border border-slate-100 bg-slate-50/70 p-3.5"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                              <span className="font-mono font-semibold text-slate-700">
                                {lesson.number}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.durationMinutes} min</span>
                              {done && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-semibold text-emerald-700">
                                    Completada
                                  </span>
                                </>
                              )}
                            </div>
                            <p className="mt-0.5 text-sm font-semibold text-slate-900">
                              {lesson.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {lesson.brief.summary}
                            </p>
                            {lesson.brief.commonPitfall && (
                              <p className="mt-1.5 text-xs leading-relaxed text-amber-900">
                                <span className="font-semibold">Error a evitar: </span>
                                {lesson.brief.commonPitfall}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onStartLesson(unit, lesson)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Play className="h-3 w-3" aria-hidden="true" />
                            <span>Estudiar</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Glossary */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Glossari i fórmules clau
              </h2>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Cercar concepte..."
                  aria-label="Cercar al glossari"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none sm:w-56"
                />
              </div>
            </div>

            <dl className="mt-5 space-y-4">
              {filteredGlossary.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No s’ha trobat cap terme que coincideixi amb "{glossaryQuery}".
                </p>
              ) : (
                filteredGlossary.map((item) => (
                  <div
                    key={item.term}
                    className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0"
                  >
                    <dt className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-slate-900">{item.term}</span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        Unitat {item.unitNumber}
                      </span>
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.definition}
                    </dd>
                    {item.referenceFormula && (
                      <dd className="mt-2 rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-800">
                        {item.referenceFormula}
                      </dd>
                    )}
                  </div>
                ))
              )}
            </dl>
          </section>

          {/* Bibliography */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Bibliografia recomanada
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {course.bibliography.map((ref, idx) => (
                <li key={idx} className="leading-relaxed">
                  {ref}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right: Personal University Notebook (localStorage) */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Quadern d’apunts personal
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Desat automàticament al teu navegador per a {course.code}.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadNotes}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exportar .md</span>
              </button>
            </div>

            <textarea
              value={noteValue}
              onChange={(e) => onUpdateNote(course.id, e.target.value)}
              rows={15}
              placeholder={`Escriu aquí els teus resums, fórmules o dubtes de ${course.title}...`}
              aria-label={`Apunts de ${course.title}`}
              className="mt-4 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 tabular-nums">
              <span>{noteValue.length} caràcters</span>
              <span>Desament local actiu</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
