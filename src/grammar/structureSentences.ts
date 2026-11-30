import type { ClauseCues, Mode, Question, SentenceForm, Tense, Verb } from "./types";
import { FORM_LABELS, MODE_LABELS, TENSE_LABELS } from "./labels";
import { conjugateVerbal } from "./engine";
import { VERBS } from "./data/verbs";
import type { Locale } from "../i18n";
import {
  STRUCTURE_LABELS_EN,
  STRUCTURE_PATTERN_COPY_EN,
  STRUCTURE_PATTERN_LABELS_EN,
} from "./structureSentencesEn";

export type StructureFocus = "sentenceStructure" | "thereIt" | "reasonClause" | "relativeClause" | "habits" | "causatives" | "reportedSpeech" | "wishes";
export const STRUCTURE_LABELS: Record<StructureFocus, string> = {
  sentenceStructure: "Struktur & Urutan Kalimat", thereIt: "There & It",
  reasonClause: "Penghubung antarklausa", relativeClause: "Relative clause",
  habits: "Used to & Be Used to", causatives: "Causative Verbs",
  reportedSpeech: "Reported & Indirect Speech", wishes: "Wishes & Unreal Past",
};
export const STRUCTURE_PATTERNS = {
  sentenceStructure: [
    { value: "sv", label: "Subjek + verb" },
    { value: "svc", label: "Subjek + be + pelengkap" },
    { value: "svo", label: "Subjek + verb + objek" },
    { value: "svoo", label: "Dua objek" },
    { value: "svoc", label: "Objek + pelengkap" },
    { value: "timePosition", label: "Posisi keterangan waktu" },
    { value: "adverbOrder", label: "Cara · tempat · waktu" },
    { value: "timeClause", label: "Klausa waktu" },
  ],
  thereIt: [
    { value: "existence", label: "There: keberadaan" },
    { value: "weather", label: "It: cuaca" },
    { value: "clockTime", label: "It: waktu" },
    { value: "evaluation", label: "It: penilaian kegiatan" },
  ],
  reasonClause: [
    { value: "because", label: "because · alasan" },
    { value: "so", label: "so · akibat" },
    { value: "when", label: "when · waktu" },
    { value: "while", label: "while · bersamaan" },
    { value: "before", label: "before · sebelum" },
    { value: "after", label: "after · sesudah" },
    { value: "until", label: "until · batas waktu" },
    { value: "although", label: "although · pertentangan" },
  ],
  relativeClause: [
    { value: "definingSubject", label: "Defining · pronoun sebagai subjek" },
    { value: "definingObject", label: "Defining · pronoun sebagai objek / boleh dihilangkan" },
    { value: "definingWhere", label: "Defining · where (tempat)" },
    { value: "definingWhose", label: "Defining · whose (kepemilikan)" },
  ],
  habits: [
    { value: "usedToPast", label: "used to + V1 · kebiasaan lampau" },
    { value: "beUsedTo", label: "be used to + V-ing · sudah terbiasa" },
    { value: "getUsedTo", label: "get used to + V-ing · proses beradaptasi" },
  ],
  causatives: [
    { value: "havePerson", label: "have + orang + V1" },
    { value: "getPerson", label: "get + orang + to V1" },
    { value: "haveThingDone", label: "have/get + benda + V3" },
    { value: "makeLetPerson", label: "make / let + orang + V1" },
  ],
  reportedSpeech: [
    { value: "reportedStatement", label: "Pernyataan tidak langsung (said/told)" },
    { value: "reportedQuestion", label: "Pertanyaan tidak langsung (asked / whether)" },
    { value: "reportedRequest", label: "Permintaan & larangan (to V1 / not to V1)" },
  ],
  wishes: [
    { value: "wishPresent", label: "wish + Past Simple · keadaan sekarang" },
    { value: "wishPast", label: "wish + Past Perfect · penyesalan lampau" },
    { value: "wouldRatherTime", label: "would rather & it's high time" },
  ],
} as const;
export type StructurePattern = typeof STRUCTURE_PATTERNS[StructureFocus][number]["value"];
export function structureLabel(focus: StructureFocus, locale: Locale = "id"): string {
  return locale === "en" ? STRUCTURE_LABELS_EN[focus] : STRUCTURE_LABELS[focus];
}
export function structurePatternLabel(focus: StructureFocus, value: string | undefined, locale: Locale = "id"): string {
  const found = STRUCTURE_PATTERNS[focus].find(item => item.value === value);
  if (!found) return locale === "en" ? "All patterns" : "Semua pola";
  return locale === "en" ? STRUCTURE_PATTERN_LABELS_EN[found.value] : found.label;
}
export const STRUCTURE_TENSES: Tense[] = ["presentSimple", "pastSimple"];
export const STRUCTURE_MODES: Mode[] = ["verbal", "nominal"];
export const STRUCTURE_FORMS: SentenceForm[] = ["positive", "negative", "yesNoQuestion"];
export function usesStructureBank(focus?: string, pattern?: string): boolean {
  return focus === "sentenceStructure" || focus === "thereIt"
    || focus === "habits" || focus === "causatives" || focus === "reportedSpeech" || focus === "wishes"
    || (focus === "reasonClause" || focus === "relativeClause")
      && STRUCTURE_PATTERNS[focus].some(item => item.value === pattern);
}
type Part = { text: string; role: string; alternatives?: string[] };
type Item = {
  focus: StructureFocus; pattern: StructurePattern; tense: Tense; mode: Mode; form: SentenceForm;
  answer: string; alternatives?: string[]; instruction: string;
  rows: { label: string; cues: ClauseCues; form?: SentenceForm }[]; parts: Part[]; explanation: string;
};
const parts = (...entries: [string, string, string[]?][]): Part[] => entries.map(([text, role, alternatives]) => ({ text, role, alternatives }));
const row = (cues: ClauseCues) => [{ label: "Bahan kalimat", cues }];

// Additional verbs used by the curated conjunction situations.
const conjunctionVerbs: Verb[] = [
  ["stay", "stays", "stayed", "stayed", "staying"], ["feel", "feels", "felt", "felt", "feeling"],
  ["stop", "stops", "stopped", "stopped", "stopping"], ["go", "goes", "went", "gone", "going"],
  ["rain", "rains", "rained", "rained", "raining"], ["wait", "waits", "waited", "waited", "waiting"],
  ["cook", "cooks", "cooked", "cooked", "cooking"], ["read", "reads", "read", "read", "reading"],
  ["miss", "misses", "missed", "missed", "missing"], ["hurry", "hurries", "hurried", "hurried", "hurrying"],
].map(([base, thirdSingular, past, participle, ing]) => ({ base, thirdSingular, past, participle, ing,
  object: "", transitive: false, stative: false, objectNumber: "singular", oddPassive: false }));

function conjunctionClause(cues: ClauseCues, tense: Tense, form: SentenceForm): string {
  const action = [...VERBS, ...conjunctionVerbs].find(item => item.base === cues.verb);
  if (!action || !cues.subject) throw new RangeError("Unsupported conjunction clause");
  const subject = { text: cues.subject, person: 3 as const,
    number: cues.subject === "we" ? "plural" as const : "singular" as const, entity: "person" as const };
  return conjugateVerbal(tense, subject, { ...action, object: cues.complement ?? "" }, form).slice(0, -1);
}

