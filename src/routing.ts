import type { PRACTICE_LABELS } from "./grammar/labels";
import type { Locale, LocalizedText } from "./i18n";

export type PracticeMode = keyof typeof PRACTICE_LABELS;

export const DEFAULT_PRACTICE_MODE: PracticeMode = "sentences";

export const MODE_SLUGS: Record<PracticeMode, string> = {
  sentences: "sentences",
  basics: "topics",
  explorer: "tenses",
  playbooks: "playbooks",
  articles: "articles",
  story: "stories",
  qa: "chat",
};

const SLUG_TO_MODE: Record<string, PracticeMode> = {
  "": "sentences",
  sentences: "sentences",
  topics: "basics",
  basics: "basics",
  tenses: "explorer",
  explorer: "explorer",
  playbooks: "playbooks",
  articles: "articles",
  stories: "story",
  story: "story",
  chat: "qa",
  qa: "qa",
};

export const ROUTE_SEO: Record<PracticeMode, { title: LocalizedText; description: LocalizedText }> = {
  sentences: {
    title: {
      en: "Grammar Drill — Interactive English Sentence Practice",
      id: "Grammar Drill — Latihan Menyusun Kalimat Bahasa Inggris",
    },
    description: {
      en: "Build English sentences interactively across 12 tenses, modals, conditionals, clauses, and core grammar patterns. Works 100% offline.",
      id: "Latihan menyusun kalimat bahasa Inggris interaktif untuk 12 tenses, modals, conditionals, klausa, dan pola grammar inti. Bisa dipakai 100% offline.",
    },
  },
  basics: {
    title: {
      en: "Grammar Topics — Rules, Guides & Interactive Quizzes | Grammar Drill",
      id: "Grammar Topics — Panduan Materi & Kuis Grammar Inggris | Grammar Drill",
    },
    description: {
      en: "Study 28 essential English grammar topics with visual guides and interactive quizzes, from articles and prepositions to conditionals and inversion.",
      id: "Pelajari 28 topik grammar bahasa Inggris dengan panduan visual dan kuis interaktif, mulai dari articles, prepositions, hingga conditionals dan inversion.",
    },
  },
  explorer: {
    title: {
      en: "12 English Tenses Explorer — Rules, Timeline & Examples | Grammar Drill",
      id: "12 Tenses Bahasa Inggris — Rumus, Garis Waktu & Contoh | Grammar Drill",
    },
    description: {
      en: "Compare all 12 English tenses across verbal, nominal, passive, and question forms with verb changes, time signals, and a visual timeline.",
      id: "Bandingkan 12 tenses bahasa Inggris dalam bentuk verbal, nominal, pasif, dan kalimat tanya lengkap dengan perubahan verb, penanda waktu, dan garis waktu.",
    },
  },
  playbooks: {
    title: {
      en: "Grammar Playbooks — Real-Life Tense Cheat Sheets | Grammar Drill",
      id: "Grammar Playbooks — Panduan Tense Situasi Nyata | Grammar Drill",
    },
    description: {
      en: "Real-life English tense cheat sheets for job interviews, holiday stories, daily conversations, and workplace updates.",
      id: "Panduan cepat pemetaan tense untuk interview kerja, cerita liburan, obrolan harian, dan situasi percakapan nyata.",
    },
  },
  articles: {
    title: {
      en: "Article Lab — English Sentence Grammar Analyzer | Grammar Drill",
      id: "Article Lab — Bedah Grammar Artikel Bahasa Inggris | Grammar Drill",
    },
    description: {
      en: "Paste an English article to analyze each sentence's grammar structure, or practice with curated article quizzes.",
      id: "Tempel artikel bahasa Inggris untuk membedah struktur grammar tiap kalimat, atau kerjakan kuis artikel pilihan.",
    },
  },
  story: {
    title: {
      en: "Story Challenge — Guided English Writing Practice | Grammar Drill",
      id: "Story Challenge — Latihan Menulis Cerita Bahasa Inggris | Grammar Drill",
    },
    description: {
      en: "Write short English stories around a prompt and grammar checklist with color-coded feedback.",
      id: "Rangkai cerita bahasa Inggris bebas sesuai topik dan checklist misi grammar dengan bedah paragraf warna-warni.",
    },
  },
  qa: {
    title: {
      en: "Chat & Q&A Practice — Everyday English Responses | Grammar Drill",
      id: "Latihan Chat & Q&A — Percakapan Bahasa Inggris | Grammar Drill",
    },
    description: {
      en: "Practice answering everyday English Yes/No and WH-questions with interactive dialogue prompts.",
      id: "Latihan merespons pertanyaan percakapan bahasa Inggris sehari-hari (Yes/No & WH-Questions).",
    },
  },
};

