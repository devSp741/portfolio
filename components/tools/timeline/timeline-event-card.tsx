"use client";

import { TimelineEvent } from "../../../types/timeline";
import {
  formatClockFromIso,
  formatDistance,
  formatDurationMinutes,
  formatModeLabel,
  formatSemanticLabel,
} from "../../../lib/timeline/parser";
import { CircleParking, ExternalLink, LocateFixed } from "../../icons";
import { TransportModeIcon, VisitSemanticIcon } from "./mode-icon";

interface TimelineEventCardProps {
  event: TimelineEvent;
  visitIndex?: number;
  isSelected: boolean;
  resolvedName?: string;
  isLookingUp?: boolean;
  onSelect: () => void;
  onLookupSinglePlace: (placeId: string | undefined, lat: number, lng: number) => void;
}

/**
 * Individual Visit or Activity leg card inside the chronological day feed.
 */
export function TimelineEventCard({
  event,
  visitIndex,
  isSelected,
  resolvedName,
  isLookingUp,
  onSelect,
  onLookupSinglePlace,
}: TimelineEventCardProps) {
  if (event.kind === "visit") {
    const title = event.name || resolvedName || formatSemanticLabel(event.semanticType);
    const hasCoords = Boolean(event.location);
    const gmapsUrl = event.location
      ? event.placeId && !event.placeId.startsWith("sample_")
        ? `https://www.google.com/maps/search/?api=1&query=${event.location.lat},${event.location.lng}&query_place_id=${encodeURIComponent(event.placeId)}`
        : `https://www.google.com/maps/search/?api=1&query=${event.location.lat},${event.location.lng}`
      : null;

    const semClass =
      event.semanticType === "INFERRED_HOME"
        ? "home"
        : event.semanticType === "INFERRED_WORK"
        ? "work"
        : "place";

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className={`tl-event-card visit ${semClass}${isSelected ? " selected" : ""}`}
      >
        <div className="tl-event-rail">
          <span className={`tl-event-badge ${semClass}`}>
            <VisitSemanticIcon semanticType={event.semanticType} size={14} />
          </span>
          <span className="tl-rail-line" aria-hidden="true" />
        </div>

        <div className="tl-event-body">
          <div className="tl-event-top">
            <div className="tl-event-title-wrap">
              <div className="tl-event-title-row">
                {typeof visitIndex === "number" && (
                  <span className="tl-stop-num">#{visitIndex}</span>
                )}
                <strong>{title}</strong>
                {event.semanticType !== "UNKNOWN" && (
                  <span className="tl-tag">{formatSemanticLabel(event.semanticType)}</span>
                )}
              </div>
              <span className="tl-event-time">
                {formatClockFromIso(event.startTime)} &ndash; {formatClockFromIso(event.endTime)}
                {" · "}
                <strong>{formatDurationMinutes(event.durationMinutes)}</strong>
              </span>
            </div>

            {typeof event.probability === "number" && (
              <span className="tl-conf-pill" title="Google confidence score">
                {Math.round(event.probability * 100)}%
              </span>
            )}
          </div>

          {event.address && <p className="tl-event-sub">{event.address}</p>}

          {hasCoords && (
            <div className="tl-event-footer" onClick={(e) => e.stopPropagation()}>
              <span className="tl-coords-text">
                {event.location!.lat.toFixed(5)}, {event.location!.lng.toFixed(5)}
              </span>

              <div className="tl-event-links">
                {!event.name && !resolvedName && event.location && (
                  <button
                    type="button"
                    disabled={isLookingUp}
                    onClick={() =>
                      onLookupSinglePlace(
                        event.placeId,
                        event.location!.lat,
                        event.location!.lng
                      )
                    }
                    className="tl-mini-btn"
                  >
                    <LocateFixed size={11} aria-hidden="true" />
                    <span>{isLookingUp ? "..." : "Get Name"}</span>
                  </button>
                )}

                {gmapsUrl && (
                  <a
                    href={gmapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tl-mini-btn"
                  >
                    <ExternalLink size={11} aria-hidden="true" />
                    <span>Maps</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`tl-event-card activity${isSelected ? " selected" : ""}`}
    >
      <div className="tl-event-rail">
        <span className="tl-event-badge activity">
          <TransportModeIcon mode={event.mode} size={14} />
        </span>
        <span className="tl-rail-line" aria-hidden="true" />
      </div>

      <div className="tl-event-body">
        <div className="tl-event-top">
          <div className="tl-event-title-wrap">
            <div className="tl-event-title-row">
              <strong>{formatModeLabel(event.mode)}</strong>
              <span className="tl-dist-pill">{formatDistance(event.distanceMeters)}</span>
              {event.avgSpeedKmh > 0 && (
                <span className="tl-meta-chip">{event.avgSpeedKmh.toFixed(1)} km/h</span>
              )}
            </div>
            <span className="tl-event-time">
              {formatClockFromIso(event.startTime)} &ndash; {formatClockFromIso(event.endTime)}
              {" · "}
              <strong>{formatDurationMinutes(event.durationMinutes)}</strong>
            </span>
          </div>
        </div>

        {event.parking && (
          <div className="tl-parking-note">
            <CircleParking size={12} aria-hidden="true" />
            <span>
              Vehicle parked at {formatClockFromIso(event.parking.startTime)} (
              {event.parking.location.lat.toFixed(4)}, {event.parking.location.lng.toFixed(4)})
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

