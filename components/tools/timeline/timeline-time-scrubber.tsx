"use client";

import { useMemo } from "react";
import { TimeSnapshot, TimelineDayGroup } from "../../../types/timeline";
import {
  buildHourlySlots,
  formatMinutesTo24h,
} from "../../../lib/timeline/time-lookup";
import { Clock, ExternalLink, LocateFixed, Pause, Play } from "../../icons";

interface TimelineTimeScrubberProps {
  day: TimelineDayGroup;
  minuteOfDay: number;
  onMinuteChange: (minute: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  playbackSpeed: number;
  onCycleSpeed: () => void;
  snapshot: TimeSnapshot;
  onFocusMapLocation: () => void;
}

/**
 * Interactive 24-hour "Where Was I At This Time?" scrubber, clock jump input, and route replay bar.
 */
export function TimelineTimeScrubber({
  day,
  minuteOfDay,
  onMinuteChange,
  isPlaying,
  onTogglePlay,
  playbackSpeed,
  onCycleSpeed,
  snapshot,
  onFocusMapLocation,
}: TimelineTimeScrubberProps) {
  const hourlySlots = useMemo(() => buildHourlySlots(day), [day]);

  const handleClockInputChange = (val: string) => {
    const [hh, mm] = val.split(":").map(Number);
    if (Number.isFinite(hh) && Number.isFinite(mm)) {
      onMinuteChange(Math.max(0, Math.min(1439, hh * 60 + mm)));
    }
  };

  return (
    <div className="tl-scrubber-panel">
      <div className="tl-scrubber-top">
        <div className="tl-scrubber-title">
          <Clock size={14} className="tl-scrubber-ico" aria-hidden="true" />
          <strong>Exact Time Tracker</strong>
          <span>Check where you were at any minute on {day.shortLabel}</span>
        </div>

        <div className="tl-playback-controls">
          <button
            type="button"
            onClick={onTogglePlay}
            className={`tl-btn ${isPlaying ? "tl-btn-accent" : "tl-btn-secondary"}`}
          >
            {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            <span>{isPlaying ? "Pause Replay" : "Play Day"}</span>
          </button>

          <button
            type="button"
            onClick={onCycleSpeed}
            className="tl-btn tl-btn-secondary"
            title="Change playback speed"
          >
            <span>{playbackSpeed}x</span>
          </button>

          <input
            type="time"
            value={formatMinutesTo24h(minuteOfDay)}
            onChange={(e) => handleClockInputChange(e.target.value)}
            className="tl-time-input"
            aria-label="Jump to specific time"
          />
        </div>
      </div>

      {/* 24-Hour Clickable Activity Strip */}
      <div className="tl-hour-strip" aria-label="24-hour activity strip">
        {hourlySlots.map((slot) => {
          const isCurrentHour = Math.floor(minuteOfDay / 60) === slot.hour;
          return (
            <button
              key={slot.hour}
              type="button"
              onClick={() => onMinuteChange(slot.hour * 60 + 15)}
              className={`tl-hour-cell kind-${slot.kind}${isCurrentHour ? " current" : ""}`}
              title={`${slot.label}:00 — ${
                slot.kind === "activity"
                  ? "Traveling"
                  : slot.kind === "visit"
                  ? "Visited place"
                  : slot.kind === "signal"
                  ? "GPS / Route signal"
                  : "No recorded activity"
              }`}
            >
              <span>{slot.hour % 3 === 0 ? slot.label : ""}</span>
            </button>
          );
        })}
      </div>

      {/* Range Slider */}
      <div className="tl-slider-row">
        <span className="tl-slider-clock">{snapshot.targetTimeLabel}</span>
        <input
          type="range"
          min={0}
          max={1439}
          step={1}
          value={minuteOfDay}
          onChange={(e) => onMinuteChange(Number(e.target.value))}
          className="tl-range-input"
          aria-label="Time of day slider"
        />
        <span className="tl-slider-end">11:59 PM</span>
      </div>

      {/* Snapshot Readout */}
      <div className={`tl-snapshot-readout status-${snapshot.status}`}>
        <div className="tl-snapshot-copy">
          <div className="tl-snapshot-badges">
            <span className={`tl-status-pill ${snapshot.status}`}>
              {snapshot.status === "traveling"
                ? "MOVING"
                : snapshot.status === "visit"
                ? "STAYING"
                : "IDLE / SIGNAL"}
            </span>
            {typeof snapshot.speedKmh === "number" && snapshot.speedKmh > 0 && (
              <span className="tl-meta-chip">{snapshot.speedKmh} km/h</span>
            )}
            {typeof snapshot.accuracyMeters === "number" && (
              <span className="tl-meta-chip">
                {snapshot.rawSource || "GPS"} ±{Math.round(snapshot.accuracyMeters)}m
              </span>
            )}
          </div>
          <strong>{snapshot.headline}</strong>
          <p>{snapshot.subline}</p>
        </div>

        {snapshot.location && (
          <div className="tl-snapshot-actions">
            <button
              type="button"
              onClick={onFocusMapLocation}
              className="tl-btn tl-btn-secondary"
            >
              <LocateFixed size={13} aria-hidden="true" />
              <span>Locate on Map</span>
            </button>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${snapshot.location.lat},${snapshot.location.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-btn tl-btn-secondary"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

