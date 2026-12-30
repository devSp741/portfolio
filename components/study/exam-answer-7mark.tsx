"use client";

import React, { useState } from "react";
import { ExamAnswer7Mark } from "../../types/study";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Lightbulb,
} from "../icons";
import { MarksBadge, OriginBadge, PriorityBadge } from "./study-badges";
import { StudyDiagram } from "./study-diagram";

export type StudyLanguageView = "stacked" | "side-by-side" | "english" | "hinglish";

interface ExamAnswer7MarkCardProps {
  answer: ExamAnswer7Mark;
  languageView: StudyLanguageView;
  isPrepared: boolean;
  onTogglePrepared: (id: string) => void;
  defaultExpanded?: boolean;
}

/**
 * Renders a 7-Mark AKTU Exam Answer with unmistakable color separation:
 * - Royal Cobalt Blue container = Formal English Exam-Ready Answer
 * - Warm Amber Gold container = Easy Hinglish Concept Explanation
 */
export function ExamAnswer7MarkCard({
  answer,
  languageView,
  isPrepared,
  onTogglePrepared,
  defaultExpanded = false,
}: ExamAnswer7MarkCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const showEnglish = languageView !== "hinglish";
  const showHinglish = languageView !== "english";
  const isSideBySide = languageView === "side-by-side";

  return (
    <article
      id={`ans-${answer.id}`}
      className={`st-answer-card${expanded ? " expanded" : ""}${isPrepared ? " prepared" : ""}`}
    >
      <div className="st-answer-header">
        <div className="st-answer-meta-row">
          <PriorityBadge priority={answer.priority} />
          <OriginBadge origin={answer.origin} year={answer.examReference} />
          <MarksBadge marks={answer.marks} />
          <span className="st-topic-chip">{answer.relevantTopic}</span>
        </div>

        <h4 className="st-answer-question">{answer.question}</h4>
        <p className="st-answer-why">
          <strong>Exam Focus:</strong> {answer.whyImportant}
        </p>

        <div className="st-answer-actions">
          <button
            type="button"
            className="st-btn st-btn-primary"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            <span>{expanded ? "Hide Answer" : "Open 7-Mark Answer (English + Hinglish)"}</span>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          <button
            type="button"
            className={`st-btn ${isPrepared ? "st-btn-prepared" : "st-btn-ghost"}`}
            onClick={() => onTogglePrepared(answer.id)}
          >
            <CheckCircle2 size={16} />
            <span>{isPrepared ? "Prepared" : "Mark Prepared"}</span>
          </button>
        </div>
      </div>

      {expanded && (
        <div className={`st-answer-body ${isSideBySide ? "side-by-side" : "stacked"}`}>
          {showEnglish && (
            <div className="st-pane-english">
              <div className="st-pane-top">
                <span className="st-lang-badge-en">
                  <BookOpen size={14} />
                  <span>ENGLISH • EXAM ME YEH LIKHNA HAI ({answer.marks} MARKS)</span>
                </span>
                {showHinglish && !isSideBySide && (
                  <a href={`#hi-${answer.id}`} className="st-jump-hi-link">
                    Hinglish Samajh Par Jao ↓
                  </a>
                )}
              </div>

              <div className="st-section-block">
                <h5>1. Introduction</h5>
                <p>{answer.introduction}</p>
              </div>

              <div className="st-section-block">
                <h5>2. Definition</h5>
                <p className="st-callout-def">{answer.definition}</p>
              </div>

              <div className="st-section-block">
                <h5>3. Main Explanation &amp; Algorithm</h5>
                {answer.mainExplanation.map((sec, idx) => (
                  <div key={idx} className="st-subsec">
                    <h6>{sec.heading}</h6>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="st-list">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {sec.codeBlock && (
                      <div className="st-code-wrap">
                        <div className="st-code-title">
                          <Code2 size={14} />
                          <span>{sec.codeBlock.title}</span>
                        </div>
                        <pre className="st-code">
                          <code>{sec.codeBlock.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="st-section-block">
                <h5>4. Important Exam Points</h5>
                <ol className="st-numbered-list">
                  {answer.importantPoints.map((pt, idx) => (
                    <li key={idx}>
                      <strong>{pt.title}:</strong> {pt.detail}
                    </li>
                  ))}
                </ol>
              </div>

              {answer.diagram && (
                <div className="st-section-block">
                  <h5>5. Labelled Diagram</h5>
                  <StudyDiagram
                    id={answer.diagram.id}
                    title={answer.diagram.title}
                    caption={answer.diagram.caption}
                  />
                </div>
              )}

              <div className="st-section-block">
                <h5>6. Step-by-Step Numerical / Example</h5>
                <div className="st-example-box">
                  <strong>{answer.example.title}</strong>
                  <ol className="st-numbered-list">
                    {answer.example.steps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                  {answer.example.finalResult && (
                    <p className="st-final-result">{answer.example.finalResult}</p>
                  )}
                </div>
              </div>

              {answer.prosAndCons && (
                <div className="st-section-block">
                  <h5>7. Advantages &amp; Disadvantages</h5>
                  <div className="st-pros-cons">
                    <div>
                      <strong>Advantages</strong>
                      <ul className="st-list">
                        {answer.prosAndCons.advantages.map((a, idx) => (
                          <li key={idx}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong>Disadvantages</strong>
                      <ul className="st-list">
                        {answer.prosAndCons.disadvantages.map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {answer.applications && answer.applications.length > 0 && (
                <div className="st-section-block">
                  <h5>8. Practical Applications</h5>
                  <ul className="st-list">
                    {answer.applications.map((app, idx) => (
                      <li key={idx}>{app}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="st-section-block">
                <h5>9. Conclusion</h5>
                <p>{answer.conclusion}</p>
              </div>
            </div>
          )}

          {showHinglish && (
            <div id={`hi-${answer.id}`} className="st-pane-hinglish">
              <div className="st-pane-top">
                <span className="st-lang-badge-hi">
                  <Lightbulb size={14} />
                  <span>HINGLISH • ASAAN BHASHA ME SAMAJHO</span>
                </span>
              </div>

              <div className="st-section-block">
                <h5>Seedha Matlab (Quick Intuition)</h5>
                <p>{answer.hinglishExplanation.overview}</p>
              </div>

              {answer.hinglishExplanation.coreConcept.map((sec, idx) => (
                <div key={idx} className="st-section-block">
                  <h5>{sec.heading}</h5>
                  <p>{sec.explanation}</p>
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="st-list">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.examTip && (
                    <p className="st-exam-tip">
                      <strong>AKTU Exam Trick:</strong> {sec.examTip}
                    </p>
                  )}
                </div>
              ))}

              <div className="st-section-block">
                <h5>Example Ko Asaan Tarike Se Samjho</h5>
                <p>{answer.hinglishExplanation.workedExampleSummary}</p>
              </div>

              <div className="st-section-block">
                <h5>7 Marks Lene Ka Easy Checklist</h5>
                <ul className="st-list">
                  {answer.hinglishExplanation.examWritingStrategy.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
