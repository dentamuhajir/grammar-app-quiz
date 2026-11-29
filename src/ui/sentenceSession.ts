import type { Question } from "../grammar/types";
import type { BasicsQuestion } from "../grammar/basics/engine";

type SessionQuestion = Question | BasicsQuestion;

export interface SentenceSession {
  completed: number;
  streak: number;
  finishedQuestion: SessionQuestion | null;
}

export const INITIAL_SENTENCE_SESSION: SentenceSession = { completed: 0, streak: 0, finishedQuestion: null };

export function sentenceSessionReducer(session: SentenceSession, event: {
  type: "correct" | "incorrect" | "revealed" | "skipped";
  question: SessionQuestion;
}): SentenceSession {
  if (session.finishedQuestion === event.question) return session;
  if (event.type === "incorrect" || event.type === "skipped") {
    return session.streak ? { ...session, streak: 0 } : session;
  }
  return {
    completed: session.completed + 1,
    streak: event.type === "correct" ? session.streak + 1 : 0,
    finishedQuestion: event.question,
  };
}
