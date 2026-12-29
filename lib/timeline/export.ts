import {
  ModeStat,
  MonthlyStat,
  NormalizedTimeline,
  TimelineDayGroup,
  TimelineTripMemory,
} from "../../types/timeline";
import { formatClockFromIso, formatModeLabel, formatSemanticLabel } from "./parser";

function csvEscape(val: unknown): string {
  const s = String(val ?? "");
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Exports all visits and travel legs across one or many days (Day, Month, or Year CSV).
 */
export function exportDaysEventsToCsv(
  days: TimelineDayGroup[],
  fileSlug: string,
  resolvedNames?: Record<string, string>
) {
  const headers = [
    "Date",
    "Type",
    "Start Time",
    "End Time",
    "Duration (min)",
    "Label / Mode",
    "Distance (m)",
    "Avg Speed (km/h)",
    "Latitude",
    "Longitude",
    "Google Maps Link",
  ];

  // Export chronologically (oldest -> newest date within selection)
  const orderedDays = [...days].sort((a, b) => a.dayKey.localeCompare(b.dayKey));
  const rows: (string | number)[][] = [];

  for (const day of orderedDays) {
    for (const ev of day.events) {
      if (ev.kind === "visit") {
        const coordKey = ev.location
          ? `${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`
          : "";
        const label =
          ev.name ||
          (ev.placeId && resolvedNames?.[ev.placeId]) ||
          (coordKey ? resolvedNames?.[coordKey] : undefined) ||
          formatSemanticLabel(ev.semanticType);
        const lat = ev.location?.lat ?? "";
        const lng = ev.location?.lng ?? "";
        const link = ev.location
          ? `https://www.google.com/maps/search/?api=1&query=${ev.location.lat},${ev.location.lng}`
          : "";
        rows.push([
          day.dayKey,
          "Visit",
          formatClockFromIso(ev.startTime),
          formatClockFromIso(ev.endTime),
          Math.round(ev.durationMinutes),
          label,
          "",
          "",
          lat,
          lng,
          link,
        ]);
      } else {
        const lat = ev.startLocation?.lat ?? "";
        const lng = ev.startLocation?.lng ?? "";
        const link = ev.endLocation
          ? `https://www.google.com/maps/search/?api=1&query=${ev.endLocation.lat},${ev.endLocation.lng}`
          : "";
        rows.push([
          day.dayKey,
          "Activity",
          formatClockFromIso(ev.startTime),
          formatClockFromIso(ev.endTime),
          Math.round(ev.durationMinutes),
          formatModeLabel(ev.mode),
          Math.round(ev.distanceMeters),
          ev.avgSpeedKmh.toFixed(1),
          lat,
          lng,
          link,
        ]);
      }
    }
  }

  const csvContent = [
    headers.map(csvEscape).join(","),
    ...rows.map((r) => r.map(csvEscape).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  triggerDownload(blob, `timeline-${fileSlug}.csv`);
}

export function exportDayEventsToCsv(
  day: TimelineDayGroup,
  resolvedNames?: Record<string, string>
) {
  exportDaysEventsToCsv([day], day.dayKey, resolvedNames);
}

export function exportPeriodSummaryJson(params: {
  fileName: string;
  periodLabel: string;
  fileSlug: string;
  days: TimelineDayGroup[];
  modeStats: ModeStat[];
  monthlyBreakdown: MonthlyStat[];
  trips: TimelineTripMemory[];
}) {
  const totalVisits = params.days.reduce((s, d) => s + d.visitCount, 0);
  const totalActivities = params.days.reduce((s, d) => s + d.activityCount, 0);
  const totalDistanceKm = Number(
    (params.days.reduce((s, d) => s + d.totalDistanceMeters, 0) / 1000).toFixed(2)
  );

  const payload = {
    sourceFile: params.fileName,
    period: params.periodLabel,
    totals: {
      activeDays: params.days.length,
      visits: totalVisits,
      activities: totalActivities,
      distanceKm: totalDistanceKm,
    },
    modes: params.modeStats,
    monthlyBreakdown: params.monthlyBreakdown,
    trips: params.trips,
    days: [...params.days]
      .sort((a, b) => a.dayKey.localeCompare(b.dayKey))
      .map((d) => ({
        date: d.dayKey,
        visits: d.visitCount,
        activities: d.activityCount,
        distanceKm: Number((d.totalDistanceMeters / 1000).toFixed(2)),
        activeMinutes: Math.round(d.activeMinutes),
      })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  triggerDownload(blob, `timeline-${params.fileSlug}.json`);
}

export function exportTimelineSummaryJson(timeline: NormalizedTimeline) {
  const summary = {
    fileName: timeline.fileName,
    dateRange: { start: timeline.startDayKey, end: timeline.endDayKey },
    totals: {
      activeDays: timeline.totalDays,
      visits: timeline.totalVisits,
      activities: timeline.totalActivities,
      distanceKm: Number((timeline.totalDistanceMeters / 1000).toFixed(2)),
    },
    modes: timeline.modeStats,
    monthly: timeline.monthlyStats,
    trips: timeline.trips,
  };

  const blob = new Blob([JSON.stringify(summary, null, 2)], {
    type: "application/json",
  });
  triggerDownload(
    blob,
    `timeline-summary-${timeline.startDayKey}_to_${timeline.endDayKey}.json`
  );
}
