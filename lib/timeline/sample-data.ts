/**
 * Synthetic anonymized Google Timeline sample dataset (public tourist landmarks only)
 * so portfolio visitors can test the Timeline Explorer without uploading personal data.
 */
export const SAMPLE_TIMELINE_DATA = {
  semanticSegments: [
    // Day 1: Morning commute & evening market walk (Delhi synthetic route)
    {
      startTime: "2026-12-10T08:00:00.000+05:30",
      endTime: "2026-12-10T09:15:00.000+05:30",
      visit: {
        hierarchyLevel: 0,
        probability: 0.96,
        topCandidate: {
          placeId: "sample_home_delhi",
          semanticType: "INFERRED_HOME",
          probability: 0.92,
          placeLocation: { latLng: "28.632800°, 77.219700°" },
        },
      },
    },
    {
      startTime: "2026-12-10T09:15:00.000+05:30",
      endTime: "2026-12-10T09:48:00.000+05:30",
      timelinePath: [
        { point: "28.632800°, 77.219700°", time: "2026-12-10T09:15:00.000+05:30" },
        { point: "28.625400°, 77.224100°", time: "2026-12-10T09:24:00.000+05:30" },
        { point: "28.618200°, 77.228900°", time: "2026-12-10T09:33:00.000+05:30" },
        { point: "28.612900°, 77.229500°", time: "2026-12-10T09:48:00.000+05:30" },
      ],
      activity: {
        start: { latLng: "28.632800°, 77.219700°" },
        end: { latLng: "28.612900°, 77.229500°" },
        distanceMeters: 4200,
        probability: 0.94,
        topCandidate: { type: "IN_SUBWAY", probability: 0.91 },
      },
    },
    {
      startTime: "2026-12-10T09:48:00.000+05:30",
      endTime: "2026-12-10T17:30:00.000+05:30",
      visit: {
        hierarchyLevel: 0,
        probability: 0.98,
        topCandidate: {
          placeId: "sample_work_hub",
          semanticType: "INFERRED_WORK",
          probability: 0.95,
          placeLocation: { latLng: "28.612900°, 77.229500°" },
        },
      },
    },
    {
      startTime: "2026-12-10T17:30:00.000+05:30",
      endTime: "2026-12-10T18:05:00.000+05:30",
      timelinePath: [
        { point: "28.612900°, 77.229500°", time: "2026-12-10T17:30:00.000+05:30" },
        { point: "28.604100°, 77.235600°", time: "2026-12-10T17:46:00.000+05:30" },
        { point: "28.593300°, 77.250700°", time: "2026-12-10T18:05:00.000+05:30" },
      ],
      activity: {
        start: { latLng: "28.612900°, 77.229500°" },
        end: { latLng: "28.593300°, 77.250700°" },
        distanceMeters: 3400,
        probability: 0.89,
        topCandidate: { type: "MOTORCYCLING", probability: 0.88 },
        parking: {
          location: { latLng: "28.593500°, 77.250200°" },
          startTime: "2026-12-10T18:05:00.000+05:30",
        },
      },
    },
    {
      startTime: "2026-12-10T18:05:00.000+05:30",
      endTime: "2026-12-10T19:40:00.000+05:30",
      visit: {
        hierarchyLevel: 0,
        probability: 0.91,
        topCandidate: {
          placeId: "sample_park_stop",
          semanticType: "SEARCHED_ADDRESS",
          probability: 0.85,
          placeLocation: { latLng: "28.593300°, 77.250700°" },
        },
      },
    },
    {
      startTime: "2026-12-10T19:40:00.000+05:30",
      endTime: "2026-12-10T20:15:00.000+05:30",
      timelinePath: [
        { point: "28.593300°, 77.250700°", time: "2026-12-10T19:40:00.000+05:30" },
        { point: "28.615000°, 77.234000°", time: "2026-12-10T19:58:00.000+05:30" },
        { point: "28.632800°, 77.219700°", time: "2026-12-10T20:15:00.000+05:30" },
      ],
      activity: {
        start: { latLng: "28.593300°, 77.250700°" },
        end: { latLng: "28.632800°, 77.219700°" },
        distanceMeters: 6900,
        probability: 0.93,
        topCandidate: { type: "IN_PASSENGER_VEHICLE", probability: 0.91 },
      },
    },

    // Day 2: Intercity weekend trip towards Agra
    {
      startTime: "2026-12-11T07:15:00.000+05:30",
      endTime: "2026-12-11T10:45:00.000+05:30",
      timelinePath: [
        { point: "28.632800°, 77.219700°", time: "2026-12-11T07:15:00.000+05:30" },
        { point: "28.408900°, 77.317800°", time: "2026-12-11T08:05:00.000+05:30" },
        { point: "27.897400°, 77.690100°", time: "2026-12-11T09:18:00.000+05:30" },
        { point: "27.175100°, 78.042100°", time: "2026-12-11T10:45:00.000+05:30" },
      ],
      activity: {
        start: { latLng: "28.632800°, 77.219700°" },
        end: { latLng: "27.175100°, 78.042100°" },
        distanceMeters: 218000,
        probability: 0.97,
        topCandidate: { type: "IN_TRAIN", probability: 0.96 },
      },
    },
    {
      startTime: "2026-12-11T10:45:00.000+05:30",
      endTime: "2026-12-11T13:30:00.000+05:30",
      visit: {
        hierarchyLevel: 0,
        probability: 0.95,
        topCandidate: {
          placeId: "sample_agra_landmark",
          semanticType: "SEARCHED_ADDRESS",
          probability: 0.91,
          placeLocation: { latLng: "27.175100°, 78.042100°" },
        },
      },
    },
    {
      startTime: "2026-12-11T13:30:00.000+05:30",
      endTime: "2026-12-11T14:15:00.000+05:30",
      timelinePath: [
        { point: "27.175100°, 78.042100°", time: "2026-12-11T13:30:00.000+05:30" },
        { point: "27.179500°, 78.021100°", time: "2026-12-11T14:15:00.000+05:30" },
      ],
      activity: {
        start: { latLng: "27.175100°, 78.042100°" },
        end: { latLng: "27.179500°, 78.021100°" },
        distanceMeters: 2600,
        probability: 0.9,
        topCandidate: { type: "WALKING", probability: 0.92 },
      },
    },
    {
      startTime: "2026-12-11T14:15:00.000+05:30",
      endTime: "2026-12-11T17:10:00.000+05:30",
      visit: {
        hierarchyLevel: 0,
        probability: 0.93,
        topCandidate: {
          placeId: "sample_fort_stop",
          semanticType: "UNKNOWN",
          probability: 0.88,
          placeLocation: { latLng: "27.179500°, 78.021100°" },
        },
      },
    },
    {
      startTime: "2026-12-11T07:15:00.000+05:30",
      endTime: "2026-12-11T21:30:00.000+05:30",
      timelineMemory: {
        trip: {
          distanceFromOriginKms: 218,
          destinations: [{ identifier: { placeId: "sample_agra_landmark" } }],
        },
      },
    },
  ],
  rawSignals: [
    {
      position: {
        LatLng: "28.625400°, 77.224100°",
        accuracyMeters: 18,
        source: "GPS",
        timestamp: "2026-12-10T09:24:00.000+05:30",
        speedMetersPerSecond: 11.4,
      },
    },
    {
      position: {
        LatLng: "27.897400°, 77.690100°",
        accuracyMeters: 25,
        source: "GPS",
        timestamp: "2026-12-11T09:18:00.000+05:30",
        speedMetersPerSecond: 24.5,
      },
    },
  ],
  userLocationProfile: {
    frequentPlaces: [
      {
        placeId: "sample_home_delhi",
        label: "HOME",
        placeLocation: { latLng: "28.632800°, 77.219700°" },
      },
      {
        placeId: "sample_work_hub",
        label: "WORK",
        placeLocation: { latLng: "28.612900°, 77.229500°" },
      },
    ],
    frequentTrips: [
      {
        startTimeMinutes: 555,
        endTimeMinutes: 588,
        durationMinutes: 33,
        confidence: 0.91,
        commuteDirection: "HOME_TO_WORK",
        modeDistribution: [{ mode: "IN_SUBWAY", probability: 0.91 }],
      },
    ],
  },
};

