import { useState } from "react";
import { SUBJECTS } from "../grammar/data/subjects";
import { sentenceGuide } from "../grammar/explanations";
import {
  changeExplorerQuestion, EXPLORER_COMPLEMENTS, EXPLORER_VERBS,
  explorerRestriction, explorerTimeOptions, initialExplorerQuestion,
} from "../grammar/explorer";
import { FORM_LABELS, isRarePassive, TENSE_LABELS, TENSE_ORDER, isContinuous, isPerfect } from "../grammar/labels";
import { ASPECT_HINTS, PASSIVE_NOTE, signalGloss, TENSE_GUIDES, VERB_FORM_LEGEND } from "../grammar/tenseGuides";
import { sentenceTranslation } from "../grammar/translation";
import type { Mode, Question, SentenceForm, Tense } from "../grammar/types";
import { SentencePlayback } from "./SentencePlayback";
import { TenseGuideCard } from "./TenseGuideCard";
import { useDesktopLayout } from "./useDesktopLayout";

const TIMES = ["present", "past", "future"] as const;
const ASPECTS = [
  { suffix: "Simple", label: "Simple" },
  { suffix: "Continuous", label: "Continuous" },
  { suffix: "Perfect", label: "Perfect" },
  { suffix: "PerfectContinuous", label: "Perfect Continuous" },
];

