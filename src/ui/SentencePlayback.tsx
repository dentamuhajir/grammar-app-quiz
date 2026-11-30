import { sentenceReading } from "../grammar/sentenceReadings";
import type { Question } from "../grammar/types";
import { useLocale } from "../i18n/LocaleContext";
import { SpokenSentence } from "./SpokenSentence";

export function SentencePlayback({
  text,
  question,
  showReading = true,
}: {
  text: string;
  question?: Question;
  showReading?: boolean;
}) {
  const { t } = useLocale();
  const reading = showReading ? sentenceReading(text, question) : undefined;
  return <>
    <SpokenSentence text={text} highlightWord={question?.reasonClause ? "because" : question?.relativeClause?.pronoun} />
    {showReading && (
      <details key={text} className="sentence-reading-guide">
        <summary>{t({ en: "Pronunciation", id: "Cara baca" })}</summary>
        <p>{reading ?? t({ en: "Pronunciation guide for this sentence is not available yet.", id: "Cara baca kalimat ini belum tersedia." })}</p>
      </details>
    )}
  </>;
}
