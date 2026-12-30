"use client";

import React, { useMemo, useState } from "react";
import { PracticeQuestionItem } from "../../types/study";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from "../icons";
import { MarksBadge, OriginBadge, PriorityBadge } from "./study-badges";

interface UnitPracticePanelProps {
  unitTitle: string;
  items: PracticeQuestionItem[];
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
  onOpenAnswer?: (answerId: string) => void;
}

/**
 * Practice & self-assessment module: Top 10 Questions, PYQ-based drills,
 * concept-based drills, and revealable Hinglish/English hints.
 */
export function UnitPracticePanel({
  unitTitle,
  items,
  preparedIds,
  onTogglePrepared,
  onOpenAnswer,
}: UnitPracticePanelProps) {
  const [category, setCategory] = useState<"All" | PracticeQuestionItem["category"]>("All");
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const categories: Array<"All" | PracticeQuestionItem["category"]> = [
    "All",
    "Top 10",
    "PYQ-Based",
    "Concept-Based",
    "Self-Assessment",
  ];

  const filtered = useMemo(() => {
    if (category === "All") return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const completedCount = items.filter((item) => preparedIds.has(item.id)).length;

  const toggleHint = (id: string) => {
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="st-card">
        <div className="st-panel-head" style={{ marginBottom: 0 }}>
          <div>
            <h3>Unit Practice &amp; Self-Assessment — {unitTitle}</h3>
            <p>
              Solve these questions on paper in 12–15 minutes each ({completedCount}/{items.length}{" "}
              practiced).
            </p>
          </div>

          <div className="st-filter-group" role="group" aria-label="Practice category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`st-filter-btn${category === cat ? " active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map((item, idx) => {
          const isHintOpen = Boolean(openHints[item.id]);
          const isDone = preparedIds.has(item.id);
          return (
            <article key={item.id} className={`st-practice-card${isDone ? " prepared" : ""}`}>
              <div className="st-answer-meta-row">
                <span className="st-badge st-badge-cat">{item.category}</span>
                <PriorityBadge priority={item.priority} />
                <OriginBadge origin={item.origin} year={item.examReference} />
                <MarksBadge marks={item.marks} />
                <span className="st-topic-chip">{item.topicTitle}</span>
              </div>

              <h4 className="st-practice-q">
                {idx + 1}. {item.question}
              </h4>

              <div className="st-answer-actions">
                <button
                  type="button"
                  className="st-btn st-btn-ghost"
                  onClick={() => toggleHint(item.id)}
                  aria-expanded={isHintOpen}
                >
                  <span>{isHintOpen ? "Hide Answer Outline" : "Show Answer Outline & Hint"}</span>
                  {isHintOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>

                <button
                  type="button"
                  className={`st-btn ${isDone ? "st-btn-prepared" : "st-btn-ghost"}`}
                  onClick={() => onTogglePrepared(item.id)}
                >
                  <CheckCircle2 size={15} />
                  <span>{isDone ? "Practiced" : "Mark Practiced"}</span>
                </button>

                {item.linkedAnswerId && onOpenAnswer && (
                  <button
                    type="button"
                    className="st-btn st-btn-primary"
                    onClick={() => onOpenAnswer(item.linkedAnswerId!)}
                  >
                    <span>Full 7-Mark Answer</span>
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>

              {isHintOpen && (
                <div className="st-hint-drawer">
                  <div>
                    <strong style={{ color: "#93c5fd" }}>Expected 7-Mark Answer Structure:</strong>
                    <ol className="st-numbered-list">
                      {item.answerOutline.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ol>
                  </div>
                  <p className="st-exam-tip">
                    <strong>Hinglish Strategy Hint:</strong> {item.hinglishHint}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
