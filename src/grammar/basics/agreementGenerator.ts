import type { Locale } from "../../i18n";
import { SUBJECTS } from "../data/subjects";
import { VERBS } from "../data/verbs";
import { nominalClusters, verbalClusters } from "../engine";
import type { Subject } from "../types";
import { AGREEMENT_HAVE_FORMS, AGREEMENT_PATTERNS, AGREEMENT_SUBJECTS, type AgreementPatternId, type AgreementForm } from "./agreementBlueprint";
import type { BasicsQuestion } from "./engine";

export interface AgreementSelection {
  patternId: AgreementPatternId;
  subjectId: string;
  materialId: string;
  form: AgreementForm;
}

export type AgreementSelectionFilter = Omit<Partial<AgreementSelection>, "form"> & { form?: AgreementForm | "all" };

export interface AgreementQuestionOptions extends Partial<AgreementSelection> {
  /** Session-local occurrence identity. Omit to allocate a new one. */
  occurrenceId?: string;
}

export interface AgreementQuestion extends BasicsQuestion {
  localizations: NonNullable<BasicsQuestion["localizations"]>;
  generation: AgreementSelection & { variationId: string; occurrenceId: string };
}

/** Enumerate only the pilot's compatible combinations; never expand SUBJECTS implicitly. */
export function agreementSelections(filter: AgreementSelectionFilter = {}): AgreementSelection[] {
  return AGREEMENT_PATTERNS.filter(p => filter.patternId === undefined || p.id === filter.patternId)
    .flatMap(pattern => AGREEMENT_SUBJECTS
      .filter(s => pattern.subjectGroups.includes(s.group) && (filter.subjectId === undefined || s.id === filter.subjectId))
      .flatMap(subject => pattern.materials
        .filter(m => filter.materialId === undefined || m.id === filter.materialId)
        .flatMap(material => pattern.forms
          .filter(form => filter.form === "all" || form === (filter.form ?? "positive"))
          .map(form => ({ patternId: pattern.id, subjectId: subject.id, materialId: material.id, form })))));
}

function subjectReason(subject: Subject, locale: Locale): string {
  const name = `“${subject.text}”`;
  if (subject.person === 1 && subject.number === "singular") return locale === "en"
    ? `${name} is first person singular.` : `${name} adalah orang pertama tunggal.`;
  if (subject.person === 2) return locale === "en"
    ? `${name} is second person; it uses the same verb forms for one person or several people.`
    : `${name} adalah orang kedua; bentuk verb-nya sama untuk satu orang maupun beberapa orang.`;
  if (subject.number === "plural") return locale === "en"
    ? `${name} is a plural subject.` : `${name} adalah subjek jamak.`;
  return locale === "en"
    ? `${name} is third person singular.` : `${name} adalah orang ketiga tunggal.`;
}

function feedback(patternId: AgreementPatternId, subject: Subject, base: string, answer: string, form: AgreementForm, locale: Locale) {
  const en = locale === "en";
  const reason = subjectReason(subject, locale);
  const third = subject.person === 3 && subject.number === "singular";
  const labels = { positive: en ? "Positive" : "Positif", negative: en ? "Negative" : "Negatif", yesNoQuestion: en ? "Yes/No question" : "Pertanyaan Yes/No" };
  const rule = `Present Simple · ${labels[form]}`;
  if (form !== "positive") {
    const be = patternId === "be-present";
    const placement = form === "negative"
      ? en ? "Fill only the blank before the given not; do not add another not or a contraction."
        : "Isi bagian kosong sebelum not yang sudah tersedia; jangan tambahkan not lagi atau kontraksi."
      : en ? "Put the matching auxiliary before the subject to form a Yes/No question."
        : "Letakkan kata bantu yang sesuai sebelum subjek untuk membentuk pertanyaan Yes/No.";
    const structure = be
      ? en ? "Be agrees with the subject directly; do/does is not used with be in this pattern."
        : "Be langsung mengikuti subjek; do/does tidak digunakan bersama be pada pola ini."
      : en ? `Use do/does to match the subject, followed by the base form “${base}”.`
        : `Gunakan do/does sesuai subjek, lalu bentuk dasar “${base}”.`;
    return {
      rule: `${rule} · ${be ? "be" : "do / does"}`,
      hint: `${structure} ${placement}`,
      explanation: `${reason} ${en ? `Use “${answer}”.` : `Gunakan “${answer}”.`} ${structure} ${placement}`,
    };
  }
  if (patternId === "be-present") return {
    rule: `${rule} · be`,
    hint: en ? "Choose am, is, or are to match the subject. Use I am, he/she/it is, and you/we/they are."
      : "Pilih am, is, atau are sesuai subjek. Gunakan I am, he/she/it is, dan you/we/they are.",
    explanation: `${reason} ${en ? `Use “${answer}” as the Present Simple form of be here.`
      : `Gunakan “${answer}” sebagai bentuk be Present Simple pada kalimat ini.`}`,
  };
  if (patternId === "have-present") return {
    rule: `${rule} · have / has`,
    hint: en ? "Choose the Present Simple form of have. Third person singular uses has; other subjects use have."
      : "Pilih bentuk have dalam Present Simple. Orang ketiga tunggal memakai has; subjek lainnya memakai have.",
    explanation: `${reason} ${en ? `Use “${answer}”. Here have expresses possession or availability, not a perfect-tense auxiliary.`
      : `Gunakan “${answer}”. Have di sini menyatakan kepemilikan atau ketersediaan, bukan kata bantu perfect.`}`,
  };
  let detail: string;
  if (!third) detail = en ? `Use the base form “${base}”, without the third-person singular ending.`
    : `Gunakan bentuk dasar “${base}”, tanpa akhiran orang ketiga tunggal.`;
  else if (base === "study") detail = en ? "Study ends in a consonant + y: change y to -ies to form studies."
    : "Study berakhir dengan konsonan + y: ubah y menjadi -ies sehingga menjadi studies.";
  else if (base === "watch") detail = en ? "Watch ends in -ch: add -es to form watches."
    : "Watch berakhir dengan -ch: tambahkan -es sehingga menjadi watches.";
  else if (base === "play") detail = en ? "Play ends in a vowel + y: keep y and add -s to form plays."
    : "Play berakhir dengan vokal + y: pertahankan y dan tambahkan -s sehingga menjadi plays.";
  else detail = en ? `Add -s to “${base}” to form “${answer}”.`
    : `Tambahkan -s pada “${base}” sehingga menjadi “${answer}”.`;
  return {
    rule: `${rule} · ${en ? "verb agreement" : "kesesuaian verb"}`,
    hint: en ? `Start with “${base}”. In a positive Present Simple sentence, only third person singular takes the -s/-es form.`
      : `Mulai dari “${base}”. Dalam Present Simple positif, hanya orang ketiga tunggal memakai bentuk -s/-es.`,
    explanation: `${reason} ${detail}`,
  };
}

