import type { SentenceForm } from "./types";
import type { StructureFocus, StructurePattern } from "./structureSentences";

export const STRUCTURE_LABELS_EN: Record<StructureFocus, string> = {
  sentenceStructure: "Sentence Structure & Word Order",
  thereIt: "There & It",
  reasonClause: "Clause Connectors",
  relativeClause: "Relative Clauses",
  habits: "Used to & Be Used to",
  causatives: "Causative Verbs",
  reportedSpeech: "Reported & Indirect Speech",
  wishes: "Wishes & Unreal Past",
};

export const STRUCTURE_PATTERN_LABELS_EN: Record<StructurePattern, string> = {
  sv: "Subject + verb",
  svc: "Subject + be + complement",
  svo: "Subject + verb + object",
  svoo: "Two objects",
  svoc: "Object + complement",
  timePosition: "Time expression position",
  adverbOrder: "Manner · place · time",
  timeClause: "Time clauses",
  existence: "There: existence",
  weather: "It: weather",
  clockTime: "It: clock time",
  evaluation: "It: evaluating an activity",
  because: "because · reason",
  so: "so · result",
  when: "when · time",
  while: "while · at the same time",
  before: "before · earlier",
  after: "after · later",
  until: "until · up to a point",
  although: "although · contrast",
  definingSubject: "Defining · pronoun as subject",
  definingObject: "Defining · pronoun as object (omissible)",
  definingWhere: "Defining · where (place)",
  definingWhose: "Defining · whose (possession)",
  usedToPast: "used to + V1 · past habit",
  beUsedTo: "be used to + V-ing · accustomed",
  getUsedTo: "get used to + V-ing · getting used to",
  havePerson: "have + person + V1",
  getPerson: "get + person + to V1",
  haveThingDone: "have/get + thing + V3",
  makeLetPerson: "make / let + person + V1",
  reportedStatement: "Indirect statement (said/told)",
  reportedQuestion: "Indirect question (asked / whether)",
  reportedRequest: "Requests & commands (to V1 / not to V1)",
  wishPresent: "wish + Past Simple · present unreal",
  wishPast: "wish + Past Perfect · past regret",
  wouldRatherTime: "would rather & it's high time",
};

interface StructurePatternCopy {
  instruction: (form: SentenceForm) => string;
  explanation: (form: SentenceForm) => string;
}

const formNote = (form: SentenceForm) =>
  form === "negative"
    ? "Use the negative form."
    : form === "yesNoQuestion"
      ? "Form a Yes/No question."
      : "Build a positive statement.";

