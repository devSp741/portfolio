"use client";

import { MonthlyStat, TimelineDayGroup } from "../../../types/timeline";
import { formatDistance } from "../../../lib/timeline/parser";
import {
  Activity,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  LocateFixed,
  Map,
  Search,
  SlidersHorizontal,
  X,
} from "../../icons";

export type TimelineWorkspaceTab = "daily" | "monthly" | "yearly" | "insights";
export type EventTypeFilter =
  | "all"
  | "visit"
  | "IN_PASSENGER_VEHICLE"
  | "MOTORCYCLING"
  | "TRANSIT"
  | "WALKING"
  | "CYCLING";

interface TimelineDayControlsProps {
  activeTab: TimelineWorkspaceTab;
  onTabChange: (tab: TimelineWorkspaceTab) => void;
  availableYears: string[];
  selectedYear: string;
  onSelectYear: (year: string) => void;
  monthlyOptions: MonthlyStat[];
  selectedMonthKey: string;
  onSelectMonth: (monthKey: string) => void;
  days: TimelineDayGroup[];
  selectedDayKey: string;
  onSelectDay: (dayKey: string) => void;
  filterMode: EventTypeFilter;
  onFilterModeChange: (mode: EventTypeFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showRawSignals: boolean;
  onToggleRawSignals: () => void;
  isResolvingNames: boolean;
  onResolveDayNames: () => void;
  rawSignalCountForDay: number;
}

const FILTER_OPTIONS: { id: EventTypeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "visit", label: "Visits" },
  { id: "IN_PASSENGER_VEHICLE", label: "Car" },
  { id: "MOTORCYCLING", label: "Bike/Moto" },
  { id: "TRANSIT", label: "Bus/Rail" },
  { id: "WALKING", label: "Walk" },
  { id: "CYCLING", label: "Cycle" },
];

/**
 * Unified toolbar for switching between Daily, Monthly, Yearly, and Insights views,
 * filtering by Year/Month/Day, toggling raw GPS pings, and resolving street names.
 */
