"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  NormalizedTimeline,
  TimelineEvent,
  TimelineVisitEvent,
} from "../../../types/timeline";
import { parseTimelineJson } from "../../../lib/timeline/parser";
import {
  getCachedPlaceLabel,
  reverseGeocodePlace,
} from "../../../lib/timeline/reverse-geocode";
import { SAMPLE_TIMELINE_DATA } from "../../../lib/timeline/sample-data";
import {
  getMinuteOfDayFromIso,
  lookupLocationAtMinute,
} from "../../../lib/timeline/time-lookup";
import {
  buildPeriodAnalytics,
  getAvailableYears,
} from "../../../lib/timeline/period-stats";
import {
  exportDaysEventsToCsv,
  exportPeriodSummaryJson,
} from "../../../lib/timeline/export";
import { MapThemeMode } from "../../../lib/timeline/map-tiles";
import { useToast } from "../../toast";
import {
  EventTypeFilter,
  TimelineDayControls,
  TimelineWorkspaceTab,
} from "./timeline-day-controls";
import { TimelineFeed } from "./timeline-feed";
import { TimelineInsights } from "./timeline-insights";
import { TimelineMap } from "./timeline-map";
import { TimelinePeriodExplorer } from "./timeline-period-explorer";
import { TimelineSummaryBar } from "./timeline-summary-bar";
import { TimelineTimeScrubber } from "./timeline-time-scrubber";
import { TimelineUploader } from "./timeline-uploader";

function getInitialMinuteForDay(timeline: NormalizedTimeline, dayKey: string): number {
  const day = timeline.dayMap[dayKey];
  const firstEv = day?.events[0];
  if (firstEv) {
    return getMinuteOfDayFromIso(firstEv.startTime);
  }
  const firstRaw = day?.rawPositions[0];
  if (firstRaw) {
    return getMinuteOfDayFromIso(firstRaw.timeIso);
  }
  return 540; // 09:00 AM fallback
}

/**
 * Main client orchestrator for the Google Timeline Explorer tool.
 */
