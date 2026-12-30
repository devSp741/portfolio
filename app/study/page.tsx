import type { Metadata } from "next";
import { StudyHub } from "../../components/study/study-hub";
import { STUDY_SUBJECTS } from "../../data/study/subjects";

export const metadata: Metadata = {
  title: "AKTU Study Hub — Syllabus & 7-Mark Preparation",
  alternates: {
    canonical: "/study",
  },
};

export default function StudyIndexPage() {
  return <StudyHub subjects={STUDY_SUBJECTS} />;
}

