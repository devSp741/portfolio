import {
  LatLngPoint,
  ModeStat,
  MonthlyStat,
  NormalizedTimeline,
  TimelineDayGroup,
  TimelineTripMemory,
  TransportMode,
} from "../../types/timeline";
import { formatModeLabel } from "./parser";

export interface PeriodStopCluster {
  key: string;
  location: LatLngPoint;
  placeId?: string;
  name?: string;
  semanticType: string;
  visitCount: number;
  totalStayMinutes: number;
  lastDayKey: string;
  lastDateLabel: string;
}

export interface PeriodAnalytics {
  scope: "month" | "year";
  periodKey: string;
  periodLabel: string;
  days: TimelineDayGroup[];
  activeDays: number;
  totalVisits: number;
  totalActivities: number;
  totalDistanceMeters: number;
  totalMovingMinutes: number;
  longestDay: TimelineDayGroup | null;
  modeStats: ModeStat[];
  monthlyBreakdown: MonthlyStat[];
  trips: TimelineTripMemory[];
  routePolylines: LatLngPoint[][];
  stopClusters: PeriodStopCluster[];
}

export function getAvailableYears(timeline: NormalizedTimeline): string[] {
  const set = new Set<string>();
  timeline.days.forEach((d) => set.add(d.dayKey.slice(0, 4)));
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

export function formatPeriodLabel(scope: "month" | "year", periodKey: string): string {
  if (periodKey === "all") return "All Years";
  if (scope === "year") return `Year ${periodKey}`;
  const [y, m] = periodKey.split("-").map(Number);
  if (!y || !m) return periodKey;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function downsampleLine(points: LatLngPoint[], maxPointsPerDay: number): LatLngPoint[] {
  if (points.length <= maxPointsPerDay) return points;
  const result: LatLngPoint[] = [points[0]];
  const step = (points.length - 1) / (maxPointsPerDay - 1);
  for (let i = 1; i < maxPointsPerDay - 1; i += 1) {
    result.push(points[Math.round(i * step)]);
  }
  result.push(points[points.length - 1]);
  return result;
}

/**
 * Computes Monthly or Yearly stats, route polylines, and clustered stop markers
 * so multi-week / full-year maps stay crisp and fast without browser lag.
 */
export function buildPeriodAnalytics(
  timeline: NormalizedTimeline,
  scope: "month" | "year",
  periodKey: string
): PeriodAnalytics {
  const prefix = periodKey === "all" ? "" : periodKey;
  const days = timeline.days.filter((d) =>
    prefix ? d.dayKey.startsWith(prefix) : true
  );

  let totalVisits = 0;
  let totalActivities = 0;
  let totalDistanceMeters = 0;
  let totalMovingMinutes = 0;
  let longestDay: TimelineDayGroup | null = null;

  const modeMap = new Map<
    TransportMode,
    { distanceMeters: number; durationMinutes: number; tripCount: number }
  >();
  const monthMap = new Map<
    string,
    { distanceMeters: number; visitCount: number; activityCount: number; activeDays: number }
  >();
  const stopMap = new Map<string, PeriodStopCluster>();

  const maxPointsPerDay = scope === "month" ? 45 : days.length > 150 ? 12 : 24;
  const routePolylines: LatLngPoint[][] = [];

  for (const day of days) {
    totalVisits += day.visitCount;
    totalActivities += day.activityCount;
    totalDistanceMeters += day.totalDistanceMeters;
    totalMovingMinutes += day.activeMinutes;

    if (!longestDay || day.totalDistanceMeters > longestDay.totalDistanceMeters) {
      longestDay = day;
    }

    const monthKey = day.dayKey.slice(0, 7);
    const prevMonth = monthMap.get(monthKey) || {
      distanceMeters: 0,
      visitCount: 0,
      activityCount: 0,
      activeDays: 0,
    };
    prevMonth.distanceMeters += day.totalDistanceMeters;
    prevMonth.visitCount += day.visitCount;
    prevMonth.activityCount += day.activityCount;
    prevMonth.activeDays += 1;
    monthMap.set(monthKey, prevMonth);

    // Collect simplified daily route line
    if (day.pathPoints.length >= 2) {
      routePolylines.push(downsampleLine(day.pathPoints, maxPointsPerDay));
    } else if (day.rawPositions.length >= 2) {
      routePolylines.push(downsampleLine(day.rawPositions, Math.min(20, maxPointsPerDay)));
    }

    for (const ev of day.events) {
      if (ev.kind === "activity") {
        const prevMode = modeMap.get(ev.mode) || {
          distanceMeters: 0,
          durationMinutes: 0,
          tripCount: 0,
        };
        prevMode.distanceMeters += ev.distanceMeters;
        prevMode.durationMinutes += ev.durationMinutes;
        prevMode.tripCount += 1;
        modeMap.set(ev.mode, prevMode);

        if (day.pathPoints.length < 2 && ev.startLocation && ev.endLocation) {
          routePolylines.push([ev.startLocation, ev.endLocation]);
        }
      } else if (ev.location) {
        // Cluster stops within ~200m so full-year maps stay crisp and legible
        const clusterKey = `${ev.location.lat.toFixed(3)},${ev.location.lng.toFixed(3)}`;
        const existing = stopMap.get(clusterKey);
        if (existing) {
          existing.visitCount += 1;
          existing.totalStayMinutes += ev.durationMinutes;
          if (!existing.name && ev.name) existing.name = ev.name;
          if (!existing.placeId && ev.placeId) existing.placeId = ev.placeId;
          if (day.dayKey > existing.lastDayKey) {
            existing.lastDayKey = day.dayKey;
            existing.lastDateLabel = day.shortLabel;
          }
        } else {
          stopMap.set(clusterKey, {
            key: clusterKey,
            location: ev.location,
            placeId: ev.placeId,
            name: ev.name,
            semanticType: ev.semanticType,
            visitCount: 1,
            totalStayMinutes: ev.durationMinutes,
            lastDayKey: day.dayKey,
            lastDateLabel: day.shortLabel,
          });
        }
      }
    }
  }

  const modeStats: ModeStat[] = Array.from(modeMap.entries())
    .map(([mode, stats]) => ({
      mode,
      label: formatModeLabel(mode),
      distanceMeters: stats.distanceMeters,
      durationMinutes: stats.durationMinutes,
      tripCount: stats.tripCount,
      percentDistance:
        totalDistanceMeters > 0
          ? Math.round((stats.distanceMeters / totalDistanceMeters) * 100)
          : 0,
    }))
    .sort((a, b) => b.distanceMeters - a.distanceMeters);

  const monthlyBreakdown: MonthlyStat[] = Array.from(monthMap.entries())
    .map(([monthKey, stats]) => {
      const [y, m] = monthKey.split("-").map(Number);
      const label = new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      });
      return { monthKey, label, ...stats };
    })
    .sort((a, b) => b.monthKey.localeCompare(a.monthKey));

  const trips = timeline.trips.filter((t) =>
    prefix ? t.startDayKey.startsWith(prefix) || t.endDayKey.startsWith(prefix) : true
  );

  const stopClusters = Array.from(stopMap.values())
    .sort((a, b) => b.visitCount - a.visitCount)
    .slice(0, scope === "month" ? 200 : 280);

  return {
    scope,
    periodKey,
    periodLabel: formatPeriodLabel(scope, periodKey),
    days,
    activeDays: days.length,
    totalVisits,
    totalActivities,
    totalDistanceMeters,
    totalMovingMinutes,
    longestDay,
    modeStats,
    monthlyBreakdown,
    trips,
    routePolylines,
    stopClusters,
  };
}

