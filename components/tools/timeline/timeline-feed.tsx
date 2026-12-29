"use client";

import { useMemo } from "react";
import { TimelineDayGroup, TimelineEvent } from "../../../types/timeline";
import {
  formatClockFromIso,
  formatDistance,
  formatDurationMinutes,
} from "../../../lib/timeline/parser";
import { LocateFixed, MapPin } from "../../icons";
import { TimelineEventCard } from "./timeline-event-card";

interface TimelineFeedProps {
  day: TimelineDayGroup;
  filteredEvents: TimelineEvent[];
  selectedEventId: string | null;
  resolvedNames: Record<string, string>;
  lookingUpKey: string | null;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onSelectEvent: (ev: TimelineEvent) => void;
  onLookupSinglePlace: (placeId: string | undefined, lat: number, lng: number) => void;
}

/**
 * Scrollable chronological daily feed of visits and travel legs.
 */
export function TimelineFeed({
  day,
  filteredEvents,
  selectedEventId,
  resolvedNames,
  lookingUpKey,
  hasActiveFilters,
  onResetFilters,
  onSelectEvent,
  onLookupSinglePlace,
}: TimelineFeedProps) {
  const visitNumberById = useMemo(() => {
    const map = new Map<string, number>();
    let n = 0;
    filteredEvents.forEach((ev) => {
      if (ev.kind === "visit") {
        n += 1;
        map.set(ev.id, n);
      }
    });
    return map;
  }, [filteredEvents]);

  const firstRaw = day.rawPositions[0];
  const lastRaw = day.rawPositions[day.rawPositions.length - 1];

  return (
    <div className="tl-feed-panel">
      <div className="tl-feed-header">
        <div>
          <h3>{day.dateLabel}</h3>
          <span>
            {day.visitCount} visits · {day.activityCount} legs ·{" "}
            {formatDistance(day.totalDistanceMeters)} ·{" "}
            {formatDurationMinutes(day.activeMinutes)} moving
          </span>
        </div>
        <span className="tl-count-badge">{filteredEvents.length} shown</span>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="tl-feed-empty">
          {day.events.length === 0 && day.rawPositions.length > 0 ? (
            <>
              <LocateFixed size={22} aria-hidden="true" />
              <strong>GPS / Wi-Fi Signals Only ({day.rawPositions.length} pings)</strong>
              <p>
                No completed visit or trip segment was finalized on {day.shortLabel}
                {firstRaw && lastRaw
                  ? ` (${formatClockFromIso(firstRaw.timeIso)} – ${formatClockFromIso(lastRaw.timeIso)})`
                  : ""}. Raw GPS points are visible on the map and in the Time Tracker above.
              </p>
            </>
          ) : (
            <>
              <MapPin size={22} aria-hidden="true" />
              <strong>No matching stops or trips</strong>
              <p>
                Clear your search or transport filters, or select another date to inspect recorded stops.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="tl-btn tl-btn-secondary"
                >
                  Reset Filters
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="tl-feed-list">
          {filteredEvents.map((ev) => {
            const resolved =
              ev.kind === "visit"
                ? ev.placeId
                  ? resolvedNames[ev.placeId] ||
                    (ev.location
                      ? resolvedNames[
                          `${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`
                        ]
                      : undefined)
                  : ev.location
                  ? resolvedNames[
                      `${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`
                    ]
                  : undefined
                : undefined;

            const lookupKey =
              ev.kind === "visit" && ev.location
                ? ev.placeId || `${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`
                : "";

            return (
              <TimelineEventCard
                key={ev.id}
                event={ev}
                visitIndex={ev.kind === "visit" ? visitNumberById.get(ev.id) : undefined}
                isSelected={selectedEventId === ev.id}
                resolvedName={resolved}
                isLookingUp={Boolean(lookupKey && lookingUpKey === lookupKey)}
                onSelect={() => onSelectEvent(ev)}
                onLookupSinglePlace={onLookupSinglePlace}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
