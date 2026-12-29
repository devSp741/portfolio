import {
  LatLngPoint,
  PathWaypoint,
  RawPositionPing,
  TimeSnapshot,
  TimelineActivityEvent,
  TimelineDayGroup,
  TimelineVisitEvent,
} from "../../types/timeline";
import { formatClockFromIso, formatModeLabel, formatSemanticLabel } from "./parser";

export function formatMinutesToClock(minuteOfDay: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minuteOfDay)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatMinutesTo24h(minuteOfDay: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minuteOfDay)));
  const h = String(Math.floor(clamped / 60)).padStart(2, "0");
  const m = String(clamped % 60).padStart(2, "0");
  return `${h}:${m}`;
}

/**
 * Extracts minute-of-day (0..1439) matching the timestamp's recorded local time.
 */
export function getMinuteOfDayFromIso(iso: string): number {
  const match = iso.match(/T(\d{2}):(\d{2})/);
  if (match && /[+-]\d{2}:\d{2}$/.test(iso)) {
    return Number(match[1]) * 60 + Number(match[2]);
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 0;
  return d.getHours() * 60 + d.getMinutes();
}

/**
 * Computes the UTC millisecond timestamp corresponding to `minuteOfDay` on `day`.
 * Infers timezone offset from the day's recorded timestamps so IST (+05:30) stays exact everywhere.
 */
export function getTargetMsForMinute(day: TimelineDayGroup, minuteOfDay: number): number {
  const sampleIso =
    day.events[0]?.startTime ||
    day.pathPoints[0]?.timeIso ||
    day.rawPositions[0]?.timeIso;

  const offsetMatch = sampleIso?.match(/([+-]\d{2}:\d{2}|Z)$/);
  const offsetSuffix = offsetMatch ? offsetMatch[1] : "Z";
  const hh = String(Math.floor(minuteOfDay / 60)).padStart(2, "0");
  const mm = String(minuteOfDay % 60).padStart(2, "0");

  const parsed = Date.parse(`${day.dayKey}T${hh}:${mm}:00${offsetSuffix}`);
  if (!Number.isNaN(parsed)) return parsed;
  return Date.parse(`${day.dayKey}T${hh}:${mm}:00Z`);
}

function interpolatePathLocation(
  points: PathWaypoint[],
  targetMs: number
): LatLngPoint | undefined {
  if (points.length === 0) return undefined;

  let prev: PathWaypoint | undefined;
  let next: PathWaypoint | undefined;

  for (let i = 0; i < points.length; i++) {
    if (points[i].timeMs <= targetMs) {
      prev = points[i];
    } else {
      next = points[i];
      break;
    }
  }

  if (prev && next) {
    const span = next.timeMs - prev.timeMs;
    if (span > 0 && span <= 45 * 60 * 1000) {
      const t = (targetMs - prev.timeMs) / span;
      return {
        lat: prev.lat + (next.lat - prev.lat) * t,
        lng: prev.lng + (next.lng - prev.lng) * t,
      };
    }
    return { lat: prev.lat, lng: prev.lng };
  }

  if (prev && targetMs - prev.timeMs <= 30 * 60 * 1000) {
    return { lat: prev.lat, lng: prev.lng };
  }

  if (next && next.timeMs - targetMs <= 30 * 60 * 1000) {
    return { lat: next.lat, lng: next.lng };
  }

  return undefined;
}

function findNearestRawPing(
  pings: RawPositionPing[],
  targetMs: number,
  maxDeltaMs = 20 * 60 * 1000
): RawPositionPing | undefined {
  if (pings.length === 0) return undefined;

  let lo = 0;
  let hi = pings.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pings[mid].timeMs < targetMs) lo = mid + 1;
    else hi = mid;
  }

  const candidates = [pings[lo], pings[lo - 1]].filter(Boolean);
  let best: RawPositionPing | undefined;
  let bestDiff = Infinity;

  for (const c of candidates) {
    const diff = Math.abs(c.timeMs - targetMs);
    if (diff < bestDiff && diff <= maxDeltaMs) {
      bestDiff = diff;
      best = c;
    }
  }
  return best;
}

