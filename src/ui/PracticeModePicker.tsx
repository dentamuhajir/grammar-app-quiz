import { PRACTICE_MODE_LABELS, type SentencePracticeMode } from "../grammar/practiceMode";
import { useId } from "react";

export function PracticeModePicker({value, onChange, compact = false}: {
  value: SentencePracticeMode;
  onChange: (mode: SentencePracticeMode) => void;
  compact?: boolean;
}) {
  const groupName = useId();
  return <fieldset className="sentence-filter-group">
    <legend>Petunjuk &amp; cara latihan</legend>
    {compact ? <div className="sentence-mode-options">
      {(Object.keys(PRACTICE_MODE_LABELS) as SentencePracticeMode[]).map(mode =>
        <label className="sentence-compact-choice" key={mode}>
          <input type="radio" name={groupName} value={mode} checked={mode === value} onChange={() => onChange(mode)} />
          <span>{PRACTICE_MODE_LABELS[mode]}</span>
        </label>)}
    </div> : <div className="tenses-pill-row">
      {(Object.keys(PRACTICE_MODE_LABELS) as SentencePracticeMode[]).map(mode =>
        <button type="button" key={mode} aria-pressed={mode === value}
          className={`tenses-option-pill ${mode === value ? "active" : ""}`} onClick={() => onChange(mode)}>
          {mode === "context" ? "Sembunyikan nama tense" : PRACTICE_MODE_LABELS[mode]}
        </button>)}
    </div>}
    <small>{value === "context" ? "Situasi waktu menggantikan nama tense. Jenis dan bentuk kalimat tetap ditampilkan."
      : value === "translate" ? "Latihan terjemahan terarah untuk Latihan umum. Gunakan kata panduan yang tersedia."
      : "Susun kalimat dari bahan kata dengan petunjuk tense, jenis, dan bentuk."}</small>
  </fieldset>;
}
