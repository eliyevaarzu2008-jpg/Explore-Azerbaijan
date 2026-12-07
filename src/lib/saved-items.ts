export const FAVORITES_KEY = "explore-azerbaijan:favorites";
export const TRIP_REGIONS_KEY = "explore-azerbaijan:trip-plan";
export const TRIP_DETAILS_KEY = "explore-azerbaijan:trip-details";
export const SAVED_EVENT = "explore-azerbaijan-storage";

export function readSlugs(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

export function writeSlugs(key: string, value: string[]) {
  localStorage.setItem(key, JSON.stringify([...new Set(value)]));
  window.dispatchEvent(new Event(SAVED_EVENT));
}

