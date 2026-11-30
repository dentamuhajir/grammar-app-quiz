import { PRACTICE_MODE_LABELS, type SentencePracticeMode } from "../grammar/practiceMode";
import { useId } from "react";
import { useLocale } from "../i18n/LocaleContext";
import type { LocalizedText } from "../i18n";

const MODE_LABELS_I18N: Record<SentencePracticeMode, LocalizedText> = {
  arrange: { en: "Arrange words", id: PRACTICE_MODE_LABELS.arrange },
  context: { en: "Context only (no tense name)", id: PRACTICE_MODE_LABELS.context },
  translate: { en: "Translate (ID → EN)", id: PRACTICE_MODE_LABELS.translate },
};

export function PracticeModePicker({value, onChange, compact = false}: {
  value: SentencePracticeMode;
  onChange: (mode: SentencePracticeMode) => void;
  compact?: boolean;
}) {
  const { locale, t } = useLocale();
  const groupName = useId();
  const modes: SentencePracticeMode[] = locale === "en" ? ["arrange", "context"] : ["arrange", "context", "translate"];

  return <fieldset className="sentence-filter-group">
    <legend>{t({ en: "Hints & practice mode", id: "Petunjuk & cara latihan" })}</legend>
    {compact ? <div className="sentence-mode-options">
      {modes.map(mode =>
        <label className="sentence-compact-choice" key={mode}>
          <input type="radio" name={groupName} value={mode} checked={mode === value} onChange={() => onChange(mode)} />
          <span>{t(MODE_LABELS_I18N[mode])}</span>
        </label>)}
    </div> : <div className="tenses-pill-row">
      {modes.map(mode =>
        <button type="button" key={mode} aria-pressed={mode === value}
          className={`tenses-option-pill ${mode === value ? "active" : ""}`} onClick={() => onChange(mode)}>
          {mode === "context"
            ? t({ en: "Hide tense name", id: "Sembunyikan nama tense" })
            : t(MODE_LABELS_I18N[mode])}
        </button>)}
    </div>}
    <small>{value === "context"
      ? t({ en: "A time situation replaces the tense name. Sentence type and form stay visible.", id: "Situasi waktu menggantikan nama tense. Jenis dan bentuk kalimat tetap ditampilkan." })
      : value === "translate"
        ? t({ en: "Guided translation practice for General Practice. Use the provided word cues.", id: "Latihan terjemahan terarah untuk Latihan umum. Gunakan kata panduan yang tersedia." })
        : t({ en: "Build sentences from word cues with tense, sentence type, and form labels.", id: "Susun kalimat dari bahan kata dengan petunjuk tense, jenis, dan bentuk." })}</small>
  </fieldset>;
}
