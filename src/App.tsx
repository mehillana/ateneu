import { useState } from 'react';
import { COURSES, getAllLessonsForCourse, getCourseById } from './data/courses';
import { useProgressStorage } from './hooks/useProgressStorage';
import { AppView, TopBar } from './components/TopBar';
import { CatalogView } from './components/CatalogView';
import { LearningPathView } from './components/LearningPathView';
import { SyllabusAndNotesView } from './components/SyllabusAndNotesView';
import { ReviewView } from './components/ReviewView';
import { ActiveSession, LessonSessionView } from './components/LessonSessionView';
import { OfflineIndicator } from './components/PWAInstallButton';
import { Course, Exercise, Lesson, Unit } from './types/curriculum';

export default function App() {
  const {
    progress,
    selectCourse,
    toggleFreeAuditMode,
    loseHeart,
    refillHearts,
    recordMistake,
    resolveMistake,
    completeLesson,
    completeReviewSession,
    updateCourseNote,
    resetProgress
  } = useProgressStorage();

  const [activeView, setActiveView] = useState<AppView>('catalog');
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  const selectedCourse =
    getCourseById(progress.selectedCourseId) ?? COURSES[0];

  const handleStartLesson = (course: Course, unit: Unit, lesson: Lesson) => {
    setActiveSession({
      mode: 'lesson',
      course,
      unit,
      lesson,
      items: lesson.exercises.map((exercise) => ({
        courseId: course.id,
        unitId: unit.id,
        lessonId: lesson.id,
        exercise
      }))
    });
  };

  const handleContinuePrimary = () => {
    const flat = getAllLessonsForCourse(selectedCourse);
    const nextItem =
      flat.find((item) => !progress.completedLessons[item.lesson.id]) ?? flat[0];
    if (nextItem) {
      handleStartLesson(selectedCourse, nextItem.unit, nextItem.lesson);
    }
  };

  const handleStartMistakeDrill = (
    resolved: Array<{
      course: Course;
      unit: Unit;
      lesson: Lesson;
      exercise: Exercise;
    }>
  ) => {
    if (resolved.length === 0) return;
    setActiveSession({
      mode: 'review',
      course: resolved[0].course,
      items: resolved.map((r) => ({
        courseId: r.course.id,
        unitId: r.unit.id,
        lessonId: r.lesson.id,
        exercise: r.exercise
      }))
    });
  };

  if (activeSession) {
    return (
      <div className="min-h-screen bg-slate-50">
        <LessonSessionView
          session={activeSession}
          hearts={progress.hearts}
          maxHearts={progress.maxHearts}
          onLoseHeart={loseHeart}
          onRefillHearts={refillHearts}
          onRecordMistake={recordMistake}
          onResolveMistake={resolveMistake}
          onCompleteLesson={completeLesson}
          onCompleteReview={completeReviewSession}
          onExit={() => setActiveSession(null)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        activeView={activeView}
        onNavigate={setActiveView}
        onContinuePrimary={handleContinuePrimary}
        primaryLabel={`Continuar ${selectedCourse.code}`}
      />

      {activeView === 'catalog' && (
        <CatalogView
          courses={COURSES}
          progress={progress}
          onSelectCourse={(courseId) => {
            selectCourse(courseId);
            setActiveView('path');
          }}
          onOpenSyllabus={(courseId) => {
            selectCourse(courseId);
            setActiveView('syllabus');
          }}
        />
      )}

      {activeView === 'path' && (
        <LearningPathView
          courses={COURSES}
          course={selectedCourse}
          progress={progress}
          onSelectCourse={selectCourse}
          onToggleFreeAudit={toggleFreeAuditMode}
          onStartLesson={(unit, lesson) =>
            handleStartLesson(selectedCourse, unit, lesson)
          }
          onOpenSyllabus={() => setActiveView('syllabus')}
          onOpenReview={() => setActiveView('review')}
        />
      )}

      {activeView === 'syllabus' && (
        <SyllabusAndNotesView
          courses={COURSES}
          course={selectedCourse}
          progress={progress}
          onSelectCourse={selectCourse}
          onStartLesson={(unit, lesson) =>
            handleStartLesson(selectedCourse, unit, lesson)
          }
          onUpdateNote={updateCourseNote}
        />
      )}

      {activeView === 'review' && (
        <ReviewView
          courses={COURSES}
          progress={progress}
          onStartMistakeDrill={handleStartMistakeDrill}
          onRefillHearts={refillHearts}
          onResetProgress={resetProgress}
        />
      )}

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Ateneu · Plataforma d’aprenentatge universitari modular</span>
          <span>Dades i apunts desats localment al navegador</span>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
