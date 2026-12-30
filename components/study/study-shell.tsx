"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  ListChecks,
  Menu,
  X,
} from "../icons";

export type StudyNavTarget =
  | "dashboard"
  | "overview"
  | "unit-1"
  | "unit-2"
  | "unit-3"
  | "unit-4"
  | "unit-5"
  | "pyqs"
  | "important"
  | "final-revision";

export interface StudyNavItemConfig {
  id: StudyNavTarget;
  label: string;
  href?: string;
  badge?: string;
}

interface StudyShellProps {
  activeNav: StudyNavTarget;
  pageTitle: string;
  pageSubtitle?: string;
  semesterLabel?: string;
  progressLabel?: string;
  onSelectNav?: (target: StudyNavTarget) => void;
  topbarRightSlot?: React.ReactNode;
  children: React.ReactNode;
}

const PRIMARY_ITEMS: Array<{
  id: StudyNavTarget;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}> = [
  { id: "dashboard", label: "Dashboard", icon: <GraduationCap size={17} /> },
  { id: "overview", label: "BCS503 Syllabus", icon: <BookOpen size={17} /> },
  { id: "unit-1", label: "Unit 1: Intro & Sorting", icon: <Layers size={17} />, badge: "Ready" },
  { id: "pyqs", label: "Verified PYQs", icon: <FileText size={17} /> },
  { id: "important", label: "Top 7-Mark Questions", icon: <Award size={17} /> },
  { id: "final-revision", label: "Final Revision", icon: <ListChecks size={17} /> },
];

/**
 * Dedicated AKTU Study Hub SaaS shell matching Satyam's admin/workspace architecture.
 */
export function StudyShell({
  activeNav,
  pageTitle,
  pageSubtitle,
  semesterLabel = "B.Tech • Semester 5",
  progressLabel,
  onSelectNav,
  topbarRightSlot,
  children,
}: StudyShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [sidebarOpen]);

  const handleNavClick = (id: StudyNavTarget) => {
    setSidebarOpen(false);
    if (onSelectNav) {
      onSelectNav(id);
    }
  };

  return (
    <div className="st-shell-layout">
      {sidebarOpen && (
        <div
          className="st-drawer-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`st-sidebar-rail${sidebarOpen ? " open" : ""}`}
        aria-label="AKTU Study Hub Navigation"
      >
        {/* Brand Header */}
        <div className="st-brand-block">
          <Link href="/study" className="st-brand-link" onClick={() => setSidebarOpen(false)}>
            <span className="st-brand-icon" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <span className="st-brand-copy">
              <strong>AKTU Study Hub</strong>
              <small>Study Smart. Pass Easy.</small>
            </span>
          </Link>

          <button
            type="button"
            className="st-sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={17} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="st-sidebar-scroll">
          <p className="st-sidebar-section-label">Study Workspace</p>
          <nav className="st-sidebar-nav">
            {PRIMARY_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              if (!onSelectNav) {
                const href =
                  item.id === "dashboard"
                    ? "/study"
                    : `/study/bcs503?view=${item.id}`;
                return (
                  <Link
                    key={item.id}
                    href={href}
                    className={`st-rail-link${isActive ? " active" : ""}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="st-rail-icon">{item.icon}</span>
                    <span className="st-rail-text">{item.label}</span>
                    {item.badge && <span className="st-rail-pill">{item.badge}</span>}
                  </Link>
                );
              }

              if (item.id === "dashboard") {
                return (
                  <Link
                    key={item.id}
                    href="/study"
                    className={`st-rail-link${isActive ? " active" : ""}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="st-rail-icon">{item.icon}</span>
                    <span className="st-rail-text">{item.label}</span>
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`st-rail-link${isActive ? " active" : ""}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <span className="st-rail-icon">{item.icon}</span>
                  <span className="st-rail-text">{item.label}</span>
                  {item.badge && <span className="st-rail-pill">{item.badge}</span>}
                </button>
              );
            })}
          </nav>

          {onSelectNav && (
            <>
              <p className="st-sidebar-section-label" style={{ marginTop: 18 }}>
                Upcoming Units (Syllabus Ready)
              </p>
              <nav className="st-sidebar-nav">
                {[
                  { id: "unit-2" as const, label: "Unit 2: Advanced Trees & Heaps" },
                  { id: "unit-3" as const, label: "Unit 3: Divide & Conquer, Greedy" },
                  { id: "unit-4" as const, label: "Unit 4: DP & Backtracking" },
                  { id: "unit-5" as const, label: "Unit 5: NP & String Matching" },
                ].map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    className={`st-rail-link st-rail-queued${activeNav === u.id ? " active" : ""}`}
                    onClick={() => handleNavClick(u.id)}
                  >
                    <span className="st-rail-dot" aria-hidden="true" />
                    <span className="st-rail-text">{u.label}</span>
                  </button>
                ))}
              </nav>
            </>
          )}
        </div>

        {/* Bottom Exam Tip + Return to Portfolio */}
        <div className="st-sidebar-footer">
          <div className="st-exam-tip-card">
            <div className="st-exam-tip-head">
              <Lightbulb size={15} />
              <strong>Exam Tip</strong>
            </div>
            <p>
              7-mark questions par zyada focus karo — Section B &amp; C me yahi sabse zyada score
              dilate hain.
            </p>
          </div>

          <div className="st-sidebar-meta-row">
            <Link href="/" className="st-portfolio-back">
              <ArrowLeft size={14} />
              <span>Portfolio</span>
            </Link>
            <span className="st-version-tag">AKTU Hub v1.0</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="st-main-column">
        <header className="st-sticky-topbar">
          <div className="st-topbar-start">
            <button
              type="button"
              className="st-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={19} />
            </button>
            <div className="st-topbar-heading">
              <h1>{pageTitle}</h1>
              {pageSubtitle && <p>{pageSubtitle}</p>}
            </div>
          </div>

          <div className="st-topbar-end">
            {topbarRightSlot}
            {progressLabel && <span className="st-progress-chip">{progressLabel}</span>}
            <span className="st-semester-chip">{semesterLabel}</span>
            <span className="st-avatar-chip" title="Satyam Prajapati">
              SP
            </span>
          </div>
        </header>

        <main className="st-main-content">{children}</main>
      </div>
    </div>
  );
}