export const STRUCTURE_ITEMS: Item[] = [
  { focus: "sentenceStructure", pattern: "sv", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "The baby sleeps.", instruction: "Nyatakan kebiasaan bayi. Kalimat ini tidak memerlukan objek.", rows: row({ subject: "the baby", verb: "sleep" }),
    parts: parts(["The baby", "Subjek"], ["sleeps", "Verb"]), explanation: "Sleep tidak memerlukan objek. Subjek tunggal the baby memakai sleeps dalam Present Simple positif." },
  { focus: "sentenceStructure", pattern: "sv", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "The birds sing.", instruction: "Nyatakan kebiasaan burung-burung. Kalimat ini tidak memerlukan objek.", rows: row({ subject: "the birds", verb: "sing" }),
    parts: parts(["The birds", "Subjek"], ["sing", "Verb"]), explanation: "Sing dapat berdiri tanpa objek. Subjek jamak the birds memakai sing." },
  { focus: "sentenceStructure", pattern: "sv", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "The children laughed.", instruction: "Nyatakan kejadian lampau. Kalimat ini tidak memerlukan objek.", rows: row({ subject: "the children", verb: "laugh" }),
    parts: parts(["The children", "Subjek"], ["laughed", "Verb"]), explanation: "Laugh dapat berdiri tanpa objek. Dalam Past Simple positif, gunakan laughed." },
  { focus: "sentenceStructure", pattern: "sv", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "The train arrived.", instruction: "Nyatakan kedatangan kereta pada masa lalu. Kalimat ini tidak memerlukan objek.", rows: row({ subject: "the train", verb: "arrive" }),
    parts: parts(["The train", "Subjek"], ["arrived", "Verb"]), explanation: "Arrive adalah intransitive verb (tanpa objek). Dalam Past Simple positif, gunakan arrived." },
  { focus: "sentenceStructure", pattern: "svc", tense: "presentSimple", mode: "nominal", form: "positive",
    answer: "Maya is a teacher.", instruction: "Sampaikan pekerjaan Maya sekarang.", rows: row({ subject: "Maya", verb: "be", complement: "a teacher" }),
    parts: parts(["Maya", "Subjek"], ["is", "Be"], ["a teacher", "Pelengkap subjek"]), explanation: "A teacher menjelaskan identitas Maya, sehingga merupakan pelengkap subjek. Gunakan is untuk Maya." },
  { focus: "sentenceStructure", pattern: "svc", tense: "presentSimple", mode: "nominal", form: "positive",
    answer: "The rooms are clean.", instruction: "Sampaikan keadaan ruangan-ruangan tersebut sekarang.", rows: row({ subject: "the rooms", verb: "be", complement: "clean" }),
    parts: parts(["The rooms", "Subjek"], ["are", "Be"], ["clean", "Pelengkap subjek"]), explanation: "Clean menjelaskan sifat the rooms melalui be (are)." },
  { focus: "sentenceStructure", pattern: "svc", tense: "pastSimple", mode: "nominal", form: "positive",
    answer: "They were tired.", instruction: "Nyatakan keadaan mereka pada masa lalu.", rows: row({ subject: "they", verb: "be", complement: "tired" }),
    parts: parts(["They", "Subjek"], ["were", "Be"], ["tired", "Pelengkap subjek"]), explanation: "Tired menerangkan keadaan subjek. They memakai were dalam Past Simple." },
  { focus: "sentenceStructure", pattern: "svc", tense: "pastSimple", mode: "nominal", form: "positive",
    answer: "The soup was warm.", instruction: "Nyatakan keadaan sup pada masa lalu.", rows: row({ subject: "the soup", verb: "be", complement: "warm" }),
    parts: parts(["The soup", "Subjek"], ["was", "Be"], ["warm", "Pelengkap subjek"]), explanation: "Warm menerangkan keadaan the soup. Subjek tunggal memakai was dalam Past Simple." },
  { focus: "sentenceStructure", pattern: "svo", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "Maya reads some books.", instruction: "Nyatakan kebiasaan Maya dengan bahan yang tersedia.", rows: row({ subject: "Maya", verb: "read", complement: "some books" }),
    parts: parts(["Maya", "Subjek"], ["reads", "Verb"], ["some books", "Objek"]), explanation: "Some books adalah satu frasa objek. Maya memakai reads dalam Present Simple positif." },
  { focus: "sentenceStructure", pattern: "svo", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "We drink hot tea.", instruction: "Nyatakan kebiasaan kita dengan bahan yang tersedia.", rows: row({ subject: "we", verb: "drink", complement: "hot tea" }),
    parts: parts(["We", "Subjek"], ["drink", "Verb"], ["hot tea", "Objek"]), explanation: "Hot tea adalah objek dari kata kerja drink." },
  { focus: "sentenceStructure", pattern: "svo", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "They watched a film.", instruction: "Nyatakan kegiatan yang sudah terjadi.", rows: row({ subject: "they", verb: "watch", complement: "a film" }),
    parts: parts(["They", "Subjek"], ["watched", "Verb"], ["a film", "Objek"]), explanation: "A film menjadi objek watched. Past Simple positif memakai watched." },
  { focus: "sentenceStructure", pattern: "svo", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "She wrote a report.", instruction: "Nyatakan kegiatan yang sudah terjadi.", rows: row({ subject: "she", verb: "write", complement: "a report" }),
    parts: parts(["She", "Subjek"], ["wrote", "Verb"], ["a report", "Objek"]), explanation: "A report adalah objek dari wrote (V2 dari write)." },
  { focus: "sentenceStructure", pattern: "svoo", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "Maya gives her brother some books.", alternatives: ["Maya gives some books to her brother."], instruction: "Sampaikan kebiasaan Maya memberi buku kepada adiknya. Boleh gunakan pola dua objek atau to + penerima.", rows: row({ subject: "Maya", verb: "give", recipient: "her brother", complement: "some books" }),
    parts: parts(["Maya", "Subjek"], ["gives", "Verb"], ["her brother", "Penerima"], ["some books", "Objek langsung"]), explanation: "Give dapat diikuti penerima lalu benda: gives her brother some books. Alternatifnya gives some books to her brother." },
  { focus: "sentenceStructure", pattern: "svoo", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "They sent Maya a letter.", alternatives: ["They sent a letter to Maya."], instruction: "Sampaikan bahwa mereka mengirim surat kepada Maya. Boleh gunakan to + penerima.", rows: row({ subject: "they", verb: "send", recipient: "Maya", complement: "a letter" }),
    parts: parts(["They", "Subjek"], ["sent", "Verb"], ["Maya", "Penerima"], ["a letter", "Objek langsung"]), explanation: "Sent Maya a letter dan sent a letter to Maya menyatakan penerima dan benda yang sama." },
  { focus: "sentenceStructure", pattern: "svoc", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "The news makes Maya happy.", instruction: "Sampaikan pengaruh berita itu terhadap Maya.", rows: row({ subject: "the news", verb: "make", complement: "Maya", objectComplement: "happy" }),
    parts: parts(["The news", "Subjek"], ["makes", "Verb"], ["Maya", "Objek"], ["happy", "Pelengkap objek"]), explanation: "Happy menjelaskan keadaan objek Maya setelah menerima pengaruh berita. The news memakai makes." },
  { focus: "sentenceStructure", pattern: "svoc", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "We keep the kitchen clean.", instruction: "Sampaikan bahwa kita menjaga dapur tetap bersih.", rows: row({ subject: "we", verb: "keep", complement: "the kitchen", objectComplement: "clean" }),
    parts: parts(["We", "Subjek"], ["keep", "Verb"], ["the kitchen", "Objek"], ["clean", "Pelengkap objek"]), explanation: "Clean menjelaskan kondisi objek the kitchen." },
  { focus: "sentenceStructure", pattern: "svoc", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "They painted the door blue.", instruction: "Sampaikan warna pintu setelah dicat.", rows: row({ subject: "they", verb: "paint", complement: "the door", objectComplement: "blue" }),
    parts: parts(["They", "Subjek"], ["painted", "Verb"], ["the door", "Objek"], ["blue", "Pelengkap objek"]), explanation: "Blue menjelaskan hasil pada objek the door. Polanya subjek + verb + objek + pelengkap objek." },
  { focus: "sentenceStructure", pattern: "timePosition", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "Maya reads some books every evening.", alternatives: ["Every evening, Maya reads some books."], instruction: "Nyatakan kebiasaan Maya. Keterangan waktu boleh di awal atau akhir.", rows: row({ subject: "Maya", verb: "read", complement: "some books", time: "every evening" }),
    parts: parts(["Maya", "Subjek"], ["reads", "Verb"], ["some books", "Objek"], ["every evening", "Keterangan waktu"]), explanation: "Every evening dapat berada di awal atau akhir. Keterangan pendek di awal tidak selalu memerlukan koma." },
  { focus: "sentenceStructure", pattern: "timePosition", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "They visited the museum yesterday.", alternatives: ["Yesterday, they visited the museum."], instruction: "Nyatakan kunjungan kemarin. Keterangan waktu boleh di awal atau akhir.", rows: row({ subject: "they", verb: "visit", complement: "the museum", time: "yesterday" }),
    parts: parts(["They", "Subjek"], ["visited", "Verb"], ["the museum", "Objek"], ["yesterday", "Keterangan waktu"]), explanation: "Yesterday memberi konteks waktu dan boleh berada di awal atau akhir kalimat." },
  { focus: "sentenceStructure", pattern: "adverbOrder", tense: "presentSimple", mode: "verbal", form: "positive",
    answer: "Maya works quietly at home every morning.", instruction: "Letakkan semua keterangan di akhir dengan urutan umum: cara, tempat, lalu waktu.", rows: row({ subject: "Maya", verb: "work", manner: "quietly", place: "at home", time: "every morning" }),
    parts: parts(["Maya", "Subjek"], ["works", "Verb"], ["quietly", "Keterangan cara"], ["at home", "Keterangan tempat"], ["every morning", "Keterangan waktu"]), explanation: "Untuk target soal ini, gunakan quietly (cara), at home (tempat), every morning (waktu). Ini urutan umum, bukan satu-satunya urutan dalam semua konteks." },
  { focus: "sentenceStructure", pattern: "adverbOrder", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "They practised carefully at school yesterday.", alternatives: ["They practiced carefully at school yesterday."], instruction: "Letakkan semua keterangan di akhir: cara, tempat, lalu waktu.", rows: row({ subject: "they", verb: "practise / practice", manner: "carefully", place: "at school", time: "yesterday" }),
    parts: parts(["They", "Subjek"], ["practised", "Verb", ["practiced"]], ["carefully", "Keterangan cara"], ["at school", "Keterangan tempat"], ["yesterday", "Keterangan waktu"]), explanation: "Carefully menjelaskan cara, at school tempat, dan yesterday waktu. Ejaan practised dan practiced diterima." },
  { focus: "sentenceStructure", pattern: "timeClause", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "When the film started, we stopped talking.", alternatives: ["We stopped talking when the film started."], instruction: "Hubungkan kedua klausa dengan when. Kedua urutan klausa diterima; gunakan koma jika klausa waktu di awal.", rows: [
      { label: "Waktu", cues: { wh: "when", subject: "the film", verb: "start" } },
      { label: "Kejadian utama", cues: { subject: "we", verb: "stop", complement: "talking" } },
    ], parts: parts(["When the film started", "Klausa waktu"], ["we", "Subjek"], ["stopped", "Verb"], ["talking", "Gerund: kegiatan yang dihentikan"]), explanation: "Kedua klausa memakai Past Simple. Stop + -ing berarti berhenti melakukan kegiatan tersebut. Klausa when boleh di awal atau akhir; di awal, pisahkan dengan koma." },
];

