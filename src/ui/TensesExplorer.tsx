import { useEffect, useState, type MouseEvent } from "react";
import { SUBJECTS } from "../grammar/data/subjects";
import { sentenceGuide } from "../grammar/explanations";
import {
  changeExplorerQuestion, EXPLORER_COMPLEMENTS, EXPLORER_VERBS,
  explorerRestriction, explorerTimeOptions, initialExplorerQuestion,
} from "../grammar/explorer";
import { FORM_LABELS, isRarePassive, TENSE_LABELS, TENSE_ORDER, isContinuous, isPerfect } from "../grammar/labels";
import {
  getAspectHint,
  getPassiveNote,
  getTenseGuide,
  getVerbFormLegend,
  signalGloss,
} from "../grammar/tenseGuides";
import { sentenceTranslation } from "../grammar/translation";
import type { Mode, Question, SentenceForm, Tense } from "../grammar/types";
import { SentencePlayback } from "./SentencePlayback";
import { TenseGuideCard } from "./TenseGuideCard";
import { BottomSheet } from "./BottomSheet";
import { useDesktopLayout } from "./useDesktopLayout";
import { useLocale } from "../i18n/LocaleContext";
import { buildAppHref, getAppBase } from "../routing";

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

const TIMES = ["present", "past", "future"] as const;
const ASPECTS = [
  { suffix: "Simple", label: "Simple" },
  { suffix: "Continuous", label: "Continuous" },
  { suffix: "Perfect", label: "Perfect" },
  { suffix: "PerfectContinuous", label: "Perfect Continuous" },
];

