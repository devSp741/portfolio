import {
  FrequentPlace,
  FrequentTrip,
  LatLngPoint,
  ModeStat,
  MonthlyStat,
  NormalizedTimeline,
  RawSignalsSummary,
  TimelineActivityEvent,
  TimelineDayGroup,
  TimelineTripMemory,
  TimelineVisitEvent,
  TransportMode,
} from "../../types/timeline";

const KNOWN_MODES: ReadonlySet<string> = new Set([
  "WALKING",
  "CYCLING",
  "MOTORCYCLING",
  "IN_PASSENGER_VEHICLE",
  "IN_BUS",
  "IN_SUBWAY",
  "IN_TRAIN",
  "FLYING",
]);

export function normalizeTransportMode(raw?: string | null): TransportMode {
  if (!raw) return "OTHER";
  const upper = raw.toUpperCase();
  if (KNOWN_MODES.has(upper)) return upper as TransportMode;
  if (upper.includes("VEHICLE") || upper.includes("DRIVING") || upper.includes("CAR")) {
    return "IN_PASSENGER_VEHICLE";
  }
  if (upper.includes("MOTORCYCLE")) return "MOTORCYCLING";
  if (upper.includes("BUS")) return "IN_BUS";
  if (upper.includes("SUBWAY") || upper.includes("METRO")) return "IN_SUBWAY";
  if (upper.includes("TRAIN") || upper.includes("RAIL")) return "IN_TRAIN";
  if (upper.includes("WALK")) return "WALKING";
  if (upper.includes("CYCL") || upper.includes("BIKE")) return "CYCLING";
  if (upper.includes("FLY")) return "FLYING";
  return "OTHER";
}

export function formatModeLabel(mode: TransportMode): string {
  switch (mode) {
    case "IN_PASSENGER_VEHICLE":
      return "Car / Drive";
    case "MOTORCYCLING":
      return "Motorcycle";
    case "IN_BUS":
      return "Bus";
    case "IN_SUBWAY":
      return "Metro / Subway";
    case "IN_TRAIN":
      return "Train";
    case "WALKING":
      return "Walking";
    case "CYCLING":
      return "Cycling";
    case "FLYING":
      return "Flight";
    default:
      return "Transit / Other";
  }
}

export function formatSemanticLabel(semanticType?: string): string {
  switch (semanticType) {
    case "INFERRED_HOME":
      return "Home";
    case "INFERRED_WORK":
      return "Work";
    case "SEARCHED_ADDRESS":
      return "Searched Place";
    default:
      return "Visited Place";
  }
}

/**
 * Parses Google Maps Timeline coordinates like "28.6139°, 77.2090°".
 */
export function parseLatLngString(value?: string | null): LatLngPoint | undefined {
  if (!value || typeof value !== "string") return undefined;
  const match = value.match(/(-?\d+(?:\.\d+)?)°?,\s*(-?\d+(?:\.\d+)?)°?/);
  if (!match) return undefined;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return undefined;
  return { lat, lng };
}

export function parseE7Coords(latE7?: number, lngE7?: number): LatLngPoint | undefined {
  if (typeof latE7 !== "number" || typeof lngE7 !== "number") return undefined;
  const lat = latE7 / 1e7;
  const lng = lngE7 / 1e7;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  return { lat, lng };
}

export function haversineMeters(a: LatLngPoint, b: LatLngPoint): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * Preserves local calendar YYYY-MM-DD when timestamp already includes an explicit UTC offset (e.g. +05:30).
 */