for (const tense of STRUCTURE_TENSES) {
  const past = tense === "pastSimple";
  for (const [pattern, label, main, subordinate, mainCues, subCues] of [
    ["because", "Alasan", past ? "Maya stayed home" : "Maya stays home", past ? "she felt sick" : "she feels sick", { subject: "Maya", verb: "stay", complement: "home" }, { subject: "she", verb: "feel", complement: "sick" }],
    ["so", "Akibat", past ? "Maya felt sick" : "Maya feels sick", past ? "she stayed home" : "she stays home", { subject: "Maya", verb: "feel", complement: "sick" }, { subject: "she", verb: "stay", complement: "home" }],
    ["when", "Waktu", past ? "we stopped talking" : "we stop talking", past ? "the film started" : "the film starts", { subject: "we", verb: "stop", complement: "talking" }, { subject: "the film", verb: "start" }],
    ["while", "Waktu: bersamaan", past ? "Maya cooked dinner" : "Maya cooks dinner", past ? "we read some books" : "we read some books", { subject: "Maya", verb: "cook", complement: "dinner" }, { subject: "we", verb: "read", complement: "some books" }],
    ["before", "Waktu: sebelum", past ? "Maya washed her hands" : "Maya washes her hands", past ? "she ate lunch" : "she eats lunch", { subject: "Maya", verb: "wash", complement: "her hands" }, { subject: "she", verb: "eat", complement: "lunch" }],
    ["after", "Waktu: sesudah", past ? "Maya called her mother" : "Maya calls her mother", past ? "she finished work" : "she finishes work", { subject: "Maya", verb: "call", complement: "her mother" }, { subject: "she", verb: "finish", complement: "work" }],
    ["until", "Batas waktu", past ? "we waited at home" : "we wait at home", past ? "the rain stopped" : "the rain stops", { subject: "we", verb: "wait", complement: "at home" }, { subject: "the rain", verb: "stop" }],
    ["although", "Pertentangan", past ? "Maya went out" : "Maya goes out", past ? "it rained" : "it rains", { subject: "Maya", verb: "go", complement: "out" }, { subject: "it", verb: "rain" }],
  ] as const) {
    for (const form of STRUCTURE_FORMS) {
      // Keep each relation meaningful when the main clause is negated.
      const negativeMain = pattern === "because" ? { subject: "Maya", verb: "go", complement: "out" }
        : pattern === "although" ? { subject: "Maya", verb: "stay", complement: "home" }
        : pattern === "before" ? { subject: "Maya", verb: "eat", complement: "lunch" } : mainCues;
      const targetCues = form === "negative" ? negativeMain : mainCues;
      const connectorCues = form === "negative" && pattern === "before"
        ? { subject: "she", verb: "wash", complement: "her hands" } : subCues;
      const mainBody = form === "positive" ? main : conjunctionClause(targetCues, tense, form);
      const subBody = form === "negative" && pattern === "before"
        ? conjunctionClause(connectorCues, tense, "positive").replace(/^She /, "she ") : subordinate;
      const capitalizedMain = mainBody[0].toUpperCase() + mainBody.slice(1);
      const embeddedMain = form === "yesNoQuestion" || targetCues.subject === "we"
        ? mainBody[0].toLowerCase() + mainBody.slice(1) : mainBody;
      const connector = pattern[0].toUpperCase() + pattern.slice(1);
      const punctuation = form === "yesNoQuestion" ? "?" : ".";
      const isSo = pattern === "so";
      const canonical = isSo ? `${capitalizedMain}, so ${subBody}${punctuation}` : `${capitalizedMain} ${pattern} ${subBody}${punctuation}`;
      const withoutComma = isSo ? `${capitalizedMain} so ${subBody}${punctuation}` : undefined;
      const fronted = `${connector} ${subBody}, ${embeddedMain}${punctuation}`;
      // Also allow a name-first version that avoids a pronoun before its antecedent.
      const alternative = !isSo && subBody.startsWith("she ")
        ? `${connector} ${subBody.replace(/^she /, "Maya ")}, ${embeddedMain.replace(/\bMaya\b/, "she")}${punctuation}` : undefined;
      STRUCTURE_ITEMS.push({ focus: "reasonClause", pattern, tense, mode: "verbal", form,
        answer: canonical,
        alternatives: isSo ? [withoutComma!, fronted] : [fronted, ...(alternative ? [alternative] : [])],
        instruction: isSo
          ? `Hubungkan sebab dan akibat dengan so. Klausa pertama: ${FORM_LABELS[form]}; klausa so tetap positif.`
          : `Hubungkan kedua klausa dengan ${pattern}. Klausa utama: ${FORM_LABELS[form]}; klausa penghubung tetap positif. Kedua urutan diterima. Gunakan koma jika klausa ${pattern} di awal.`,
        rows: [{ label: isSo ? "Sebab / keadaan" : "Kejadian utama", cues: targetCues, form },
          { label, cues: { wh: pattern, ...connectorCues }, form: "positive" }],
        parts: [{ text: capitalizedMain, role: "Klausa utama", alternatives: [mainBody.replace(/\bMaya\b/, "she")] },
          { text: `${pattern} ${subBody}`, role: label, alternatives: [`${pattern} ${subBody.replace(/^she /, "Maya ")}`] }],
        explanation: `${pattern} menyatakan ${pattern === "because" ? "alasan" : pattern === "so" ? "akibat atau hasil setelah koma" : pattern === "although" ? "pertentangan; jangan tambahkan but" : "hubungan waktu"}. Kedua klausa memakai ${TENSE_LABELS[tense]}. Bentuk ${FORM_LABELS[form]} hanya berlaku pada klausa utama; klausa penghubung tetap positif dan tidak memakai inversi pertanyaan.`,
      });
    }
  }
  const be = past ? "was" : "is";
  const bought = past ? "bought" : "buy";
  STRUCTURE_ITEMS.push({ focus: "relativeClause", pattern: "definingObject", tense, mode: "nominal", form: "positive",
    answer: `The book that I ${bought} ${be} expensive.`, alternatives: [`The book which I ${bought} ${be} expensive.`, `The book I ${bought} ${be} expensive.`],
    instruction: "Gabungkan menjadi satu kalimat dengan defining relative clause tentang the book. That/which boleh digunakan atau dihilangkan karena menjadi objek. Jangan gunakan koma.",
    rows: [{ label: "Kalimat utama", cues: { subject: "the book", verb: "be", complement: "expensive" } },
      { label: "Penjelas buku", cues: { subject: "I", verb: "buy", complement: "the book" } }],
    parts: [{ text: "that", role: "Relative pronoun: objek", alternatives: ["which"] }, ...parts(["The book", "Subjek utama"], ["I", "Subjek klausa relatif"], [bought, "Verb klausa relatif"], [be, "Be utama"], ["expensive", "Pelengkap subjek"])],
    explanation: "Dalam the book (that/which) I buy/bought, pronoun menggantikan objek buy/bought. Pada defining relative clause, pronoun objek boleh dihilangkan. I tetap subjek klausa relatif. Jangan hilangkan pronoun subjek atau pronoun dalam sisipan non-defining berkoma.",
  });
  STRUCTURE_ITEMS.push({ focus: "relativeClause", pattern: "definingSubject", tense, mode: "verbal", form: "positive",
    answer: `The woman who ${past ? "called" : "calls"} me ${past ? "lived" : "lives"} next door.`,
    alternatives: [`The woman that ${past ? "called" : "calls"} me ${past ? "lived" : "lives"} next door.`],
    instruction: "Gabungkan menjadi satu kalimat dengan defining relative clause tentang the woman. Gunakan who atau that sebagai subjek klausa penjelas; jangan dihilangkan dan jangan gunakan koma.",
    rows: [{ label: "Kalimat utama", cues: { subject: "the woman", verb: "live", place: "next door" } },
      { label: "Penjelas wanita", cues: { subject: "the woman", verb: "call", complement: "me" } }],
    parts: [{ text: "who", role: "Relative pronoun: subjek", alternatives: ["that"] }, ...parts(["The woman", "Subjek utama"], [past ? "called" : "calls", "Verb klausa relatif"], ["me", "Objek klausa relatif"], [past ? "lived" : "lives", "Verb utama"], ["next door", "Keterangan tempat"])],
    explanation: "Who/that menjadi subjek calls/called, sehingga wajib ditulis. Klausa ini membatasi wanita yang dimaksud, sehingga tidak diapit koma.",
  });
  STRUCTURE_ITEMS.push({ focus: "relativeClause", pattern: "definingWhere", tense, mode: "nominal", form: "positive",
    answer: `The cafe where we ${past ? "met" : "meet"} ${be} quiet.`,
    instruction: "Gabungkan menjadi satu kalimat dengan relative adverb tempat (where) tentang the cafe. Jangan gunakan koma.",
    rows: [{ label: "Kalimat utama", cues: { subject: "the cafe", verb: "be", complement: "quiet" } },
      { label: "Tempat kejadian", cues: { wh: "where", subject: "we", verb: "meet" } }],
    parts: [{ text: "where", role: "Relative adverb: tempat" }, ...parts(["The cafe", "Subjek utama"], ["we", "Subjek klausa relatif"], [past ? "met" : "meet", "Verb klausa relatif"], [be, "Be utama"], ["quiet", "Pelengkap subjek"])],
    explanation: "Gunakan where setelah kata benda tempat (the cafe) untuk menjelaskan kegiatan yang terjadi di tempat tersebut.",
  });
  STRUCTURE_ITEMS.push({ focus: "relativeClause", pattern: "definingWhose", tense, mode: "verbal", form: "positive",
    answer: `The student whose laptop ${past ? "broke" : "breaks"} ${past ? "called" : "calls"} me.`,
    instruction: "Gabungkan menjadi satu kalimat dengan relative pronoun kepemilikan (whose) tentang the student. Jangan gunakan koma.",
    rows: [{ label: "Kalimat utama", cues: { subject: "the student", verb: "call", complement: "me" } },
      { label: "Kepemilikan", cues: { wh: "whose", subject: "laptop", verb: "break" } }],
    parts: [{ text: "whose", role: "Relative pronoun: kepemilikan" }, ...parts(["The student", "Subjek utama"], ["laptop", "Benda milik"], [past ? "broke" : "breaks", "Verb klausa relatif"], [past ? "called" : "calls", "Verb utama"], ["me", "Objek utama"])],
    explanation: "Gunakan whose diikuti kata benda milik (whose laptop) untuk menyatakan 'yang ...-nya'.",
  });
}

