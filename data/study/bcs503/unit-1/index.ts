import { UnitStudyModule } from "../../../../types/study";
import { unit1Overview } from "./overview";
import { topic1AlgorithmsComplexity } from "./topic-1-algorithms-complexity";
import { topic2GrowthRecurrences } from "./topic-2-growth-recurrences";
import { topic3ShellAndQuickSort } from "./topic-3-shell-and-quick-sort";
import { topic4MergeAndHeapSort } from "./topic-4-merge-and-heap-sort";
import { topic5LinearSortingOrderStats } from "./topic-5-linear-sorting-order-stats";
import { unit1Practice, unit1PriorityQuestions, unit1QuickRevision } from "./revision-and-practice";

export const bcs503Unit1: UnitStudyModule = {
  unitNumber: 1,
  status: "ready",
  overview: unit1Overview,
  topics: [
    topic1AlgorithmsComplexity,
    topic2GrowthRecurrences,
    topic3ShellAndQuickSort,
    topic4MergeAndHeapSort,
    topic5LinearSortingOrderStats,
  ],
  priorityQuestions: unit1PriorityQuestions,
  quickRevision: unit1QuickRevision,
  practice: unit1Practice,
};

