export type QuestionPriority = "Very Important" | "Important" | "Additional";

export type QuestionOrigin = "Actual PYQ" | "Predicted" | "Practice";

export type StudyDiagramId =
  | "complexity-pipeline"
  | "asymptotic-bounds"
  | "master-theorem-flow"
  | "quicksort-trees"
  | "mergesort-pyq-tree"
  | "max-heap-mapping"
  | "decision-tree-lower-bound"
  | "counting-sort-pipeline"
  | "radix-sort-passes";

export interface CourseOutcome {
  code: string;
  description: string;
  bloomLevel: string;
}

export interface ExplanationSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    title: string;
    language: string;
    code: string;
  };
}

export interface HinglishSection {
  heading: string;
  explanation: string;
  bullets?: string[];
  examTip?: string;
}

export interface ExamAnswer7Mark {
  id: string;
  question: string;
  marks: number;
  priority: QuestionPriority;
  origin: QuestionOrigin;
  examReference: string;
  relevantTopic: string;
  whyImportant: string;
  introduction: string;
  definition: string;
  mainExplanation: ExplanationSection[];
  importantPoints: Array<{ title: string; detail: string }>;
  diagram?: {
    id: StudyDiagramId;
    title: string;
    caption: string;
  };
  example: {
    title: string;
    steps: string[];
    finalResult?: string;
  };
  prosAndCons?: {
    advantages: string[];
    disadvantages: string[];
  };
  applications?: string[];
  conclusion: string;
  hinglishExplanation: {
    overview: string;
    coreConcept: HinglishSection[];
    workedExampleSummary: string;
    examWritingStrategy: string[];
  };
}

export interface ShortQuestion {
  id: string;
  question: string;
  marks: number;
  origin: QuestionOrigin;
  examReference?: string;
  englishAnswer: string;
  hinglishExplanation: string;
}

export interface TopicStudyModule {
  id: string;
  order: number;
  title: string;
  syllabusTag: string;
  estimatedMinutes: number;
  priority: QuestionPriority;
  topicIntroduction: {
    english: string;
    hinglish: string;
  };
  keyDefinitions: Array<{
    term: string;
    english: string;
    hinglish: string;
  }>;
  diagrams?: Array<{
    id: StudyDiagramId;
    title: string;
    caption: string;
  }>;
  examAnswers: ExamAnswer7Mark[];
  shortQuestions: ShortQuestion[];
}

export interface ComparisonTable {
  id: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: string;
  usage: string;
}

export interface QuickRevisionModule {
  definitions: Array<{ term: string; summary: string; hinglishCue: string }>;
  shortNotes: Array<{ title: string; points: string[] }>;
  differences: ComparisonTable[];
  terminology: Array<{ term: string; meaning: string }>;
  formulas: FormulaItem[];
  keyDiagrams: Array<{ id: StudyDiagramId; title: string; takeaway: string }>;
  rememberPoints: string[];
}

export interface PracticeQuestionItem {
  id: string;
  category: "Top 10" | "PYQ-Based" | "Concept-Based" | "Self-Assessment";
  question: string;
  marks: number;
  priority: QuestionPriority;
  origin: QuestionOrigin;
  examReference?: string;
  topicTitle: string;
  answerOutline: string[];
  hinglishHint: string;
  linkedAnswerId?: string;
}

export interface PriorityQuestionMeta {
  id: string;
  question: string;
  marks: number;
  priority: QuestionPriority;
  pyqStatus: QuestionOrigin;
  yearIfVerified: string;
  relevantTopic: string;
  whyImportant: string;
  linkedAnswerId?: string;
}

export interface UnitOverviewData {
  unitNumber: number;
  unitRoman: string;
  title: string;
  officialSyllabusText: string;
  proposedLectures: number;
  introductionEnglish: string;
  introductionHinglish: string;
  completeTopics: string[];
  importantTopics: string[];
  highPriorityTopics: string[];
  examPatternNotes: string[];
}

export interface UnitStudyModule {
  unitNumber: number;
  status: "ready" | "queued";
  overview: UnitOverviewData;
  topics: TopicStudyModule[];
  priorityQuestions: PriorityQuestionMeta[];
  quickRevision?: QuickRevisionModule;
  practice?: PracticeQuestionItem[];
}

export interface UnitSyllabusSummary {
  unitNumber: number;
  unitRoman: string;
  title: string;
  proposedLectures: number;
  officialTopicsText: string;
  topicsBreakdown: Array<{
    name: string;
    priority: QuestionPriority;
    examRelevance: string;
  }>;
  importantTopics: string[];
  pyqHighlights: Array<{
    question: string;
    status: QuestionOrigin;
    yearAndMarks: string;
    priority: QuestionPriority;
  }>;
}

export interface SubjectOverviewData {
  code: string;
  title: string;
  university: string;
  program: string;
  lectureScheme: string;
  examPatternSummary: string;
  courseOutcomes: CourseOutcome[];
  textbooks: string[];
  unitSummaries: UnitSyllabusSummary[];
  initialTop7MarkQuestions: PriorityQuestionMeta[];
  pyqNotes: string[];
}

export interface SubjectStudyData {
  slug: string;
  overview: SubjectOverviewData;
  units: UnitStudyModule[];
}