export function TensesExplorer({
  source,
  routeTense,
  onTenseChange,
  defaultControlsOpen = false,
}: {
  source?: Question;
  routeTense?: Tense;
  onTenseChange?: (tense: Tense) => void;
  onBack?: () => void;
  defaultControlsOpen?: boolean;
}) {
  const desktop = useDesktopLayout();
  const { locale, t } = useLocale();
  const [mobileTab, setMobileTab] = useState<"sentence" | "guide" | "compare">("sentence");
  const [controlsOpen, setControlsOpen] = useState(defaultControlsOpen);
  useEffect(() => { if (desktop) setControlsOpen(false); }, [desktop]);
  const [question, setQuestion] = useState(() => {
    const base = initialExplorerQuestion(source);
    return !source && routeTense && base.tense !== routeTense
      ? changeExplorerQuestion(base, { tense: routeTense })
      : base;
  });
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!routeTense) return;
    setQuestion((current) =>
      current.tense === routeTense ? current : changeExplorerQuestion(current, { tense: routeTense }),
    );
  }, [routeTense]);
  const guide = sentenceGuide(question, locale);
  const tenseInfo = getTenseGuide(question.tense, locale);
  const translation = locale === "id" ? sentenceTranslation(question) : undefined;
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
    const next = changeExplorerQuestion(question, patch);
    setQuestion(next);
    if (next.tense !== question.tense || patch.tense) {
      onTenseChange?.(next.tense);
    }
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
    <svg viewBox="0 0 600 140" className="tenses-timeline-svg" role="img" aria-label={t({ en: "Conceptual timeline", id: "Garis waktu konseptual" })}>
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
      {question.form === "negative"
        ? t({ en: "In negative sentences, this event or state is denied.", id: "Pada kalimat negatif, kejadian atau keadaan ini disangkal." })
        : question.form.endsWith("Question")
          ? t({ en: "In questions, this event or state is being asked about.", id: "Pada kalimat tanya, kejadian atau keadaan ini sedang ditanyakan." })
          : t({ en: "The dashed line marks the reference time.", id: "Garis putus-putus menandai waktu patokan." })}
    </p>
  </>;

  const comparisonList = <div className="tenses-comparison-list">
    {TENSE_ORDER.map(tense => {
      const restriction = explorerRestriction(question, tense, locale);
      const rareRow = question.mode === "passive" && isRarePassive(tense);
      const rowContent = <>
        <span className="tenses-comp-badge">
          {TENSE_LABELS[tense]}
          {rareRow && <span className="tenses-comp-rare">{t({ en: " · ⚠ rare", id: " · ⚠ jarang" })}</span>}
        </span>
        <span className="tenses-comp-sentence">{restriction ?? changeExplorerQuestion(question, {tense}).answer}</span>
      </>;
      if (restriction) {
        return <button key={tense} type="button" disabled
          className={`tenses-comparison-row ${question.tense === tense ? "selected" : ""}`}>
          {rowContent}
        </button>;
      }
      return <a key={tense}
        href={buildAppHref(locale, "explorer", getAppBase(), tense)}
        aria-current={question.tense === tense ? "page" : undefined}
        className={`tenses-comparison-row ${question.tense === tense ? "selected" : ""}`}
        onClick={(event) => {
          if (!isPlainLeftClick(event)) return;
          event.preventDefault();
          update({ tense });
        }}>
        {rowContent}
      </a>;
    })}
  </div>;

  const controlsPanel = (
    <aside className="tenses-explorer-column tenses-explorer-sidebar" aria-label={t({ en: "Builder controls", id: "Kontrol builder" })}>
      {desktop && <div className="tenses-column-header">
        <h3>{t({ en: "Builder Controls", id: "Kontrol Builder" })}</h3>
      </div>}
      <div className="tenses-explorer-controls">
          <div className="tenses-control-block">
            <span className="tenses-control-label">{t({ en: "Sentence type", id: "Jenis kalimat" })}</span>
            <div className="tenses-pill-row" role="group" aria-label={t({ en: "Sentence type", id: "Jenis kalimat" })}>
              {(["verbal", "nominal", "passive"] as Mode[]).map(mode =>
                <button type="button" key={mode} className={`tenses-option-pill ${question.mode === mode ? "active" : ""}`}
                  aria-pressed={question.mode === mode} onClick={() => update({mode})}>
                  {mode === "verbal" ? "Verbal" : mode === "nominal" ? "Nominal" : "Passive"}
                </button>)}
            </div>
          </div>
          <div className="tenses-control-split">
            <label className="tenses-control-group">
              <span className="tenses-control-label">
                {question.mode === "passive"
                  ? t({ en: "Agent (by …)", id: "Pelaku (by …)" })
                  : t({ en: "Subject", id: "Subjek" })}
              </span>
              <select value={question.subject.text}
                onChange={event => update({subject: subjects.find(subject => subject.text === event.target.value)!})}>
                {subjects.map(subject => <option key={subject.text} value={subject.text}>{subject.text}</option>)}
              </select>
            </label>
            {question.mode === "nominal" ? <label className="tenses-control-group">
              <span className="tenses-control-label">{t({ en: "Complement", id: "Pelengkap" })}</span>
              <select value={question.complement?.text} onChange={event => update({
                complement: complements.find(comp => comp.text === event.target.value)!,
              })}>
                {complements.map(comp => <option key={comp.text} value={comp.text}
                  disabled={question.subject.entity === "thing" && comp.kind === "noun"}>{comp.text}</option>)}
              </select>
            </label> : <label className="tenses-control-group">
              <span className="tenses-control-label">{t({ en: "Verb", id: "Kata kerja" })}</span>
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
            <span className="tenses-control-label">{t({ en: "Time signal", id: "Penanda waktu" })}</span>
            <select value={question.timeSignal ?? ""}
              onChange={event => update({ timeSignal: event.target.value || undefined })}>
              {timeOptions.map(sig => {
                const gloss = signalGloss(sig, locale);
                return <option key={sig} value={sig}>
                  {sig}{gloss.meaning ? ` — ${gloss.meaning}` : ""}
                </option>;
              })}
            </select>
          </label>}
          <div className="tenses-control-block">
            <span className="tenses-control-label">{t({ en: "Time", id: "Waktu" })}</span>
            <div className="tenses-pill-row" role="group" aria-label={t({ en: "Time", id: "Waktu" })}>
              {TIMES.map(value => {
                let tense = (value + aspect) as Tense;
                if (explorerRestriction(question, tense, locale)) tense = (value + "Simple") as Tense;
                return <button key={value} type="button" className={`tenses-option-pill ${time === value ? "active" : ""}`}
                  aria-pressed={time === value} onClick={() => update({tense})}>
                  {value === "present" ? "Present" : value === "past" ? "Past" : "Future"}
                </button>;
              })}
            </div>
          </div>
          <div className="tenses-control-block">
            <span className="tenses-control-label">{t({ en: "Aspect", id: "Pola waktu (Aspek)" })}</span>
            <div className="tenses-pill-row" role="group" aria-label={t({ en: "Aspect", id: "Aspek" })}>
              {ASPECTS.map(item => {
                const tense = (time + item.suffix) as Tense;
                const restriction = explorerRestriction(question, tense, locale);
                return <button type="button" key={item.suffix} title={restriction ?? getAspectHint(item.suffix, locale)}
                  disabled={Boolean(restriction)}
                  className={`tenses-option-pill ${aspect === item.suffix ? "active" : ""}`}
                  aria-pressed={aspect === item.suffix} onClick={() => update({tense})}>{item.label}</button>;
              })}
            </div>
            <small className="tenses-aspect-hint">{getAspectHint(aspect, locale)}</small>
          </div>
          {question.mode === "nominal" && <p className="tenses-explorer-intro">
            {t({
              en: "Use Simple and Perfect for states, identities, or places. Continuous works with behavioral adjectives like careful to show temporary behavior. Future Continuous and Perfect Continuous with be require special context and are restricted here.",
              id: "Simple dan Perfect untuk keadaan, identitas, atau tempat. Continuous tersedia dengan pelengkap perilaku seperti careful untuk menunjukkan sikap sementara. Bentuk Future Continuous dan Perfect Continuous dengan be memerlukan konteks khusus dan dibatasi di halaman ini.",
            })}
          </p>}
          {question.mode === "passive" && <p className="tenses-explorer-intro">{getPassiveNote(locale)}</p>}
          <div className="tenses-control-block">
            <span className="tenses-control-label">{t({ en: "Sentence form", id: "Bentuk kalimat" })}</span>
            <div className="tenses-pill-row" role="group" aria-label={t({ en: "Sentence form", id: "Bentuk kalimat" })}>
              {(["positive", "negative", "yesNoQuestion", "whQuestion"] as SentenceForm[]).map(form =>
                <button type="button" key={form} aria-pressed={question.form === form}
                  className={`tenses-option-pill ${question.form === form ? "active" : ""}`}
                  onClick={() => update({form})}>{FORM_LABELS[form]}</button>)}
            </div>
          </div>
        </div>
    </aside>
  );

  const sentenceCard = (
    <section className="tenses-sentence-card" aria-label={t({ en: "Generated sentence", id: "Hasil kalimat" })} aria-live="polite">
          <div className="tenses-sentence-header">
            <div className="tags">
              <span className="tag tag-tense">{TENSE_LABELS[question.tense]}</span>
              {question.mode === "passive" && <span className="tag tag-mode">Passive Voice</span>}
              {question.rare && <span className="tag tag-rare">{t({ en: "⚠ rarely used", id: "⚠ jarang digunakan" })}</span>}
            </div>
            <button type="button" className="tenses-copy-btn" onClick={copy}>
              {copied ? t({ en: "✓ Copied", id: "✓ Tersalin" }) : t({ en: "Copy sentence", id: "Salin kalimat" })}
            </button>
          </div>
          <SentencePlayback text={question.answer} question={question} showReading={false} />
          {translation && <p className="tenses-translation" lang="id">🇮🇩 {translation.text}</p>}
          {activePair && <div className="tenses-passive-pair">
            <span>{t({ en: "Active voice equivalent:", id: "Kalimat aktif sepadan:" })}</span> <strong lang="en">{activePair}</strong>
          </div>}
          {copyFailed && <p className="hint">{t({ en: "Select the sentence text to copy it manually.", id: "Pilih teks kalimat untuk menyalinnya secara manual." })}</p>}
          {question.mode !== "nominal" && verb && <div className="tenses-verb-block">
            <div className="tenses-pill-row" aria-label={t({ en: "Verb forms", id: "Bentuk kata kerja" })}>
              {[["V1", verb.base], ["V2", verb.past], ["V3", verb.participle], ["V-ing", verb.ing], ["s/es", verb.thirdSingular]].map(([label, value]) =>
                <span key={label} className={`explorer-verb-form ${label === activeVerbForm ? "active" : ""}`}>
                  {label} <strong>{value}</strong>
                </span>)}
            </div>
            <small className="tenses-verb-legend">{getVerbFormLegend(locale)}</small>
          </div>}
          <div className="tenses-info-box"><strong>{t({ en: "Grammar pattern", id: "Pola grammar" })}</strong><p>{guide.formula}</p></div>
          {question.mode === "nominal" && isContinuous(question.tense) && <p className="tenses-reason-sub">
            {t({
              en: "Being careful means acting carefully right at that moment. This choice describes temporary behavior.",
              id: "Being careful berarti sedang bersikap hati-hati pada saat itu. Pilihan ini menggambarkan perilaku sementara.",
            })}
          </p>}
          {question.form === "whQuestion" && <p className="tenses-reason-sub">
            {question.whWord}{" "}
            {question.whWord === "What"
              ? t({ en: "asks about an object or identity.", id: "menanyakan objek atau identitas." })
              : question.whWord === "Where"
                ? t({ en: "asks about a place.", id: "menanyakan tempat." })
                : question.whWord === "Why"
                  ? t({ en: "asks about a reason.", id: "menanyakan alasan." })
                  : t({ en: "matches the information asked in the original exercise.", id: "mengikuti informasi yang ditanyakan pada soal asal." })}
          </p>}
          <details className="tenses-details-disclosure">
            <summary>{t({ en: "Sentence breakdown & word-by-word notes", id: "Bedah kalimat & penjelasan per kata" })}</summary>
            {guide.reasons.map(reason => <p key={reason}>{reason}</p>)}
            {guide.notes.map(note => <p key={note} className="note">{note}</p>)}
            <table className="explorer-parts"><thead><tr><th>{t({ en: "Sentence part", id: "Bagian kalimat" })}</th><th>{t({ en: "Role", id: "Fungsi" })}</th></tr></thead>
              <tbody>{guide.parts.map((part, index) => <tr key={index}><td>{part.text}</td><td>{part.role}</td></tr>)}</tbody>
            </table>
          </details>
        </section>
  );

  const timelineSection = (
    <section className="tenses-timeline-card" aria-label={t({ en: "Timeline", id: "Garis waktu" })}>
      <strong className="tenses-card-section-title">{t({ en: "Timeline (Past – Present – Future)", id: "Garis waktu (Past – Present – Future)" })}</strong>
      {timelineVisual}
    </section>
  );

  const guideCard = (
    <TenseGuideCard
      tense={question.tense}
      activeSignal={question.timeSignal}
      availableSignals={timeOptions}
      onSelectSignal={sig => update({ timeSignal: sig })}
      onSelectContrast={contrastTense => {
        if (!explorerRestriction(question, contrastTense, locale)) update({ tense: contrastTense });
      }}
    />
  );

  const mobileTabs: Array<{ id: "sentence" | "guide" | "compare"; label: string }> = [
    { id: "sentence", label: t({ en: "Sentence", id: "Kalimat" }) },
    { id: "guide", label: t({ en: "Guide", id: "Panduan" }) },
    { id: "compare", label: t({ en: "All 12", id: "12 Tense" }) },
  ];

  const modeLabel = question.mode === "verbal" ? "Verbal" : question.mode === "nominal" ? "Nominal" : "Passive";
  const formLabel = FORM_LABELS[question.form].replace(/\s*\(.*\)/, "");
  const activeSummary = `${TENSE_LABELS[question.tense]} · ${modeLabel} · ${formLabel}`;

  return <main className="card explorer-page" aria-label="Tenses">
    {!desktop && (
      <button
        type="button"
        className="filter-pill-bar explorer-filter-bar"
        aria-haspopup="dialog"
        aria-expanded={controlsOpen}
        onClick={() => setControlsOpen(true)}
      >
        <span className="filter-toggle-text">
          <span className="filter-toggle-label">Tenses</span>
          <span className="filter-toggle-summary">{activeSummary}</span>
        </span>
        <span className="filter-pill-action">{t({ en: "⚙ Edit", id: "⚙ Ubah" })}</span>
      </button>
    )}
    {source && source.tense !== initialExplorerQuestion(source).tense && <p className="note">
      {t({
        en: `The source item is labeled ${TENSE_LABELS[source.tense]}. Showing the pattern actually used by the sentence: ${TENSE_LABELS[initialExplorerQuestion(source).tense]}.`,
        id: `Soal asal berlabel ${TENSE_LABELS[source.tense]}. Menampilkan pola yang digunakan kalimatnya, yaitu ${TENSE_LABELS[initialExplorerQuestion(source).tense]}.`,
      })}
    </p>}

    {!desktop && (
      <div className="explorer-mobile-tabs" role="tablist" aria-label={t({ en: "Tenses sections", id: "Bagian Tenses" })}>
        {mobileTabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mobileTab === tab.id}
            className={`explorer-mobile-tab ${mobileTab === tab.id ? "active" : ""}`}
            onClick={() => setMobileTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    )}

    {desktop ? (
      <div className="tenses-explorer">
        {controlsPanel}
        <div className="tenses-explorer-column tenses-explorer-workbench">
          <div className="tenses-column-header">
            <h1>{TENSE_LABELS[question.tense]}</h1>
          </div>
          {sentenceCard}
          {timelineSection}
          <details className="tenses-guide-disclosure" open>
            <summary>
              {t({
                en: `Complete ${TENSE_LABELS[question.tense]} guide (uses, signals & pitfalls)`,
                id: `Panduan lengkap ${TENSE_LABELS[question.tense]} (padanan Indonesia, fungsi & jebakan)`,
              })}
            </summary>
            {guideCard}
          </details>
        </div>
        <aside className="tenses-explorer-column tenses-explorer-comparison" aria-label={t({ en: "Compare tenses", id: "Bandingkan tenses" })}>
          <div className="tenses-column-header">
            <h3>{t({ en: "Tense Comparison", id: "Perbandingan Antar-Tense" })}</h3>
          </div>
          <div className="tenses-comparison-card">
            {comparisonList}
          </div>
        </aside>
      </div>
    ) : (
      <div className="tenses-explorer tenses-explorer-mobile">
        <div className="tenses-explorer-mobile-panel" role="tabpanel" hidden={mobileTab !== "sentence"}>
          {sentenceCard}
        </div>
        <div className="tenses-explorer-mobile-panel" role="tabpanel" hidden={mobileTab !== "guide"}>
          {timelineSection}
          <div className="tenses-guide-card-wrap">{guideCard}</div>
        </div>
        <div className="tenses-explorer-mobile-panel" role="tabpanel" hidden={mobileTab !== "compare"}>
          <div className="tenses-comparison-card">
            {comparisonList}
          </div>
        </div>
      </div>
    )}

    <BottomSheet
      open={!desktop && controlsOpen}
      onClose={() => setControlsOpen(false)}
      swipeToClose={false}
      panelClassName="sheet-panel-fullscreen"
      title={t({ en: "Customize sentence", id: "Atur kalimat" })}
      footer={
        <button type="button" className="btn btn-primary" onClick={() => setControlsOpen(false)}>
          {t({ en: "Done", id: "Selesai" })}
        </button>
      }
    >
      <div className="explorer-controls-sheet">
        <div className="explorer-live-preview" aria-live="polite">
          <span className="explorer-live-preview-badge">{TENSE_LABELS[question.tense]}</span>
          <strong lang="en">{question.answer}</strong>
        </div>
        {controlsPanel}
      </div>
    </BottomSheet>
  </main>;
}
