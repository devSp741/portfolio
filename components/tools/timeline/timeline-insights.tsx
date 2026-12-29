"use client";

import { NormalizedTimeline } from "../../../types/timeline";
import {
  formatDayDateLabels,
  formatDistance,
  formatDurationMinutes,
  formatModeLabel,
} from "../../../lib/timeline/parser";
import { formatMinutesToClock } from "../../../lib/timeline/time-lookup";
import { Calendar, Compass, ExternalLink, Home, MapPin, Navigation } from "../../icons";
import { TransportModeIcon } from "./mode-icon";

interface TimelineInsightsProps {
  timeline: NormalizedTimeline;
  resolvedNames: Record<string, string>;
  onJumpToDay: (dayKey: string) => void;
}

/**
 * Full-dataset analytics: transport breakdown, monthly activity trends, frequent places, and trips.
 */
export function TimelineInsights({
  timeline,
  resolvedNames,
  onJumpToDay,
}: TimelineInsightsProps) {
  const maxMonthDist = Math.max(
    1,
    ...timeline.monthlyStats.map((m) => m.distanceMeters)
  );

  return (
    <div className="tl-insights-grid">
      {/* Transport Modes Breakdown */}
      <div className="tl-insight-card">
        <div className="tl-card-head">
          <div className="tl-card-title">
            <Navigation size={15} aria-hidden="true" />
            <h3>Transport Mode Breakdown</h3>
          </div>
          <span>{timeline.modeStats.length} modes</span>
        </div>

        {timeline.modeStats.length === 0 ? (
          <p className="tl-muted-note">No travel segments found in this file.</p>
        ) : (
          <div className="tl-bars-list">
            {timeline.modeStats.map((mode) => (
              <div key={mode.mode} className="tl-bar-item">
                <div className="tl-bar-top">
                  <span className="tl-bar-name">
                    <TransportModeIcon mode={mode.mode} size={14} />
                    <strong>{mode.label}</strong>
                    <small>
                      {mode.tripCount} trips · {formatDurationMinutes(mode.durationMinutes)}
                    </small>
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
      </div>

      {/* Monthly Travel Breakdown */}
      <div className="tl-insight-card">
        <div className="tl-card-head">
          <div className="tl-card-title">
            <Calendar size={15} aria-hidden="true" />
            <h3>Monthly Travel Summary</h3>
          </div>
          <span>{timeline.monthlyStats.length} months</span>
        </div>

        <div className="tl-bars-list">
          {timeline.monthlyStats.map((m) => {
            const pct = Math.round((m.distanceMeters / maxMonthDist) * 100);
            return (
              <div key={m.monthKey} className="tl-bar-item">
                <div className="tl-bar-top">
                  <span className="tl-bar-name">
                    <strong>{m.label}</strong>
                    <small>
                      {m.activeDays} days · {m.visitCount} visits
                    </small>
                  </span>
                  <span className="tl-bar-val">{formatDistance(m.distanceMeters)}</span>
                </div>
                <div className="tl-bar-track">
                  <div
                    className="tl-bar-fill green"
                    style={{ width: `${Math.max(pct, 2)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Long-Distance Trips */}
      <div className="tl-insight-card">
        <div className="tl-card-head">
          <div className="tl-card-title">
            <Compass size={15} aria-hidden="true" />
            <h3>Multi-Day &amp; Outstation Trips</h3>
          </div>
          <span>{timeline.trips.length} trips</span>
        </div>

        {timeline.trips.length === 0 ? (
          <p className="tl-muted-note">No multi-day timelineMemory trips recorded in this export.</p>
        ) : (
          <div className="tl-trips-list">
            {timeline.trips.map((trip) => {
              const startLbl = formatDayDateLabels(trip.startDayKey).shortLabel;
              const endLbl = formatDayDateLabels(trip.endDayKey).shortLabel;
              return (
                <div key={trip.id} className="tl-trip-row">
                  <div>
                    <strong>
                      {startLbl} &rarr; {endLbl}
                    </strong>
                    <span>
                      {trip.distanceFromOriginKm} km from origin ·{" "}
                      {trip.destinationPlaceIds.length} destination(s)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToDay(trip.startDayKey)}
                    className="tl-mini-btn"
                  >
                    <span>Explore Day</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Frequent Places & Commutes */}
      <div className="tl-insight-card">
        <div className="tl-card-head">
          <div className="tl-card-title">
            <Home size={15} aria-hidden="true" />
            <h3>Frequent Places &amp; Commutes</h3>
          </div>
          <span>{timeline.frequentPlaces.length} saved places</span>
        </div>

        {timeline.frequentPlaces.length === 0 && timeline.frequentTrips.length === 0 ? (
          <p className="tl-muted-note">No userLocationProfile summary available in this file.</p>
        ) : (
          <div className="tl-places-wrap">
            {timeline.frequentPlaces.slice(0, 8).map((fp, idx) => {
              const name =
                resolvedNames[fp.placeId] ||
                (fp.location
                  ? resolvedNames[`${fp.location.lat.toFixed(4)},${fp.location.lng.toFixed(4)}`]
                  : undefined) ||
                fp.label;
              return (
                <div key={`${fp.placeId}-${idx}`} className="tl-place-row">
                  <div className="tl-place-info">
                    <MapPin size={13} aria-hidden="true" />
                    <div>
                      <strong>{name}</strong>
                      <span>
                        {fp.label}
                        {fp.location
                          ? ` · ${fp.location.lat.toFixed(4)}, ${fp.location.lng.toFixed(4)}`
                          : ""}
                      </span>
                    </div>
                  </div>
                  {fp.location && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${fp.location.lat},${fp.location.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tl-mini-btn"
                    >
                      <ExternalLink size={11} aria-hidden="true" />
                      <span>Maps</span>
                    </a>
                  )}
                </div>
              );
            })}

            {timeline.frequentTrips.slice(0, 4).map((ft, idx) => (
              <div key={`commute-${idx}`} className="tl-commute-row">
                <strong>
                  {formatMinutesToClock(ft.startMinutes)} &rarr;{" "}
                  {formatMinutesToClock(ft.endMinutes)}
                </strong>
                <span>
                  {ft.commuteDirection ? ft.commuteDirection.replace(/_/g, " ") : "Regular Commute"} ·{" "}
                  {ft.durationMinutes}m ·{" "}
                  {ft.modes.map((m) => formatModeLabel(m.mode as never)).join(", ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

