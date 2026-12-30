"use client";

import React from "react";
import { SubjectStudyData } from "../../types/study";
import { QuestionPriorityList } from "./question-priority-list";
import { QuickRevisionPanel } from "./quick-revision-panel";

interface PyqRepositoryPanelProps {
  mode: "pyqs" | "important" | "final-revision";
  subject: SubjectStudyData;
  onOpenUnitAnswer: (unitNumber: number, answerId: string) => void;
}

/**
 * Subject-level views for Verified PYQs, Most Important 7-Mark Questions,
 * and Final Subject Revision.
 */
export function PyqRepositoryPanel({
  mode,
  subject,
  onOpenUnitAnswer,
}: PyqRepositoryPanelProps) {
  const unit1 = subject.units.find((u) => u.unitNumber === 1);
  const allUnit1Questions = unit1?.priorityQuestions || [];

  if (mode === "pyqs") {
    const actualPyqs = allUnit1Questions.filter((q) => q.pyqStatus === "Actual PYQ");
    const otherUnitPyqs = subject.overview.unitSummaries
      .filter((u) => u.unitNumber > 1)
      .flatMap((u) =>
        u.pyqHighlights
          .filter((h) => h.status === "Actual PYQ")
          .map((h, i) => ({
            id: `u${u.unitNumber}-pyq-${i}`,
            question: h.question,
            marks: h.yearAndMarks.includes("10") ? 10 : 7,
            priority: h.priority,
            pyqStatus: h.status,
            yearIfVerified: h.yearAndMarks,
            relevantTopic: `Unit ${u.unitRoman}: ${u.title}`,
            whyImportant: `Verified AKTU PYQ trend identified during syllabus & paper analysis for Unit ${u.unitRoman}.`,
          }))
      );

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="st-card">
          <h3 style={{ margin: "0 0 8px", fontSize: 19 }}>
            Verified AKTU Previous Year Question Bank ({subject.overview.code})
          </h3>
          <p style={{ margin: 0, color: "var(--st-text-soft)" }}>
            Sirf verified AKTU KCS503 (2021–24, 10 marks) aur BCS503 (2024–25 pattern, 7 marks)
            questions hi Actual PYQ ke roop me listed hain. Koi bhi fake year ya fabricated paper
            reference nahi hai.
          </p>
        </div>

        <QuestionPriorityList
          title="Verified Actual PYQs (Unit 1 Detailed + Units 2–5 Identified)"
          questions={[...actualPyqs, ...otherUnitPyqs]}
          onOpenAnswer={(ansId) => onOpenUnitAnswer(1, ansId)}
        />
      </div>
    );
  }

  if (mode === "important") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <QuestionPriorityList
          title="Most Important 7-Mark Questions (Subject Priority Rank)"
          subtitle="High-probability questions combining Unit 1 solved 7-mark answers and Units 2–5 priority topics."
          questions={[
            ...subject.overview.initialTop7MarkQuestions,
            ...allUnit1Questions.filter(
              (q) =>
                !subject.overview.initialTop7MarkQuestions.some(
                  (top) => top.linkedAnswerId && top.linkedAnswerId === q.linkedAnswerId
                )
            ),
          ]}
          onOpenAnswer={(ansId) => onOpenUnitAnswer(1, ansId)}
        />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="st-card">
        <div className="st-hero-badges" style={{ marginBottom: 10 }}>
          <span className="st-badge st-badge-pyq">Progressive Final Revision</span>
          <span className="st-badge st-badge-marks">1 / 5 Units Complete</span>
        </div>
        <h3 style={{ margin: "0 0 8px", fontSize: 20 }}>Subject-Level Final Revision Hub</h3>
        <p style={{ margin: "0 0 12px", color: "var(--st-text-soft)" }}>
          Final Subject Revision me Top 30 questions, repeated PYQs, formulas aur unit comparisons
          aggregate honge jab saare 5 units complete ho jayenge. Niche Unit 1 ka complete Quick
          Revision abhi active hai.
        </p>

        <div className="st-pyq-notes" style={{ marginTop: 0 }}>
          <strong>Preparation Status:</strong>
          <ul className="st-list">
            <li>Unit I (Introduction &amp; Sorting) — Complete 7-mark answers + diagrams ready</li>
            <li>Unit II (Advanced Data Structures) — Syllabus analysed, notes queued</li>
            <li>Unit III (Divide &amp; Conquer, Greedy) — Syllabus analysed, notes queued</li>
            <li>Unit IV (DP, Backtracking, Branch &amp; Bound) — Syllabus analysed, notes queued</li>
            <li>Unit V (Selected Topics &amp; NP-Completeness) — Syllabus analysed, notes queued</li>
          </ul>
        </div>
      </div>

      {unit1?.quickRevision && (
        <QuickRevisionPanel unitTitle={unit1.overview.title} revision={unit1.quickRevision} />
      )}
    </div>
  );
}
