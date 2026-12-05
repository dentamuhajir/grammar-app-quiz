import source from "../CHANGELOG.md?raw";
import { version } from "../package.json";
import type { Locale } from "./i18n";

export type ChangelogBlock = { type: "heading" | "paragraph"; text: string } | { type: "list"; items: string[] };
export interface ChangelogEntry { id: string; title: string; date?: string; unreleased: boolean; blocks: ChangelogBlock[] }

/** The repository changelog is the source of truth. Only headings, paragraphs and
 * bullet lists are interpreted; HTML is always rendered as ordinary React text. */
export function parseChangelog(markdown: string): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  let entry: ChangelogEntry | undefined;
  let paragraph: string[] = [], items: string[] = [];
  function flush() {
    if (paragraph.length) entry?.blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    if (items.length) entry?.blocks.push({ type: "list", items });
    paragraph = []; items = [];
  }
  for (const line of markdown.replace(/\r\n?/g, "\n").split("\n")) {
    if (line.startsWith("## ")) {
      flush();
      const title = line.slice(3).trim();
      const unreleased = /^(belum dirilis|unreleased)$/i.test(title);
      const date = /^\d{4}-\d{2}-\d{2}$/.test(title) ? title : undefined;
      entry = { id: unreleased ? "unreleased" : date ? `release-${date}` : `release-${entries.length + 1}`, title, date, unreleased, blocks: [] };
      entries.push(entry);
    } else if (!entry) continue;
    else if (line.startsWith("### ")) { flush(); entry.blocks.push({ type: "heading", text: line.slice(4).trim() }); }
    else if (!line.trim()) flush();
    else if (line.startsWith("- ")) {
      if (paragraph.length) flush();
      items.push(line.slice(2).trim());
    } else if (items.length && /^\s+/.test(line)) items[items.length - 1] += ` ${line.trim()}`;
    else { if (items.length) flush(); paragraph.push(line.trim()); }
  }
  flush();
  return entries;
}

export const CHANGELOG_ENTRIES = parseChangelog(source);
export const APP_VERSION = version;
export function changelogDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
export function getChangelogMeta(locale: Locale) {
  return locale === "id"
    ? { title: "Changelog — Riwayat Perubahan | Grammar Drill", description: "Lihat pembaruan terbaru dan riwayat pengembangan Grammar Drill, dari Practice dan Tenses hingga Playbooks dan Reading Lab." }
    : { title: "Changelog — Updates & Release Notes | Grammar Drill", description: "Read the latest updates and development history for Grammar Drill, including Practice, Tenses, Playbooks, and Reading Lab." };
}
