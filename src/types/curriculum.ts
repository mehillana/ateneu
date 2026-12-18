export type CourseArea = 'Ciència i Tècnica' | 'Llengua i Cultura';

export interface MultipleChoiceExercise {
  id: string;
  type: 'multiple-choice';
  prompt: string;
  contextSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TokenBuilderExercise {
  id: string;
  type: 'token-builder';
  prompt: string;
  instruction: string;
  tokens: string[];
  correctSequence: string[];
  separator?: string;
  explanation: string;
}

export interface MatchingExercise {
  id: string;
  type: 'matching';
  prompt: string;
  pairs: Array<{
    id: string;
    left: string;
    right: string;
  }>;
  explanation: string;
}

export interface FillBlankExercise {
  id: string;
  type: 'fill-blank';
  prompt: string;
  before: string;
  after: string;
  choices: string[];
  correctChoice: string;
  isCode?: boolean;
  explanation: string;
}

export type LabType =
  | 'maillard'
  | 'lpf-filter'
  | 'albedo-climate'
  | 'css-flexbox'
  | 'catalan-apostrophe';

export interface InteractiveLabExercise {
  id: string;
  type: 'interactive-lab';
  labType: LabType;
  prompt: string;
  instruction: string;
  targetDescription: string;
  explanation: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | TokenBuilderExercise
  | MatchingExercise
  | FillBlankExercise
  | InteractiveLabExercise;

export interface LessonBrief {
  summary: string;
  keyConcepts: Array<{
    term: string;
    definition: string;
  }>;
  formulaOrExample: {
    label: string;
    content: string;
    isCode?: boolean;
  };
  commonPitfall?: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  durationMinutes: number;
  xpReward: number;
  brief: LessonBrief;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  objective: string;
  lessons: Lesson[];
}

export interface GlossaryItem {
  term: string;
  unitNumber: number;
  definition: string;
  referenceFormula?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  area: CourseArea;
  department: string;
  ects: number;
  level: string;
  accentColor: string;
  description: string;
  learningOutcomes: string[];
  bibliography: string[];
  glossary: GlossaryItem[];
  units: Unit[];
}

export interface LessonCompletionRecord {
  score: number;
  completedAt: string;
  bestAccuracy: number;
}

export interface MistakeItem {
  courseId: string;
  unitId: string;
  lessonId: string;
  exerciseId: string;
  wrongCount: number;
}

export interface UserProgress {
  xp: number;
  dailyXp: number;
  dailyGoalXp: number;
  lastStudyDate: string;
  streakDays: number;
  hearts: number;
  maxHearts: number;
  completedLessons: Record<string, LessonCompletionRecord>;
  mistakeQueue: MistakeItem[];
  notesByCourse: Record<string, string>;
  freeAuditMode: boolean;
  selectedCourseId: string;
}
