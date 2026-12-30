"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { SubjectStudyData } from "../../types/study";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  Layers,
  ListChecks,
  Sparkles,
} from "../icons";
import { OriginBadge, PriorityBadge } from "./study-badges";
import { StudyShell } from "./study-shell";

interface StudyHubProps {
  subjects: SubjectStudyData[];
}

const STORAGE_PREFIX = "aktu_study_prepared_v1_";
const PREPARED_EVENT = "aktu-study-prepared-change";

function subscribePreparedStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(PREPARED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREPARED_EVENT, callback);
  };
}

/**
 * AKTU Study Hub Dashboard (/study) featuring unit progress, quick access tiles,
 * Continue Learning Unit 1 banner, and Top 7-Mark Questions.
 */
export function StudyHub({ subjects }: StudyHubProps) {
  const bcs503 = subjects[0];
  const storageKey = `${STORAGE_PREFIX}${bcs503.slug}`;

  const rawPreparedJson = useSyncExternalStore(
    subscribePreparedStore,
    () => {
      try {
        return window.localStorage.getItem(storageKey) || "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );

  const preparedIds = useMemo(() => {
    try {
      const parsed = JSON.parse(rawPreparedJson);
      if (Array.isArray(parsed)) {
        return new Set<string>(parsed.filter((x): x is string => typeof x === "string"));
      }
    } catch {
      // Ignore malformed storage JSON
    }
    return new Set<string>();
  }, [rawPreparedJson]);

  const unit1 = bcs503.units.find((u) => u.unitNumber === 1);
  const unit1AnswerIds =
    unit1?.topics.flatMap((t) => t.examAnswers.map((a) => a.id)) || [];
  const unit1DoneCount = unit1AnswerIds.filter((id) => preparedIds.has(id)).length;
  const unit1Percent =
    unit1AnswerIds.length > 0
      ? Math.round((unit1DoneCount / unit1AnswerIds.length) * 100)
      : 0;

  const topQuestions = bcs503.overview.initialTop7MarkQuestions.slice(0, 5);

  return (
    <StudyShell
      activeNav="dashboard"
      pageTitle="Dashboard"
      pageSubtitle="BCS503 Design and Analysis of Algorithm • AKTU 7-Mark Exam System"
      progressLabel={`${unit1DoneCount}/${unit1AnswerIds.length} Unit 1 Prepared`}
    >
      {/* Greeting Header */}
      <div className="st-dash-greeting">
        <div>
          <h2>Hello Satyam!</h2>
          <p>
            Let&apos;s prepare smartly for your AKTU examinations — Unit 1 complete notes,
            English answers &amp; easy Hinglish explanations ready hain.
          </p>
        </div>

        <Link href="/study/bcs503?view=unit-1&tab=topics" className="st-btn st-btn-primary">
          <span>Open Unit 1 Notes</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* 4 KPI Summary Tiles */}
      <section className="st-kpi-grid" aria-label="Study summary metrics">
        <div className="st-kpi-card">
          <span className="st-kpi-icon blue">
            <BookOpen size={20} />
          </span>
          <div>
            <strong>{bcs503.overview.code}</strong>
            <span>Active Subject (5 Units)</span>
          </div>
        </div>

        <div className="st-kpi-card">
          <span className="st-kpi-icon green">
            <CheckCircle2 size={20} />
          </span>
          <div>
            <strong>{unit1Percent}%</strong>
            <span>Unit 1 Prepared ({unit1DoneCount}/{unit1AnswerIds.length})</span>
          </div>
        </div>

        <div className="st-kpi-card">
          <span className="st-kpi-icon amber">
            <Award size={20} />
          </span>
          <div>
            <strong>{unit1AnswerIds.length} Answers</strong>
            <span>Full 7-Mark English + Hinglish</span>
          </div>
        </div>

        <div className="st-kpi-card">
          <span className="st-kpi-icon slate">
            <FileText size={20} />
          </span>
          <div>
            <strong>2021–2025</strong>
            <span>Verified AKTU PYQ Trends</span>
          </div>
        </div>
      </section>

      {/* Main Two-Column Dashboard */}
      <div className="st-dash-two-col">
        {/* Left: Unit-wise Breakdown */}
        <section className="st-card">
          <div className="st-card-head">
            <div className="st-card-title-row">
              <Layers size={18} />
              <h3>BCS503 Units Roadmap</h3>
            </div>
            <Link href="/study/bcs503?view=overview" className="st-inline-link">
              <span>Full Syllabus</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="st-unit-progress-list">
            {bcs503.units.map((u) => {
              const isReady = u.status === "ready";
              const pct = isReady ? Math.max(unit1Percent, 100) : 0;
              const statusText = isReady
                ? `${unit1AnswerIds.length} answers • Ready`
                : "Syllabus analysed • Queued next";
              return (
                <Link
                  key={u.unitNumber}
                  href={`/study/bcs503?view=unit-${u.unitNumber}${isReady ? "&tab=topics" : ""}`}
                  className="st-unit-progress-row"
                >
                  <div className="st-unit-row-info">
                    <strong>
                      Unit {u.overview.unitRoman}: {u.overview.title}
                    </strong>
                    <small>{statusText}</small>
                  </div>
                  <div className="st-progress-track-wrap">
                    <div className="st-progress-track">
                      <div
                        className={`st-progress-fill${isReady ? " done" : ""}`}
                        style={{ width: `${isReady ? 100 : pct}%` }}
                      />
                    </div>
                    <span>{isReady ? "Ready" : "Next"}</span>
                    <ChevronRight size={15} color="#94a3b8" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Right: Hero CTA Banner + Quick Access */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <section className="st-hero-banner-card">
            <div className="st-hero-banner-copy">
              <span className="st-banner-pill">
                <Sparkles size={13} />
                <span>AKTU 7-Mark Focus</span>
              </span>
              <h3>Prepare Smart, Score High</h3>
              <p>
                Blue boxes me exam-ready English answers aur warm Amber boxes me bilkul asaan
                Hinglish explanation — ek hi jagah!
              </p>
              <Link href="/study/bcs503?view=unit-1&tab=topics" className="st-banner-cta">
                <span>Start Studying Unit 1</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/study/hub-hero-books.png"
              alt="Graduation cap and study textbooks"
              className="st-banner-art"
            />
          </section>

          <section className="st-card">
            <div className="st-card-head" style={{ marginBottom: 12 }}>
              <div className="st-card-title-row">
                <Award size={18} />
                <h3>Quick Access</h3>
              </div>
            </div>

            <div className="st-quick-access-grid">
              <Link href="/study/bcs503?view=pyqs" className="st-quick-tile">
                <FileText size={20} color="#60a5fa" />
                <span>Verified PYQs</span>
              </Link>
              <Link href="/study/bcs503?view=important" className="st-quick-tile">
                <Award size={20} color="#fbbf24" />
                <span>Top 7-Mark</span>
              </Link>
              <Link href="/study/bcs503?view=unit-1&tab=revision" className="st-quick-tile">
                <CheckCircle2 size={20} color="#34d399" />
                <span>Quick Revision</span>
              </Link>
              <Link href="/study/bcs503?view=unit-1&tab=practice" className="st-quick-tile">
                <ListChecks size={20} color="#c084fc" />
                <span>Practice Drills</span>
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* Continue Learning Card */}
      <section className="st-continue-card">
        <div className="st-continue-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/study/unit1-sorting-3d.png"
            alt="Sorting algorithms 3D illustration"
            className="st-continue-thumb"
          />
          <div className="st-continue-copy">
            <div className="st-hero-badges" style={{ marginBottom: 6 }}>
              <span className="st-badge st-badge-pyq">Continue Learning</span>
              <span className="st-badge st-badge-imp">BCS503 • Unit 1</span>
            </div>
            <strong>Introduction, Master Theorem &amp; Sorting Algorithms</strong>
            <p>
              Covers RAM model, O/Ω/Θ bounds, Quick Sort, Merge Sort, Heap Sort, Shell Sort &amp;
              Counting/Radix Sort with 9 full-screen diagrams.
            </p>
          </div>
        </div>

        <Link href="/study/bcs503?view=unit-1&tab=topics" className="st-btn st-btn-primary">
          <span>Resume Study</span>
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* Top 7-Mark Questions Preview */}
      <section className="st-card">
        <div className="st-card-head">
          <div className="st-card-title-row">
            <Award size={18} />
            <h3>Top 7-Mark Questions (Highest Exam Probability)</h3>
          </div>
          <Link href="/study/bcs503?view=important" className="st-inline-link">
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="st-q-list">
          {topQuestions.map((q, idx) => (
            <div key={q.id} className="st-q-row">
              <div className="st-q-idx">{idx + 1}</div>
              <div className="st-q-main">
                <div className="st-answer-meta-row">
                  <PriorityBadge priority={q.priority} />
                  <OriginBadge origin={q.pyqStatus} year={q.yearIfVerified} />
                  <span className="st-topic-chip">{q.relevantTopic}</span>
                </div>
                <p className="st-q-text">{q.question}</p>
              </div>
              {q.linkedAnswerId && (
                <Link
                  href={`/study/bcs503?view=unit-1&tab=topics&ans=${q.linkedAnswerId}`}
                  className="st-btn st-btn-ghost"
                >
                  <span>Read Answer</span>
                  <ChevronRight size={15} />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </StudyShell>
  );
}
