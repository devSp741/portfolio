"use client";

import React, { useState } from "react";
import { TopicStudyModule } from "../../types/study";
import { BookOpen, ChevronDown, ChevronUp, Clock, Lightbulb } from "../icons";
import { ExamAnswer7MarkCard, StudyLanguageView } from "./exam-answer-7mark";
import { OriginBadge, PriorityBadge } from "./study-badges";
import { StudyDiagram } from "./study-diagram";

interface TopicStudyCardProps {
  topic: TopicStudyModule;
  languageView: StudyLanguageView;
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
  defaultOpen?: boolean;
}

/**
 * Topic module displaying distinctly color-coded English (Blue) and Hinglish (Amber)
 * explanations, definitions, diagrams, 7-mark answers, and 2-mark questions.
 */
export function TopicStudyCard({
  topic,
  languageView,
  preparedIds,
  onTogglePrepared,
  defaultOpen = false,
}: TopicStudyCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [showShortAnswers, setShowShortAnswers] = useState(false);

  const showEnglish = languageView !== "hinglish";
  const showHinglish = languageView !== "english";
  const isSideBySide = languageView === "side-by-side";
  const preparedCount = topic.examAnswers.filter((a) => preparedIds.has(a.id)).length;

  return (
    <section id={`topic-${topic.id}`} className="st-topic-card">
      <button
        type="button"
        className="st-topic-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <div className="st-topic-head-left">
          <span className="st-topic-num">Topic {topic.order}</span>
          <div>
            <h3>{topic.title}</h3>
            <p className="st-topic-tag">Syllabus: {topic.syllabusTag}</p>
          </div>
        </div>

        <div className="st-topic-head-right">
          <PriorityBadge priority={topic.priority} />
          <span className="st-pill-stat">
            <Clock size={13} />
            <span>{topic.estimatedMinutes} min</span>
          </span>
          <span className="st-pill-stat">
            {preparedCount}/{topic.examAnswers.length} ready
          </span>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {isOpen && (
        <div className="st-topic-content">
          {/* Topic Introduction with clear Blue (English) vs Amber (Hinglish) separation */}
          <div className={`st-intro-stack${isSideBySide ? " side-by-side" : ""}`}>
            {showEnglish && (
              <div className="st-box-english">
                <span className="st-lang-badge-en">
                  <BookOpen size={13} />
                  <span>English Topic Overview</span>
                </span>
                <p>{topic.topicIntroduction.english}</p>
              </div>
            )}
            {showHinglish && (
              <div className="st-box-hinglish">
                <span className="st-lang-badge-hi">
                  <Lightbulb size={13} />
                  <span>Hinglish Topic Samajh (Asaan Bhasha)</span>
                </span>
                <p>{topic.topicIntroduction.hinglish}</p>
              </div>
            )}
          </div>

          {/* Key Definitions */}
          {topic.keyDefinitions.length > 0 && (
            <div>
              <h4 className="st-subhead">Key Definitions &amp; Terminology</h4>
              <div className="st-defs-grid">
                {topic.keyDefinitions.map((def, idx) => (
                  <div key={idx} className="st-def-card">
                    <strong>{def.term}</strong>
                    {showEnglish && <p className="st-def-pill-en">{def.english}</p>}
                    {showHinglish && <p className="st-def-pill-hi">{def.hinglish}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Topic High-Res Diagram Gallery */}
          {topic.diagrams && topic.diagrams.length > 0 && (
            <div className="st-diagrams-grid">
              {topic.diagrams.map((d) => (
                <StudyDiagram key={d.id} id={d.id} title={d.title} caption={d.caption} />
              ))}
            </div>
          )}

          {/* 7-Mark Questions & Exam-Ready Answers */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h4 className="st-subhead" style={{ marginBottom: 0 }}>
              7-Mark Exam-Ready Questions &amp; Answers ({topic.examAnswers.length})
            </h4>
            {topic.examAnswers.map((ans, idx) => (
              <ExamAnswer7MarkCard
                key={ans.id}
                answer={ans}
                languageView={languageView}
                isPrepared={preparedIds.has(ans.id)}
                onTogglePrepared={onTogglePrepared}
                defaultExpanded={idx === 0 && defaultOpen}
              />
            ))}
          </div>

          {/* 2-Mark Conceptual Questions */}
          {topic.shortQuestions.length > 0 && (
            <div className="st-short-wrap">
              <button
                type="button"
                className="st-short-toggle"
                onClick={() => setShowShortAnswers((prev) => !prev)}
                aria-expanded={showShortAnswers}
              >
                <span>
                  Short Conceptual Questions (2 Marks — Section A) ({topic.shortQuestions.length})
                </span>
                {showShortAnswers ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {showShortAnswers && (
                <div className="st-short-list">
                  {topic.shortQuestions.map((sq) => (
                    <div key={sq.id} className="st-short-item">
                      <div className="st-hero-badges">
                        <OriginBadge origin={sq.origin} year={sq.examReference} />
                        <span className="st-badge st-badge-marks">{sq.marks} Marks</span>
                      </div>
                      <strong>{sq.question}</strong>
                      {showEnglish && <p className="st-short-en">{sq.englishAnswer}</p>}
                      {showHinglish && (
                        <p className="st-short-hi">
                          <strong>Hinglish:</strong> {sq.hinglishExplanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