export function TimelineWorkspace() {
  const toast = useToast();

  const [timeline, setTimeline] = useState<NormalizedTimeline | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<TimelineWorkspaceTab>("daily");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedMonthFilter, setSelectedMonthFilter] = useState<string>("all");
  const [selectedDayKey, setSelectedDayKey] = useState("");
  const [filterMode, setFilterMode] = useState<EventTypeFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showRawSignals, setShowRawSignals] = useState(false);
  const [mapTheme, setMapTheme] = useState<MapThemeMode>("dark");

  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [minuteOfDay, setMinuteOfDay] = useState(540);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(2);
  const [focusPulse, setFocusPulse] = useState(0);

  const [resolvedNames, setResolvedNames] = useState<Record<string, string>>({});
  const [isResolvingBatch, setIsResolvingBatch] = useState(false);
  const [lookingUpKey, setLookingUpKey] = useState<string | null>(null);

  const loadParsedTimeline = useCallback(
    (parsed: NormalizedTimeline) => {
      if (parsed.days.length === 0) {
        throw new Error("No visits, trips, or location points found in this JSON file.");
      }

      // Prefer the newest day that actually contains finalized stops or travel segments
      const defaultDay = parsed.days.find((d) => d.events.length > 0) || parsed.days[0];
      setTimeline(parsed);
      setSelectedYear("all");
      setSelectedMonthFilter("all");
      setSelectedDayKey(defaultDay.dayKey);
      setMinuteOfDay(getInitialMinuteForDay(parsed, defaultDay.dayKey));
      setSelectedEventId(null);
      setIsPlaying(false);
      setActiveTab("daily");
      setFilterMode("all");
      setSearchQuery("");

      // Seed any cached place labels already saved in localStorage
      const cached: Record<string, string> = {};
      parsed.days.slice(0, 40).forEach((d) => {
        d.events.forEach((ev) => {
          if (ev.kind === "visit" && ev.location) {
            const label = getCachedPlaceLabel(ev.placeId, ev.location);
            if (label) {
              if (ev.placeId) cached[ev.placeId] = label;
              cached[`${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`] = label;
            }
          }
        });
      });
      if (Object.keys(cached).length > 0) {
        setResolvedNames((prev) => ({ ...prev, ...cached }));
      }

      toast.success(
        "Timeline Loaded",
        `${parsed.totalDays} active days · ${parsed.totalVisits.toLocaleString()} visits parsed locally.`
      );
    },
    [toast]
  );

  const handleFileSelected = async (file: File) => {
    setUploadError(null);
    setIsParsing(true);
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const parsed = parseTimelineJson(json, file.name);
      loadParsedTimeline(parsed);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Could not parse this file as a valid Timeline JSON.";
      setUploadError(msg);
      toast.error("Invalid Timeline File", msg);
    } finally {
      setIsParsing(false);
    }
  };

  const handleLoadSample = () => {
    setUploadError(null);
    setIsParsing(true);
    try {
      const parsed = parseTimelineJson(SAMPLE_TIMELINE_DATA, "Sample_Delhi_Agra_Trip.json");
      setResolvedNames((prev) => ({
        ...prev,
        sample_home_delhi: "Connaught Place, New Delhi",
        sample_work_hub: "India Gate Circle, New Delhi",
        sample_park_stop: "Humayun's Tomb Area, New Delhi",
        sample_agra_landmark: "Taj East Gate, Agra",
        sample_fort_stop: "Agra Fort Area, Agra",
      }));
      loadParsedTimeline(parsed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load sample trip.";
      setUploadError(msg);
    } finally {
      setIsParsing(false);
    }
  };

  const availableYears = useMemo(() => {
    if (!timeline) return [];
    return getAvailableYears(timeline);
  }, [timeline]);

  const monthlyOptions = useMemo(() => {
    if (!timeline) return [];
    if (selectedYear === "all") return timeline.monthlyStats;
    return timeline.monthlyStats.filter((m) => m.monthKey.startsWith(selectedYear));
  }, [timeline, selectedYear]);

  const filteredDays = useMemo(() => {
    if (!timeline) return [];
    return timeline.days.filter((d) => {
      if (selectedYear !== "all" && !d.dayKey.startsWith(selectedYear)) return false;
      if (selectedMonthFilter !== "all" && !d.dayKey.startsWith(selectedMonthFilter)) {
        return false;
      }
      return true;
    });
  }, [timeline, selectedYear, selectedMonthFilter]);

  const activeDay = useMemo(() => {
    if (!timeline) return null;
    if (selectedDayKey && timeline.dayMap[selectedDayKey]) {
      return timeline.dayMap[selectedDayKey];
    }
    return filteredDays[0] || timeline.days[0] || null;
  }, [timeline, selectedDayKey, filteredDays]);

  const activeMonthKey = useMemo(() => {
    if (
      selectedMonthFilter !== "all" &&
      monthlyOptions.some((m) => m.monthKey === selectedMonthFilter)
    ) {
      return selectedMonthFilter;
    }
    if (activeDay) {
      const fromDay = activeDay.dayKey.slice(0, 7);
      if (monthlyOptions.some((m) => m.monthKey === fromDay)) return fromDay;
    }
    return monthlyOptions[0]?.monthKey || timeline?.monthlyStats[0]?.monthKey || "";
  }, [selectedMonthFilter, monthlyOptions, activeDay, timeline]);

  const activePeriodKey =
    activeTab === "monthly" ? activeMonthKey : selectedYear === "all" ? "all" : selectedYear;

  const periodAnalytics = useMemo(() => {
    if (!timeline || (activeTab !== "monthly" && activeTab !== "yearly")) return null;
    if (activeTab === "monthly" && !activeMonthKey) return null;
    return buildPeriodAnalytics(
      timeline,
      activeTab === "monthly" ? "month" : "year",
      activePeriodKey
    );
  }, [timeline, activeTab, activeMonthKey, activePeriodKey]);

  const handleSelectDay = useCallback(
    (dayKey: string) => {
      if (!timeline) return;
      setSelectedDayKey(dayKey);
      setSelectedEventId(null);
      setIsPlaying(false);
      setMinuteOfDay(getInitialMinuteForDay(timeline, dayKey));
      setActiveTab("daily");
    },
    [timeline]
  );

  const handleSelectYear = (year: string) => {
    if (!timeline) return;
    setSelectedYear(year);
    setIsPlaying(false);

    // Clear month filter if it doesn't belong to the newly chosen year
    let nextMonth = selectedMonthFilter;
    if (year !== "all" && nextMonth !== "all" && !nextMonth.startsWith(year)) {
      nextMonth = "all";
      setSelectedMonthFilter("all");
    }

    // Jump daily picker cleanly to an active day inside the selected year
    if (activeTab === "daily") {
      const match =
        timeline.days.find(
          (d) =>
            (year === "all" || d.dayKey.startsWith(year)) &&
            (nextMonth === "all" || d.dayKey.startsWith(nextMonth)) &&
            d.events.length > 0
        ) ||
        timeline.days.find((d) => year === "all" || d.dayKey.startsWith(year));
      if (match) {
        setSelectedDayKey(match.dayKey);
        setSelectedEventId(null);
        setMinuteOfDay(getInitialMinuteForDay(timeline, match.dayKey));
      }
    }
  };

  const handleSelectMonth = (monthKey: string) => {
    if (!timeline) return;
    setSelectedMonthFilter(monthKey);
    setIsPlaying(false);

    if (monthKey !== "all") {
      const yr = monthKey.slice(0, 4);
      if (selectedYear !== "all" && selectedYear !== yr) {
        setSelectedYear(yr);
      }
    }

    if (activeTab === "daily") {
      const match =
        timeline.days.find(
          (d) =>
            (monthKey === "all"
              ? selectedYear === "all" || d.dayKey.startsWith(selectedYear)
              : d.dayKey.startsWith(monthKey)) && d.events.length > 0
        ) ||
        timeline.days.find((d) =>
          monthKey === "all" ? true : d.dayKey.startsWith(monthKey)
        );
      if (match) {
        setSelectedDayKey(match.dayKey);
        setSelectedEventId(null);
        setMinuteOfDay(getInitialMinuteForDay(timeline, match.dayKey));
      }
    }
  };

  const handleTabChange = (nextTab: TimelineWorkspaceTab) => {
    setIsPlaying(false);
    setActiveTab(nextTab);
    if (nextTab === "yearly" && selectedYear === "all" && availableYears.length > 0) {
      // Default Yearly view to the latest recorded year for focused insights (All Years stays selectable)
      setSelectedYear(availableYears[0]);
    }
    if (nextTab === "monthly" && selectedMonthFilter === "all" && activeMonthKey) {
      setSelectedMonthFilter(activeMonthKey);
    }
  };

  // Playback timer loop for "Play Day" animated route tracking
  useEffect(() => {
    if (!isPlaying) return;
    const stepMinutes = playbackSpeed === 4 ? 10 : playbackSpeed === 2 ? 5 : 2;
    const timer = setInterval(() => {
      setMinuteOfDay((prev) => {
        if (prev + stepMinutes >= 1439) {
          setIsPlaying(false);
          return 1439;
        }
        return prev + stepMinutes;
      });
    }, 350);
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  const filteredEvents = useMemo(() => {
    if (!activeDay) return [];
    const q = searchQuery.trim().toLowerCase();

    return activeDay.events.filter((ev) => {
      if (filterMode === "visit" && ev.kind !== "visit") return false;
      if (filterMode !== "all" && filterMode !== "visit") {
        if (ev.kind !== "activity") return false;
        if (filterMode === "TRANSIT") {
          if (ev.mode !== "IN_BUS" && ev.mode !== "IN_SUBWAY" && ev.mode !== "IN_TRAIN") {
            return false;
          }
        } else if (ev.mode !== filterMode) {
          return false;
        }
      }

      if (!q) return true;
      if (ev.kind === "visit") {
        const coordKey = ev.location
          ? `${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`
          : "";
        const label =
          ev.name ||
          (ev.placeId && resolvedNames[ev.placeId]) ||
          (coordKey ? resolvedNames[coordKey] : undefined) ||
          ev.semanticType ||
          "";
        return (
          label.toLowerCase().includes(q) ||
          (ev.address || "").toLowerCase().includes(q) ||
          (ev.placeId || "").toLowerCase().includes(q)
        );
      }
      return ev.mode.toLowerCase().includes(q);
    });
  }, [activeDay, filterMode, searchQuery, resolvedNames]);

  const selectedEvent = useMemo(() => {
    if (!activeDay || !selectedEventId) return null;
    return activeDay.events.find((e) => e.id === selectedEventId) || null;
  }, [activeDay, selectedEventId]);

  const timeSnapshot = useMemo(() => {
    if (!activeDay) {
      return {
        dayKey: "",
        minuteOfDay: 0,
        targetMs: 0,
        targetTimeLabel: "--:--",
        status: "idle" as const,
        headline: "",
        subline: "",
        locationSource: "none" as const,
      };
    }
    return lookupLocationAtMinute(activeDay, minuteOfDay, resolvedNames);
  }, [activeDay, minuteOfDay, resolvedNames]);

  const handleSelectEvent = (ev: TimelineEvent) => {
    setSelectedEventId(ev.id);
    setIsPlaying(false);
    const startMin = getMinuteOfDayFromIso(ev.startTime);
    const endMin = getMinuteOfDayFromIso(ev.endTime);
    const mid = endMin >= startMin ? Math.round((startMin + endMin) / 2) : startMin;
    setMinuteOfDay(mid);
  };

  const handleLookupSinglePlace = async (
    placeId: string | undefined,
    lat: number,
    lng: number
  ) => {
    const key = placeId || `${lat.toFixed(4)},${lng.toFixed(4)}`;
    setLookingUpKey(key);
    try {
      const label = await reverseGeocodePlace({ lat, lng }, placeId);
      if (label) {
        setResolvedNames((prev) => ({
          ...prev,
          [`${lat.toFixed(4)},${lng.toFixed(4)}`]: label,
          ...(placeId ? { [placeId]: label } : {}),
        }));
      } else {
        toast.info("Location Lookup", "Could not resolve an exact street label here.");
      }
    } finally {
      setLookingUpKey(null);
    }
  };

  const handleResolveDayNames = async () => {
    if (!activeDay) return;
    const visitsToResolve = activeDay.events.filter(
      (ev): ev is TimelineVisitEvent =>
        ev.kind === "visit" &&
        Boolean(ev.location) &&
        !ev.name &&
        !(ev.placeId && resolvedNames[ev.placeId])
    );

    if (visitsToResolve.length === 0) {
      toast.info("Already Resolved", "All visits on this day already have labels.");
      return;
    }

    setIsResolvingBatch(true);
    let updatedCount = 0;

    // Limit batch to 12 unique stops per click so OpenStreetMap stays polite
    const seen = new Set<string>();
    for (const v of visitsToResolve) {
      if (!v.location) continue;
      const coordKey = `${v.location.lat.toFixed(4)},${v.location.lng.toFixed(4)}`;
      if (seen.has(coordKey)) continue;
      seen.add(coordKey);
      if (seen.size > 12) break;

      const label = await reverseGeocodePlace(v.location, v.placeId);
      if (label) {
        updatedCount += 1;
        setResolvedNames((prev) => ({
          ...prev,
          [coordKey]: label,
          ...(v.placeId ? { [v.placeId]: label } : {}),
        }));
      }
    }

    setIsResolvingBatch(false);
    toast.success(
      "Place Names Updated",
      `Resolved ${updatedCount} place name(s) for ${activeDay.shortLabel}.`
    );
  };

  if (!timeline || !activeDay) {
    return (
      <div className="container tl-shell">
        <TimelineUploader
          isParsing={isParsing}
          errorMessage={uploadError}
          onFileSelected={handleFileSelected}
          onLoadSample={handleLoadSample}
        />
      </div>
    );
  }

  return (
    <div className="container tl-shell tl-active">
      <TimelineSummaryBar
        timeline={timeline}
        activeDay={activeDay}
        resolvedNames={resolvedNames}
        onResetFile={() => {
          setTimeline(null);
          setSelectedDayKey("");
          setIsPlaying(false);
        }}
      />

      <TimelineDayControls
        activeTab={activeTab}
        onTabChange={handleTabChange}
        availableYears={availableYears}
        selectedYear={selectedYear}
        onSelectYear={handleSelectYear}
        monthlyOptions={monthlyOptions}
        selectedMonthKey={activeTab === "monthly" ? activeMonthKey : selectedMonthFilter}
        onSelectMonth={handleSelectMonth}
        days={filteredDays.length > 0 ? filteredDays : timeline.days}
        selectedDayKey={activeDay.dayKey}
        onSelectDay={handleSelectDay}
        filterMode={filterMode}
        onFilterModeChange={setFilterMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showRawSignals={showRawSignals}
        onToggleRawSignals={() => setShowRawSignals((prev) => !prev)}
        isResolvingNames={isResolvingBatch}
        onResolveDayNames={handleResolveDayNames}
        rawSignalCountForDay={activeDay.rawPositions.length}
      />

      {activeTab === "daily" ? (
        <>
          <TimelineTimeScrubber
            day={activeDay}
            minuteOfDay={minuteOfDay}
            onMinuteChange={(min) => {
              setIsPlaying(false);
              setMinuteOfDay(min);
            }}
            isPlaying={isPlaying}
            onTogglePlay={() => {
              if (minuteOfDay >= 1439) setMinuteOfDay(0);
              setIsPlaying((prev) => !prev);
            }}
            playbackSpeed={playbackSpeed}
            onCycleSpeed={() =>
              setPlaybackSpeed((prev) => (prev === 1 ? 2 : prev === 2 ? 4 : 1))
            }
            snapshot={timeSnapshot}
            onFocusMapLocation={() => setFocusPulse((n) => n + 1)}
          />

          <div className="tl-split-workspace">
            <TimelineFeed
              day={activeDay}
              filteredEvents={filteredEvents}
              selectedEventId={selectedEventId}
              resolvedNames={resolvedNames}
              lookingUpKey={lookingUpKey}
              hasActiveFilters={filterMode !== "all" || Boolean(searchQuery.trim())}
              onResetFilters={() => {
                setFilterMode("all");
                setSearchQuery("");
              }}
              onSelectEvent={handleSelectEvent}
              onLookupSinglePlace={handleLookupSinglePlace}
            />

            <TimelineMap
              day={activeDay}
              selectedEvent={selectedEvent}
              timeSnapshot={timeSnapshot}
              showRawSignals={showRawSignals}
              resolvedNames={resolvedNames}
              focusPulse={focusPulse}
              mapTheme={mapTheme}
              onMapThemeChange={setMapTheme}
              onSelectEventId={(id) => {
                const ev = activeDay.events.find((x) => x.id === id);
                if (ev) handleSelectEvent(ev);
              }}
            />
          </div>
        </>
      ) : (activeTab === "monthly" || activeTab === "yearly") && periodAnalytics ? (
        <TimelinePeriodExplorer
          analytics={periodAnalytics}
          resolvedNames={resolvedNames}
          mapTheme={mapTheme}
          onMapThemeChange={setMapTheme}
          onOpenDay={handleSelectDay}
          onOpenMonth={(monthKey) => {
            setSelectedMonthFilter(monthKey);
            setSelectedYear(monthKey.slice(0, 4));
            setActiveTab("monthly");
          }}
          onExportCsv={() => {
            const slug =
              periodAnalytics.scope === "month"
                ? `month-${periodAnalytics.periodKey}`
                : `year-${periodAnalytics.periodKey}`;
            exportDaysEventsToCsv(periodAnalytics.days, slug, resolvedNames);
            toast.success(
              "CSV Exported",
              `${periodAnalytics.periodLabel} (${periodAnalytics.days.length} days) downloaded.`
            );
          }}
          onExportJson={() => {
            const slug =
              periodAnalytics.scope === "month"
                ? `month-${periodAnalytics.periodKey}`
                : `year-${periodAnalytics.periodKey}`;
            exportPeriodSummaryJson({
              fileName: timeline.fileName,
              periodLabel: periodAnalytics.periodLabel,
              fileSlug: slug,
              days: periodAnalytics.days,
              modeStats: periodAnalytics.modeStats,
              monthlyBreakdown: periodAnalytics.monthlyBreakdown,
              trips: periodAnalytics.trips,
            });
            toast.success("Summary Downloaded", `${periodAnalytics.periodLabel} JSON saved.`);
          }}
        />
      ) : (
        <TimelineInsights
          timeline={timeline}
          resolvedNames={resolvedNames}
          onJumpToDay={handleSelectDay}
        />
      )}
    </div>
  );
}