/**
 * Resolves exact status, event, and GPS coordinates for any minute (0..1439) of a selected day.
 */
export function lookupLocationAtMinute(
  day: TimelineDayGroup,
  minuteOfDay: number,
  resolvedNames?: Record<string, string>
): TimeSnapshot {
  const targetMs = getTargetMsForMinute(day, minuteOfDay);
  const targetTimeLabel = formatMinutesToClock(minuteOfDay);

  const matchingEvents = day.events.filter(
    (ev) => targetMs >= ev.startMs && targetMs <= ev.endMs
  );

  // Prefer activity if moving, or lowest hierarchyLevel visit if stationary
  const activeActivity = matchingEvents.find(
    (ev): ev is TimelineActivityEvent => ev.kind === "activity"
  );
  const activeVisit = matchingEvents
    .filter((ev): ev is TimelineVisitEvent => ev.kind === "visit")
    .sort((a, b) => (a.hierarchyLevel ?? 0) - (b.hierarchyLevel ?? 0))[0];

  const nearestPing = findNearestRawPing(day.rawPositions, targetMs);
  const pathPoint = interpolatePathLocation(day.pathPoints, targetMs);

  if (activeActivity) {
    let location: LatLngPoint | undefined = pathPoint;
    let locationSource: TimeSnapshot["locationSource"] = "interpolated_path";

    if (!location && nearestPing) {
      location = { lat: nearestPing.lat, lng: nearestPing.lng };
      locationSource = "raw_signal";
    } else if (!location && activeActivity.startLocation && activeActivity.endLocation) {
      const span = activeActivity.endMs - activeActivity.startMs;
      const ratio = span > 0 ? (targetMs - activeActivity.startMs) / span : 0.5;
      location = {
        lat:
          activeActivity.startLocation.lat +
          (activeActivity.endLocation.lat - activeActivity.startLocation.lat) * ratio,
        lng:
          activeActivity.startLocation.lng +
          (activeActivity.endLocation.lng - activeActivity.startLocation.lng) * ratio,
      };
      locationSource = "activity_endpoint";
    }

    const liveSpeedKmh =
      typeof nearestPing?.speedMps === "number" && nearestPing.speedMps > 0
        ? Math.round(nearestPing.speedMps * 3.6)
        : Math.round(activeActivity.avgSpeedKmh);

    return {
      dayKey: day.dayKey,
      minuteOfDay,
      targetMs,
      targetTimeLabel,
      status: "traveling",
      headline: `Traveling by ${formatModeLabel(activeActivity.mode)}`,
      subline: `${formatClockFromIso(activeActivity.startTime)} – ${formatClockFromIso(activeActivity.endTime)} · Avg ${Math.round(activeActivity.avgSpeedKmh)} km/h`,
      activeEvent: activeActivity,
      location,
      locationSource: location ? locationSource : "none",
      accuracyMeters: nearestPing?.accuracyMeters,
      speedKmh: liveSpeedKmh,
      rawSource: nearestPing?.source,
    };
  }

  if (activeVisit) {
    const label =
      activeVisit.name ||
      (activeVisit.placeId && resolvedNames?.[activeVisit.placeId]) ||
      formatSemanticLabel(activeVisit.semanticType);

    const location = activeVisit.location || pathPoint || (nearestPing ? { lat: nearestPing.lat, lng: nearestPing.lng } : undefined);

    return {
      dayKey: day.dayKey,
      minuteOfDay,
      targetMs,
      targetTimeLabel,
      status: "visit",
      headline: `At ${label}`,
      subline: `Stayed ${formatClockFromIso(activeVisit.startTime)} – ${formatClockFromIso(activeVisit.endTime)}`,
      activeEvent: activeVisit,
      location,
      locationSource: activeVisit.location
        ? "visit"
        : pathPoint
        ? "interpolated_path"
        : nearestPing
        ? "raw_signal"
        : "none",
      accuracyMeters: nearestPing?.accuracyMeters,
      rawSource: nearestPing?.source,
    };
  }

  if (nearestPing) {
    return {
      dayKey: day.dayKey,
      minuteOfDay,
      targetMs,
      targetTimeLabel,
      status: nearestPing.speedMps && nearestPing.speedMps > 1 ? "traveling" : "idle",
      headline: `GPS/Signal ping recorded (${nearestPing.source || "Sensor"})`,
      subline: `Nearest raw signal at ${formatClockFromIso(nearestPing.timeIso)}`,
      location: { lat: nearestPing.lat, lng: nearestPing.lng },
      locationSource: "raw_signal",
      accuracyMeters: nearestPing.accuracyMeters,
      speedKmh:
        typeof nearestPing.speedMps === "number"
          ? Math.round(nearestPing.speedMps * 3.6)
          : undefined,
      rawSource: nearestPing.source,
    };
  }

  if (pathPoint) {
    return {
      dayKey: day.dayKey,
      minuteOfDay,
      targetMs,
      targetTimeLabel,
      status: "idle",
      headline: "Recorded route waypoint",
      subline: `Timeline path recorded near ${targetTimeLabel}`,
      location: pathPoint,
      locationSource: "interpolated_path",
    };
  }

  // Fallback to most recent event before targetMs
  const prevEvent = [...day.events].reverse().find((ev) => ev.endMs <= targetMs);
  if (prevEvent) {
    const prevLoc =
      prevEvent.kind === "visit"
        ? prevEvent.location
        : prevEvent.endLocation || prevEvent.startLocation;
    return {
      dayKey: day.dayKey,
      minuteOfDay,
      targetMs,
      targetTimeLabel,
      status: "idle",
      headline:
        prevEvent.kind === "visit"
          ? `Last seen at ${prevEvent.name || (prevEvent.placeId && resolvedNames?.[prevEvent.placeId]) || formatSemanticLabel(prevEvent.semanticType)}`
          : `Finished ${formatModeLabel(prevEvent.mode)} trip`,
      subline: `Last recorded activity ended at ${formatClockFromIso(prevEvent.endTime)}`,
      activeEvent: prevEvent,
      location: prevLoc,
      locationSource: prevLoc ? "last_known" : "none",
    };
  }

  return {
    dayKey: day.dayKey,
    minuteOfDay,
    targetMs,
    targetTimeLabel,
    status: "idle",
    headline: "No movement or visit recorded at this hour",
    subline: "Try sliding to an active block on the 24-hour bar",
    locationSource: "none",
  };
}

export interface HourlySlot {
  hour: number;
  label: string;
  kind: "visit" | "activity" | "signal" | "empty";
  mode?: string;
}

/**
 * Builds a 24-slot summary strip (00h..23h) so users can immediately click active hours.
 */
export function buildHourlySlots(day: TimelineDayGroup): HourlySlot[] {
  const slots: HourlySlot[] = [];

  for (let h = 0; h < 24; h++) {
    const midMinute = h * 60 + 30;
    const snap = lookupLocationAtMinute(day, midMinute);
    let kind: HourlySlot["kind"] = "empty";
    let mode: string | undefined;

    if (snap.activeEvent && snap.status !== "idle") {
      kind = snap.activeEvent.kind === "activity" ? "activity" : "visit";
      if (snap.activeEvent.kind === "activity") mode = snap.activeEvent.mode;
    } else if (snap.locationSource === "raw_signal" || snap.locationSource === "interpolated_path") {
      kind = "signal";
    }

    slots.push({
      hour: h,
      label: `${String(h).padStart(2, "0")}`,
      kind,
      mode,
    });
  }

  return slots;
}