// Agreement follows the noun phrase after existential there, not the word there.
for (const tense of STRUCTURE_TENSES) {
  for (const plural of [false, true]) {
    const be = tense === "presentSimple" ? plural ? "are" : "is" : plural ? "were" : "was";
    const noun = plural ? "some books" : "a book";
    for (const form of STRUCTURE_FORMS) {
      const phrase = form !== "positive" ? plural ? "any books" : "a book" : noun;
      const answer = form === "yesNoQuestion" ? `${be} there ${phrase} on the desk?`
        : `There ${be}${form === "negative" ? " not" : ""} ${phrase} on the desk.`;
      STRUCTURE_ITEMS.push({ focus: "thereIt", pattern: "existence", tense, mode: "nominal", form,
        answer: answer[0].toUpperCase() + answer.slice(1), instruction: "Gunakan there untuk menyatakan atau menanyakan keberadaan sesuai bentuk soal.",
        rows: row({ subject: "there", verb: "be", complement: phrase, place: "on the desk" }),
        parts: form === "yesNoQuestion" ? parts([be, "Be"], ["there", "Subjek pengantar"], [phrase, "Benda yang ditanyakan"], ["on the desk", "Keterangan tempat"])
          : parts(["There", "Subjek pengantar"], [`${be}${form === "negative" ? " not" : ""}`, "Be"], [phrase, "Benda yang dinyatakan"], ["on the desk", "Keterangan tempat"]),
        explanation: `There memperkenalkan keberadaan. ${plural ? "Books jamak" : "A book tunggal"} memakai ${be}. Pertanyaan menempatkan be sebelum there; negatif menambahkan not setelah be.` });
    }
  }
  const be = tense === "presentSimple" ? "is" : "was";
  for (const [pattern, complement, role, explanation] of [
    ["weather", "cold", "Pelengkap cuaca", "It menjadi subjek pengantar untuk cuaca; tidak merujuk benda tertentu."],
    ["clockTime", "five o'clock", "Pelengkap waktu", "It digunakan untuk menyatakan atau menanyakan waktu pada jam."],
    ["evaluation", "important to practise every day", "Penilaian dan kegiatan", "It mengisi posisi subjek. Important memberi penilaian terhadap kegiatan to practise every day."],
  ] as const) {
    for (const form of STRUCTURE_FORMS) {
      const answer = form === "yesNoQuestion" ? `${be} it ${complement}?` : `It ${be}${form === "negative" ? " not" : ""} ${complement}.`;
      STRUCTURE_ITEMS.push({ focus: "thereIt", pattern, tense, mode: "nominal", form,
        answer: answer[0].toUpperCase() + answer.slice(1), alternatives: pattern === "evaluation" ? [(answer[0].toUpperCase() + answer.slice(1)).replace("practise", "practice")] : [], instruction: `Gunakan it untuk ${pattern === "weather" ? "cuaca" : pattern === "clockTime" ? "waktu pada jam" : "menilai kegiatan berlatih setiap hari"}, sesuai bentuk soal.`,
        rows: row({ subject: "it", verb: "be", complement }),
        parts: [
          ...(form === "yesNoQuestion" ? parts([be, "Be"], ["it", "Subjek pengantar"])
            : parts(["It", "Subjek pengantar"], [`${be}${form === "negative" ? " not" : ""}`, "Be"])),
          ...(pattern === "evaluation" ? parts(["important", "Pelengkap penilaian"], ["to practise", "Kegiatan yang dinilai", ["to practice"]], ["every day", "Keterangan waktu"])
            : parts([complement, role])),
        ],
        explanation });
    }
  }
}

