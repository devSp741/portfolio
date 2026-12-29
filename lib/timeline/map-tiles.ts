export type MapThemeMode = "dark" | "street" | "satellite";

export interface MapTilePreset {
  id: MapThemeMode;
  label: string;
  url: string;
  attribution: string;
  maxZoom: number;
}

/**
 * Free, zero-API-key tile providers.
 * Dark mode styles standard OpenStreetMap tiles via CSS `.leaflet-tile-pane` filter
 * so markers, routes, and popups keep their exact true colors without API keys or watermarks.
 */
export const MAP_TILE_PRESETS: Record<MapThemeMode, MapTilePreset> = {
  dark: {
    id: "dark",
    label: "Dark",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  },
  street: {
    id: "street",
    label: "Street",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  },
  satellite: {
    id: "satellite",
    label: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
    maxZoom: 18,
  },
};

