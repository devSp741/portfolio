"use client";

import { PeriodAnalytics } from "../../../lib/timeline/period-stats";
import { formatDistance, formatDurationMinutes } from "../../../lib/timeline/parser";
import { MapThemeMode } from "../../../lib/timeline/map-tiles";
import { Calendar, Compass, Download, Navigation } from "../../icons";
import { TransportModeIcon } from "./mode-icon";
import { TimelinePeriodMap } from "./timeline-period-map";

interface TimelinePeriodExplorerProps {
  analytics: PeriodAnalytics;
  resolvedNames: Record<string, string>;
  mapTheme: MapThemeMode;
  onMapThemeChange: (theme: MapThemeMode) => void;
  onOpenDay: (dayKey: string) => void;
  onOpenMonth: (monthKey: string) => void;
  onExportCsv: () => void;
  onExportJson: () => void;
}

/**
 * Interactive Monthly & Yearly Explorer showing KPI summaries, day/month breakdown,
 * transport distribution, route map, and direct CSV/JSON export.
 */
export function TimelinePeriodExplorer({
  analytics,
  resolvedNames,
  mapTheme,
  onMapThemeChange,
  onOpenDay,
  onOpenMonth,
  onExportCsv,
  onExportJson,
}: TimelinePeriodExplorerProps) {
  const maxMonthDist = Math.max(
    1,
    ...analytics.monthlyBreakdown.map((m) => m.distanceMeters)
  );
  const topMode = analytics.modeStats[0];

  return (
    <div className="tl-period-wrap">
      {/* Period KPI Header Card */}
      <div className="tl-period-header">
        <div className="tl-period-title-block">
          <span className="tl-period-badge">
            {analytics.scope === "month" ? "MONTHLY REPORT" : "YEARLY REPORT"}
          </span>
          <h2>{analytics.periodLabel}</h2>
          <p>
            {analytics.activeDays} active days recorded
            {topMode ? ` · Primary mode: ${topMode.label}` : ""}
            {analytics.longestDay
              ? ` · Longest day: ${analytics.longestDay.shortLabel} (${formatDistance(
                  analytics.longestDay.totalDistanceMeters
                )})`
              : ""}
          </p>
        </div>

        <div className="tl-period-kpis">
          <div className="tl-kpi-box">
            <span>Distance</span>
            <strong>{formatDistance(analytics.totalDistanceMeters)}</strong>
          </div>
          <div className="tl-kpi-box">
            <span>Visits</span>
            <strong>{analytics.totalVisits.toLocaleString()}</strong>
          </div>
          <div className="tl-kpi-box">
            <span>Travel Legs</span>
            <strong>{analytics.totalActivities.toLocaleString()}</strong>
          </div>
          <div className="tl-kpi-box">
            <span>Moving Time</span>
            <strong>{formatDurationMinutes(analytics.totalMovingMinutes)}</strong>
          </div>
        </div>

        <div className="tl-period-exports">
          <button
            type="button"
            onClick={onExportCsv}
            className="tl-btn tl-btn-accent"
            title={`Download ${analytics.periodLabel} events as CSV`}
          >
            <Download size={13} aria-hidden="true" />
            <span>Export {analytics.scope === "month" ? "Month" : "Year"} CSV</span>
          </button>
          <button
            type="button"
            onClick={onExportJson}
            className="tl-btn tl-btn-secondary"
            title={`Download ${analytics.periodLabel} structured JSON summary`}
          >
            <Download size={13} aria-hidden="true" />
            <span>JSON Summary</span>
          </button>
        </div>
      </div>

      {/* Split Workspace: Breakdown Column + Period Map */}
      <div className="tl-split-workspace">
        <div className="tl-period-side">
          {analytics.scope === "month" ? (
            <div className="tl-feed-panel tl-period-list-panel">
              <div className="tl-feed-header">
                <div>
                  <h3>Days in {analytics.periodLabel}</h3>
                  <span>Click any date to inspect stops &amp; exact time replay</span>
                </div>
                <span className="tl-count-badge">{analytics.days.length} days</span>
              </div>

              <div className="tl-feed-list">
                {analytics.days.map((day) => (
                  <button
                    key={day.dayKey}
                    type="button"
                    onClick={() => onOpenDay(day.dayKey)}
                    className="tl-period-row-btn"
                  >
                    <div>
                      <strong>{day.dateLabel}</strong>
                      <span>
                        {day.visitCount} visits · {day.activityCount} legs ·{" "}
                        {formatDurationMinutes(day.activeMinutes)} moving
                      </span>
                    </div>
                    <span className="tl-dist-pill">
                      {formatDistance(day.totalDistanceMeters)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="tl-feed-panel tl-period-list-panel">
              <div className="tl-feed-header">
                <div>
                  <h3>Months in {analytics.periodLabel}</h3>
                  <span>Click any month to view daily logs &amp; export monthly data</span>
                </div>
                <span className="tl-count-badge">
                  {analytics.monthlyBreakdown.length} months
                </span>
              </div>

              <div className="tl-feed-list">
                {analytics.monthlyBreakdown.map((m) => {
                  const pct = Math.round((m.distanceMeters / maxMonthDist) * 100);
                  return (
                    <button
                      key={m.monthKey}
                      type="button"
                      onClick={() => onOpenMonth(m.monthKey)}
                      className="tl-period-month-btn"
                    >
                      <div className="tl-bar-top">
                        <span className="tl-bar-name">
                          <strong>{m.label}</strong>
                          <small>
                            {m.activeDays} days · {m.visitCount} visits
                          </small>
                        </span>
                        <span className="tl-bar-val">
                          {formatDistance(m.distanceMeters)}
                        </span>
                      </div>
                      <div className="tl-bar-track">
                        <div
                          className="tl-bar-fill green"
                          style={{ width: `${Math.max(pct, 2)}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Transport Modes for Selected Month or Year */}
          <div className="tl-insight-card">
            <div className="tl-card-head">
              <div className="tl-card-title">
                <Navigation size={15} aria-hidden="true" />
                <h3>
                  {analytics.scope === "month" ? "Monthly" : "Yearly"} Transport Modes
                </h3>
              </div>
              <span>{analytics.modeStats.length} modes</span>
            </div>

            {analytics.modeStats.length === 0 ? (
              <p className="tl-muted-note">No travel segments recorded in this period.</p>
            ) : (
              <div className="tl-bars-list">
                {analytics.modeStats.map((mode) => (
                  <div key={mode.mode} className="tl-bar-item">
                    <div className="tl-bar-top">
                      <span className="tl-bar-name">
                        <TransportModeIcon mode={mode.mode} size={14} />
                        <strong>{mode.label}</strong>
                        <small>{mode.tripCount} trips</small>
                      </span>
                      <span className="tl-bar-val">
                        {formatDistance(mode.distanceMeters)} ({mode.percentDistance}%)
                      </span>
                    </div>
                    <div className="tl-bar-track">
                      <div
                        className="tl-bar-fill"
                        style={{ width: `${Math.max(mode.percentDistance, 2)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {analytics.trips.length > 0 && (
              <div className="tl-period-trips-note">
                <Compass size={13} aria-hidden="true" />
                <span>{analytics.trips.length} multi-day trip(s) in this period</span>
                <Calendar size={13} aria-hidden="true" />
                {analytics.longestDay && (
                  <button
                    type="button"
                    onClick={() => onOpenDay(analytics.longestDay!.dayKey)}
                    className="tl-mini-btn"
                  >
                    <span>Peak Day: {analytics.longestDay.shortLabel}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <TimelinePeriodMap
          analytics={analytics}
          resolvedNames={resolvedNames}
          mapTheme={mapTheme}
          onMapThemeChange={onMapThemeChange}
          onOpenDay={onOpenDay}
        />
      </div>
    </div>
  );
}