export function structureItems(focus: StructureFocus, pattern?: string) {
  return STRUCTURE_ITEMS.filter(item => item.focus === focus && (!pattern || item.pattern === pattern));
}

// ---------- Habits (used to / be used to / get used to) ----------
for (const form of STRUCTURE_FORMS) {
  const answer = form === "positive" ? "She used to live in Bali."
    : form === "negative" ? "She did not use to live in Bali."
    : "Did she use to live in Bali?";
  STRUCTURE_ITEMS.push({
    focus: "habits", pattern: "usedToPast", tense: "pastSimple", mode: "verbal", form,
    answer,
    instruction: "Nyatakan kebiasaan atau keadaan di masa lalu yang sekarang sudah berhenti dengan used to + V1. Perhatikan perubahan bentuk pada negatif dan tanya (did + use to).",
    rows: row({ subject: "she", modal: "used to", verb: "live", place: "in Bali" }),
    parts: form === "positive" ? parts(["She", "Subjek"], ["used to", "Kebiasaan masa lalu"], ["live", "Verb dasar (V1)"], ["in Bali", "Keterangan tempat"])
      : form === "negative" ? parts(["She", "Subjek"], ["did", "Auxiliary"], ["not", "Negasi"], ["use to", "Kebiasaan masa lalu"], ["live", "Verb dasar (V1)"], ["in Bali", "Keterangan tempat"])
      : parts(["Did", "Auxiliary"], ["she", "Subjek"], ["use to", "Kebiasaan masa lalu"], ["live", "Verb dasar (V1)"], ["in Bali", "Keterangan tempat"]),
    explanation: "Used to + V1 menyatakan kebiasaan atau keadaan masa lalu yang sudah berhenti. Pada bentuk negatif dan pertanyaan dengan did, gunakan bentuk dasar use to (tanpa -d).",
  });
}
for (const tense of STRUCTURE_TENSES) {
  const past = tense === "pastSimple";
  const be = past ? "was" : "is";
  for (const form of STRUCTURE_FORMS) {
    const answer = form === "positive" ? `Maya ${be} used to waking up early.`
      : form === "negative" ? `Maya ${be} not used to waking up early.`
      : `${be[0].toUpperCase() + be.slice(1)} Maya used to waking up early?`;
    STRUCTURE_ITEMS.push({
      focus: "habits", pattern: "beUsedTo", tense, mode: "nominal", form,
      answer,
      instruction: "Nyatakan sudah terbiasa melakukan kegiatan dengan be used to + V-ing.",
      rows: row({ subject: "Maya", verb: "be", modal: "used to", secondaryVerb: "wake up", manner: "early" }),
      parts: form === "positive" ? parts(["Maya", "Subjek"], [be, "Be"], ["used to", "Terbiasa dengan"], ["waking up", "Gerund (V-ing)"], ["early", "Keterangan"])
        : form === "negative" ? parts(["Maya", "Subjek"], [be, "Be"], ["not", "Negasi"], ["used to", "Terbiasa dengan"], ["waking up", "Gerund (V-ing)"], ["early", "Keterangan"])
        : parts([be[0].toUpperCase() + be.slice(1), "Be"], ["Maya", "Subjek"], ["used to", "Terbiasa dengan"], ["waking up", "Gerund (V-ing)"], ["early", "Keterangan"]),
      explanation: "Pada be used to, kata to adalah preposisi sehingga kegiatan sesudahnya wajib berbentuk gerund (V-ing): waking up.",
    });
  }
  for (const form of STRUCTURE_FORMS) {
    const answer = form === "positive" ? `We ${past ? "got" : "get"} used to working with the team.`
      : form === "negative" ? `We ${past ? "did" : "do"} not get used to working with the team.`
      : `${past ? "Did" : "Do"} we get used to working with the team?`;
    STRUCTURE_ITEMS.push({
      focus: "habits", pattern: "getUsedTo", tense, mode: "verbal", form,
      answer,
      instruction: "Nyatakan proses menjadi terbiasa dengan get used to + V-ing.",
      rows: row({ subject: "we", verb: "get", modal: "used to", secondaryVerb: "work", complement: "with the team" }),
      parts: form === "positive" ? parts(["We", "Subjek"], [past ? "got" : "get", "Verb utama"], ["used to", "Menjadi terbiasa"], ["working", "Gerund (V-ing)"], ["with the team", "Pelengkap"])
        : form === "negative" ? parts(["We", "Subjek"], [past ? "did" : "do", "Auxiliary"], ["not", "Negasi"], ["get", "Verb utama"], ["used to", "Menjadi terbiasa"], ["working", "Gerund (V-ing)"], ["with the team", "Pelengkap"])
        : parts([past ? "Did" : "Do", "Auxiliary"], ["we", "Subjek"], ["get", "Verb utama"], ["used to", "Menjadi terbiasa"], ["working", "Gerund (V-ing)"], ["with the team", "Pelengkap"]),
      explanation: "Get used to + V-ing menyatakan proses beradaptasi hingga terbiasa. Setelah to, gunakan V-ing (working).",
    });
  }
}