export function getRecordedDayKey(iso?: string): string {
  if (!iso || typeof iso !== "string") return "";
  if (/^\d{4}-\d{2}-\d{2}T.*[+-]\d{2}:\d{2}$/.test(iso)) {
    return iso.slice(0, 10);
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatDayDateLabels(dayKey: string): { dateLabel: string; shortLabel: string } {
  const [y, m, d] = dayKey.split("-").map(Number);
  const dateObj = new Date(Date.UTC(y, (m || 1) - 1, d || 1, 12, 0, 0));
  return {
    dateLabel: dateObj.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
    shortLabel: dateObj.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
  };
}

export function formatClockFromIso(iso: string): string {
  const match = iso.match(/T(\d{2}):(\d{2})/);
  if (match && /[+-]\d{2}:\d{2}$/.test(iso)) {
    const h = Number(match[1]);
    const min = match[2];
    const period = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${min} ${period}`;
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDurationMinutes(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return "< 1m";
  const rounded = Math.round(minutes);
  const hrs = Math.floor(rounded / 60);
  const mins = rounded % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return "0 m";
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(meters >= 100000 ? 0 : 1)} km`;
}

function ensureDay(
  map: Map<string, TimelineDayGroup>,
  dayKey: string
): TimelineDayGroup {
  let group = map.get(dayKey);
  if (!group) {
    const { dateLabel, shortLabel } = formatDayDateLabels(dayKey);
    group = {
      dayKey,
      dateLabel,
      shortLabel,
      events: [],
      pathPoints: [],
      rawPositions: [],
      totalDistanceMeters: 0,
      visitCount: 0,
      activityCount: 0,
      activeMinutes: 0,
      modeMeters: {},
    };
    map.set(dayKey, group);
  }
  return group;
}

interface RawSegmentAny {
  startTime?: string;
  endTime?: string;
  timelinePath?: Array<{ point?: string; time?: string }>;
  visit?: {
    hierarchyLevel?: number;
    probability?: number;
    topCandidate?: {
      placeId?: string;
      semanticType?: string;
      probability?: number;
      placeLocation?: { latLng?: string };
    };
  };
  activity?: {
    start?: { latLng?: string };
    end?: { latLng?: string };
    distanceMeters?: number;
    probability?: number;
    topCandidate?: { type?: string; probability?: number };
    parking?: { location?: { latLng?: string }; startTime?: string };
  };
  timelineMemory?: {
    trip?: {
      distanceFromOriginKms?: number;
      destinations?: Array<{ identifier?: { placeId?: string } }>;
    };
  };
}

interface ClassicTimelineObject {
  placeVisit?: {
    location?: {
      latitudeE7?: number;
      longitudeE7?: number;
      placeId?: string;
      name?: string;
      address?: string;
      semanticType?: string;
    };
    duration?: { startTimestamp?: string; endTimestamp?: string };
    placeConfidence?: string;
    visitConfidence?: number;
  };
  activitySegment?: {
    startLocation?: { latitudeE7?: number; longitudeE7?: number };
    endLocation?: { latitudeE7?: number; longitudeE7?: number };
    duration?: { startTimestamp?: string; endTimestamp?: string };
    distance?: number;
    activityType?: string;
    waypointPath?: {
      waypoints?: Array<{ latE7?: number; lngE7?: number }>;
    };
  };
}

export function parseTimelineJson(rawInput: unknown, fileName = "Timeline.json"): NormalizedTimeline {
  if (!rawInput || typeof rawInput !== "object") {
    throw new Error("Invalid JSON file: root must be a Timeline JSON object.");
  }

  const root = rawInput as Record<string, unknown>;
  const isModern = Array.isArray(root.semanticSegments);
  const isClassic = Array.isArray(root.timelineObjects);

  if (!isModern && !isClassic) {
    throw new Error(
      "Unsupported JSON format. Please upload Google Maps Timeline.json (semanticSegments) or Google Takeout Location History JSON (timelineObjects)."
    );
  }

  const dayMap = new Map<string, TimelineDayGroup>();
  const trips: TimelineTripMemory[] = [];
  const frequentPlaces: FrequentPlace[] = [];
  const frequentTrips: FrequentTrip[] = [];
  const modeAggregate = new Map<
    TransportMode,
    { distanceMeters: number; durationMinutes: number; tripCount: number }
  >();

  let totalVisits = 0;
  let totalActivities = 0;
  let totalDistanceMeters = 0;
  let totalPathPoints = 0;
  const rawSignalsSummary: RawSignalsSummary = {
    totalSignals: 0,
    positionCount: 0,
    wifiScanCount: 0,
    activityRecordCount: 0,
  };

  if (isModern) {
    const segments = root.semanticSegments as RawSegmentAny[];

    segments.forEach((seg, idx) => {
      const startTime = seg.startTime;
      const endTime = seg.endTime || seg.startTime;

      if (seg.timelineMemory?.trip && startTime && endTime) {
        const destIds = (seg.timelineMemory.trip.destinations || [])
          .map((d) => d.identifier?.placeId)
          .filter((v): v is string => Boolean(v));
        trips.push({
          id: `trip_${idx}`,
          startTime,
          endTime,
          startDayKey: getRecordedDayKey(startTime),
          endDayKey: getRecordedDayKey(endTime),
          distanceFromOriginKm: Number(seg.timelineMemory.trip.distanceFromOriginKms || 0),
          destinationPlaceIds: destIds,
        });
      }

      if (Array.isArray(seg.timelinePath)) {
        seg.timelinePath.forEach((wp) => {
          const coords = parseLatLngString(wp.point);
          const wpTime = wp.time || startTime;
          if (!coords || !wpTime) return;
          const dayKey = getRecordedDayKey(wpTime);
          const timeMs = Date.parse(wpTime);
          if (!dayKey || Number.isNaN(timeMs)) return;

          const day = ensureDay(dayMap, dayKey);
          day.pathPoints.push({
            lat: coords.lat,
            lng: coords.lng,
            timeIso: wpTime,
            timeMs,
          });
          totalPathPoints += 1;
        });
      }

      if (!startTime || !endTime) return;
      const startMs = Date.parse(startTime);
      const endMs = Date.parse(endTime);
      if (Number.isNaN(startMs) || Number.isNaN(endMs)) return;
      const dayKey = getRecordedDayKey(startTime);
      if (!dayKey) return;
      const durationMinutes = Math.max(0, (endMs - startMs) / 60000);
      const day = ensureDay(dayMap, dayKey);

      if (seg.visit) {
        const cand = seg.visit.topCandidate;
        const visitEvent: TimelineVisitEvent = {
          id: `visit_${idx}`,
          kind: "visit",
          dayKey,
          startTime,
          endTime,
          startMs,
          endMs,
          durationMinutes,
          semanticType: cand?.semanticType || "UNKNOWN",
          placeId: cand?.placeId,
          probability: cand?.probability ?? seg.visit.probability,
          hierarchyLevel: seg.visit.hierarchyLevel,
          location: parseLatLngString(cand?.placeLocation?.latLng),
        };
        day.events.push(visitEvent);
        day.visitCount += 1;
        totalVisits += 1;
      }

      if (seg.activity) {
        const startLoc = parseLatLngString(seg.activity.start?.latLng);
        const endLoc = parseLatLngString(seg.activity.end?.latLng);
        const mode = normalizeTransportMode(seg.activity.topCandidate?.type);
        let dist = Number(seg.activity.distanceMeters || 0);
        if (dist <= 0 && startLoc && endLoc) {
          dist = haversineMeters(startLoc, endLoc);
        }
        const hours = durationMinutes / 60;
        const avgSpeedKmh = hours > 0 ? dist / 1000 / hours : 0;

        const parkingLoc = parseLatLngString(seg.activity.parking?.location?.latLng);
        const activityEvent: TimelineActivityEvent = {
          id: `act_${idx}`,
          kind: "activity",
          dayKey,
          startTime,
          endTime,
          startMs,
          endMs,
          durationMinutes,
          mode,
          distanceMeters: dist,
          avgSpeedKmh: Number.isFinite(avgSpeedKmh) ? Math.min(avgSpeedKmh, 1200) : 0,
          probability: seg.activity.topCandidate?.probability ?? seg.activity.probability,
          startLocation: startLoc,
          endLocation: endLoc,
          parking:
            parkingLoc && seg.activity.parking?.startTime
              ? { location: parkingLoc, startTime: seg.activity.parking.startTime }
              : undefined,
        };

        day.events.push(activityEvent);
        day.activityCount += 1;
        day.totalDistanceMeters += dist;
        day.activeMinutes += durationMinutes;
        day.modeMeters[mode] = (day.modeMeters[mode] || 0) + dist;

        totalActivities += 1;
        totalDistanceMeters += dist;

        const prevMode = modeAggregate.get(mode) || {
          distanceMeters: 0,
          durationMinutes: 0,
          tripCount: 0,
        };
        prevMode.distanceMeters += dist;
        prevMode.durationMinutes += durationMinutes;
        prevMode.tripCount += 1;
        modeAggregate.set(mode, prevMode);
      }
    });

    // Parse rawSignals summary & index position pings by day for exact time tracking
    if (Array.isArray(root.rawSignals)) {
      const signals = root.rawSignals as Array<{
        position?: {
          LatLng?: string;
          latLng?: string;
          accuracyMeters?: number;
          altitudeMeters?: number;
          source?: string;
          timestamp?: string;
          speedMetersPerSecond?: number;
        };
        wifiScan?: unknown;
        activityRecord?: unknown;
      }>;

      rawSignalsSummary.totalSignals = signals.length;

      for (const sig of signals) {
        if (sig.wifiScan) rawSignalsSummary.wifiScanCount += 1;
        if (sig.activityRecord) rawSignalsSummary.activityRecordCount += 1;

        if (sig.position) {
          rawSignalsSummary.positionCount += 1;
          const coords = parseLatLngString(sig.position.LatLng || sig.position.latLng);
          const ts = sig.position.timestamp;
          if (!coords || !ts) continue;
          const dayKey = getRecordedDayKey(ts);
          const timeMs = Date.parse(ts);
          if (!dayKey || Number.isNaN(timeMs)) continue;

          const day = ensureDay(dayMap, dayKey);
          day.rawPositions.push({
            lat: coords.lat,
            lng: coords.lng,
            timeIso: ts,
            timeMs,
            accuracyMeters: sig.position.accuracyMeters,
            speedMps: sig.position.speedMetersPerSecond,
            source: sig.position.source,
            altitudeMeters: sig.position.altitudeMeters,
          });
        }
      }
    }

    // Parse userLocationProfile
    const profile = root.userLocationProfile as
      | {
          frequentPlaces?: Array<{
            placeId?: string;
            label?: string;
            placeLocation?: { latLng?: string };
          }>;
          frequentTrips?: Array<{
            startTimeMinutes?: number;
            endTimeMinutes?: number;
            durationMinutes?: number;
            confidence?: number;
            commuteDirection?: string;
            modeDistribution?: Array<{ mode?: string; probability?: number }>;
          }>;
        }
      | undefined;

    if (profile?.frequentPlaces) {
      profile.frequentPlaces.forEach((fp) => {
        if (!fp.placeId && !fp.placeLocation) return;
        frequentPlaces.push({
          placeId: fp.placeId || "unknown",
          label: fp.label || "Frequent Place",
          location: parseLatLngString(fp.placeLocation?.latLng),
        });
      });
    }

    if (profile?.frequentTrips) {
      profile.frequentTrips.forEach((ft) => {
        frequentTrips.push({
          startMinutes: Number(ft.startTimeMinutes || 0),
          endMinutes: Number(ft.endTimeMinutes || 0),
          durationMinutes: Number(ft.durationMinutes || 0),
          confidence: Number(ft.confidence || 0),
          commuteDirection: ft.commuteDirection,
          modes: (ft.modeDistribution || []).map((m) => ({
            mode: normalizeTransportMode(m.mode),
            probability: Number(m.probability || 0),
          })),
        });
      });
    }
  } else if (isClassic) {
    const objects = root.timelineObjects as ClassicTimelineObject[];

    objects.forEach((obj, idx) => {
      if (obj.placeVisit?.duration?.startTimestamp && obj.placeVisit?.duration?.endTimestamp) {
        const pv = obj.placeVisit;
        const startTime = pv.duration!.startTimestamp!;
        const endTime = pv.duration!.endTimestamp!;
        const startMs = Date.parse(startTime);
        const endMs = Date.parse(endTime);
        const dayKey = getRecordedDayKey(startTime);
        if (!dayKey || Number.isNaN(startMs) || Number.isNaN(endMs)) return;

        const durationMinutes = Math.max(0, (endMs - startMs) / 60000);
        const day = ensureDay(dayMap, dayKey);
        const loc = parseE7Coords(pv.location?.latitudeE7, pv.location?.longitudeE7);

        const visitEvent: TimelineVisitEvent = {
          id: `c_visit_${idx}`,
          kind: "visit",
          dayKey,
          startTime,
          endTime,
          startMs,
          endMs,
          durationMinutes,
          semanticType: pv.location?.semanticType || "UNKNOWN",
          placeId: pv.location?.placeId,
          probability:
            typeof pv.visitConfidence === "number"
              ? pv.visitConfidence > 1
                ? pv.visitConfidence / 100
                : pv.visitConfidence
              : undefined,
          location: loc,
          name: pv.location?.name,
          address: pv.location?.address,
        };
        day.events.push(visitEvent);
        day.visitCount += 1;
        totalVisits += 1;
      }

      if (
        obj.activitySegment?.duration?.startTimestamp &&
        obj.activitySegment?.duration?.endTimestamp
      ) {
        const act = obj.activitySegment;
        const startTime = act.duration!.startTimestamp!;
        const endTime = act.duration!.endTimestamp!;
        const startMs = Date.parse(startTime);
        const endMs = Date.parse(endTime);
        const dayKey = getRecordedDayKey(startTime);
        if (!dayKey || Number.isNaN(startMs) || Number.isNaN(endMs)) return;

        const durationMinutes = Math.max(0, (endMs - startMs) / 60000);
        const day = ensureDay(dayMap, dayKey);
        const startLoc = parseE7Coords(
          act.startLocation?.latitudeE7,
          act.startLocation?.longitudeE7
        );
        const endLoc = parseE7Coords(
          act.endLocation?.latitudeE7,
          act.endLocation?.longitudeE7
        );
        const mode = normalizeTransportMode(act.activityType);
        let dist = Number(act.distance || 0);
        if (dist <= 0 && startLoc && endLoc) {
          dist = haversineMeters(startLoc, endLoc);
        }
        const hours = durationMinutes / 60;
        const avgSpeedKmh = hours > 0 ? dist / 1000 / hours : 0;

        const wps = act.waypointPath?.waypoints || [];
        if (wps.length > 0) {
          const stepMs = wps.length > 1 ? (endMs - startMs) / (wps.length - 1) : 0;
          wps.forEach((wp, wIdx) => {
            const c = parseE7Coords(wp.latE7, wp.lngE7);
            if (!c) return;
            const timeMs = Math.round(startMs + wIdx * stepMs);
            day.pathPoints.push({
              lat: c.lat,
              lng: c.lng,
              timeMs,
              timeIso: new Date(timeMs).toISOString(),
            });
            totalPathPoints += 1;
          });
        }

        const activityEvent: TimelineActivityEvent = {
          id: `c_act_${idx}`,
          kind: "activity",
          dayKey,
          startTime,
          endTime,
          startMs,
          endMs,
          durationMinutes,
          mode,
          distanceMeters: dist,
          avgSpeedKmh: Number.isFinite(avgSpeedKmh) ? Math.min(avgSpeedKmh, 1200) : 0,
          startLocation: startLoc,
          endLocation: endLoc,
        };

        day.events.push(activityEvent);
        day.activityCount += 1;
        day.totalDistanceMeters += dist;
        day.activeMinutes += durationMinutes;
        day.modeMeters[mode] = (day.modeMeters[mode] || 0) + dist;

        totalActivities += 1;
        totalDistanceMeters += dist;

        const prevMode = modeAggregate.get(mode) || {
          distanceMeters: 0,
          durationMinutes: 0,
          tripCount: 0,
        };
        prevMode.distanceMeters += dist;
        prevMode.durationMinutes += durationMinutes;
        prevMode.tripCount += 1;
        modeAggregate.set(mode, prevMode);
      }
    });
  }

  // Sort days descending (most recent day first) and sort events/paths chronologically inside each day
  const days = Array.from(dayMap.values())
    .filter(
      (d) => d.events.length > 0 || d.pathPoints.length > 0 || d.rawPositions.length > 0
    )
    .sort((a, b) => b.dayKey.localeCompare(a.dayKey));

  const monthlyMap = new Map<
    string,
    { distanceMeters: number; visitCount: number; activityCount: number; activeDays: number }
  >();

  for (const day of days) {
    day.events.sort((a, b) => a.startMs - b.startMs);
    day.pathPoints.sort((a, b) => a.timeMs - b.timeMs);
    day.rawPositions.sort((a, b) => a.timeMs - b.timeMs);

    const monthKey = day.dayKey.slice(0, 7);
    const prevMonth = monthlyMap.get(monthKey) || {
      distanceMeters: 0,
      visitCount: 0,
      activityCount: 0,
      activeDays: 0,
    };
    prevMonth.distanceMeters += day.totalDistanceMeters;
    prevMonth.visitCount += day.visitCount;
    prevMonth.activityCount += day.activityCount;
    prevMonth.activeDays += 1;
    monthlyMap.set(monthKey, prevMonth);
  }

  const dayRecord: Record<string, TimelineDayGroup> = {};
  days.forEach((d) => {
    dayRecord[d.dayKey] = d;
  });

  const modeStats: ModeStat[] = Array.from(modeAggregate.entries())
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

  const monthlyStats: MonthlyStat[] = Array.from(monthlyMap.entries())
    .map(([monthKey, stats]) => {
      const [y, m] = monthKey.split("-").map(Number);
      const label = new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      });
      return {
        monthKey,
        label,
        ...stats,
      };
    })
    .sort((a, b) => b.monthKey.localeCompare(a.monthKey));

  trips.sort((a, b) => b.startTime.localeCompare(a.startTime));

  return {
    fileName,
    format: isModern ? "modern_semantic" : "classic_takeout",
    startDayKey: days.length > 0 ? days[days.length - 1].dayKey : "",
    endDayKey: days.length > 0 ? days[0].dayKey : "",
    totalDays: days.length,
    totalVisits,
    totalActivities,
    totalDistanceMeters,
    totalPathPoints,
    days,
    dayMap: dayRecord,
    trips,
    frequentPlaces,
    frequentTrips,
    modeStats,
    monthlyStats,
    rawSignalsSummary,
  };
}