export function TensesExplorer({ source, onBack }: { source?: Question; onBack: () => void }) {
  const desktop = useDesktopLayout();
  const [question, setQuestion] = useState(() => initialExplorerQuestion(source));
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const guide = sentenceGuide(question);
  const tenseInfo = TENSE_GUIDES[question.tense];
  const translation = sentenceTranslation(question);
  const timeOptions = explorerTimeOptions(question);
  const time = TIMES.find(value => question.tense.startsWith(value))!;
  const aspect = question.tense.slice(time.length);
  const anchor = time === "past" ? 170 : time === "present" ? 330 : 490;
  const verb = question.verb;
  const verbs = EXPLORER_VERBS.some(item => item.base === verb?.base)
    ? EXPLORER_VERBS : [...EXPLORER_VERBS, verb!];
  const complements = EXPLORER_COMPLEMENTS.some(item => item.text === question.complement?.text)
    ? EXPLORER_COMPLEMENTS : [...EXPLORER_COMPLEMENTS, ...(question.complement ? [question.complement] : [])];
  const subjects = SUBJECTS.some(item => item.text === question.subject.text)
    ? SUBJECTS : [...SUBJECTS, question.subject];
  const activeVerbForm = question.mode === "passive" ? "V3"
    : isContinuous(question.tense) ? "V-ing"
    : isPerfect(question.tense) ? "V3"
    : question.form === "positive" && question.tense === "pastSimple" ? "V2"
    : question.form === "positive" && question.tense === "presentSimple"
      && question.subject.person === 3 && question.subject.number === "singular" ? "s/es" : "V1";
  const activePair = question.mode === "passive"
    ? changeExplorerQuestion(question, { mode: "verbal", timeSignal: question.timeSignal }).answer
    : undefined;

  function update(patch: Partial<Question>) {
    setQuestion(current => changeExplorerQuestion(current, patch));
    setCopied(false);
    setCopyFailed(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(question.answer);
      setCopied(true);
    } catch {
      setCopyFailed(true);
    }
  }

  const timelineVisual = <>
    <svg viewBox="0 0 600 140" className="tenses-timeline-svg" role="img" aria-label="Garis waktu konseptual">
      <line x1="35" y1="70" x2="565" y2="70" stroke="var(--timeline-line)" strokeWidth="3" />
      <path d="M565 70 l-10 -6 v12 z" fill="var(--timeline-line)" />
      {question.tense === "presentSimple" && [-76, -38, 0, 38, 76].map(offset => (
        <circle key={offset} cx={anchor + offset} cy="70" r="8" fill="var(--timeline-activity)" />
      ))}
      {(question.tense === "pastSimple" || question.tense === "futureSimple") && (
        <circle cx={anchor} cy="70" r="11" fill="var(--timeline-activity)" />
      )}
      {aspect === "Continuous" && (
        <rect x={anchor - 55} y="55" width="110" height="30" rx="6" fill="var(--timeline-activity)" />
      )}
      {aspect === "Perfect" && <>
        <circle cx={anchor - 92} cy="70" r="10" fill="var(--timeline-activity)" />
        <line x1={anchor - 78} y1="70" x2={anchor - 12} y2="70" stroke="var(--timeline-activity)" strokeWidth="4" />
        <path d={`M${anchor - 6} 70 l-9 -5 v10 z`} fill="var(--timeline-activity)" />
      </>}
      {aspect === "PerfectContinuous" && (
        <rect x={anchor - 128} y="55" width="134" height="30" rx="6" fill="var(--timeline-activity)" />
      )}
      <line x1={anchor}
        x2={anchor}
        y1="30" y2="95" stroke="var(--timeline-anchor)" strokeWidth="3" strokeDasharray="5 4" />
      <text x="80" y="120">Past</text><text x="275" y="120">Present</text><text x="465" y="120">Future</text>
    </svg>
    <p className="tenses-timeline-note">
      <strong>{TENSE_LABELS[question.tense]}:</strong> {tenseInfo.timeline}{" "}
      {question.form === "negative" ? "Pada kalimat negatif, kejadian atau keadaan ini disangkal."
        : question.form.endsWith("Question") ? "Pada kalimat tanya, kejadian atau keadaan ini sedang ditanyakan."
        : "Garis putus-putus menandai waktu patokan."}
    </p>
  </>;

  const comparisonList = <div className="tenses-comparison-list">
    {TENSE_ORDER.map(tense => {
      const restriction = explorerRestriction(question, tense);
      const rareRow = question.mode === "passive" && isRarePassive(tense);
      return <button key={tense} type="button" disabled={Boolean(restriction)}
        className={`tenses-comparison-row ${question.tense === tense ? "selected" : ""}`}
        onClick={() => update({tense})}>
        <span className="tenses-comp-badge">
          {TENSE_LABELS[tense]}
          {rareRow && <span className="tenses-comp-rare"> · ⚠ jarang</span>}
        </span>
        <span className="tenses-comp-sentence">{restriction ?? changeExplorerQuestion(question, {tense}).answer}</span>
      </button>;
    })}
  </div>;

  return <main className="card explorer-page" aria-label="Tenses Explorer">
    <div className="tenses-sentence-header explorer-page-header">
      <h2>Tenses Explorer</h2>
      {(!desktop || source) && <button type="button" className="btn btn-ghost explorer-back-btn" onClick={onBack}>
        {source ? "Kembali ke soal" : "Kembali"}
      </button>}
    </div>
    {source && source.tense !== initialExplorerQuestion(source).tense && <p className="note">
      Soal asal berlabel {TENSE_LABELS[source.tense]}. Explorer membuka pola yang digunakan kalimatnya,
      yaitu {TENSE_LABELS[initialExplorerQuestion(source).tense]}.
    </p>}
    <div className="tenses-explorer">
      <aside className="tenses-explorer-column tenses-explorer-sidebar" aria-label="Kontrol builder">
        {desktop && <div className="tenses-column-header">
          <h3>Kontrol Builder</h3>
          {source && <button type="button" className="sentence-settings-reset" onClick={onBack}>← Kembali ke soal</button>}
        </div>}
        <div className="tenses-explorer-controls">
          <div className="tenses-control-block">
            <span className="tenses-control-label">Jenis kalimat</span>
            <div className="tenses-pill-row" role="group" aria-label="Jenis kalimat">
              {(["verbal", "nominal", "passive"] as Mode[]).map(mode =>
                <button type="button" key={mode} className={`tenses-option-pill ${question.mode === mode ? "active" : ""}`}
                  aria-pressed={question.mode === mode} onClick={() => update({mode})}>
                  {mode === "verbal" ? "Verbal" : mode === "nominal" ? "Nominal" : "Passive"}
                </button>)}
            </div>
          </div>
          <div className="tenses-control-split">
            <label className="tenses-control-group">
              <span className="tenses-control-label">{question.mode === "passive" ? "Pelaku (by …)" : "Subjek"}</span>
              <select value={question.subject.text}
                onChange={event => update({subject: subjects.find(subject => subject.text === event.target.value)!})}>
                {subjects.map(subject => <option key={subject.text} value={subject.text}>{subject.text}</option>)}
              </select>
            </label>
            {question.mode === "nominal" ? <label className="tenses-control-group">
              <span className="tenses-control-label">Pelengkap</span>
              <select value={question.complement?.text} onChange={event => update({
                complement: complements.find(comp => comp.text === event.target.value)!,
              })}>
                {complements.map(comp => <option key={comp.text} value={comp.text}
                  disabled={question.subject.entity === "thing" && comp.kind === "noun"}>{comp.text}</option>)}
              </select>
            </label> : <label className="tenses-control-group">
              <span className="tenses-control-label">Kata kerja</span>
              <select value={verb?.base} onChange={event => {
                const selected = verbs.find(item => item.base === event.target.value)!;
                update({verb: question.subject.entity === "thing" && selected.base === "work"
                  ? {...selected, object: "well"} : selected});
              }}>
                {verbs.map(item => <option key={item.base} value={item.base}
                  disabled={question.mode === "passive" && (!item.transitive || item.oddPassive)
                    || question.mode === "verbal" && question.subject.entity === "thing" && item.base !== "work" && item.base !== verb?.base}>
                  {item.base} — {item.past} — {item.participle}
                </option>)}
              </select>
            </label>}
          </div>
          {timeOptions.length > 0 && <label className="tenses-control-group">
            <span className="tenses-control-label">Penanda waktu</span>
            <select value={question.timeSignal ?? ""}
              onChange={event => update({ timeSignal: event.target.value || undefined })}>
              {timeOptions.map(sig => {
                const gloss = signalGloss(sig);
                return <option key={sig} value={sig}>
                  {sig}{gloss.meaning ? ` — ${gloss.meaning}` : ""}
                </option>;
              })}
            </select>
          </label>}
          <div className="tenses-control-block">
            <span className="tenses-control-label">Waktu</span>
            <div className="tenses-pill-row" role="group" aria-label="Waktu">
              {TIMES.map(value => {
                let tense = (value + aspect) as Tense;
                if (explorerRestriction(question, tense)) tense = (value + "Simple") as Tense;
                return <button key={value} type="button" className={`tenses-option-pill ${time === value ? "active" : ""}`}
                  aria-pressed={time === value} onClick={() => update({tense})}>
                  {value === "present" ? "Present" : value === "past" ? "Past" : "Future"}
                </button>;
              })}
            </div>
          </div>
          <div className="tenses-control-block">
            <span className="tenses-control-label">Pola waktu (Aspek)</span>
            <div className="tenses-pill-row" role="group" aria-label="Aspek">
              {ASPECTS.map(item => {
                const tense = (time + item.suffix) as Tense;
                const restriction = explorerRestriction(question, tense);
                return <button type="button" key={item.suffix} title={restriction ?? ASPECT_HINTS[item.suffix]}
                  disabled={Boolean(restriction)}
                  className={`tenses-option-pill ${aspect === item.suffix ? "active" : ""}`}
                  aria-pressed={aspect === item.suffix} onClick={() => update({tense})}>{item.label}</button>;
              })}
            </div>
            <small className="tenses-aspect-hint">{ASPECT_HINTS[aspect]}</small>
          </div>
          {question.mode === "nominal" && <p className="tenses-explorer-intro">
            Simple dan Perfect untuk keadaan, identitas, atau tempat. Continuous tersedia dengan
            pelengkap perilaku seperti careful untuk menunjukkan sikap sementara.
            Bentuk Future Continuous dan Perfect Continuous dengan be memerlukan konteks khusus dan dibatasi di halaman ini.
          </p>}
          {question.mode === "passive" && <p className="tenses-explorer-intro">{PASSIVE_NOTE}</p>}
          <div className="tenses-control-block">
            <span className="tenses-control-label">Bentuk kalimat</span>
            <div className="tenses-pill-row" role="group" aria-label="Bentuk kalimat">
              {(["positive", "negative", "yesNoQuestion", "whQuestion"] as SentenceForm[]).map(form =>
                <button type="button" key={form} aria-pressed={question.form === form}
                  className={`tenses-option-pill ${question.form === form ? "active" : ""}`}
                  onClick={() => update({form})}>{FORM_LABELS[form]}</button>)}
            </div>
          </div>
        </div>
      </aside>

      <div className="tenses-explorer-column tenses-explorer-workbench">
        {desktop && <div className="tenses-column-header">
          <h3>Kalimat &amp; Pola Aktif</h3>
        </div>}
        <section className="tenses-sentence-card" aria-label="Hasil kalimat" aria-live="polite">
          <div className="tenses-sentence-header">
            <div className="tags">
              <span className="tag tag-tense">{TENSE_LABELS[question.tense]}</span>
              {question.mode === "passive" && <span className="tag tag-mode">Passive Voice</span>}
              {question.rare && <span className="tag tag-rare">⚠ jarang digunakan</span>}
            </div>
            <button type="button" className="tenses-copy-btn" onClick={copy}>
              {copied ? "✓ Tersalin" : "Salin kalimat"}
            </button>
          </div>
          <SentencePlayback text={question.answer} question={question} />
          {translation && <p className="tenses-translation" lang="id">🇮🇩 {translation.text}</p>}
          {activePair && <div className="tenses-passive-pair">
            <span>Kalimat aktif sepadan:</span> <strong lang="en">{activePair}</strong>
          </div>}
          {copyFailed && <p className="hint">Pilih teks kalimat untuk menyalinnya secara manual.</p>}
          {question.mode !== "nominal" && verb && <div className="tenses-verb-block">
            <div className="tenses-pill-row" aria-label="Bentuk kata kerja">
              {[["V1", verb.base], ["V2", verb.past], ["V3", verb.participle], ["V-ing", verb.ing], ["s/es", verb.thirdSingular]].map(([label, value]) =>
                <span key={label} className={`explorer-verb-form ${label === activeVerbForm ? "active" : ""}`}>
                  {label} <strong>{value}</strong>
                </span>)}
            </div>
            <small className="tenses-verb-legend">{VERB_FORM_LEGEND}</small>
          </div>}
          <div className="tenses-info-box"><strong>Pola grammar</strong><p>{guide.formula}</p></div>
          {question.mode === "nominal" && isContinuous(question.tense) && <p className="tenses-reason-sub">
            Being careful berarti sedang bersikap hati-hati pada saat itu. Pilihan ini menggambarkan perilaku sementara.
          </p>}
          {question.form === "whQuestion" && <p className="tenses-reason-sub">
            {question.whWord} {question.whWord === "What" ? "menanyakan objek atau identitas."
              : question.whWord === "Where" ? "menanyakan tempat." : question.whWord === "Why" ? "menanyakan alasan." : "mengikuti informasi yang ditanyakan pada soal asal."}
          </p>}
          <details className="tenses-details-disclosure">
            <summary>Bedah kalimat &amp; penjelasan per kata</summary>
            {guide.reasons.map(reason => <p key={reason}>{reason}</p>)}
            {guide.notes.map(note => <p key={note} className="note">{note}</p>)}
            <table className="explorer-parts"><thead><tr><th>Bagian kalimat</th><th>Fungsi</th></tr></thead>
              <tbody>{guide.parts.map((part, index) => <tr key={index}><td>{part.text}</td><td>{part.role}</td></tr>)}</tbody>
            </table>
          </details>
        </section>

        {desktop ? (
          <section className="tenses-timeline-card" aria-label="Garis waktu">
            <strong className="tenses-card-section-title">Garis waktu (Past – Present – Future)</strong>
            {timelineVisual}
          </section>
        ) : (
          <details className="tenses-timeline-card">
            <summary>Garis waktu</summary>
            {timelineVisual}
          </details>
        )}

        <details className="tenses-guide-disclosure" open={desktop}>
          <summary>Panduan lengkap {TENSE_LABELS[question.tense]} (padanan Indonesia, fungsi &amp; jebakan)</summary>
          <TenseGuideCard
            tense={question.tense}
            activeSignal={question.timeSignal}
            availableSignals={timeOptions}
            onSelectSignal={sig => update({ timeSignal: sig })}
            onSelectContrast={contrastTense => {
              if (!explorerRestriction(question, contrastTense)) update({ tense: contrastTense });
            }}
          />
        </details>
      </div>

      {desktop ? (
        <aside className="tenses-explorer-column tenses-explorer-comparison" aria-label="Bandingkan tenses">
          <div className="tenses-column-header">
            <h3>Perbandingan Antar-Tense</h3>
          </div>
          <div className="tenses-comparison-card">
            {comparisonList}
          </div>
        </aside>
      ) : (
        <details className="tenses-comparison-card">
          <summary>Bandingkan tenses</summary>
          {comparisonList}
        </details>
      )}
    </div>
  </main>;
}
