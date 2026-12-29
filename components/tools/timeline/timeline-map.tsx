"use client";

import { useEffect, useRef, useState } from "react";
import type L from "leaflet";
import { TimeSnapshot, TimelineDayGroup, TimelineEvent } from "../../../types/timeline";
import {
  formatClockFromIso,
  formatDistance,
  formatModeLabel,
  formatSemanticLabel,
} from "../../../lib/timeline/parser";
import { MAP_TILE_PRESETS, MapThemeMode } from "../../../lib/timeline/map-tiles";
import { LocateFixed, Maximize2 } from "../../icons";

interface TimelineMapProps {
  day: TimelineDayGroup;
  selectedEvent: TimelineEvent | null;
  timeSnapshot: TimeSnapshot;
  showRawSignals: boolean;
  resolvedNames: Record<string, string>;
  focusPulse: number;
  mapTheme: MapThemeMode;
  onMapThemeChange: (theme: MapThemeMode) => void;
  onSelectEventId: (id: string) => void;
}

const TILE_MODES: MapThemeMode[] = ["dark", "street", "satellite"];

/**
 * Interactive keyless Leaflet Map (OpenStreetMap / Esri World Imagery)
 * rendering daily route polylines, visit pins, parking spots, raw GPS pings,
 * and the live Time Scrubber tracker pin.
 */
