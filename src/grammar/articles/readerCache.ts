import { sentenceRequest, validHighlights, type ArticleSentence, type GrammarHighlight } from "./reader";
import type { Locale } from "../../i18n";

const STORAGE_KEY = "grammar-app-article-analysis-v1";
const LIMIT = 40;
type Store = Pick<Storage, "getItem" | "setItem">;

export function articleAnalysisKey(sentence: ArticleSentence, locale: Locale, example = false): string {
  return JSON.stringify(["v1", locale, example ? "sample" : "ai", sentenceRequest(sentence)]);
}

/** Bounded local cache: exact context and locale, including valid empty analyses. */
export function createArticleAnalysisCache(storage?: Store) {
  if (!storage) {
    try { storage = localStorage; } catch { /* In-memory results still work. */ }
  }
  const entries = new Map<string, GrammarHighlight[]>();
  try {
    const saved: unknown = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "[]");
    if (Array.isArray(saved)) for (const entry of saved.slice(-LIMIT)) {
      if (!Array.isArray(entry) || typeof entry[0] !== "string" || entry[0].length > 13000) continue;
      let key;
      try { key = JSON.parse(entry[0]); } catch { continue; }
      const request = key?.[3];
      if (!Array.isArray(key) || key[0] !== "v1" || !["en", "id"].includes(key[1]) || !["sample", "ai"].includes(key[2])
          || typeof request?.paragraph !== "string" || request.paragraph.length > 6000
          || !Number.isInteger(request.start) || !Number.isInteger(request.end)
          || request.start < 0 || request.end <= request.start || request.end > request.paragraph.length) continue;
      if (validHighlights(entry[1], request.paragraph.slice(request.start, request.end))) {
        entries.set(entry[0], [...entry[1]].sort((a, b) => a.start - b.start || a.end - b.end));
      }
    }
  } catch { /* Malformed or unavailable storage is optional. */ }
  return {
    get(sentence: ArticleSentence, locale: Locale, example = false) {
      return entries.get(articleAnalysisKey(sentence, locale, example));
    },
    set(sentence: ArticleSentence, locale: Locale, highlights: GrammarHighlight[], example = false) {
      if (!validHighlights(highlights, sentence.paragraph.slice(sentence.start, sentence.end))) return;
      const key = articleAnalysisKey(sentence, locale, example);
      entries.delete(key);
      entries.set(key, [...highlights].sort((a, b) => a.start - b.start || a.end - b.end));
      while (entries.size > LIMIT) entries.delete(entries.keys().next().value!);
      try { storage?.setItem(STORAGE_KEY, JSON.stringify([...entries])); } catch { /* Keep the in-memory cache. */ }
    },
  };
}