export function TimelineDayControls({
  activeTab,
  onTabChange,
  availableYears,
  selectedYear,
  onSelectYear,
  monthlyOptions,
  selectedMonthKey,
  onSelectMonth,
  days,
  selectedDayKey,
  onSelectDay,
  filterMode,
  onFilterModeChange,
  searchQuery,
  onSearchChange,
  showRawSignals,
  onToggleRawSignals,
  isResolvingNames,
  onResolveDayNames,
  rawSignalCountForDay,
}: TimelineDayControlsProps) {
  const currentDayIdx = days.findIndex((d) => d.dayKey === selectedDayKey);
  const canGoNewerDay = currentDayIdx > 0;
  const canGoOlderDay = currentDayIdx >= 0 && currentDayIdx < days.length - 1;

  const currentMonthIdx = monthlyOptions.findIndex(
    (m) => m.monthKey === selectedMonthKey
  );
  const canGoNewerMonth = currentMonthIdx > 0;
  const canGoOlderMonth =
    currentMonthIdx >= 0 && currentMonthIdx < monthlyOptions.length - 1;

  return (
    <div className="tl-controls-bar">
      <div className="tl-controls-top">
        <div className="tl-view-tabs" role="tablist" aria-label="Timeline granularity">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "daily"}
            onClick={() => onTabChange("daily")}
            className={`tl-view-tab${activeTab === "daily" ? " active" : ""}`}
          >
            <Map size={14} aria-hidden="true" />
            <span>Daily</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "monthly"}
            onClick={() => onTabChange("monthly")}
            className={`tl-view-tab${activeTab === "monthly" ? " active" : ""}`}
          >
            <Calendar size={14} aria-hidden="true" />
            <span>Monthly</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "yearly"}
            onClick={() => onTabChange("yearly")}
            className={`tl-view-tab${activeTab === "yearly" ? " active" : ""}`}
          >
            <Compass size={14} aria-hidden="true" />
            <span>Yearly</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "insights"}
            onClick={() => onTabChange("insights")}
            className={`tl-view-tab${activeTab === "insights" ? " active" : ""}`}
          >
            <Activity size={14} aria-hidden="true" />
            <span>Insights</span>
          </button>
        </div>

        <div className="tl-period-pickers">
          {/* Year Filter / Selector (available in Daily, Monthly, Yearly) */}
          {activeTab !== "insights" && availableYears.length > 0 && (
            <select
              value={selectedYear}
              onChange={(e) => onSelectYear(e.target.value)}
              className="tl-select-compact"
              aria-label="Filter by year"
            >
              <option value="all">All Years</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          )}

          {/* Month Filter (in Daily) or Month Stepper (in Monthly) */}
          {activeTab === "monthly" && monthlyOptions.length > 0 && (
            <div className="tl-day-picker-group">
              <button
                type="button"
                disabled={!canGoOlderMonth}
                onClick={() =>
                  canGoOlderMonth &&
                  onSelectMonth(monthlyOptions[currentMonthIdx + 1].monthKey)
                }
                className="tl-icon-btn"
                title="Previous (older) month"
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="tl-date-select-wrap">
                <Calendar size={13} className="tl-date-icon" aria-hidden="true" />
                <select
                  value={selectedMonthKey}
                  onChange={(e) => onSelectMonth(e.target.value)}
                  className="tl-date-select"
                  aria-label="Select month"
                >
                  {monthlyOptions.map((m) => (
                    <option key={m.monthKey} value={m.monthKey}>
                      {m.label} · {m.activeDays} days · {formatDistance(m.distanceMeters)}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!canGoNewerMonth}
                onClick={() =>
                  canGoNewerMonth &&
                  onSelectMonth(monthlyOptions[currentMonthIdx - 1].monthKey)
                }
                className="tl-icon-btn"
                title="Next (newer) month"
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {activeTab === "daily" && (
            <>
              <select
                value={selectedMonthKey || "all"}
                onChange={(e) => onSelectMonth(e.target.value)}
                className="tl-select-compact"
                aria-label="Filter by month"
              >
                <option value="all">All Months</option>
                {monthlyOptions.map((m) => (
                  <option key={m.monthKey} value={m.monthKey}>
                    {m.label}
                  </option>
                ))}
              </select>

              <div className="tl-day-picker-group">
                <button
                  type="button"
                  disabled={!canGoOlderDay}
                  onClick={() =>
                    canGoOlderDay && onSelectDay(days[currentDayIdx + 1].dayKey)
                  }
                  className="tl-icon-btn"
                  title="Previous (older) day"
                  aria-label="Previous day"
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="tl-date-select-wrap">
                  <Calendar size={13} className="tl-date-icon" aria-hidden="true" />
                  <select
                    value={selectedDayKey}
                    onChange={(e) => onSelectDay(e.target.value)}
                    className="tl-date-select"
                    aria-label="Select date"
                  >
                    {days.map((d) => (
                      <option key={d.dayKey} value={d.dayKey}>
                        {d.dateLabel} · {d.visitCount} visits · {formatDistance(d.totalDistanceMeters)}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  disabled={!canGoNewerDay}
                  onClick={() =>
                    canGoNewerDay && onSelectDay(days[currentDayIdx - 1].dayKey)
                  }
                  className="tl-icon-btn"
                  title="Next (newer) day"
                  aria-label="Next day"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {activeTab === "daily" && (
        <div className="tl-controls-bottom">
          <div className="tl-filter-chips">
            <span className="tl-filter-label">
              <SlidersHorizontal size={12} aria-hidden="true" />
            </span>
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onFilterModeChange(opt.id)}
                className={`tl-chip${filterMode === opt.id ? " active" : ""}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="tl-utility-actions">
            <div className="tl-search-box">
              <Search size={13} className="tl-search-ico" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search place or mode..."
                aria-label="Search day events"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="tl-search-clr"
                  aria-label="Clear search"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleRawSignals}
              className={`tl-btn ${showRawSignals ? "tl-btn-accent" : "tl-btn-secondary"}`}
              title="Overlay raw GPS/Wi-Fi sensor pings on map"
            >
              <LocateFixed size={13} aria-hidden="true" />
              <span>GPS Pings ({rawSignalCountForDay})</span>
            </button>

            <button
              type="button"
              disabled={isResolvingNames}
              onClick={onResolveDayNames}
              className="tl-btn tl-btn-secondary"
              title="Fetch readable street/area names for today's visits via OpenStreetMap"
            >
              <span>{isResolvingNames ? "Resolving..." : "Lookup Place Names"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
