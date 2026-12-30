"use client";

import React, { useEffect, useState } from "react";
import { UnitStudyModule, UnitSyllabusSummary } from "../../types/study";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Lightbulb,
  ListChecks,
} from "../icons";
import { StudyLanguageView } from "./exam-answer-7mark";
import { QuestionPriorityList } from "./question-priority-list";
import { QuickRevisionPanel } from "./quick-revision-panel";
import { OriginBadge, PriorityBadge } from "./study-badges";
import { TopicStudyCard } from "./topic-study-card";
import { UnitPracticePanel } from "./unit-practice-panel";

export type UnitTabId = "overview" | "topics" | "questions" | "revision" | "practice";

interface UnitViewProps {
  unit: UnitStudyModule;
  syllabusSummary?: UnitSyllabusSummary;
  languageView: StudyLanguageView;
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
  focusAnswerId: string | null;
  onClearFocusAnswer: () => void;
  activeTab: UnitTabId;
  onChangeTab: (tab: UnitTabId) => void;
}

/**
 * Unit workspace displaying Unit Overview, Topic-Wise Notes (with English/Hinglish colors),
 * Priority Questions, Quick Revision, and Unit Practice.
 */
export function UnitView({
  unit,
  syllabusSummary,
  languageView,
  preparedIds,
  onTogglePrepared,
  focusAnswerId,
  onClearFocusAnswer,
  activeTab,
  onChangeTab,
}: UnitViewProps) {
  const [expandAllTopics, setExpandAllTopics] = useState(false);

  useEffect(() => {
    if (!focusAnswerId) return;
    const timer = setTimeout(() => {
      const target = document.getElementById(`ans-${focusAnswerId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        onClearFocusAnswer();
      }
    }, 90);
    return () => clearTimeout(timer);
  }, [focusAnswerId, activeTab, onClearFocusAnswer]);

  const showEnglish = languageView !== "hinglish";
  const showHinglish = languageView !== "english";
  const isSideBySide = languageView === "side-by-side";

  if (unit.status === "queued" && syllabusSummary) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="st-card">
          <div className="st-hero-badges" style={{ marginBottom: 10 }}>
            <span className="st-badge st-badge-marks">Unit {unit.overview.unitRoman}</span>
            <span className="st-badge st-badge-pred">
              Syllabus Analysed • Detailed Notes Queued Next
            </span>
          </div>
          <h2 style={{ margin: "0 0 10px", fontSize: 22 }}>{unit.overview.title}</h2>
          <p className="st-official-syllabus">
            <strong>Official Syllabus ({unit.overview.proposedLectures} Lectures):</strong>{" "}
            {unit.overview.officialSyllabusText}
          </p>
          <p style={{ margin: "12px 0 0", color: "var(--st-muted)" }}>
            Unit-by-unit workflow ke mutabik abhi Unit 1 poori tarah ready hai. Niche Unit{" "}
            {unit.overview.unitRoman} ke saare important topics aur PYQ priorities diye gaye hain —
            jab aap bolein, hum Unit {unit.overview.unitNumber} ke full 7-mark notes aur diagrams
            prepare kar denge.
          </p>
        </div>

        <div className="st-card">
          <h3 className="st-subhead">Topic-Wise Syllabus &amp; Priority Analysis</h3>
          <div className="st-topic-priority-grid">
            {syllabusSummary.topicsBreakdown.map((t, idx) => (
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
        </div>

        <div className="st-card">
          <h3 className="st-subhead">Identified PYQ &amp; 7-Mark Focus Questions</h3>
          <ul className="st-pyq-mini-list">
            {syllabusSummary.pyqHighlights.map((h, idx) => (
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
      </div>
    );
  }

  const jumpToAnswer = (answerId: string) => {
    onChangeTab("topics");
    setExpandAllTopics(true);
    setTimeout(() => {
      const el = document.getElementById(`ans-${answerId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 90);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Unit Header & Sub-navigation */}
      <div className="st-card">
        <div className="st-hero-badges" style={{ marginBottom: 8 }}>
          <span className="st-badge st-badge-pyq">Unit {unit.overview.unitRoman}</span>
          <span className="st-badge st-badge-marks">
            {unit.overview.proposedLectures} Lectures
          </span>
          <span className="st-badge st-badge-imp">
            Blue = English Exam Answer • Amber = Easy Hinglish
          </span>
        </div>
        <h2 style={{ margin: 0, fontSize: 23, fontWeight: 700 }}>{unit.overview.title}</h2>

        <div className="st-unit-tabs" role="tablist" aria-label="Unit sections">
          {[
            { id: "overview" as const, label: "Unit Overview", icon: <BookOpen size={15} /> },
            {
              id: "topics" as const,
              label: `Topic Notes (${unit.topics.length})`,
              icon: <Layers size={15} />,
            },
            {
              id: "questions" as const,
              label: `Important Questions (${unit.priorityQuestions.length})`,
              icon: <FileText size={15} />,
            },
            { id: "revision" as const, label: "Quick Revision", icon: <CheckCircle2 size={15} /> },
            {
              id: "practice" as const,
              label: `Unit Practice (${unit.practice?.length || 0})`,
              icon: <ListChecks size={15} />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`st-unit-tab${activeTab === tab.id ? " active" : ""}`}
              onClick={() => onChangeTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab A: Unit Overview */}
      {activeTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="st-card">
            <h3 className="st-subhead">Official Unit {unit.overview.unitRoman} Syllabus</h3>
            <p className="st-official-syllabus" style={{ marginBottom: 16 }}>
              {unit.overview.officialSyllabusText}
            </p>

            <div className={`st-intro-stack${isSideBySide ? " side-by-side" : ""}`}>
              {showEnglish && (
                <div className="st-box-english">
                  <span className="st-lang-badge-en">
                    <BookOpen size={13} />
                    <span>English Unit Overview</span>
                  </span>
                  <p>{unit.overview.introductionEnglish}</p>
                </div>
              )}
              {showHinglish && (
                <div className="st-box-hinglish">
                  <span className="st-lang-badge-hi">
                    <Lightbulb size={13} />
                    <span>Hinglish Unit Overview (Asaan Samajh)</span>
                  </span>
                  <p>{unit.overview.introductionHinglish}</p>
                </div>
              )}
            </div>
          </div>

          <div className="st-three-col-panels">
            <div className="st-card">
              <h4 className="st-subhead">Complete Topic List</h4>
              <ul className="st-list">
                {unit.overview.completeTopics.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="st-card">
              <h4 className="st-subhead">Important Topics</h4>
              <ul className="st-list">
                {unit.overview.importantTopics.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="st-card">
              <h4 className="st-subhead">High-Priority Exam Topics</h4>
              <ul className="st-list">
                {unit.overview.highPriorityTopics.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="st-card">
            <h4 className="st-subhead">Relevant AKTU Examination Patterns</h4>
            <ul className="st-list">
              {unit.overview.examPatternNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab B: Topic-Wise Detailed Notes */}
      {activeTab === "topics" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            className="st-card"
            style={{
              padding: "14px 18px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span style={{ color: "var(--st-text-soft)", fontSize: 14 }}>
              Tip: <strong>Blue box</strong> me university exam answer likha hai, aur uske niche{" "}
              <strong style={{ color: "#fcd34d" }}>Amber box</strong> me concept asaan Hinglish me
              samjhaya gaya hai.
            </span>
            <button
              type="button"
              className="st-btn st-btn-ghost"
              onClick={() => setExpandAllTopics((prev) => !prev)}
            >
              {expandAllTopics ? "Collapse Topics" : "Expand All Topics"}
            </button>
          </div>

          {unit.topics.map((topic, idx) => (
            <TopicStudyCard
              key={`${topic.id}-${expandAllTopics ? "open" : "auto"}`}
              topic={topic}
              languageView={languageView}
              preparedIds={preparedIds}
              onTogglePrepared={onTogglePrepared}
              defaultOpen={
                expandAllTopics ||
                idx === 0 ||
                Boolean(focusAnswerId && topic.examAnswers.some((a) => a.id === focusAnswerId))
              }
            />
          ))}
        </div>
      )}

      {/* Tab C: Priority Questions */}
      {activeTab === "questions" && (
        <QuestionPriorityList
          title={`Unit ${unit.overview.unitRoman} Priority-Classified Questions`}
          subtitle="Verified AKTU PYQs and predicted 7-mark questions prioritized by exam frequency."
          questions={unit.priorityQuestions}
          onOpenAnswer={jumpToAnswer}
        />
      )}

      {/* Tab D: Quick Revision */}
      {activeTab === "revision" && unit.quickRevision && (
        <QuickRevisionPanel unitTitle={unit.overview.title} revision={unit.quickRevision} />
      )}

      {/* Tab E: Unit Practice */}
      {activeTab === "practice" && unit.practice && (
        <UnitPracticePanel
          unitTitle={unit.overview.title}
          items={unit.practice}
          preparedIds={preparedIds}
          onTogglePrepared={onTogglePrepared}
          onOpenAnswer={jumpToAnswer}
        />
      )}
    </div>
  );
}
