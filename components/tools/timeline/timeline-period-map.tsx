"use client";

import { useEffect, useRef, useState } from "react";
import type L from "leaflet";
import { PeriodAnalytics } from "../../../lib/timeline/period-stats";
import { formatDurationMinutes, formatSemanticLabel } from "../../../lib/timeline/parser";
import { MAP_TILE_PRESETS, MapThemeMode } from "../../../lib/timeline/map-tiles";
import { LocateFixed, Maximize2 } from "../../icons";

interface TimelinePeriodMapProps {
  analytics: PeriodAnalytics;
  resolvedNames: Record<string, string>;
  mapTheme: MapThemeMode;
  onMapThemeChange: (theme: MapThemeMode) => void;
  onOpenDay: (dayKey: string) => void;
}

const TILE_MODES: MapThemeMode[] = ["dark", "street", "satellite"];

/**
 * High-performance Canvas-backed Leaflet map for Monthly & Yearly route overviews.
 */
export function TimelinePeriodMap({
  analytics,
  resolvedNames,
  mapTheme,
  onMapThemeChange,
  onOpenDay,
}: TimelinePeriodMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const leafletRef = useRef<typeof L | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const dataLayerRef = useRef<L.LayerGroup | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const fittedPeriodRef = useRef<string>("");

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    let disposed = false;

    import("leaflet").then((leafletMod) => {
      if (disposed || !containerRef.current || mapRef.current) return;

      const L = leafletMod.default ?? leafletMod;
      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: [28.6139, 77.209],
        zoom: 6,
        preferCanvas: true,
        zoomControl: true,
        attributionControl: true,
      });

      const preset = MAP_TILE_PRESETS[mapTheme];
      tileLayerRef.current = L.tileLayer(preset.url, {
        maxZoom: preset.maxZoom,
        attribution: preset.attribution,
      }).addTo(map);

      dataLayerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      map.fire("tlp:ready");
    });

    return () => {
      disposed = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      leafletRef.current = null;
      tileLayerRef.current = null;
      dataLayerRef.current = null;
    };
    // Initial theme only; live theme updates run below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  useEffect(() => {
    const drawPeriod = () => {
      const L = leafletRef.current;
      const map = mapRef.current;
      const layer = dataLayerRef.current;
      if (!L || !map || !layer) return;

      layer.clearLayers();
      const allCoords: [number, number][] = [];

      analytics.routePolylines.forEach((poly) => {
        if (poly.length < 2) return;
        const pts: [number, number][] = poly.map((p) => [p.lat, p.lng]);
        allCoords.push(...pts);
        L.polyline(pts, {
          color: "#ff675d",
          weight: analytics.scope === "month" ? 2.6 : 2,
          opacity: analytics.scope === "month" ? 0.65 : 0.45,
          lineJoin: "round",
        }).addTo(layer);
      });

      analytics.stopClusters.forEach((stop) => {
        const pt: [number, number] = [stop.location.lat, stop.location.lng];
        allCoords.push(pt);

        const radius = Math.min(11, 4.5 + Math.sqrt(stop.visitCount));
        const isHome = stop.semanticType === "INFERRED_HOME";
        const isWork = stop.semanticType === "INFERRED_WORK";
        const fillColor = isHome ? "#9acb55" : isWork ? "#38bdf8" : "#f59e0b";

        const coordKey = `${stop.location.lat.toFixed(4)},${stop.location.lng.toFixed(4)}`;
        const resolvedTitle =
          stop.name ||
          (stop.placeId && resolvedNames[stop.placeId]) ||
          resolvedNames[coordKey] ||
          formatSemanticLabel(stop.semanticType);

        const popupNode = document.createElement("div");
        popupNode.className = "tl-popup";

        const titleEl = document.createElement("strong");
        titleEl.textContent = resolvedTitle;
        popupNode.appendChild(titleEl);

        const metaEl = document.createElement("div");
        metaEl.textContent = `${stop.visitCount} visit(s) · ${formatDurationMinutes(
          stop.totalStayMinutes
        )} total stay`;
        popupNode.appendChild(metaEl);

        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "tl-popup-btn";
        jumpBtn.textContent = `Open ${stop.lastDateLabel} →`;
        jumpBtn.onclick = () => onOpenDay(stop.lastDayKey);
        popupNode.appendChild(jumpBtn);

        L.circleMarker(pt, {
          radius,
          color: "#090d15",
          weight: 1.5,
          fillColor,
          fillOpacity: 0.9,
        })
          .bindPopup(popupNode)
          .addTo(layer);
      });

      if (allCoords.length > 0) {
        const bounds = L.latLngBounds(allCoords);
        boundsRef.current = bounds;
        const periodToken = `${analytics.scope}:${analytics.periodKey}`;
        if (fittedPeriodRef.current !== periodToken) {
          fittedPeriodRef.current = periodToken;
          map.fitBounds(bounds, { padding: [32, 32], maxZoom: 13 });
        }
      }
    };

    const map = mapRef.current;
    if (map) {
      drawPeriod();
      map.on("tlp:ready", drawPeriod);
      return () => {
        map.off("tlp:ready", drawPeriod);
      };
    }
  }, [analytics, resolvedNames, onOpenDay]);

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
      mapRef.current.fitBounds(boundsRef.current, { padding: [32, 32], maxZoom: 13 });
    }
  };

  return (
    <div className={`tl-map-card${isExpanded ? " expanded" : ""}`}>
      <div className="tl-map-toolbar">
        <div className="tl-map-legend">
          <span className="tl-leg-item">
            <i className="dot route" /> Paths ({analytics.routePolylines.length})
          </span>
          <span className="tl-leg-item">
            <i className="dot visit" /> Top Stops ({analytics.stopClusters.length})
          </span>
          <span className="tl-leg-item">
            <i className="dot home" /> Home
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
            title="Fit full period routes"
          >
            <LocateFixed size={12} aria-hidden="true" />
            <span>Fit Period</span>
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="tl-mini-btn"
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

