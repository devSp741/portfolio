import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyWorkspace } from "../../../components/study/study-workspace";
import { getStudySubjectBySlug, STUDY_SUBJECTS } from "../../../data/study/subjects";

export function generateStaticParams() {
  return STUDY_SUBJECTS.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const data = getStudySubjectBySlug(subject);
  if (!data) {
    return { title: "Subject Not Found" };
  }

  return {
    title: `${data.overview.code} ${data.overview.title}`,
    description: `${data.overview.title} (${data.overview.code}) AKTU syllabus analysis, Unit 1 detailed 7-mark answers in English + Hinglish, diagrams, PYQs, and quick revision.`,
    alternates: {
      canonical: `/study/${data.slug}`,
    },
  };
}

export default async function SubjectStudyPage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ view?: string; tab?: string; ans?: string }>;
}) {
  const { subject } = await params;
  const resolvedSearch = await searchParams;
  const data = getStudySubjectBySlug(subject);

  if (!data) {
    notFound();
  }

  return (
    <StudyWorkspace
      subject={data}
      initialView={resolvedSearch.view}
      initialTab={resolvedSearch.tab}
      initialAnswerId={resolvedSearch.ans}
    />
  );
}
