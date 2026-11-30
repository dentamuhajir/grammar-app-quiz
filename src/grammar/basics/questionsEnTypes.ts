export interface BasicsQuestionEn {
  rule: string;
  hint: string;
  explanation: string;
  prompt?: string;
  context?: string;
  cue?: string;
  answer?: string;
  acceptedAnswers?: readonly string[];
}
