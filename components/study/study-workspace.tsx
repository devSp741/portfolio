"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { SubjectStudyData } from "../../types/study";
import { Search } from "../icons";
import { StudyLanguageView } from "./exam-answer-7mark";
import { PyqRepositoryPanel } from "./pyq-repository-panel";
import { StudyNavTarget, StudyShell } from "./study-shell";
import { SubjectOverviewPanel } from "./subject-overview-panel";
import { UnitTabId, UnitView } from "./unit-view";

type WorkspaceSection =
  | { kind: "overview" }
  | { kind: "unit"; unitNumber: number }
  | { kind: "pyqs" }
  | { kind: "important" }
  | { kind: "final-revision" };

interface StudyWorkspaceProps {
  subject: SubjectStudyData;
  initialView?: string;
  initialTab?: string;
  initialAnswerId?: string;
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

function parseInitialSection(view?: string): WorkspaceSection {
  if (!view || view === "overview") return { kind: "overview" };
  if (view === "pyqs" || view === "important" || view === "final-revision") {
    return { kind: view };
  }
  const unitMatch = /^unit-([1-5])$/.exec(view);
  if (unitMatch) {
    return { kind: "unit", unitNumber: Number(unitMatch[1]) };
  }
  return { kind: "unit", unitNumber: 1 };
}

function parseInitialTab(tab?: string): UnitTabId {
  if (
    tab === "overview" ||
    tab === "topics" ||
    tab === "questions" ||
    tab === "revision" ||
    tab === "practice"
  ) {
    return tab;
  }
  return "topics";
}

/**
 * Main client workspace orchestrator for an AKTU subject inside StudyShell.
 */
export function StudyWorkspace({
  subject,
  initialView,
  initialTab,
  initialAnswerId,
}: StudyWorkspaceProps) {
  const [section, setSection] = useState<WorkspaceSection>(() =>
    parseInitialSection(initialView)
  );
  const [unitTab, setUnitTab] = useState<UnitTabId>(() => parseInitialTab(initialTab));
  const [languageView, setLanguageView] = useState<StudyLanguageView>("stacked");
  const [searchQuery, setSearchQuery] = useState("");
  const [focusAnswerId, setFocusAnswerId] = useState<string | null>(
    initialAnswerId || null
  );

  const storageKey = `${STORAGE_PREFIX}${subject.slug}`;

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
      // Ignore malformed JSON
    }
    return new Set<string>();
  }, [rawPreparedJson]);

  const togglePrepared = (id: string) => {
    const next = new Set(preparedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(next)));
      window.dispatchEvent(new Event(PREPARED_EVENT));
    } catch {
      // Ignore storage write failure
    }
  };

  const totalAnswers = useMemo(() => {
    return subject.units.reduce(
      (sum, u) => sum + u.topics.reduce((tSum, t) => tSum + t.examAnswers.length, 0),
      0
    );
  }, [subject.units]);

  const preparedAnswersCount = useMemo(() => {
    let count = 0;
    subject.units.forEach((u) => {
      u.topics.forEach((t) => {
        t.examAnswers.forEach((a) => {
          if (preparedIds.has(a.id)) count += 1;
        });
      });
    });
    return count;
  }, [subject.units, preparedIds]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const hits: Array<{
      id: string;
      label: string;
      meta: string;
      unitNumber: number;
      answerId?: string;
    }> = [];

    subject.units.forEach((u) => {
      u.topics.forEach((t) => {
        if (t.title.toLowerCase().includes(q) || t.syllabusTag.toLowerCase().includes(q)) {
          hits.push({
            id: `topic-${t.id}`,
            label: t.title,
            meta: `Unit ${u.overview.unitRoman} • Topic ${t.order}`,
            unitNumber: u.unitNumber,
          });
        }
        t.examAnswers.forEach((ans) => {
          if (
            ans.question.toLowerCase().includes(q) ||
            ans.relevantTopic.toLowerCase().includes(q)
          ) {
            hits.push({
              id: `hit-${ans.id}`,
              label: ans.question,
              meta: `Unit ${u.overview.unitRoman} • ${ans.marks} Marks • ${ans.priority}`,
              unitNumber: u.unitNumber,
              answerId: ans.id,
            });
          }
        });
      });
    });

    return hits.slice(0, 8);
  }, [searchQuery, subject.units]);

  const openUnit = (unitNumber: number, tab: UnitTabId = "topics", answerId?: string) => {
    setSection({ kind: "unit", unitNumber });
    setUnitTab(tab);
    setFocusAnswerId(answerId || null);
    setSearchQuery("");
  };

  const handleSelectNav = (target: StudyNavTarget) => {
    if (target === "overview") {
      setSection({ kind: "overview" });
      return;
    }
    if (target === "pyqs" || target === "important" || target === "final-revision") {
      setSection({ kind: target });
      return;
    }
    const unitMatch = /^unit-([1-5])$/.exec(target);
    if (unitMatch) {
      const unitNum = Number(unitMatch[1]);
      openUnit(unitNum, unitNum === 1 ? "topics" : "overview");
    }
  };

  const activeNav: StudyNavTarget =
    section.kind === "overview"
      ? "overview"
      : section.kind === "unit"
      ? (`unit-${section.unitNumber}` as StudyNavTarget)
      : section.kind;

  const activeUnit =
    section.kind === "unit"
      ? subject.units.find((u) => u.unitNumber === section.unitNumber)
      : undefined;

  const activeUnitSummary =
    section.kind === "unit"
      ? subject.overview.unitSummaries.find((u) => u.unitNumber === section.unitNumber)
      : undefined;

  const topbarTitle =
    section.kind === "overview"
      ? `${subject.overview.code} — Complete Syllabus Analysis`
      : section.kind === "unit" && activeUnit
      ? `Unit ${activeUnit.overview.unitRoman}: ${activeUnit.overview.title}`
      : section.kind === "pyqs"
      ? `${subject.overview.code} — Verified Previous Year Questions`
      : section.kind === "important"
      ? `${subject.overview.code} — Most Important 7-Mark Questions`
      : `${subject.overview.code} — Final Revision Hub`;

  return (
    <StudyShell
      activeNav={activeNav}
      pageTitle={topbarTitle}
      pageSubtitle={`${subject.overview.title} (${subject.overview.code})`}
      progressLabel={`${preparedAnswersCount}/${totalAnswers} Answers Prepared`}
      onSelectNav={handleSelectNav}
    >
      {/* Search + Language Mode Bar */}
      <div className="st-workspace-search-bar">
        <div className="st-search-box">
          <Search size={16} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any topic, sorting, Master Theorem, PYQ..."
            aria-label="Search topics and 7-mark questions"
          />
          {searchResults.length > 0 && (
            <div className="st-search-results">
              {searchResults.map((hit) => (
                <button
                  key={hit.id}
                  type="button"
                  className="st-search-hit"
                  onClick={() => openUnit(hit.unitNumber, "topics", hit.answerId)}
                >
                  <strong>{hit.label}</strong>
                  <span>{hit.meta}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="st-lang-switch" role="group" aria-label="Reading layout and language mode">
          {(
            [
              { id: "stacked", label: "EN + Hinglish" },
              { id: "side-by-side", label: "Side-by-Side" },
              { id: "english", label: "Sirf English" },
              { id: "hinglish", label: "Sirf Hinglish" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`st-lang-btn${languageView === opt.id ? " active" : ""}`}
              onClick={() => setLanguageView(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Active Panel */}
      {section.kind === "overview" && (
        <SubjectOverviewPanel
          overview={subject.overview}
          onSelectUnit={(num) => openUnit(num, num === 1 ? "topics" : "overview")}
          onOpenAnswer={(unitNum, ansId) => openUnit(unitNum, "topics", ansId)}
        />
      )}

      {section.kind === "unit" && activeUnit && (
        <UnitView
          unit={activeUnit}
          syllabusSummary={activeUnitSummary}
          languageView={languageView}
          preparedIds={preparedIds}
          onTogglePrepared={togglePrepared}
          focusAnswerId={focusAnswerId}
          onClearFocusAnswer={() => setFocusAnswerId(null)}
          activeTab={unitTab}
          onChangeTab={setUnitTab}
        />
      )}

      {(section.kind === "pyqs" ||
        section.kind === "important" ||
        section.kind === "final-revision") && (
        <PyqRepositoryPanel
          mode={section.kind}
          subject={subject}
          onOpenUnitAnswer={(unitNum, ansId) => openUnit(unitNum, "topics", ansId)}
        />
      )}
    </StudyShell>
  );
}