// ---------- Causative Verbs (have / get / make / let) ----------
for (const tense of STRUCTURE_TENSES) {
  const past = tense === "pastSimple";
  for (const form of STRUCTURE_FORMS) {
    const haveMain = form === "positive" ? (past ? "had" : "has") : "have";
    const aux = past ? "did" : "does";
    const havePersonAns = form === "positive" ? `Maya ${haveMain} her brother check the report.`
      : form === "negative" ? `Maya ${aux} not have her brother check the report.`
      : `${aux[0].toUpperCase() + aux.slice(1)} Maya have her brother check the report?`;
    STRUCTURE_ITEMS.push({
      focus: "causatives", pattern: "havePerson", tense, mode: "verbal", form,
      answer: havePersonAns,
      instruction: "Gunakan pola kausatif have + orang (pelaku) + V1 untuk meminta seseorang mengerjakan sesuatu.",
      rows: row({ subject: "Maya", verb: "have", recipient: "her brother", secondaryVerb: "check", complement: "the report" }),
      parts: form === "positive" ? parts(["Maya", "Subjek"], [haveMain, "Causative verb"], ["her brother", "Pelaku"], ["check", "Verb dasar (V1)"], ["the report", "Objek"])
        : form === "negative" ? parts(["Maya", "Subjek"], [aux, "Auxiliary"], ["not", "Negasi"], ["have", "Causative verb"], ["her brother", "Pelaku"], ["check", "Verb dasar (V1)"], ["the report", "Objek"])
        : parts([aux[0].toUpperCase() + aux.slice(1), "Auxiliary"], ["Maya", "Subjek"], ["have", "Causative verb"], ["her brother", "Pelaku"], ["check", "Verb dasar (V1)"], ["the report", "Objek"]),
      explanation: "Pola have + orang (her brother) langsung diikuti kata kerja dasar V1 tanpa to (check).",
    });

    const getMain = form === "positive" ? (past ? "got" : "gets") : "get";
    const getPersonAns = form === "positive" ? `Maya ${getMain} her brother to check the report.`
      : form === "negative" ? `Maya ${aux} not get her brother to check the report.`
      : `${aux[0].toUpperCase() + aux.slice(1)} Maya get her brother to check the report?`;
    STRUCTURE_ITEMS.push({
      focus: "causatives", pattern: "getPerson", tense, mode: "verbal", form,
      answer: getPersonAns,
      instruction: "Gunakan pola kausatif get + orang (pelaku) + to V1 untuk mengusahakan seseorang mengerjakan sesuatu.",
      rows: row({ subject: "Maya", verb: "get", recipient: "her brother", secondaryVerb: "check", complement: "the report" }),
      parts: form === "positive" ? parts(["Maya", "Subjek"], [getMain, "Causative verb"], ["her brother", "Pelaku"], ["to check", "To-infinitive (to + V1)"], ["the report", "Objek"])
        : form === "negative" ? parts(["Maya", "Subjek"], [aux, "Auxiliary"], ["not", "Negasi"], ["get", "Causative verb"], ["her brother", "Pelaku"], ["to check", "To-infinitive (to + V1)"], ["the report", "Objek"])
        : parts([aux[0].toUpperCase() + aux.slice(1), "Auxiliary"], ["Maya", "Subjek"], ["get", "Causative verb"], ["her brother", "Pelaku"], ["to check", "To-infinitive (to + V1)"], ["the report", "Objek"]),
      explanation: "Berbeda dari have, pola get + orang (her brother) wajib diikuti to-infinitive (to check).",
    });

    const thingAns = form === "positive" ? `Maya ${haveMain} the car repaired.`
      : form === "negative" ? `Maya ${aux} not have the car repaired.`
      : `${aux[0].toUpperCase() + aux.slice(1)} Maya have the car repaired?`;
    const getThingAlt = form === "positive" ? `Maya ${getMain} the car repaired.`
      : form === "negative" ? `Maya ${aux} not get the car repaired.`
      : `${aux[0].toUpperCase() + aux.slice(1)} Maya get the car repaired?`;
    STRUCTURE_ITEMS.push({
      focus: "causatives", pattern: "haveThingDone", tense, mode: "verbal", form,
      answer: thingAns, alternatives: [getThingAlt],
      instruction: "Gunakan pola kausatif pasif have (atau get) + benda + V3 untuk menyatakan benda dikerjakan oleh orang lain.",
      rows: row({ subject: "Maya", verb: "have", complement: "the car", secondaryVerb: "repair" }),
      parts: form === "positive" ? parts(["Maya", "Subjek"], [haveMain, "Causative verb", [getMain]], ["the car", "Benda yang dikerjakan"], ["repaired", "Past participle (V3)"])
        : form === "negative" ? parts(["Maya", "Subjek"], [aux, "Auxiliary"], ["not", "Negasi"], ["have", "Causative verb", ["get"]], ["the car", "Benda yang dikerjakan"], ["repaired", "Past participle (V3)"])
        : parts([aux[0].toUpperCase() + aux.slice(1), "Auxiliary"], ["Maya", "Subjek"], ["have", "Causative verb", ["get"]], ["the car", "Benda yang dikerjakan"], ["repaired", "Past participle (V3)"]),
      explanation: "Ketika diikuti benda yang menerima tindakan (the car), gunakan V3 (repaired) setelah have atau get.",
    });

    const makeMain = form === "positive" ? (past ? "made" : "makes") : "make";
    const makeAns = form === "positive" ? `The teacher ${makeMain} us wait outside.`
      : form === "negative" ? `The teacher ${aux} not make us wait outside.`
      : `${aux[0].toUpperCase() + aux.slice(1)} the teacher make us wait outside?`;
    STRUCTURE_ITEMS.push({
      focus: "causatives", pattern: "makeLetPerson", tense, mode: "verbal", form,
      answer: makeAns,
      instruction: "Gunakan pola make + orang + V1 dalam kalimat aktif.",
      rows: row({ subject: "the teacher", verb: "make", recipient: "us", secondaryVerb: "wait", place: "outside" }),
      parts: form === "positive" ? parts(["The teacher", "Subjek"], [makeMain, "Causative verb"], ["us", "Objek orang"], ["wait", "Verb dasar (V1)"], ["outside", "Keterangan tempat"])
        : form === "negative" ? parts(["The teacher", "Subjek"], [aux, "Auxiliary"], ["not", "Negasi"], ["make", "Causative verb"], ["us", "Objek orang"], ["wait", "Verb dasar (V1)"], ["outside", "Keterangan tempat"])
        : parts([aux[0].toUpperCase() + aux.slice(1), "Auxiliary"], ["the teacher", "Subjek"], ["make", "Causative verb"], ["us", "Objek orang"], ["wait", "Verb dasar (V1)"], ["outside", "Keterangan tempat"]),
      explanation: "Dalam kalimat aktif, make + objek orang (us) langsung diikuti V1 tanpa to (wait).",
    });
  }
}