export function TimelineMap({
  day,
  selectedEvent,
  timeSnapshot,
  showRawSignals,
  resolvedNames,
  focusPulse,
  mapTheme,
  onMapThemeChange,
  onSelectEventId,
}: TimelineMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const leafletRef = useRef<typeof L | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const rawLayerRef = useRef<L.LayerGroup | null>(null);
  const trackerLayerRef = useRef<L.LayerGroup | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const fittedDayKeyRef = useRef<string>("");
  const lastFocusPulseRef = useRef<number>(focusPulse);

  const [isExpanded, setIsExpanded] = useState(false);

  // Initialize Leaflet map instance strictly client-side
  useEffect(() => {
    let disposed = false;

    import("leaflet").then((leafletMod) => {
      if (disposed || !containerRef.current || mapRef.current) return;

      const L = leafletMod.default ?? leafletMod;
      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: [28.6139, 77.209],
        zoom: 12,
        zoomControl: true,
        attributionControl: true,
      });

      const preset = MAP_TILE_PRESETS[mapTheme];
      tileLayerRef.current = L.tileLayer(preset.url, {
        maxZoom: preset.maxZoom,
        attribution: preset.attribution,
      }).addTo(map);

      routeLayerRef.current = L.layerGroup().addTo(map);
      rawLayerRef.current = L.layerGroup().addTo(map);
      trackerLayerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;

      map.fire("tl:ready");
    });

    return () => {
      disposed = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      leafletRef.current = null;
      tileLayerRef.current = null;
      routeLayerRef.current = null;
      rawLayerRef.current = null;
      trackerLayerRef.current = null;
    };
    // Initial theme only; subsequent theme swaps are handled below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap keyless basemap tile layer when mapTheme changes
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const preset = MAP_TILE_PRESETS[mapTheme];
    tileLayerRef.current = L.tileLayer(preset.url, {
      maxZoom: preset.maxZoom,
      attribution: preset.attribution,
    }).addTo(map);
  }, [mapTheme]);

  // Re-draw day routes, visit markers, and parking spots whenever day or resolvedNames changes
  useEffect(() => {
    const drawDay = () => {
      const L = leafletRef.current;
      const map = mapRef.current;
      const layer = routeLayerRef.current;
      if (!L || !map || !layer) return;

      layer.clearLayers();
      const allCoords: [number, number][] = [];

      // 1. Continuous timelinePath polyline
      if (day.pathPoints.length >= 2) {
        const coords: [number, number][] = day.pathPoints.map((p) => [p.lat, p.lng]);
        allCoords.push(...coords);
        L.polyline(coords, {
          color: "#ff675d",
          weight: 3.5,
          opacity: 0.88,
          lineJoin: "round",
        }).addTo(layer);
      }

      // 2. Activity start->end dashed connectors & parking markers
      day.events.forEach((ev) => {
        if (ev.kind !== "activity") return;
        if (ev.startLocation && ev.endLocation) {
          const pts: [number, number][] = [
            [ev.startLocation.lat, ev.startLocation.lng],
            [ev.endLocation.lat, ev.endLocation.lng],
          ];
          allCoords.push(...pts);

          if (day.pathPoints.length < 2) {
            L.polyline(pts, {
              color: "#38bdf8",
              weight: 3,
              dashArray: "6 6",
              opacity: 0.8,
            })
              .bindPopup(
                `<div class="tl-popup"><strong>${formatModeLabel(ev.mode)}</strong><br/>${formatDistance(ev.distanceMeters)} · ${formatClockFromIso(ev.startTime)}</div>`
              )
              .addTo(layer);
          }
        }

        if (ev.parking) {
          const pPt: [number, number] = [ev.parking.location.lat, ev.parking.location.lng];
          allCoords.push(pPt);
          const parkingIcon = L.divIcon({
            className: "tl-pin-wrap",
            html: `<span class="tl-map-pin parking" title="Parked">P</span>`,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
          });
          L.marker(pPt, { icon: parkingIcon })
            .bindPopup(
              `<div class="tl-popup"><strong>Parking Spot</strong><br/>${formatClockFromIso(ev.parking.startTime)}</div>`
            )
            .addTo(layer);
        }
      });

      // 3. Visit markers
      let stopNum = 0;
      day.events.forEach((ev) => {
        if (ev.kind !== "visit" || !ev.location) return;
        stopNum += 1;
        const pt: [number, number] = [ev.location.lat, ev.location.lng];
        allCoords.push(pt);

        const resolved =
          ev.name ||
          (ev.placeId && resolvedNames[ev.placeId]) ||
          resolvedNames[`${ev.location.lat.toFixed(4)},${ev.location.lng.toFixed(4)}`] ||
          formatSemanticLabel(ev.semanticType);

        const tone =
          ev.semanticType === "INFERRED_HOME"
            ? "home"
            : ev.semanticType === "INFERRED_WORK"
            ? "work"
            : "visit";

        const isSel = selectedEvent?.id === ev.id;
        const icon = L.divIcon({
          className: "tl-pin-wrap",
          html: `<span class="tl-map-pin ${tone}${isSel ? " active" : ""}">${stopNum}</span>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        });

        const marker = L.marker(pt, { icon }).bindPopup(
          `<div class="tl-popup"><strong>#${stopNum} ${resolved}</strong><br/>${formatClockFromIso(ev.startTime)} – ${formatClockFromIso(ev.endTime)}</div>`
        );
        marker.on("click", () => onSelectEventId(ev.id));
        marker.addTo(layer);
      });

      // 4. Ping-only day fallback line when no stops/activities exist
      if (day.events.length === 0 && day.rawPositions.length > 0) {
        const rawCoords: [number, number][] = day.rawPositions.map((rp) => [rp.lat, rp.lng]);
        allCoords.push(...rawCoords);
        if (rawCoords.length >= 2) {
          L.polyline(rawCoords, {
            color: "#38bdf8",
            weight: 2.5,
            dashArray: "5 5",
            opacity: 0.78,
          }).addTo(layer);
        }
      }

      if (allCoords.length > 0) {
        const bounds = L.latLngBounds(allCoords);
        boundsRef.current = bounds;
        if (fittedDayKeyRef.current !== day.dayKey) {
          fittedDayKeyRef.current = day.dayKey;
          map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
        }
      }
    };

    const map = mapRef.current;
    if (map) {
      drawDay();
      map.on("tl:ready", drawDay);
      return () => {
        map.off("tl:ready", drawDay);
      };
    }
  }, [day, resolvedNames, selectedEvent?.id, onSelectEventId]);

  // Overlay raw GPS/Wi-Fi pings when toggled on OR when day has no structured events
  useEffect(() => {
    const L = leafletRef.current;
    const rawLayer = rawLayerRef.current;
    if (!L || !rawLayer) return;

    rawLayer.clearLayers();
    const shouldRenderRaw = showRawSignals || day.events.length === 0;
    if (!shouldRenderRaw || day.rawPositions.length === 0) return;

    const pings = day.rawPositions;
    const step = Math.max(1, Math.ceil(pings.length / 600));

    for (let i = 0; i < pings.length; i += step) {
      const rp = pings[i];
      L.circleMarker([rp.lat, rp.lng], {
        radius: 4,
        color: "#38bdf8",
        fillColor: "#38bdf8",
        fillOpacity: 0.55,
        weight: 1,
      })
        .bindPopup(
          `<div class="tl-popup"><strong>${rp.source || "Raw Signal"}</strong><br/>${formatClockFromIso(rp.timeIso)}${
            typeof rp.accuracyMeters === "number" ? `<br/>Accuracy: ±${Math.round(rp.accuracyMeters)}m` : ""
          }</div>`
        )
        .addTo(rawLayer);
    }
  }, [day, showRawSignals]);

  // Render live glowing Time Tracker Pin synchronized with Time Scrubber
  useEffect(() => {
    const L = leafletRef.current;
    const trackerLayer = trackerLayerRef.current;
    if (!L || !trackerLayer) return;

    trackerLayer.clearLayers();
    if (!timeSnapshot.location) return;

    const trackerIcon = L.divIcon({
      className: "tl-pin-wrap",
      html: `<span class="tl-tracker-dot"><span class="tl-tracker-pulse"></span></span>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

    L.marker([timeSnapshot.location.lat, timeSnapshot.location.lng], {
      icon: trackerIcon,
      zIndexOffset: 900,
    })
      .bindPopup(
        `<div class="tl-popup"><strong>${timeSnapshot.targetTimeLabel}</strong><br/>${timeSnapshot.headline}</div>`
      )
      .addTo(trackerLayer);
  }, [timeSnapshot]);

  // Pan map smoothly when user clicks "Locate on Map"
  useEffect(() => {
    if (focusPulse === lastFocusPulseRef.current) return;
    lastFocusPulseRef.current = focusPulse;
    const map = mapRef.current;
    if (map && timeSnapshot.location) {
      map.flyTo(
        [timeSnapshot.location.lat, timeSnapshot.location.lng],
        Math.max(map.getZoom(), 15),
        { duration: 0.55 }
      );
    }
  }, [focusPulse, timeSnapshot.location]);

  // Pan map cleanly when user selects a visit/activity card
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedEvent) return;

    if (selectedEvent.kind === "visit" && selectedEvent.location) {
      map.flyTo(
        [selectedEvent.location.lat, selectedEvent.location.lng],
        Math.max(map.getZoom(), 15),
        { duration: 0.55 }
      );
    } else if (selectedEvent.kind === "activity") {
      const target = selectedEvent.startLocation || selectedEvent.endLocation;
      if (selectedEvent.startLocation && selectedEvent.endLocation && leafletRef.current) {
        const b = leafletRef.current.latLngBounds([
          [selectedEvent.startLocation.lat, selectedEvent.startLocation.lng],
          [selectedEvent.endLocation.lat, selectedEvent.endLocation.lng],
        ]);
        map.fitBounds(b, { padding: [50, 50], maxZoom: 15 });
      } else if (target) {
        map.flyTo([target.lat, target.lng], 14, { duration: 0.55 });
      }
    }
  }, [selectedEvent]);

  // Ensure Leaflet adjusts cleanly when expanded/collapsed
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const t = setTimeout(() => {
      map.invalidateSize();
    }, 220);
    return () => clearTimeout(t);
  }, [isExpanded]);

  const handleFitBounds = () => {
    if (mapRef.current && boundsRef.current) {
      mapRef.current.fitBounds(boundsRef.current, { padding: [36, 36], maxZoom: 15 });
    }
  };

  return (
    <div className={`tl-map-card${isExpanded ? " expanded" : ""}`}>
      <div className="tl-map-toolbar">
        <div className="tl-map-legend">
          <span className="tl-leg-item">
            <i className="dot route" /> Route
          </span>
          <span className="tl-leg-item">
            <i className="dot visit" /> Stop
          </span>
          <span className="tl-leg-item">
            <i className="dot home" /> Home
          </span>
          <span className="tl-leg-item">
            <i className="dot tracker" /> Selected Time
          </span>
        </div>

        <div className="tl-map-actions">
          <div className="tl-tile-switch" role="group" aria-label="Map style">
            {TILE_MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onMapThemeChange(m)}
                className={`tl-tile-btn${mapTheme === m ? " active" : ""}`}
              >
                {MAP_TILE_PRESETS[m].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleFitBounds}
            className="tl-mini-btn"
            title="Fit entire day route"
          >
            <LocateFixed size={12} aria-hidden="true" />
            <span>Fit Route</span>
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="tl-mini-btn"
            title={isExpanded ? "Restore map height" : "Expand map"}
          >
            <Maximize2 size={12} aria-hidden="true" />
            <span>{isExpanded ? "Compact" : "Expand"}</span>
          </button>
        </div>
      </div>

      <div ref={containerRef} className={`tl-leaflet-canvas theme-${mapTheme}`} />
    </div>
  );
}
