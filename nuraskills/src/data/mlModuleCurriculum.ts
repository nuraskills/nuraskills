import { mlSyllabus, type MLSyllabusUnit } from './mlSyllabus';

export type MLModuleUnit = MLSyllabusUnit & { section: string };

const moduleUnitMap: Record<number, Array<[number, number]>> = {
  0: [[0,0],[0,1],[0,2],[0,3]],
  1: [[1,0],[1,1],[1,2],[1,3]],
  2: [[0,4],[0,5],[0,9],[1,5],[1,6],[1,10],[1,11]],
  3: [[0,6],[0,7],[0,8],[1,4]],
  4: [[0,10],[0,11],[1,8],[1,9],[2,9]],
  5: [[2,0],[2,1]],
  6: [[2,2]],
  7: [[2,3]],
  8: [[2,5],[2,8]],
  9: [[3,0],[3,1],[3,2]],
  10: [[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9],[3,10]],
  11: [[2,6],[2,7]],
  12: [[2,4],[1,7],[2,11]],
  17: [[2,10]]
};

export function getMLModuleCurriculum(moduleIndex: number): MLModuleUnit[] {
  return (moduleUnitMap[moduleIndex] || []).map(([sectionIndex, unitIndex]) => {
    const section = mlSyllabus[sectionIndex];
    const unit = section?.units[unitIndex];
    return unit ? { ...unit, section: section.title } : null;
  }).filter((unit): unit is MLModuleUnit => unit !== null);
}

export function getMLModuleCurriculumTotals(moduleIndex: number) {
  return getMLModuleCurriculum(moduleIndex).reduce((total, unit) => ({
    lessons: total.lessons + unit.lessons.length,
    challenges: total.challenges + unit.challenges,
    questions: total.questions + unit.questions
  }), { lessons: 0, challenges: 0, questions: 0 });
}

export const mlModuleCurriculumTotals = Array.from({ length: 18 }, (_, index) => getMLModuleCurriculumTotals(index))
  .reduce((total, item) => ({
    lessons: total.lessons + item.lessons,
    challenges: total.challenges + item.challenges,
    questions: total.questions + item.questions
  }), { lessons: 0, challenges: 0, questions: 0 });
