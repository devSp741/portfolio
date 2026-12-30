"use client";

import React, { useMemo, useState } from "react";
import { PriorityQuestionMeta, QuestionOrigin, QuestionPriority } from "../../types/study";
import { ArrowRight } from "../icons";
import { MarksBadge, OriginBadge, PriorityBadge } from "./study-badges";

interface QuestionPriorityListProps {
  title: string;
  subtitle?: string;
  questions: PriorityQuestionMeta[];
  onOpenAnswer?: (answerId: string) => void;
}

/**
 * Filterable priority-ranked question view (Very Important / Important / Additional)
 * cleanly distinguishing Actual PYQs from Predicted and Practice questions.
 */
export function QuestionPriorityList({
  title,
  subtitle,
  questions,
  onOpenAnswer,
}: QuestionPriorityListProps) {
  const [priorityFilter, setPriorityFilter] = useState<"All" | QuestionPriority>("All");
  const [originFilter, setOriginFilter] = useState<"All" | QuestionOrigin>("All");

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (priorityFilter !== "All" && q.priority !== priorityFilter) return false;
      if (originFilter !== "All" && q.pyqStatus !== originFilter) return false;
      return true;
    });
  }, [questions, priorityFilter, originFilter]);

  return (
    <div className="st-card">
      <div className="st-panel-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="st-filter-row">
          <div className="st-filter-group" role="group" aria-label="Filter by priority">
            {(["All", "Very Important", "Important", "Additional"] as const).map((p) => (
              <button
                key={p}
                type="button"
                className={`st-filter-btn${priorityFilter === p ? " active" : ""}`}
                onClick={() => setPriorityFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="st-filter-group" role="group" aria-label="Filter by PYQ status">
            {(["All", "Actual PYQ", "Predicted", "Practice"] as const).map((o) => (
              <button
                key={o}
                type="button"
                className={`st-filter-btn${originFilter === o ? " active" : ""}`}
                onClick={() => setOriginFilter(o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="st-q-list">
        {filtered.length === 0 ? (
          <p style={{ margin: 0, color: "var(--st-muted)" }}>
            No questions match this filter combination.
          </p>
        ) : (
          filtered.map((q, idx) => (
            <div key={q.id} className="st-q-row">
              <div className="st-q-idx">{String(idx + 1).padStart(2, "0")}</div>
              <div className="st-q-main">
                <div className="st-answer-meta-row">
                  <PriorityBadge priority={q.priority} />
                  <OriginBadge origin={q.pyqStatus} year={q.yearIfVerified} />
                  <MarksBadge marks={q.marks} />
                  <span className="st-topic-chip">{q.relevantTopic}</span>
                </div>
                <p className="st-q-text">{q.question}</p>
                <p className="st-q-why">{q.whyImportant}</p>
              </div>
              {q.linkedAnswerId && onOpenAnswer && (
                <button
                  type="button"
                  className="st-btn st-btn-ghost"
                  onClick={() => onOpenAnswer(q.linkedAnswerId!)}
                >
                  <span>View Answer</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
