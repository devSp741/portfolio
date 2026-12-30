"use client";

import React from "react";
import { SubjectOverviewData } from "../../types/study";
import { ArrowRight, Award, BookOpen, Target } from "../icons";
import { QuestionPriorityList } from "./question-priority-list";
import { OriginBadge, PriorityBadge } from "./study-badges";

interface SubjectOverviewPanelProps {
  overview: SubjectOverviewData;
  onSelectUnit: (unitNumber: number) => void;
  onOpenAnswer: (unitNumber: number, answerId: string) => void;
}

/**
 * Complete Subject Syllabus Analysis, CO mapping, PYQ-based Priority Classification,
 * and Initial Top 7-Mark Questions across all 5 units.
 */
export function SubjectOverviewPanel({
  overview,
  onSelectUnit,
  onOpenAnswer,
}: SubjectOverviewPanelProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="st-card">
        <div className="st-hero-badges" style={{ marginBottom: 10 }}>
          <span className="st-badge st-badge-pyq">{overview.code}</span>
          <span className="st-badge st-badge-marks">{overview.lectureScheme}</span>
          <span className="st-badge st-badge-very-imp">Primary Focus: 7-Mark Answers</span>
        </div>
        <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>{overview.title}</h2>
        <p style={{ margin: "0 0 10px", color: "var(--st-muted)", fontSize: 14 }}>
          {overview.university} • {overview.program}
        </p>
        <p style={{ margin: 0, color: "#e2e8f0" }}>{overview.examPatternSummary}</p>

        <div className="st-pyq-notes">
          <strong>PYQ Verification &amp; Marks Policy:</strong>
          <ul className="st-list">
            {overview.pyqNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Course Outcomes */}
      <div className="st-card">
        <div className="st-card-head" style={{ marginBottom: 14 }}>
          <div className="st-card-title-row">
            <Target size={18} />
            <h3>Official Course Outcomes (CO1–CO5)</h3>
          </div>
        </div>
        <div className="st-co-grid">
          {overview.courseOutcomes.map((co) => (
            <div key={co.code} className="st-co-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong style={{ color: "#93c5fd" }}>{co.code}</strong>
                <span style={{ color: "#6ee7b7", fontSize: 12.5, fontWeight: 700 }}>
                  {co.bloomLevel}
                </span>
              </div>
              <p>{co.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Unit-wise Syllabus & PYQ Priority */}
      <div className="st-card">
        <div className="st-card-head" style={{ marginBottom: 14 }}>
          <div className="st-card-title-row">
            <BookOpen size={18} />
            <h3>Complete Unit-Wise Syllabus Structure &amp; PYQ Priority</h3>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {overview.unitSummaries.map((u) => (
            <article
              key={u.unitNumber}
              style={{
                padding: 18,
                borderRadius: 12,
                border: "1px solid var(--st-border-strong)",
                background: "#0b1220",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 12,
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#60a5fa",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Unit {u.unitRoman} • {u.proposedLectures} Proposed Lectures
                  </span>
                  <h4 style={{ margin: "3px 0 0", fontSize: 18 }}>{u.title}</h4>
                </div>
                <button
                  type="button"
                  className={`st-btn ${u.unitNumber === 1 ? "st-btn-primary" : "st-btn-ghost"}`}
                  onClick={() => onSelectUnit(u.unitNumber)}
                >
                  <span>
                    {u.unitNumber === 1 ? "Study Unit 1 Now" : `Preview Unit ${u.unitNumber}`}
                  </span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <p className="st-official-syllabus">
                <strong>Official Syllabus:</strong> {u.officialTopicsText}
              </p>

              <div className="st-topic-priority-grid">
                {u.topicsBreakdown.map((t, idx) => (
                  <div key={idx} className="st-tp-item">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <strong>{t.name}</strong>
                      <PriorityBadge priority={t.priority} />
                    </div>
                    <p>{t.examRelevance}</p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: 14,
                  borderRadius: 10,
                  border: "1px solid var(--st-border)",
                  background: "rgba(15, 23, 42, 0.7)",
                }}
              >
                <strong style={{ display: "block", fontSize: 13.5, marginBottom: 8 }}>
                  Key PYQ &amp; 7-Mark Trends (Unit {u.unitRoman}):
                </strong>
                <ul className="st-pyq-mini-list">
                  {u.pyqHighlights.map((h, idx) => (
                    <li key={idx}>
                      <div className="st-answer-meta-row">
                        <PriorityBadge priority={h.priority} />
                        <OriginBadge origin={h.status} year={h.yearAndMarks} />
                      </div>
                      <span>{h.question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <QuestionPriorityList
        title="Initial Priority List: Most Important 7-Mark Questions (All Units)"
        subtitle="Verified AKTU PYQs and high-probability predicted 7-mark questions prioritized by exam frequency."
        questions={overview.initialTop7MarkQuestions}
        onOpenAnswer={(ansId) => onOpenAnswer(1, ansId)}
      />

      <div className="st-card">
        <div className="st-card-head" style={{ marginBottom: 12 }}>
          <div className="st-card-title-row">
            <Award size={18} />
            <h3>Official Prescribed Textbooks (AKTU BCS503)</h3>
          </div>
        </div>
        <ol className="st-numbered-list">
          {overview.textbooks.map((book, idx) => (
            <li key={idx}>{book}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
