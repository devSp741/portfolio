"use client";

import React from "react";
import { QuickRevisionModule } from "../../types/study";
import { StudyDiagram } from "./study-diagram";

interface QuickRevisionPanelProps {
  unitTitle: string;
  revision: QuickRevisionModule;
}

/**
 * High-yield exam revision sheet: definitions, key differences, formulas,
 * terminology, high-res visual diagrams, and AKTU exam hall reminders.
 */
export function QuickRevisionPanel({ unitTitle, revision }: QuickRevisionPanelProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="st-card">
        <div className="st-panel-head" style={{ marginBottom: 0 }}>
          <div>
            <h3>Quick Revision — {unitTitle}</h3>
            <p>
              Last-day exam sheet covering definitions, comparisons, formulas &amp; high-yield
              exam hall tips.
            </p>
          </div>
        </div>
      </div>

      {/* Definitions */}
      <div className="st-card">
        <h4 className="st-subhead">1. Must-Know Definitions (English + Hinglish Cue)</h4>
        <div className="st-defs-grid">
          {revision.definitions.map((d, i) => (
            <div key={i} className="st-def-card">
              <strong>{d.term}</strong>
              <p className="st-def-pill-en">{d.summary}</p>
              <p className="st-def-pill-hi">{d.hinglishCue}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Differences Tables */}
      <div className="st-card">
        <h4 className="st-subhead">2. Key Differences &amp; Comparisons</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {revision.differences.map((tbl) => (
            <div key={tbl.id}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <strong style={{ fontSize: 15 }}>{tbl.title}</strong>
                {tbl.subtitle && (
                  <span style={{ fontSize: 13, color: "var(--st-muted)" }}>{tbl.subtitle}</span>
                )}
              </div>
              <div className="st-table-scroll">
                <table className="st-table">
                  <thead>
                    <tr>
                      {tbl.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formulas */}
      <div className="st-card">
        <h4 className="st-subhead">3. Important Formulas &amp; Bounds</h4>
        <div className="st-formula-grid">
          {revision.formulas.map((f, i) => (
            <div key={i} className="st-formula-card">
              <strong style={{ fontSize: 15 }}>{f.name}</strong>
              <code className="st-formula-expr">{f.expression}</code>
              <p className="st-formula-vars">{f.variables}</p>
              <span className="st-formula-use">{f.usage}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Short Notes & Terminology */}
      <div className="st-two-col-panels">
        <div className="st-card">
          <h4 className="st-subhead">4. Short Notes</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {revision.shortNotes.map((sn, i) => (
              <div key={i} className="st-sn-card">
                <strong style={{ fontSize: 15 }}>{sn.title}</strong>
                <ul className="st-list">
                  {sn.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="st-card">
          <h4 className="st-subhead">5. Important Terminology</h4>
          <dl className="st-term-list">
            {revision.terminology.map((t, i) => (
              <div key={i} className="st-term-row">
                <dt>{t.term}</dt>
                <dd>{t.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Key Diagrams */}
      <div className="st-card">
        <h4 className="st-subhead">6. Key Exam Diagrams to Practice Drawing</h4>
        <div className="st-diagrams-grid">
          {revision.keyDiagrams.map((d) => (
            <StudyDiagram key={d.id} id={d.id} title={d.title} caption={d.takeaway} />
          ))}
        </div>
      </div>

      {/* Exam Hall Points */}
      <div className="st-card" style={{ borderLeft: "5px solid #f59e0b", background: "#17140d" }}>
        <h4 className="st-subhead" style={{ color: "#fcd34d" }}>
          7. Important Points to Remember in AKTU Exam Hall
        </h4>
        <ol className="st-numbered-list" style={{ color: "#fef3c7" }}>
          {revision.rememberPoints.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