let occurrence = 0;

/** Build once per question; topicCycle owns scheduling and repeat avoidance. Defaults to positive. */
export function generateAgreementQuestion(
  options: AgreementQuestionOptions = {}, locale: Locale = "id", random: () => number = Math.random,
): AgreementQuestion {
  const candidates = agreementSelections(options);
  if (!candidates.length) throw new RangeError("Unsupported agreement selection");
  if (options.occurrenceId !== undefined && !options.occurrenceId.trim()) throw new RangeError("Empty agreement occurrence ID");
  function pick<T>(values: readonly T[]): T {
    if (values.length === 1) return values[0];
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError("Agreement random source must return a value in [0, 1)");
    return values[Math.floor(value * values.length)];
  }
  // Equal weight per available pattern, rather than per pattern's number of variants.
  const patternId = pick([...new Set(candidates.map(c => c.patternId))]);
  const selected = pick(candidates.filter(c => c.patternId === patternId));
  const pattern = AGREEMENT_PATTERNS.find(p => p.id === patternId)!;
  const spec = AGREEMENT_SUBJECTS.find(s => s.id === selected.subjectId)!;
  const material = pattern.materials.find(m => m.id === selected.materialId)!;
  const subject = SUBJECTS.find(s => s.text === spec.text);
  if (!subject) throw new Error(`Missing agreement subject: ${spec.text}`);
  let answer: string;
  if (patternId === "be-present") answer = nominalClusters("presentSimple", subject, false).positiveCluster;
  else if (patternId === "have-present") answer = selected.form === "positive"
    ? AGREEMENT_HAVE_FORMS[subject.person][subject.number]
    : subject.person === 3 && subject.number === "singular" ? "does" : "do";
  else {
    const verb = VERBS.find(v => v.base === material.base);
    if (!verb) throw new Error(`Missing agreement verb: ${material.base}`);
    const clusters = verbalClusters("presentSimple", subject, verb);
    answer = selected.form === "positive" ? clusters.positiveCluster : clusters.aux;
  }
  const localizations = {
    id: feedback(patternId, subject, material.base, answer, selected.form, "id"),
    en: feedback(patternId, subject, material.base, answer, selected.form, "en"),
  };
  const variationId = `${patternId}:${selected.form}:${selected.subjectId}:${selected.materialId}`;
  const occurrenceId = options.occurrenceId ?? String(++occurrence);
  const tail = selected.form === "positive" ? material.tail : material.nonPositiveTail ?? material.tail;
  const predicate = patternId === "be-present" ? tail : `${material.base} ${tail}`;
  const prompt = selected.form === "positive" ? `${subject.text} ___ ${tail}.`
    : selected.form === "negative" ? `${subject.text} ___ not ${predicate}.`
      : `___ ${subject.text} ${predicate}?`;
  return {
    id: `dynamic-agreement:${variationId}:${encodeURIComponent(occurrenceId)}`,
    topic: "agreement", prompt: prompt.charAt(0).toUpperCase() + prompt.slice(1),
    cue: selected.form !== "positive" && patternId !== "be-present" ? "do / does"
      : pattern.cue === "choices" ? pattern.choices!.join(" / ") : material.base,
    answer, acceptedAnswers: [answer], ...localizations[locale], localizations,
    generation: { ...selected, variationId, occurrenceId },
  };
}
