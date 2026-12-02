import { personalSentences } from "../story/personalSentences.js";
import type { Locale } from "../../i18n";
import { ARTICLE_TOPIC_IDS, ARTICLE_TENSE_IDS, type ArticleMaterialReferences } from "./materialCatalog.js";

export interface ArticleSentence {
  paragraph: string;
  start: number;
  end: number;
}

export interface GrammarHighlight extends Partial<ArticleMaterialReferences> {
  start: number;
  end: number;
  label: string;
  explanation: string;
}

export function splitArticle(text: string): ArticleSentence[] {
  const result: ArticleSentence[] = [];
  for (const paragraph of text.trim().split(/(?:\r?\n[ \t]*){2,}/)) {
    let offset = 0;
    let previous: ArticleSentence | undefined;
    for (const sentence of personalSentences(paragraph)) {
      const start = paragraph.indexOf(sentence, offset);
      offset = start + sentence.length;
      // Keep a quoted question and its reporting clause together.
      if (previous && /[”"’']$/.test(paragraph.slice(previous.end - 1, previous.end))
          && /^(?:(?:she|he|they|I) (?:said|says?|asked|asks?)|(?:said|says|asked|asks)\b)/.test(sentence)) {
        previous.end = offset;
      } else {
        previous = { paragraph, start, end: offset };
        result.push(previous);
      }
    }
  }
  return result;
}

export function sentenceRequest({ paragraph, start, end }: ArticleSentence) {
  const from = Math.max(0, start - 1000);
  return { paragraph: paragraph.slice(from, end + 1000), start: start - from, end: end - from };
}

const sample = [
  {
    text: "The director has spoken about her new film.",
    notes: [
      { phrase: "has spoken", label: "Present Perfect", explanation: "Sutradara sudah berbicara tentang filmnya. Bentuk has + spoken menghubungkan pernyataan sebelumnya dengan kabar yang sedang dibahas." },
    ],
  },
  {
    text: "The film will see Maya share what she learned from climbing.",
    notes: [
      { phrase: "will see", label: "Modal will + bentuk dasar", explanation: "Will diikuti bentuk dasar see. Dalam konteks ini, penulis memperkenalkan apa yang akan ditampilkan di film." },
      { phrase: "see Maya share", label: "See + objek + bentuk dasar", explanation: "Maya adalah orang yang berbagi pengalaman. Dalam pola see + Maya + share, kata share memakai bentuk dasar tanpa to atau akhiran -s." },
      { phrase: "from climbing", label: "Preposisi + gerund", explanation: "Setelah preposisi from, climbing menyebut kegiatan yang menjadi sumber pelajaran bagi Maya." },
    ],
  },
];

export const sampleArticle = sample.map(row => row.text).join(" ");

const sampleNotesEn = [
  [{ label: "Present Perfect", explanation: "Has + spoken connects the director's earlier comments to the film being discussed now. It does not specify exactly when she spoke." }],
  [
    { label: "Modal will + base verb", explanation: "Will is followed by the base form see. Here, the writer introduces what the film will feature." },
    { label: "See + object + bare infinitive", explanation: "Maya is the person sharing her experience. In see + Maya + share, share uses the base form without to or an -s ending." },
    { label: "Preposition + gerund", explanation: "After the preposition from, climbing names the activity that Maya learned from." },
  ],
];

const sampleReferences: ArticleMaterialReferences[][] = [
  [{ topicIds: [], tenseIds: ["presentPerfect"] }],
  [
    { topicIds: ["modals"], tenseIds: ["futureSimple"] },
    { topicIds: ["gerunds"], tenseIds: [] },
    { topicIds: ["prepositions", "gerunds"], tenseIds: [] },
  ],
];

export function sampleHighlights(index: number, locale: Locale = "id"): GrammarHighlight[] {
  const { text, notes } = sample[index];
  return notes.map(({ phrase, label, explanation }, noteIndex) => {
    const start = text.indexOf(phrase);
    return { start, end: start + phrase.length, label, explanation, ...(locale === "en" ? sampleNotesEn[index][noteIndex] : {}), ...sampleReferences[index][noteIndex] };
  });
}

function validMaterialIds(value: unknown, allowed: readonly string[]): boolean {
  return value === undefined || (Array.isArray(value) && value.length <= 3
    && value.every(id => typeof id === "string" && allowed.includes(id)));
}

export function validHighlights(value: unknown, text: string): value is GrammarHighlight[] {
  return Array.isArray(value) && value.length <= 3 && value.every(note => note
    && Number.isInteger(note.start) && Number.isInteger(note.end)
    && note.start >= 0 && note.end > note.start && note.end <= text.length
    && typeof note.label === "string" && note.label.trim().length > 0 && note.label.length <= 120
    && typeof note.explanation === "string" && note.explanation.trim().length > 0 && note.explanation.length <= 1000
    && validMaterialIds(note.topicIds, ARTICLE_TOPIC_IDS) && validMaterialIds(note.tenseIds, ARTICLE_TENSE_IDS));
}

/** Paragraph groups preserve sentence offsets, including repeated identical paragraphs. */
export function articleParagraphs(sentences: ArticleSentence[]) {
  const groups: { paragraph: string; rows: { sentence: ArticleSentence; index: number }[] }[] = [];
  sentences.forEach((sentence, index) => {
    const previous = sentences[index - 1];
    if (!previous || sentence.paragraph !== previous.paragraph || sentence.start <= previous.start) {
      groups.push({ paragraph: sentence.paragraph, rows: [] });
    }
    groups[groups.length - 1].rows.push({ sentence, index });
  });
  return groups;
}

// One tap target per overlapping group keeps the original sentence readable.
export function highlightGroups(highlights: GrammarHighlight[]) {
  const groups: { start: number; end: number; notes: GrammarHighlight[] }[] = [];
  for (const note of highlights) {
    const last = groups[groups.length - 1];
    if (last && note.start < last.end) {
      last.end = Math.max(last.end, note.end);
      last.notes.push(note);
    } else {
      groups.push({ start: note.start, end: note.end, notes: [note] });
    }
  }
  return groups;
}
