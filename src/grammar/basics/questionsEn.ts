import type { Locale } from "../../i18n";
import type { BasicsQuestion } from "./engine";
import type { BasicsQuestionEn } from "./questionsEnTypes";
import { BASICS_QUESTIONS_EN_BATCH_1 } from "./questionsEnBatch1";
import { BASICS_QUESTIONS_EN_BATCH_2 } from "./questionsEnBatch2";
import { BASICS_QUESTIONS_EN_BATCH_3 } from "./questionsEnBatch3";
import { BASICS_QUESTIONS_EN_BATCH_4 } from "./questionsEnBatch4";
import { QUESTION_PATTERN_QUESTIONS_EN } from "./questionPatterns";

export type { BasicsQuestionEn } from "./questionsEnTypes";

export const BASICS_QUESTIONS_EN: Record<string, BasicsQuestionEn> = {
  ...BASICS_QUESTIONS_EN_BATCH_1,
  ...BASICS_QUESTIONS_EN_BATCH_2,
  ...BASICS_QUESTIONS_EN_BATCH_3,
  ...BASICS_QUESTIONS_EN_BATCH_4,
  ...QUESTION_PATTERN_QUESTIONS_EN,
};

export function resolveBasicsQuestion(q: BasicsQuestion, locale: Locale = "id"): BasicsQuestion {
  const feedback = q.localizations?.[locale];
  if (feedback) {
    if (q.rule === feedback.rule && q.hint === feedback.hint && q.explanation === feedback.explanation) return q;
    return { ...q, ...feedback };
  }
  if (locale === "id") return q;
  const en = BASICS_QUESTIONS_EN[q.id];
  if (!en) return q;
  return {
    ...q,
    rule: en.rule,
    hint: en.hint,
    explanation: en.explanation,
    ...(en.prompt !== undefined ? { prompt: en.prompt } : {}),
    ...(en.context !== undefined ? { context: en.context } : {}),
    ...(en.cue !== undefined ? { cue: en.cue } : {}),
    ...(en.answer !== undefined ? { answer: en.answer } : {}),
    ...(en.acceptedAnswers !== undefined ? { acceptedAnswers: en.acceptedAnswers } : {}),
  };
}
