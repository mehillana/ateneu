import { Course } from '../../types/curriculum';
import { cuinaCourse } from './cuina';
import { catalaCourse } from './catala';
import { programacioCourse } from './programacio';
import { musicaCourse } from './musica';
import { climatologiaCourse } from './climatologia';

export const COURSES: Course[] = [
  cuinaCourse,
  catalaCourse,
  programacioCourse,
  musicaCourse,
  climatologiaCourse
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getAllLessonsForCourse(course: Course) {
  return course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({
      unit,
      lesson
    }))
  );
}
