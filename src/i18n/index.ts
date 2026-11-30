export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export const LOCALE_STORAGE_KEY = "grammar-drill.locale.v1";
export const DEFAULT_LOCALE: Locale = "en";

export const APP_DESCRIPTIONS: LocalizedText = {
  en: "Interactive English grammar drill: 12 Tenses, Grammar Topics, Article Lab, Story Challenge, and Q&A. Works 100% offline.",
  id: "Latihan grammar bahasa Inggris interaktif: 12 Tenses, Grammar Topics, Article Lab, Story Challenge, dan Question & Answer. Bisa digunakan 100% offline.",
};

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "id";
}

export function loadLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* Stored settings may be unavailable in restricted environments. */
  }
  return DEFAULT_LOCALE;
}

export function saveLocale(locale: Locale): boolean {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    return true;
  } catch {
    return false;
  }
}

export function applyLocale(locale: Locale): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", APP_DESCRIPTIONS[locale]);
}

export function nextLocale(locale: Locale): Locale {
  return locale === "en" ? "id" : "en";
}

export function pick<T>(value: Record<Locale, T>, locale: Locale): T {
  return value[locale];
}

export function t(locale: Locale, text: LocalizedText): string {
  return text[locale];
}