// ---------- Reported & Indirect Speech ----------
STRUCTURE_ITEMS.push(
  {
    focus: "reportedSpeech", pattern: "reportedStatement", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "Maya said that she was tired.", alternatives: ["Maya said she was tired."],
    instruction: "Laporkan pernyataan Maya dalam kalimat tidak langsung. Sesuaikan be menjadi bentuk lampau (was); kata that boleh ditulis atau dihilangkan.",
    rows: [
      { label: "Pengantar laporan", cues: { subject: "Maya", verb: "say" } },
      { label: "Isi pernyataan", cues: { wh: "that", subject: "she", verb: "be", complement: "tired" } },
    ],
    parts: parts(["Maya", "Subjek pelapor"], ["said", "Reporting verb"], ["that", "Penghubung"], ["she", "Subjek klausa"], ["was", "Be lampau (backshift)"], ["tired", "Pelengkap"]),
    explanation: "Setelah reporting verb lampau (said), am/is bergeser menjadi was. Said tidak diikuti objek orang langsung tanpa to.",
  },
  {
    focus: "reportedSpeech", pattern: "reportedStatement", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "Maya told me that she was busy.", alternatives: ["Maya told me she was busy."],
    instruction: "Laporkan pernyataan Maya kepada saya dengan told + penerima.",
    rows: [
      { label: "Pengantar laporan", cues: { subject: "Maya", verb: "tell", recipient: "me" } },
      { label: "Isi pernyataan", cues: { wh: "that", subject: "she", verb: "be", complement: "busy" } },
    ],
    parts: parts(["Maya", "Subjek pelapor"], ["told", "Reporting verb"], ["me", "Penerima"], ["that", "Penghubung"], ["she", "Subjek klausa"], ["was", "Be lampau"], ["busy", "Pelengkap"]),
    explanation: "Told langsung diikuti penerima (told me), lalu klausa pernyataan dengan tense yang bergeser ke lampau (was busy).",
  },
  {
    focus: "reportedSpeech", pattern: "reportedQuestion", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "She asked where I lived.",
    instruction: "Susun pertanyaan tidak langsung (reported question). Gunakan urutan pernyataan (Subjek + Verb lampau) setelah where, tanpa did.",
    rows: [
      { label: "Pengantar pertanyaan", cues: { subject: "she", verb: "ask" } },
      { label: "Klausa pertanyaan", cues: { wh: "where", subject: "I", verb: "live" } },
    ],
    parts: parts(["She", "Subjek"], ["asked", "Reporting verb"], ["where", "Kata tanya"], ["I", "Subjek klausa"], ["lived", "Verb lampau (urutan pernyataan)"]),
    explanation: "Dalam pertanyaan yang dilaporkan (reported question), gunakan urutan pernyataan biasa (I lived) tanpa kata bantu did dan tanpa tanda tanya.",
  },
  {
    focus: "reportedSpeech", pattern: "reportedQuestion", tense: "presentSimple", mode: "verbal", form: "negative",
    answer: "I do not know whether the shop is open.", alternatives: ["I do not know if the shop is open."],
    instruction: "Susun kalimat dengan noun clause pertanyaan Yes/No tidak langsung menggunakan whether (atau if) dan urutan pernyataan.",
    rows: [
      { label: "Klausa utama", cues: { subject: "I", verb: "know" }, form: "negative" },
      { label: "Pertanyaan tidak langsung", cues: { wh: "whether", subject: "the shop", verb: "be", complement: "open" }, form: "positive" },
    ],
    parts: parts(["I", "Subjek"], ["do", "Auxiliary"], ["not", "Negasi"], ["know", "Verb utama"], ["whether", "Penghubung (apakah)", ["if"]], ["the shop", "Subjek klausa"], ["is", "Be"], ["open", "Pelengkap"]),
    explanation: "Pertanyaan Yes/No tidak langsung diperkenalkan oleh whether atau if, diikuti urutan pernyataan (the shop is open).",
  },
  {
    focus: "reportedSpeech", pattern: "reportedRequest", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "The teacher asked us to wait outside.",
    instruction: "Laporkan permintaan dengan pola asked + orang + to-infinitive.",
    rows: [
      { label: "Pengantar permintaan", cues: { subject: "the teacher", verb: "ask", recipient: "us" } },
      { label: "Tindakan yang diminta", cues: { verb: "wait", place: "outside" } },
    ],
    parts: parts(["The teacher", "Subjek"], ["asked", "Reporting verb"], ["us", "Penerima permintaan"], ["to wait", "To-infinitive"], ["outside", "Keterangan tempat"]),
    explanation: "Permintaan dalam reported speech menggunakan pola ask/tell + objek orang + to + V1 (asked us to wait).",
  },
  {
    focus: "reportedSpeech", pattern: "reportedRequest", tense: "pastSimple", mode: "verbal", form: "negative",
    answer: "The teacher told us not to leave early.",
    instruction: "Laporkan larangan dengan menempatkan not sebelum to-infinitive (not to + V1); kata kerja told tetap positif.",
    rows: [
      { label: "Pengantar larangan", cues: { subject: "the teacher", verb: "tell", recipient: "us" }, form: "positive" },
      { label: "Tindakan yang dilarang", cues: { verb: "leave", manner: "early" }, form: "negative" },
    ],
    parts: parts(["The teacher", "Subjek"], ["told", "Reporting verb"], ["us", "Penerima"], ["not to leave", "Negative to-infinitive"], ["early", "Keterangan"]),
    explanation: "Untuk melaporkan larangan ('Don't leave early'), letakkan not sebelum to + V1: told us not to leave early.",
  },
);

