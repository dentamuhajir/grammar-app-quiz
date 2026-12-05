import type { Subject } from "../types";

/** Curated pattern contract shared by the generator and live Topics cycle. */
export type AgreementPatternId = "be-present" | "verb-present" | "have-present";
export const AGREEMENT_FORMS = ["positive", "negative", "yesNoQuestion"] as const;
export type AgreementForm = typeof AGREEMENT_FORMS[number];
export type AgreementSubjectGroup = "people" | "things";

export interface AgreementSubjectSpec {
  id: string;
  /** Exact key into SUBJECTS; use its person/number metadata in phase 2. */
  text: string;
  group: AgreementSubjectGroup;
}

export const AGREEMENT_SUBJECTS: readonly AgreementSubjectSpec[] = [
  { id: "i", text: "I", group: "people" },
  { id: "you", text: "you", group: "people" },
  { id: "we", text: "we", group: "people" },
  { id: "they", text: "they", group: "people" },
  { id: "he", text: "he", group: "people" },
  { id: "she", text: "she", group: "people" },
  { id: "emma", text: "Emma", group: "people" },
  { id: "emma-james", text: "Emma and James", group: "people" },
  { id: "teacher", text: "the teacher", group: "people" },
  { id: "students", text: "the students", group: "people" },
  { id: "children", text: "the children", group: "people" },
  { id: "it", text: "it", group: "things" },
  { id: "machines", text: "the machines", group: "things" },
];

export interface AgreementMaterial {
  id: string;
  /** Keep this phrase intact; do not cross-pair its nouns or time words. */
  tail: string;
  /** Neutral questions and negatives use any rather than affirmative some. */
  nonPositiveTail?: string;
  /** Existing VERBS.base for verb-present; literal be/have for the other patterns. */
  base: string;
}

export interface AgreementPatternSpec {
  id: AgreementPatternId;
  topic: "agreement";
  tense: "presentSimple";
  forms: readonly AgreementForm[];
  subjectGroups: readonly AgreementSubjectGroup[];
  cue: "choices" | "base-word";
  choices?: readonly string[];
  materials: readonly AgreementMaterial[];
  answerSource: "nominal-cluster" | "verbal-cluster" | "explicit-have-paradigm";
}

export const AGREEMENT_PATTERNS: readonly AgreementPatternSpec[] = [
  {
    id: "be-present", topic: "agreement", tense: "presentSimple", forms: AGREEMENT_FORMS,
    subjectGroups: ["people", "things"], cue: "choices", choices: ["am", "is", "are"],
    answerSource: "nominal-cluster",
    materials: [
      { id: "ready", base: "be", tail: "ready now" },
      { id: "quiet", base: "be", tail: "quiet today" },
    ],
  },
  {
    id: "verb-present", topic: "agreement", tense: "presentSimple", forms: AGREEMENT_FORMS,
    subjectGroups: ["people"], cue: "base-word", answerSource: "verbal-cluster",
    materials: [
      { id: "read", base: "read", tail: "a book every evening" },
      { id: "study", base: "study", tail: "English every evening" },
      { id: "watch", base: "watch", tail: "a movie every weekend" },
      { id: "play", base: "play", tail: "football every weekend" },
    ],
  },
  {
    id: "have-present", topic: "agreement", tense: "presentSimple", forms: AGREEMENT_FORMS,
    subjectGroups: ["people"], cue: "choices", choices: ["have", "has"],
    answerSource: "explicit-have-paradigm",
    materials: [
      { id: "time", base: "have", tail: "enough time today" },
      { id: "books", base: "have", tail: "some books at home", nonPositiveTail: "any books at home" },
    ],
  },
];

/** Possession with lexical have; this is not a Present Perfect exercise. */
export const AGREEMENT_HAVE_FORMS: Readonly<Record<Subject["person"], Readonly<Record<Subject["number"], string>>>> = {
  1: { singular: "have", plural: "have" },
  2: { singular: "have", plural: "have" },
  3: { singular: "has", plural: "have" },
};

export interface AgreementExample {
  patternId: AgreementPatternId;
  subjectId: string;
  materialId: string;
  prompt: string;
  answer: string;
  /** Plausible agreement mistakes that must be rejected. */
  rejectedAnswers: readonly string[];
}

/** Independently written acceptance examples, not output captured from a generator. */
export const AGREEMENT_EXAMPLES: readonly AgreementExample[] = [
  { patternId: "be-present", subjectId: "i", materialId: "ready", prompt: "I ___ ready now.", answer: "am", rejectedAnswers: ["is", "are"] },
  { patternId: "be-present", subjectId: "you", materialId: "ready", prompt: "You ___ ready now.", answer: "are", rejectedAnswers: ["am", "is"] },
  { patternId: "be-present", subjectId: "emma", materialId: "quiet", prompt: "Emma ___ quiet today.", answer: "is", rejectedAnswers: ["am", "are"] },
  { patternId: "be-present", subjectId: "emma-james", materialId: "ready", prompt: "Emma and James ___ ready now.", answer: "are", rejectedAnswers: ["is"] },
  { patternId: "be-present", subjectId: "it", materialId: "quiet", prompt: "It ___ quiet today.", answer: "is", rejectedAnswers: ["are"] },
  { patternId: "be-present", subjectId: "machines", materialId: "ready", prompt: "The machines ___ ready now.", answer: "are", rejectedAnswers: ["is"] },
  { patternId: "verb-present", subjectId: "she", materialId: "study", prompt: "She ___ English every evening.", answer: "studies", rejectedAnswers: ["study", "studys"] },
  { patternId: "verb-present", subjectId: "students", materialId: "study", prompt: "The students ___ English every evening.", answer: "study", rejectedAnswers: ["studies"] },
  { patternId: "verb-present", subjectId: "teacher", materialId: "watch", prompt: "The teacher ___ a movie every weekend.", answer: "watches", rejectedAnswers: ["watch", "watchs"] },
  { patternId: "verb-present", subjectId: "he", materialId: "play", prompt: "He ___ football every weekend.", answer: "plays", rejectedAnswers: ["play", "plaies"] },
  { patternId: "verb-present", subjectId: "i", materialId: "read", prompt: "I ___ a book every evening.", answer: "read", rejectedAnswers: ["reads"] },
  { patternId: "have-present", subjectId: "he", materialId: "time", prompt: "He ___ enough time today.", answer: "has", rejectedAnswers: ["have", "haves"] },
  { patternId: "have-present", subjectId: "you", materialId: "time", prompt: "You ___ enough time today.", answer: "have", rejectedAnswers: ["has"] },
  { patternId: "have-present", subjectId: "children", materialId: "books", prompt: "The children ___ some books at home.", answer: "have", rejectedAnswers: ["has"] },
];
