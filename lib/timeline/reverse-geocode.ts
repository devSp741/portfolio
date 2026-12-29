import { LatLngPoint } from "../../types/timeline";

const GEO_CACHE_KEY = "sp_timeline_geocode_cache_v1";
const memoryCache = new Map<string, string>();
let lastRequestAt = 0;

function loadStorageCache(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(GEO_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveStorageCache(key: string, label: string) {
  if (typeof window === "undefined") return;
  try {
    const current = loadStorageCache();
    current[key] = label;
    // Keep cache bounded at 400 entries
    const keys = Object.keys(current);
    if (keys.length > 400) {
      delete current[keys[0]];
    }
    localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCachedPlaceLabel(placeId: string | undefined, loc?: LatLngPoint): string | null {
  if (placeId && memoryCache.has(placeId)) {
    return memoryCache.get(placeId)!;
  }
  const coordKey = loc ? `${loc.lat.toFixed(4)},${loc.lng.toFixed(4)}` : "";
  if (coordKey && memoryCache.has(coordKey)) {
    return memoryCache.get(coordKey)!;
  }

  const stored = loadStorageCache();
  if (placeId && stored[placeId]) {
    memoryCache.set(placeId, stored[placeId]);
    return stored[placeId];
  }
  if (coordKey && stored[coordKey]) {
    memoryCache.set(coordKey, stored[coordKey]);
    return stored[coordKey];
  }
  return null;
}

/**
 * Politely reverse-geocodes a single coordinate using OpenStreetMap Nominatim (max 1 req / 1.1s).
 */
export async function reverseGeocodePlace(
  loc: LatLngPoint,
  placeId?: string
): Promise<string | null> {
  const existing = getCachedPlaceLabel(placeId, loc);
  if (existing) return existing;

  // Enforce Nominatim 1 req/sec rate etiquette
  const waitMs = Math.max(0, 1100 - (Date.now() - lastRequestAt));
  if (waitMs > 0) {
    await new Promise((r) => setTimeout(r, waitMs));
  }
  lastRequestAt = Date.now();

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      loc.lat
    )}&lon=${encodeURIComponent(loc.lng)}&zoom=17`;
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      name?: string;
      display_name?: string;
      address?: {
        amenity?: string;
        shop?: string;
        building?: string;
        road?: string;
        neighbourhood?: string;
        suburb?: string;
        city?: string;
        town?: string;
        village?: string;
        state?: string;
      };
    };

    const addr = data.address;
    const primary =
      data.name ||
      addr?.amenity ||
      addr?.shop ||
      addr?.building ||
      addr?.road ||
      addr?.neighbourhood ||
      addr?.suburb;
    const area = addr?.suburb || addr?.city || addr?.town || addr?.village || addr?.state;

    let formatted = [primary, area].filter(Boolean).join(", ");
    if (!formatted && data.display_name) {
      formatted = data.display_name.split(",").slice(0, 2).join(",").trim();
    }
    if (!formatted) return null;

    const coordKey = `${loc.lat.toFixed(4)},${loc.lng.toFixed(4)}`;
    memoryCache.set(coordKey, formatted);
    saveStorageCache(coordKey, formatted);
    if (placeId) {
      memoryCache.set(placeId, formatted);
      saveStorageCache(placeId, formatted);
    }

    return formatted;
  } catch {
    return null;
  }
}

