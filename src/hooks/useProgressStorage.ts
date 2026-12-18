import { useState, useEffect, useCallback } from 'react';
import { MistakeItem, UserProgress } from '../types/curriculum';
import { COURSES } from '../data/courses';

const STORAGE_KEY = 'ateneu_university_progress_v1';

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  dailyXp: 0,
  dailyGoalXp: 50,
  lastStudyDate: '',
  streakDays: 0,
  hearts: 5,
  maxHearts: 5,
  completedLessons: {},
  mistakeQueue: [],
  notesByCourse: {},
  freeAuditMode: false,
  selectedCourseId: COURSES[0].id
};

function loadInitialProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayIso();
    const yesterday = getYesterdayIso();
    const lastDate = parsed.lastStudyDate ?? '';

    // Reset dailyXp if new day, and reset streak if missed a full day
    let streakDays = parsed.streakDays ?? 0;
    let dailyXp = parsed.dailyXp ?? 0;
    if (lastDate && lastDate !== today) {
      dailyXp = 0;
      if (lastDate !== yesterday) {
        streakDays = 0;
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      dailyXp,
      streakDays,
      hearts: typeof parsed.hearts === 'number' ? Math.min(5, Math.max(0, parsed.hearts)) : 5,
      completedLessons: parsed.completedLessons ?? {},
      mistakeQueue: Array.isArray(parsed.mistakeQueue) ? parsed.mistakeQueue : [],
      notesByCourse: parsed.notesByCourse ?? {},
      selectedCourseId: parsed.selectedCourseId || COURSES[0].id
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgressStorage() {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const selectCourse = useCallback((courseId: string) => {
    setProgress((prev) => ({
      ...prev,
      selectedCourseId: courseId
    }));
  }, []);

  const toggleFreeAuditMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      freeAuditMode: !prev.freeAuditMode
    }));
  }, []);

  const loseHeart = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1)
    }));
  }, []);

  const refillHearts = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      hearts: prev.maxHearts
    }));
  }, []);

  const recordMistake = useCallback((item: Omit<MistakeItem, 'wrongCount'>) => {
    setProgress((prev) => {
      const idx = prev.mistakeQueue.findIndex(
        (m) => m.lessonId === item.lessonId && m.exerciseId === item.exerciseId
      );
      const nextQueue = [...prev.mistakeQueue];
      if (idx >= 0) {
        nextQueue[idx] = {
          ...nextQueue[idx],
          wrongCount: nextQueue[idx].wrongCount + 1
        };
      } else {
        nextQueue.push({ ...item, wrongCount: 1 });
      }
      return {
        ...prev,
        mistakeQueue: nextQueue
      };
    });
  }, []);

  const resolveMistake = useCallback((lessonId: string, exerciseId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeQueue: prev.mistakeQueue.filter(
        (m) => !(m.lessonId === lessonId && m.exerciseId === exerciseId)
      )
    }));
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, xpEarned: number, accuracy: number) => {
      setProgress((prev) => {
        const today = getTodayIso();
        const yesterday = getYesterdayIso();
        let nextStreak = prev.streakDays;
        let nextDailyXp = prev.dailyXp;

        if (prev.lastStudyDate === today) {
          nextDailyXp += xpEarned;
        } else {
          nextDailyXp = xpEarned;
          if (prev.lastStudyDate === yesterday || prev.streakDays === 0) {
            nextStreak = prev.streakDays + 1;
          } else {
            nextStreak = 1;
          }
        }

        const existing = prev.completedLessons[lessonId];
        const bestAccuracy = existing
          ? Math.max(existing.bestAccuracy, accuracy)
          : accuracy;

        return {
          ...prev,
          xp: prev.xp + xpEarned,
          dailyXp: nextDailyXp,
          lastStudyDate: today,
          streakDays: nextStreak,
          completedLessons: {
            ...prev.completedLessons,
            [lessonId]: {
              score: xpEarned,
              completedAt: new Date().toISOString(),
              bestAccuracy
            }
          }
        };
      });
    },
    []
  );

  const completeReviewSession = useCallback((xpEarned: number) => {
    setProgress((prev) => {
      const today = getTodayIso();
      const yesterday = getYesterdayIso();
      let nextStreak = prev.streakDays;
      let nextDailyXp = prev.dailyXp;

      if (prev.lastStudyDate === today) {
        nextDailyXp += xpEarned;
      } else {
        nextDailyXp = xpEarned;
        nextStreak = prev.lastStudyDate === yesterday || prev.streakDays === 0 ? prev.streakDays + 1 : 1;
      }

      return {
        ...prev,
        xp: prev.xp + xpEarned,
        dailyXp: nextDailyXp,
        lastStudyDate: today,
        streakDays: nextStreak,
        hearts: prev.maxHearts
      };
    });
  }, []);

  const updateCourseNote = useCallback((courseId: string, content: string) => {
    setProgress((prev) => ({
      ...prev,
      notesByCourse: {
        ...prev.notesByCourse,
        [courseId]: content
      }
    }));
  }, []);

  const resetProgress = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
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
  };
}