// ---------- Wishes & Unreal Past ----------
STRUCTURE_ITEMS.push(
  {
    focus: "wishes", pattern: "wishPresent", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "I wish I knew the answer.",
    instruction: "Nyatakan harapan yang berlawanan dengan kenyataan SEKARANG menggunakan wish + Past Simple.",
    rows: [
      { label: "Harapan", cues: { subject: "I", verb: "wish" } },
      { label: "Keadaan tidak nyata (sekarang)", cues: { subject: "I", verb: "know", complement: "the answer" } },
    ],
    parts: parts(["I", "Subjek"], ["wish", "Verb harapan"], ["I", "Subjek klausa"], ["knew", "Unreal Past Simple (V2)"], ["the answer", "Objek"]),
    explanation: "Wish + Past Simple (knew) menyatakan keinginan agar keadaan sekarang berbeda (faktanya sekarang saya tidak tahu jawabannya).",
  },
  {
    focus: "wishes", pattern: "wishPresent", tense: "pastSimple", mode: "nominal", form: "positive",
    answer: "I wish I were at home.", alternatives: ["I wish I was at home."],
    instruction: "Nyatakan harapan tentang keadaan sekarang menggunakan wish + were (atau was).",
    rows: [
      { label: "Harapan", cues: { subject: "I", verb: "wish" } },
      { label: "Keadaan tidak nyata (sekarang)", cues: { subject: "I", verb: "be", place: "at home" } },
    ],
    parts: parts(["I", "Subjek"], ["wish", "Verb harapan"], ["I", "Subjek klausa"], ["were", "Unreal be", ["was"]], ["at home", "Keterangan tempat"]),
    explanation: "Pada pengandaian setelah wish, were dipakai untuk semua subjek dalam gaya formal (was juga diterima dalam percakapan).",
  },
  {
    focus: "wishes", pattern: "wishPast", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "I wish I had studied harder.",
    instruction: "Nyatakan penyesalan atas kejadian di MASA LALU menggunakan wish + Past Perfect (had + V3).",
    rows: [
      { label: "Penyesalan", cues: { subject: "I", verb: "wish" } },
      { label: "Kejadian masa lalu (Past Perfect)", cues: { subject: "I", modal: "had", verb: "study", manner: "harder" } },
    ],
    parts: parts(["I", "Subjek"], ["wish", "Verb harapan"], ["I", "Subjek klausa"], ["had studied", "Past Perfect (had + V3)"], ["harder", "Keterangan cara"]),
    explanation: "Untuk menyesali sesuatu yang sudah terjadi di masa lalu, gunakan wish + Past Perfect (had studied).",
  },
  {
    focus: "wishes", pattern: "wishPast", tense: "pastSimple", mode: "verbal", form: "negative",
    answer: "I wish we had not left late.",
    instruction: "Nyatakan penyesalan negatif atas masa lalu dengan wish + had not + V3.",
    rows: [
      { label: "Penyesalan", cues: { subject: "I", verb: "wish" }, form: "positive" },
      { label: "Kejadian masa lalu (Negatif)", cues: { subject: "we", modal: "had", verb: "leave", manner: "late" }, form: "negative" },
    ],
    parts: parts(["I", "Subjek"], ["wish", "Verb harapan"], ["we", "Subjek klausa"], ["had", "Auxiliary"], ["not", "Negasi"], ["left", "Past participle (V3)"], ["late", "Keterangan"]),
    explanation: "Gunakan had not + V3 (had not left) setelah wish untuk berharap kejadian masa lalu tersebut tidak terjadi.",
  },
  {
    focus: "wishes", pattern: "wouldRatherTime", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "It is high time we went home.",
    instruction: "Gunakan pola It is high time + subjek + Past Simple (V2) untuk menyatakan sudah saatnya melakukan sesuatu sekarang.",
    rows: [
      { label: "Ungkapan waktu", cues: { subject: "it", verb: "be", complement: "high time" } },
      { label: "Tindakan yang mendesak (Past Simple)", cues: { subject: "we", verb: "go", place: "home" } },
    ],
    parts: parts(["It", "Subjek pengantar"], ["is", "Be"], ["high time", "Ungkapan penekanan"], ["we", "Subjek klausa"], ["went", "Unreal Past Simple (V2)"], ["home", "Tujuan"]),
    explanation: "Setelah It is (high) time + subjek, gunakan bentuk kata kerja lampau (went) untuk tindakan yang seharusnya sudah dilakukan sekarang.",
  },
  {
    focus: "wishes", pattern: "wouldRatherTime", tense: "pastSimple", mode: "verbal", form: "positive",
    answer: "I would rather you waited outside.",
    instruction: "Gunakan would rather + subjek berbeda + Past Simple (V2) untuk menyatakan preferensi atas tindakan orang lain sekarang.",
    rows: [
      { label: "Preferensi", cues: { subject: "I", verb: "would rather" } },
      { label: "Tindakan orang lain (Past Simple)", cues: { subject: "you", verb: "wait", place: "outside" } },
    ],
    parts: parts(["I", "Subjek"], ["would rather", "Ungkapan preferensi"], ["you", "Subjek kedua"], ["waited", "Unreal Past Simple (V2)"], ["outside", "Keterangan tempat"]),
    explanation: "Ketika subjek setelah would rather berbeda (I would rather you...), gunakan Past Simple (waited) untuk situasi sekarang/mendatang.",
  },
);

export function buildStructureQuestion(focus: StructureFocus, pattern: string | undefined, tense: Tense, mode: Mode, form: SentenceForm, previousAnswer?: string): Question {
  const candidates = structureItems(focus, pattern).filter(item => item.tense === tense && item.mode === mode && item.form === form);
  const remaining = candidates.filter(item => item.answer !== previousAnswer);
  const pool = remaining.length ? remaining : candidates;
  if (!pool.length) throw new RangeError("Unsupported sentence structure combination");
  const item = pool[Math.floor(Math.random() * pool.length)];
  const copyEn = STRUCTURE_PATTERN_COPY_EN[item.pattern];
  return { tense, mode, form, answer: item.answer,
    subject: { text: item.rows[0].cues.subject ?? "it", number: "singular", person: 3, entity: "thing" },
    focused: { label: STRUCTURE_LABELS[focus], instruction: item.instruction,
      rows: item.rows.map(r => ({ ...r, detail: `${TENSE_LABELS[tense]} · ${MODE_LABELS[mode]} · ${FORM_LABELS[r.form ?? form]}` })),
      alternatives: item.alternatives ?? [], explanation: item.explanation,
      analysis: { parts: item.parts },
      en: {
        label: STRUCTURE_LABELS_EN[focus],
        instruction: copyEn.instruction(form),
        explanation: copyEn.explanation(form),
      },
    },
  };
}
