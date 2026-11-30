import { TENSE_LABELS } from "../grammar/labels";
import { getTenseGuide, signalGloss } from "../grammar/tenseGuides";
import type { Tense } from "../grammar/types";
import { useLocale } from "../i18n/LocaleContext";

export function TenseGuideCard({
  tense,
  activeSignal,
  availableSignals,
  onSelectSignal,
  onSelectContrast,
  compact = false,
}: {
  tense: Tense;
  activeSignal?: string;
  availableSignals?: string[];
  onSelectSignal?: (signal: string) => void;
  onSelectContrast?: (tense: Tense) => void;
  compact?: boolean;
}) {
  const { locale, t } = useLocale();
  const info = getTenseGuide(tense, locale);
  const signalList = availableSignals?.length ? availableSignals : info.signals;

  return (
    <div className={`tense-guide-card ${compact ? "is-compact" : ""}`}>
      <div className="tense-guide-bridge">
        <span className="tense-guide-bridge-label">
          {t({ en: "Core idea", id: "🇮🇩 Padanan Indonesia" })}
        </span>
        <strong>{info.indonesian}</strong>
      </div>
      <p className="tense-guide-summary">{info.summary}</p>

      <div className="tense-guide-section">
        <span className="tense-guide-heading">{t({ en: "Used for", id: "Dipakai untuk" })}</span>
        <ul className="tense-guide-uses">
          {info.uses.map((use) => (
            <li key={use.label}>
              <strong>{use.label}:</strong> <span lang="en">{use.example}</span>
              {use.meaning && (
                <>
                  {" "}
                  <small>({use.meaning})</small>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {signalList.length > 0 && (
        <div className="tense-guide-section">
          <span className="tense-guide-heading">
            {t({ en: "Time signals", id: "Penanda waktu" })}
            {onSelectSignal ? t({ en: " (click to try)", id: " (klik untuk mencoba)" }) : ""}
          </span>
          <div className="tense-guide-signals">
            {signalList.map((sig) => {
              const gloss = signalGloss(sig, locale);
              const isSelected = activeSignal === sig;
              const content = (
                <>
                  <code lang="en">{sig}</code>
                  {gloss.meaning && <span>{gloss.meaning}</span>}
                </>
              );
              return onSelectSignal ? (
                <button
                  key={sig}
                  type="button"
                  className={`tense-signal-chip is-interactive ${isSelected ? "active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectSignal(sig)}
                >
                  {content}
                </button>
              ) : (
                <span key={sig} className={`tense-signal-chip ${isSelected ? "active" : ""}`}>
                  {content}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="tense-guide-pitfalls">
        <span className="tense-guide-heading">
          {t({ en: "⚠ Watch out (common pitfalls)", id: "⚠ Hati-hati (jebakan umum)" })}
        </span>
        <ul>
          {info.pitfalls.map((pitfall) => (
            <li key={pitfall}>{pitfall}</li>
          ))}
        </ul>
      </div>

      <div className="tense-guide-contrast">
        <div className="tense-guide-contrast-header">
          <span className="tense-guide-heading">
            {t({
              en: `Compare with ${TENSE_LABELS[info.contrast.tense]}`,
              id: `Bedanya dengan ${TENSE_LABELS[info.contrast.tense]}`,
            })}
          </span>
          {onSelectContrast && (
            <button
              type="button"
              className="tense-contrast-jump"
              onClick={() => onSelectContrast(info.contrast.tense)}
            >
              {t({
                en: `View ${TENSE_LABELS[info.contrast.tense]} →`,
                id: `Lihat ${TENSE_LABELS[info.contrast.tense]} →`,
              })}
            </button>
          )}
        </div>
        <div className="tense-guide-contrast-pair">
          {info.contrast.pair.map(([sentence, explanation]) => (
            <div key={sentence} className="tense-contrast-item">
              <strong lang="en">{sentence}</strong>
              <span>{explanation}</span>
            </div>
          ))}
        </div>
        <p className="tense-guide-contrast-note">{info.contrast.note}</p>
      </div>
    </div>
  );
}
