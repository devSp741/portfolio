import { SubjectStudyData, UnitStudyModule } from "../../../types/study";
import { bcs503Overview } from "./overview";
import { bcs503Unit1 } from "./unit-1";

function createQueuedUnit(unitNumber: number): UnitStudyModule {
  const summary = bcs503Overview.unitSummaries.find((u) => u.unitNumber === unitNumber)!;
  return {
    unitNumber,
    status: "queued",
    overview: {
      unitNumber,
      unitRoman: summary.unitRoman,
      title: summary.title,
      officialSyllabusText: summary.officialTopicsText,
      proposedLectures: summary.proposedLectures,
      introductionEnglish: summary.officialTopicsText,
      introductionHinglish: "",
      completeTopics: summary.topicsBreakdown.map((t) => t.name),
      importantTopics: summary.importantTopics,
      highPriorityTopics: summary.importantTopics,
      examPatternNotes: [],
    },
    topics: [],
    priorityQuestions: [],
  };
}

export const bcs503SubjectData: SubjectStudyData = {
  slug: "bcs503",
  overview: bcs503Overview,
  units: [
    bcs503Unit1,
    createQueuedUnit(2),
    createQueuedUnit(3),
    createQueuedUnit(4),
    createQueuedUnit(5),
  ],
};

