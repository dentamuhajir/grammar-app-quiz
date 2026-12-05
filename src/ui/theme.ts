export type ThemePreference = "system" | "light" | "dark";
export type AccentColor = "teal" | "orange" | "indigo" | "rose";
export type DisplayMode = "light" | "dark";

export interface AppearanceSettings {
  mode: ThemePreference;
  accent: AccentColor;
}

// Keep the old mode as a fallback for existing installations.
export const THEME_STORAGE_KEY = "grammar-drill.theme.v1";
export const APPEARANCE_STORAGE_KEY = "grammar-drill.appearance.v1";
export const DEFAULT_APPEARANCE: AppearanceSettings = { mode: "system", accent: "teal" };

export const ACCENT_COLORS: Array<{ value: AccentColor; label: string }> = [
  { value: "teal", label: "Teal" },
  { value: "orange", label: "Orange" },
  { value: "indigo", label: "Indigo" },
  { value: "rose", label: "Rose" },
];

export function loadAppearance(): AppearanceSettings {
  let legacyMode: ThemePreference = "system";
  try {
    const legacy = localStorage.getItem(THEME_STORAGE_KEY);
    if (legacy === "light" || legacy === "dark") legacyMode = legacy;
    const raw = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (raw) {
      const value: unknown = JSON.parse(raw);
      if (value && typeof value === "object" && !Array.isArray(value)) {
        const saved = value as Record<string, unknown>;
        return {
          mode: saved.mode === "light" || saved.mode === "dark" || saved.mode === "system" ? saved.mode : legacyMode,
          accent: saved.accent === "amber" ? "orange" : ACCENT_COLORS.some(item => item.value === saved.accent) ? saved.accent as AccentColor : DEFAULT_APPEARANCE.accent,
        };
      }
    }
  } catch { /* Stored settings may be unavailable or from an older version. */ }
  return { ...DEFAULT_APPEARANCE, mode: legacyMode };
}

export function saveAppearance(settings: AppearanceSettings): boolean {
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function resolveDisplayMode(mode: ThemePreference, systemDark: boolean): DisplayMode {
  return mode === "dark" || mode === "system" && systemDark ? "dark" : "light";
}

export function applyAppearance(settings: AppearanceSettings) {
  if (typeof document === "undefined") return;
  const mode = resolveDisplayMode(settings.mode, window.matchMedia("(prefers-color-scheme: dark)").matches);
  const root = document.documentElement;
  root.dataset.theme = mode;
  delete root.dataset.appearance;
  root.dataset.accent = settings.accent;
  root.style.colorScheme = mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#181b22" : "#fbf6ea");
}