export interface ParsedRoute {
  locale: Locale;
  mode: PracticeMode;
  needsNormalize: boolean;
}

export function normalizeBase(base = "/"): string {
  if (!base || base === "/") return "/";
  const withLeading = base.startsWith("/") ? base : `/${base}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function stripBase(pathname: string, base = "/"): string {
  const normalizedBase = normalizeBase(base);
  if (normalizedBase === "/") {
    return pathname.startsWith("/") ? pathname : `/${pathname}`;
  }
  const baseWithoutTrailing = normalizedBase.slice(0, -1);
  if (pathname === baseWithoutTrailing) return "/";
  if (pathname.startsWith(normalizedBase)) {
    return `/${pathname.slice(normalizedBase.length)}`;
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/**
 * Parse a pathname into `{ locale, mode, needsNormalize }`.
 * - Default English lives at root: `/`, `/topics`, `/tenses`, ...
 * - Indonesian lives under `/id`: `/id`, `/id/topics`, `/id/tenses`, ...
 * - Explicit `/en` or `/en/...` is accepted and marked `needsNormalize: true`.
 */
export function parseAppRoute(pathname: string, base = "/"): ParsedRoute {
  const relative = stripBase(pathname, base);
  const rawSegments = relative.split("/").filter(Boolean).map((segment) => segment.toLowerCase());

  let locale: Locale = "en";
  let index = 0;
  let needsNormalize = false;

  if (rawSegments[0] === "id") {
    locale = "id";
    index = 1;
  } else if (rawSegments[0] === "en") {
    locale = "en";
    index = 1;
    needsNormalize = true;
  }

  const modeSegment = rawSegments[index] ?? "";
  const matchedMode = SLUG_TO_MODE[modeSegment];
  const mode: PracticeMode = matchedMode ?? DEFAULT_PRACTICE_MODE;

  if (!matchedMode && modeSegment !== "") {
    needsNormalize = true;
  }
  if (rawSegments.length > index + 1) {
    needsNormalize = true;
  }

  const canonical = buildAppPath(locale, mode);
  if (relative !== canonical) {
    // Keep `/sentences` and `/id/sentences` valid without breaking bookmarks,
    // while normalizing trailing slashes, `/en/...`, aliases, or unknown paths.
    const isExplicitSentences =
      mode === "sentences" &&
      (relative === "/sentences" || relative === "/id/sentences");
    if (!isExplicitSentences) {
      needsNormalize = true;
    }
  }

  return { locale, mode, needsNormalize };
}

/** Build the app-relative canonical path (without Vite `base`). */
export function buildAppPath(locale: Locale, mode: PracticeMode): string {
  const localePrefix = locale === "id" ? "/id" : "";
  if (mode === DEFAULT_PRACTICE_MODE) {
    return localePrefix || "/";
  }
  return `${localePrefix}/${MODE_SLUGS[mode]}`;
}

/** Build a browser-ready `href` including Vite `base`. */
export function buildAppHref(locale: Locale, mode: PracticeMode, base = "/"): string {
  const normalizedBase = normalizeBase(base);
  const appPath = buildAppPath(locale, mode);
  if (normalizedBase === "/") return appPath;
  return appPath === "/" ? normalizedBase : `${normalizedBase}${appPath.slice(1)}`;
}

export function getAppBase(): string {
  const env = (import.meta as { env?: { BASE_URL?: string } }).env;
  return normalizeBase(env?.BASE_URL ?? "/");
}

export function readCurrentRoute(base = getAppBase()): ParsedRoute {
  if (typeof window === "undefined") {
    return { locale: "en", mode: DEFAULT_PRACTICE_MODE, needsNormalize: false };
  }
  return parseAppRoute(window.location.pathname, base);
}

export function navigateAppRoute(
  locale: Locale,
  mode: PracticeMode,
  options?: { replace?: boolean; base?: string },
): string {
  const base = options?.base ?? getAppBase();
  const nextHref = buildAppHref(locale, mode, base);
  if (typeof window !== "undefined") {
    const current = window.location.pathname;
    if (current !== nextHref) {
      const nextUrl = `${nextHref}${window.location.search}${window.location.hash}`;
      if (options?.replace) {
        window.history.replaceState(null, "", nextUrl);
      } else {
        window.history.pushState(null, "", nextUrl);
      }
    }
  }
  return nextHref;
}

export function applyRouteMeta(locale: Locale, mode: PracticeMode): void {
  if (typeof document === "undefined") return;
  const meta = ROUTE_SEO[mode];
  document.documentElement.lang = locale;
  document.title = meta.title[locale];
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", meta.description[locale]);
}
