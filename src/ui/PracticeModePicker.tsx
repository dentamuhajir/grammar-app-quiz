import { PRACTICE_MODE_LABELS, type SentencePracticeMode } from "../grammar/practiceMode";
import { useId } from "react";
import { useLocale } from "../i18n/LocaleContext";
import type { LocalizedText } from "../i18n";

const MODE_LABELS_I18N: Record<SentencePracticeMode, LocalizedText> = {
  arrange: { en: "Arrange words", id: PRACTICE_MODE_LABELS.arrange },
  context: { en: "Context (hide tense & sentence type)", id: "Konteks · tanpa label tense & jenis" },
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
            ? t({ en: "Hide tense & sentence type", id: "Sembunyikan nama tense & jenis kalimat" })
            : t(MODE_LABELS_I18N[mode])}
        </button>)}
    </div>}
    <small>{value === "context"
      ? t({ en: "Infer the pattern from the situation. Tense and Verbal/Nominal/Passive labels appear after a correct answer or revealing the example. Positive/negative/question instructions stay visible.", id: "Tentukan pola dari situasi. Label tense dan Verbal/Nominal/Passive muncul setelah jawaban benar atau contoh dibuka. Petunjuk positif/negatif/pertanyaan tetap terlihat." })
      : value === "translate"
        ? t({ en: "Guided translation practice for General Practice. Use the provided word cues.", id: "Latihan terjemahan terarah untuk Latihan umum. Gunakan kata panduan yang tersedia." })
        : t({ en: "Build sentences from word cues with tense, sentence type, and form labels.", id: "Susun kalimat dari bahan kata dengan petunjuk tense, jenis, dan bentuk." })}</small>
    <small>{t({ en: "Your applied choice is remembered on this browser.", id: "Pilihan yang diterapkan akan diingat di browser ini." })}</small>
  </fieldset>;
}
