import { BASICS_LABELS, TENSE_LABELS } from "../labels";
import { ARTICLE_TOPIC_IDS, ARTICLE_TENSE_IDS, normalizeMaterialReferences } from "./materialCatalog.js";
import { validHighlights, type GrammarHighlight } from "./reader";

export interface ArticleTagOption { id: string; label: string; }
export interface ArticleTagQuestion {
  id: string;
  kind: "tense" | "topic";
  start: number;
  end: number;
  notes: GrammarHighlight[];
  answers: string[];
  options: ArticleTagOption[];
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Build local exercises from evidence in the selected sentence, never from the built-in bank. */
export function buildArticleTagQuestions(text: string, highlights: GrammarHighlight[], random = Math.random): ArticleTagQuestion[] {
  if (!validHighlights(highlights, text)) return [];
  const questions = new Map<string, ArticleTagQuestion>();
  for (const note of highlights) {
    const refs = normalizeMaterialReferences(note);
    for (const kind of ["tense", "topic"] as const) {
      const ids = kind === "tense" ? refs.tenseIds : refs.topicIds;
      if (!ids.length) continue;
      const id = `${note.start}:${note.end}:${kind}`;
      const question = questions.get(id) ?? { id, kind, start: note.start, end: note.end, notes: [], answers: [], options: [] };
      question.notes.push(note);
      question.answers = [...new Set([...question.answers, ...ids.map(value => `${kind}:${value}`)])];
      questions.set(id, question);
    }
  }
  return [...questions.values()].map(question => {
    const pool = question.kind === "tense"
      ? ARTICLE_TENSE_IDS.map(id => ({ id: `tense:${id}`, label: TENSE_LABELS[id] }))
      : ARTICLE_TOPIC_IDS.map(id => ({ id: `topic:${id}`, label: BASICS_LABELS[id] }));
    // Do not offer a tag from an overlapping annotation as an allegedly wrong answer.
    const overlapping = new Set(highlights.filter(note => note.start < question.end && note.end > question.start).flatMap(note => {
      const refs = normalizeMaterialReferences(note);
      return question.kind === "tense" ? refs.tenseIds.map(id => `tense:${id}`) : refs.topicIds.map(id => `topic:${id}`);
    }));
    const answers = pool.filter(option => question.answers.includes(option.id));
    // Broad cross-cutting topics make poor distractors for a specific phrase.
    const broadTopics = new Set(["topic:sentenceStructure", "topic:collocations", "topic:agreement"]);
    const distractors = shuffle(pool.filter(option => !overlapping.has(option.id) && !broadTopics.has(option.id)), random).slice(0, Math.max(1, 4 - answers.length));
    return { ...question, options: shuffle([...answers, ...distractors], random) };
  });
}

export function checkArticleTag(question: ArticleTagQuestion, selected: string): "empty" | "correct" | "incorrect" {
  if (!selected) return "empty";
  return question.options.some(option => option.id === selected) && question.answers.includes(selected) ? "correct" : "incorrect";
}
