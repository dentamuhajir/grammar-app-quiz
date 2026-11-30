import type { DiffToken } from "../grammar/check";
import { useLocale } from "../i18n/LocaleContext";

// Show the user's answer and the reference together.
export function DiffView({ diff }: { diff: DiffToken[] }) {
  const { t } = useLocale();
  const userRow = diff.filter(d => d.op !== "missing");
  const correctRow = diff.filter(d => d.op !== "extra");
  return (
    <div className="diff">
      <div className="diff-row">
        <span className="diff-label">{t({ en: "Your answer", id: "Jawabanmu" })}</span>
        <span className="diff-words" lang="en">
          {!userRow.some(d => d.user) && <em className="diff-empty">{t({ en: "(empty)", id: "(kosong)" })}</em>}
          {userRow.map((d, i) => (
            <span key={i} className={`dw dw-${d.op}`}
              aria-label={d.op === "wrong"
                ? t({ en: `${d.user}: check this word`, id: `${d.user}: periksa kata ini` })
                : d.op === "extra"
                  ? t({ en: `${d.user}: check if this word is needed`, id: `${d.user}: periksa apakah kata ini diperlukan` })
                  : undefined}>
              {d.user}
            </span>
          ))}
        </span>
      </div>
      <div className="diff-row">
        <span className="diff-label">{t({ en: "Reference", id: "Acuan" })}</span>
        <span className="diff-words" lang="en">
          {correctRow.map((d, i) => <span key={i} className={`dw ${d.op === "match" ? "dw-match" : "dw-fix"}`}>
            {d.correct}
          </span>)}
        </span>
      </div>
    </div>
  );
}
