"use client";

import { NormalizedTimeline, TimelineDayGroup } from "../../../types/timeline";
import { formatDistance } from "../../../lib/timeline/parser";
import { exportDayEventsToCsv, exportTimelineSummaryJson } from "../../../lib/timeline/export";
import { Download, FileJson, RotateCcw } from "../../icons";

interface TimelineSummaryBarProps {
  timeline: NormalizedTimeline;
  activeDay: TimelineDayGroup | null;
  resolvedNames: Record<string, string>;
  onResetFile: () => void;
}

/**
 * Compact top telemetry bar summarizing file scope, travel metrics, and export triggers.
 */
export function TimelineSummaryBar({
  timeline,
  activeDay,
  resolvedNames,
  onResetFile,
}: TimelineSummaryBarProps) {
  return (
    <div className="tl-summary-bar">
      <div className="tl-summary-meta">
        <div className="tl-file-badge">
          <FileJson size={14} aria-hidden="true" />
          <strong>{timeline.fileName}</strong>
          <span>
            {timeline.startDayKey} &rarr; {timeline.endDayKey}
          </span>
        </div>

        <div className="tl-telemetry-row">
          <div className="tl-telemetry-cell">
            <span>Active Days</span>
            <strong>{timeline.totalDays}</strong>
          </div>
          <div className="tl-telemetry-cell">
            <span>Visits</span>
            <strong>{timeline.totalVisits.toLocaleString()}</strong>
          </div>
          <div className="tl-telemetry-cell">
            <span>Total Distance</span>
            <strong>{formatDistance(timeline.totalDistanceMeters)}</strong>
          </div>
          <div className="tl-telemetry-cell">
            <span>Trips</span>
            <strong>{timeline.trips.length}</strong>
          </div>
          <div className="tl-telemetry-cell">
            <span>GPS / Signals</span>
            <strong>{timeline.rawSignalsSummary.positionCount.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      <div className="tl-summary-actions">
        {activeDay && (
          <button
            type="button"
            onClick={() => exportDayEventsToCsv(activeDay, resolvedNames)}
            className="tl-btn tl-btn-secondary"
            title="Download selected day timeline as CSV"
          >
            <Download size={13} aria-hidden="true" />
            <span>Day CSV</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => exportTimelineSummaryJson(timeline)}
          className="tl-btn tl-btn-secondary"
          title="Download overall summary JSON"
        >
          <Download size={13} aria-hidden="true" />
          <span>Summary</span>
        </button>

        <button
          type="button"
          onClick={onResetFile}
          className="tl-btn tl-btn-danger"
          title="Clear current file and upload another"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>New File</span>
        </button>
      </div>
    </div>
  );
}

