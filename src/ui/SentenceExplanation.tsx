import { sentenceGuide } from "../grammar/explanations";
import type { Question } from "../grammar/types";
import { useLocale } from "../i18n/LocaleContext";

export function SentenceExplanation({
  question,
  solved,
  onExplore,
}: {
  question: Question;
  solved: boolean;
  onExplore: () => void;
}) {
  const { locale, t } = useLocale();
  const guide = sentenceGuide(question, locale);
  return (
    <div className="sentence-sheet-content">
      <div className="sentence-help-block">
        <span className="sheet-section-label">
          {t({ en: "Formula / Sentence Pattern", id: "Rumus / Pola Kalimat" })}
        </span>
        <p className="sentence-formula">{guide.formula}</p>
        <p className="sentence-glossary">
          {t({
            en: "V1 = base form · V2 = past simple · V3 = past participle · V-ing = -ing form",
            id: "V1 = bentuk dasar · V2 = bentuk lampau · V3 = past participle · V-ing = bentuk -ing",
          })}
        </p>
        {!solved &&
          guide.notes.map((note) => (
            <p className="note" key={note}>
              💡 {note}
            </p>
          ))}
      </div>

      {solved && (
        <>
          <section
            className="sentence-explanation"
            aria-label={t({ en: "Answer explanation", id: "Penjelasan jawaban" })}
          >
            <h3>{t({ en: "Why is it formed this way?", id: "Mengapa bentuknya begitu?" })}</h3>
            <ul>
              {guide.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <div className="sentence-table-wrap">
              <table className="sentence-table">
                <thead>
                  <tr>
                    <th scope="col">{t({ en: "Sentence part", id: "Bagian kalimat" })}</th>
                    <th scope="col">{t({ en: "Role", id: "Fungsi" })}</th>
                  </tr>
                </thead>
                <tbody>
                  {guide.parts.map((part, i) => (
                    <tr key={i}>
                      <td lang="en">{part.text}</td>
                      <td>{part.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {guide.notes.map((note) => (
              <p className="note" key={note}>
                💡 {note}
              </p>
            ))}
          </section>

          {!question.focused && <button type="button" className="btn btn-ghost" onClick={onExplore}>
            {t({ en: "Open in Tenses Explorer", id: "Buka di Tenses Explorer" })}
          </button>}
        </>
      )}
    </div>
  );
}
