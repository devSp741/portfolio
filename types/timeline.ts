export type TransportMode =
  | "WALKING"
  | "CYCLING"
  | "MOTORCYCLING"
  | "IN_PASSENGER_VEHICLE"
  | "IN_BUS"
  | "IN_SUBWAY"
  | "IN_TRAIN"
  | "FLYING"
  | "OTHER";

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface PathWaypoint extends LatLngPoint {
  timeIso: string;
  timeMs: number;
}

export interface RawPositionPing extends LatLngPoint {
  timeIso: string;
  timeMs: number;
  accuracyMeters?: number;
  speedMps?: number;
  source?: string;
  altitudeMeters?: number;
}

export interface TimelineVisitEvent {
  id: string;
  kind: "visit";
  dayKey: string;
  startTime: string;
  endTime: string;
  startMs: number;
  endMs: number;
  durationMinutes: number;
  semanticType: string;
  placeId?: string;
  probability?: number;
  hierarchyLevel?: number;
  location?: LatLngPoint;
  name?: string;
  address?: string;
}

export interface TimelineParkingSpot {
  location: LatLngPoint;
  startTime: string;
}

export interface TimelineActivityEvent {
  id: string;
  kind: "activity";
  dayKey: string;
  startTime: string;
  endTime: string;
  startMs: number;
  endMs: number;
  durationMinutes: number;
  mode: TransportMode;
  distanceMeters: number;
  avgSpeedKmh: number;
  probability?: number;
  startLocation?: LatLngPoint;
  endLocation?: LatLngPoint;
  parking?: TimelineParkingSpot;
}

export type TimelineEvent = TimelineVisitEvent | TimelineActivityEvent;

export interface TimelineTripMemory {
  id: string;
  startTime: string;
  endTime: string;
  startDayKey: string;
  endDayKey: string;
  distanceFromOriginKm: number;
  destinationPlaceIds: string[];
}

export interface FrequentPlace {
  placeId: string;
  label: string;
  location?: LatLngPoint;
}

export interface FrequentTrip {
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
  confidence: number;
  commuteDirection?: string;
  modes: { mode: string; probability: number }[];
}

export interface TimelineDayGroup {
  dayKey: string;
  dateLabel: string;
  shortLabel: string;
  events: TimelineEvent[];
  pathPoints: PathWaypoint[];
  rawPositions: RawPositionPing[];
  totalDistanceMeters: number;
  visitCount: number;
  activityCount: number;
  activeMinutes: number;
  modeMeters: Partial<Record<TransportMode, number>>;
}

export interface ModeStat {
  mode: TransportMode;
  label: string;
  distanceMeters: number;
  durationMinutes: number;
  tripCount: number;
  percentDistance: number;
}

export interface MonthlyStat {
  monthKey: string;
  label: string;
  distanceMeters: number;
  visitCount: number;
  activityCount: number;
  activeDays: number;
}

export interface RawSignalsSummary {
  totalSignals: number;
  positionCount: number;
  wifiScanCount: number;
  activityRecordCount: number;
}

export interface NormalizedTimeline {
  fileName: string;
  format: "modern_semantic" | "classic_takeout";
  startDayKey: string;
  endDayKey: string;
  totalDays: number;
  totalVisits: number;
  totalActivities: number;
  totalDistanceMeters: number;
  totalPathPoints: number;
  days: TimelineDayGroup[];
  dayMap: Record<string, TimelineDayGroup>;
  trips: TimelineTripMemory[];
  frequentPlaces: FrequentPlace[];
  frequentTrips: FrequentTrip[];
  modeStats: ModeStat[];
  monthlyStats: MonthlyStat[];
  rawSignalsSummary: RawSignalsSummary;
}

export interface TimeSnapshot {
  dayKey: string;
  minuteOfDay: number;
  targetMs: number;
  targetTimeLabel: string;
  status: "visit" | "traveling" | "idle";
  headline: string;
  subline: string;
  activeEvent?: TimelineEvent;
  location?: LatLngPoint;
  locationSource: "visit" | "interpolated_path" | "raw_signal" | "activity_endpoint" | "last_known" | "none";
  accuracyMeters?: number;
  speedKmh?: number;
  rawSource?: string;
}