export const STRUCTURE_PATTERN_COPY_EN: Record<StructurePattern, StructurePatternCopy> = {
  sv: {
    instruction: (f) => `Build a Subject + Verb sentence in standard English word order. ${formNote(f)}`,
    explanation: () => "An intransitive verb completes the core clause directly after the subject without needing a direct object.",
  },
  svc: {
    instruction: (f) => `Build a Subject + be + Complement sentence. ${formNote(f)}`,
    explanation: () => "Use a form of be matching the subject and tense to link the subject to its complement.",
  },
  svo: {
    instruction: (f) => `Build a Subject + Verb + Object sentence in natural order. ${formNote(f)}`,
    explanation: () => "Keep the direct object right after the transitive verb: Subject + Verb + Object.",
  },
  svoo: {
    instruction: (f) => `Build a sentence with two objects (recipient + thing). ${formNote(f)}`,
    explanation: () => "You can place the recipient before the thing (give someone something) or use to/for after the direct object.",
  },
  svoc: {
    instruction: (f) => `Build a sentence with an Object + Object Complement. ${formNote(f)}`,
    explanation: () => "The complement directly follows the object to describe its state or result.",
  },
  timePosition: {
    instruction: (f) => `Build the sentence with the time expression in a natural position (end or start). ${formNote(f)}`,
    explanation: () => "Time expressions normally go at the end of a clause, or at the beginning followed by a comma.",
  },
  adverbOrder: {
    instruction: (f) => `Arrange the adverbials in standard order: manner → place → time. ${formNote(f)}`,
    explanation: () => "In English, adverbials at the end of a sentence naturally follow the order: manner, then place, then time.",
  },
  timeClause: {
    instruction: (f) => `Combine the two clauses using the time connector. ${formNote(f)}`,
    explanation: () => "When the time clause comes first, add a comma before the main clause; when it comes second, no comma is needed.",
  },
  existence: {
    instruction: (f) => `Use There + be to talk about existence. Match be to the noun that follows. ${formNote(f)}`,
    explanation: () => "In There + be sentences, the verb agrees with the real subject after be (singular vs plural).",
  },
  weather: {
    instruction: (f) => `Use introductory It + be to describe the weather. ${formNote(f)}`,
    explanation: () => "English uses dummy subject “It” with be to describe weather conditions.",
  },
  clockTime: {
    instruction: (f) => `Use introductory It + be to state the time or day. ${formNote(f)}`,
    explanation: () => "English uses dummy subject “It” with be for clock time, dates, and days.",
  },
  evaluation: {
    instruction: (f) => `Use It + be + adjective + to-infinitive to evaluate an activity. ${formNote(f)}`,
    explanation: () => "Use “It is/was + adjective + to + V1” to comment on an activity naturally.",
  },
  because: {
    instruction: (f) => `Connect the main clause and reason clause with because. ${formNote(f)}`,
    explanation: () => "“Because” introduces the reason clause. Negation or question form applies only to the main clause.",
  },
  so: {
    instruction: (f) => `Connect the cause and result using so. ${formNote(f)}`,
    explanation: () => "“So” introduces the result clause after the cause.",
  },
  when: {
    instruction: (f) => `Connect the two events using when. ${formNote(f)}`,
    explanation: () => "“When” connects two events in time. Add a comma only if the when-clause comes first.",
  },
  while: {
    instruction: (f) => `Connect the two simultaneous actions using while. ${formNote(f)}`,
    explanation: () => "“While” links two actions happening at the same time.",
  },
  before: {
    instruction: (f) => `Connect the two events in sequence using before. ${formNote(f)}`,
    explanation: () => "“Before” introduces the later event; check the order of clauses carefully.",
  },
  after: {
    instruction: (f) => `Connect the two events in sequence using after. ${formNote(f)}`,
    explanation: () => "“After” introduces the earlier event. Add a comma if the after-clause comes first.",
  },
  until: {
    instruction: (f) => `Connect the action and its time limit using until. ${formNote(f)}`,
    explanation: () => "“Until” marks the point in time when an ongoing action stops or changes.",
  },
  although: {
    instruction: (f) => `Connect the two contrasting ideas using although. ${formNote(f)}`,
    explanation: () => "“Although” introduces a contrast; do not pair it with “but” in the same sentence.",
  },
  definingSubject: {
    instruction: () => "Combine the clauses with a defining relative clause (who/which/that as subject). No commas.",
    explanation: () => "When the relative pronoun is the subject of a defining clause, keep who/which/that — it cannot be omitted.",
  },
  definingObject: {
    instruction: () => "Combine the clauses with a defining relative clause (pronoun as object; omitting it is also accepted).",
    explanation: () => "When the relative pronoun is the object of a defining clause, you can use who/which/that or omit it completely.",
  },
  definingWhere: {
    instruction: () => "Combine the clauses using “where” to identify the place.",
    explanation: () => "Use “where” in a defining relative clause to refer to a place where something happens.",
  },
  definingWhose: {
    instruction: () => "Combine the clauses using “whose” to show possession.",
    explanation: () => "“Whose” replaces his/her/their/its before a noun in a relative clause.",
  },
  usedToPast: {
    instruction: (f) => `Express a past habit or state using used to + V1. ${formNote(f)}`,
    explanation: (f) =>
      f === "positive"
        ? "Use “used to + V1” for past habits or states that are no longer true."
        : "With did/didn't, “used to” drops the -d and becomes “use to + V1”.",
  },
  beUsedTo: {
    instruction: (f) => `Express being accustomed to something using be used to + V-ing / noun. ${formNote(f)}`,
    explanation: () => "In “be used to”, “to” is a preposition, so follow it with V-ing or a noun (not V1).",
  },
  getUsedTo: {
    instruction: (f) => `Express the process of adapting using get used to + V-ing / noun. ${formNote(f)}`,
    explanation: () => "“Get used to + V-ing / noun” describes becoming accustomed to something new.",
  },
  havePerson: {
    instruction: (f) => `Use causative have + person + base verb (V1). ${formNote(f)}`,
    explanation: () => "With “have + person + V1”, use the bare infinitive (without “to”).",
  },
  getPerson: {
    instruction: (f) => `Use causative get + person + to + V1. ${formNote(f)}`,
    explanation: () => "Unlike have, “get + person” requires “to + V1”.",
  },
  haveThingDone: {
    instruction: (f) => `Use causative have/get + thing + V3 (past participle). ${formNote(f)}`,
    explanation: () => "Use “have/get + object + V3” when someone else does a service or action to the object.",
  },
  makeLetPerson: {
    instruction: (f) => `Use make / let + person + base verb (V1). ${formNote(f)}`,
    explanation: () => "Both “make” (force) and “let” (allow) take a person + bare infinitive (V1) without “to”.",
  },
  reportedStatement: {
    instruction: () => "Rewrite the statement in reported speech (said / told) with appropriate backshift.",
    explanation: () => "In reported statements after a past reporting verb (said/told), shift tenses back and adjust pronouns.",
  },
  reportedQuestion: {
    instruction: () => "Rewrite the question as an indirect / reported question (asked + if/whether or WH-word).",
    explanation: () => "Reported questions use statement word order (Subject + Verb) without do/does/did and end with a period.",
  },
  reportedRequest: {
    instruction: () => "Report the request or command using asked / told + person + (not) to + V1.",
    explanation: () => "Use “asked/told + object + to + V1” for requests/commands, and “not to + V1” for negative ones.",
  },
  wishPresent: {
    instruction: () => "Express a wish about the present using wish + Past Simple (or were for be).",
    explanation: () => "Use “wish + Past Simple” to imagine a different present situation (were is standard for all subjects).",
  },
  wishPast: {
    instruction: (f) =>
      f === "negative"
        ? "Express a negative regret about the past using wish + had not + V3."
        : "Express a regret about the past using wish + Past Perfect (had + V3).",
    explanation: () => "Use “wish + had (not) + V3” to express regret about something that happened in the past.",
  },
  wouldRatherTime: {
    instruction: () => "Use “It is high time + subject + Past Simple” or “would rather + another subject + Past Simple”.",
    explanation: () => "Both “It is high time + subject” and “would rather + a different subject” take Past Simple (V2) for present/future meaning.",
  },
};
