import type { Question } from "./types";
import type { BasicsQuestion } from "./basics/engine";
import { completedSentence } from "./basics/engine";
import { resolveBasicsQuestion } from "./basics/questionsEn";
import { BASICS_LABELS, FORM_LABELS, MODE_LABELS, TENSE_LABELS } from "./labels";
import { effectiveTense, sentenceGuide } from "./explanations";
import { questionApplicationGuidance, questionPattern, questionPatternLabel, type QuestionPattern } from "./basics/questionPatterns";

export interface ApplyFocus {
  label: string;
  guidance: string;
  reference: string;
  questionPattern?: QuestionPattern;
  questionTagType?: "amI" | "lets" | "imperative" | "negativeAdverb" | "indefinite" | "standard";
}

export function sentenceApplyFocus(q: Question): ApplyFocus {
  const focused = q.focused;
  const label = focused ? (focused.en?.label ?? focused.label)
    : [q.relativeClause ? "Relative clauses" : q.reasonClause ? "Cause and reason clauses" : "",
      TENSE_LABELS[effectiveTense(q)], MODE_LABELS[q.mode]].filter(Boolean).join(" · ");
  const guidance = focused
    ? [focused.pattern, focused.en?.context ?? focused.context, focused.en?.instruction ?? focused.instruction,
      ...focused.rows.map(row => row.detail), focused.en?.explanation ?? focused.explanation].filter(Boolean).join(". ")
    : [FORM_LABELS[q.form], sentenceGuide(q, "en").formula,
      q.relativeClause ? `Practise a non-defining relative clause with ${q.relativeClause.pronoun}.` : "",
      q.reasonClause ? "Connect an event and its reason with because." : ""].filter(Boolean).join(". ");
  return { label: label.slice(0, 240), guidance: guidance.slice(0, 2000), reference: q.answer.slice(0, 1200) };
}

export function topicApplyFocus(source: BasicsQuestion): ApplyFocus {
  const q = resolveBasicsQuestion(source, "en");
  const pattern = questionPattern(q);
  return { label: `${BASICS_LABELS[q.topic]} · ${pattern ? questionPatternLabel(pattern, "en") : q.rule}`.slice(0, 240),
    guidance: [questionApplicationGuidance(q), q.rule, q.context, q.hint, q.explanation].filter(Boolean).join(". ").slice(0, 2000),
    ...(pattern ? { questionPattern: pattern } : {}),
    ...(pattern === "tags" ? { questionTagType: q.id === "ext-tag-am-i" ? "amI" as const : q.id === "ext-tag-lets" ? "lets" as const
      : q.id === "ext-tag-imperative" ? "imperative" as const : q.id === "ext-tag-never" ? "negativeAdverb" as const
      : q.id === "ext-tag-everyone" ? "indefinite" as const : "standard" as const } : {}),
    reference: completedSentence(q).slice(0, 1200) };
}
