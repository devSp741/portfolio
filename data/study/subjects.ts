import { SubjectStudyData } from "../../types/study";
import { bcs503SubjectData } from "./bcs503";

export const STUDY_SUBJECTS: SubjectStudyData[] = [bcs503SubjectData];

export function getStudySubjectBySlug(slug: string): SubjectStudyData | undefined {
  return STUDY_SUBJECTS.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
}

