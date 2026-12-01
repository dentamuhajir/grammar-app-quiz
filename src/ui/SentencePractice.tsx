import { useCallback, useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import { checkAnswer, type CheckResult } from "../grammar/check";
import {
  displayCap,
  createQuestionCycle,
  quizCombinations,
  type MultiQuizFilter,
} from "../grammar/generator";
import {
  FORM_LABELS,
  MODE_LABELS,
  TENSE_LABELS,
  TENSE_ORDER,
} from "../grammar/labels";
import { implicitContextCue, sentenceGuide } from "../grammar/explanations";
import type { ClauseCues, Question } from "../grammar/types";
import { SentenceFilters } from "./SentenceFilters";
import { SentenceSidebar } from "./SentenceSidebar";
import { timePrepositionPatternLabel } from "../grammar/timePrepositionSentences";
import { SentenceExplanation } from "./SentenceExplanation";
import { BottomSheet } from "./BottomSheet";
import { useSwipeCard } from "./useSwipeCard";
import { Confetti } from "../ui/Confetti";
import { DiffView } from "../ui/DiffView";
import { BookIcon, SuccessBadge, HintIcon, CheckIcon, LightbulbIcon } from "./FeedbackIcons";
import { SentencePlayback } from "./SentencePlayback";
import { VoiceInputBar } from "./VoiceInputBar";
import { savePracticeMode, type SentencePracticeMode } from "../grammar/practiceMode";
import { sentenceTranslation, checkTranslationAnswer } from "../grammar/translation";
import { copySentenceFilter, matchingSentencePreset, selectSentenceFocus } from "../grammar/sentenceSettings";
import { loadSentenceSettings, saveSentenceSettings } from "../grammar/sentencePreferences";
import { useAutoResizeTextarea } from "./useAutoResizeTextarea";
import { SwipeGuide } from "./SwipeGuide";
import { SentenceMaterial } from "./SentenceMaterial";
import { structureLabel, structurePatternLabel, usesStructureBank, type StructureFocus } from "../grammar/structureSentences";
import { getBasicsTopicGuide } from "../grammar/basics/topicGuidesEn";
import { TopicGuide } from "./TopicGuide";
import { modalSummary } from "../grammar/modalSentences";
import { gerundFamilyInfo, gerundGuide, gerundPatternLabel } from "../grammar/gerundSentences";
import { resolveFocused } from "../grammar/focusedLocale";
import { useDesktopLayout } from "./useDesktopLayout";
import { SentenceStudyPanel, type SentenceStudyView } from "./SentenceStudyPanel";
import { INITIAL_SENTENCE_SESSION, sentenceSessionReducer } from "./sentenceSession";
import { useLocale } from "../i18n/LocaleContext";
import type { Locale } from "../i18n";

/** The chips shown as the puzzle prompt. */
function PromptChips({ q }: { q: Question }) {
  const { t } = useLocale();
  if (q.mode === "passive") {
    return (
      <div className="prompt">
        <span className="prompt-label">
          {q.whWord
            ? t({ en: "Form a passive voice question with this question word:", id: "Buat pertanyaan passive voice dengan kata tanya berikut:" })
            : t({ en: "Rewrite this sentence in the passive voice:", id: "Ubah kalimat ini menjadi passive voice:" })}
        </span>
        {q.whWord && <span className="chip chip-wh">{q.whWord}</span>}
        <span className="chip chip-active">{q.activePrompt}</span>
        {q.timeSignal && <span className="chip chip-time">{q.timeSignal}</span>}
      </div>
    );
  }

  const subject = displayCap(q.subject.text);
  const rawCue =
    q.mode === "nominal" ? q.complement?.text ?? "" : q.verb?.base ?? "";
  const replacesComp =
    q.mode === "nominal" && ["What", "Where", "How"].includes(q.whWord ?? "");
  const cue = replacesComp ? `${rawCue} → ?` : rawCue;
  const object = q.mode === "verbal" ? q.verb?.object : undefined;
  const replacesObject =
    q.whWord === "What" ||
    (q.whWord === "How" && ["fast", "well", "hard", "smoothly"].includes(object ?? ""));

  return (
    <div className="prompt">
      {q.whWord && <span className="chip chip-wh">{q.whWord}</span>}
      <span className="chip chip-subject">{subject}</span>
      <span className="plus">+</span>
      <span className="chip chip-cue">{cue}</span>
      {object && (
        <>
          <span className="plus">+</span>
          <span className="chip chip-object">
            {replacesObject ? "?" : object}
          </span>
        </>
      )}
      {q.timeSignal && <span className="chip chip-time">{q.timeSignal}</span>}
    </div>
  );
}

const PRAISE: Record<Locale, readonly string[]> = {
  en: ["Correct!", "Spot on!", "Well done!"],
  id: ["Benar!", "Tepat!", "Jawabanmu sesuai!"],
};

function RelativePrompt({ q, relative }: { q: Question; relative: NonNullable<Question["relativeClause"]> }) {
  const { locale, t } = useLocale();
  const mainCues: ClauseCues = {
    wh: q.whWord, subject: relative.antecedent,
    verb: q.mode === "nominal" ? "be" : q.verb!.base,
    complement: q.mode === "passive" ? `by ${q.subject.text}` : q.complement?.text ?? q.verb?.object,
    time: q.timeSignal,
  };
  const rows = [
    { label: t({ en: "Main clause", id: "Kalimat utama" }), detail: [TENSE_LABELS[q.tense], MODE_LABELS[q.mode].split(" (")[0], FORM_LABELS[q.form].split(" (")[0]].join(" · "), cues: mainCues },
    { label: t({ en: "Relative clause", id: "Sisipan" }), detail: TENSE_LABELS[relative.tense], cues: relative.cues },
  ];
  return <ClausePrompt rows={rows} instruction={locale === "en"
    ? <>Combine into one sentence. Set off the extra information about <strong lang="en">{relative.antecedent}</strong> with two commas.</>
    : <>Rangkai satu kalimat. Apit informasi tambahan tentang <strong lang="en">{relative.antecedent}</strong> dengan dua koma.</>} />;
}

function ClauseChips({ cues }: { cues: ClauseCues }) {
  if (cues.parts) return <ul lang="en">{cues.parts.map((part, i) => <li key={`${i}-${part.text}`}>
    {i > 0 && <span className="plus" aria-hidden="true">+</span>}
    <span className={`chip chip-${part.role}`}>{part.text}</span>
  </li>)}</ul>;
  const chips = [
    { text: cues.wh, role: "wh" },
    { text: cues.subject, role: "subject", plus: Boolean(cues.wh) },
    { text: cues.modal, role: "modal", plus: true },
    { text: cues.verb, role: "cue", plus: Boolean(cues.subject) },
    { text: cues.secondaryVerb, role: "cue", plus: true },
    { text: cues.recipient, role: "object", plus: true },
    { text: cues.complement, role: "object", plus: true },
    { text: cues.comparison, role: "object", plus: true },
    { text: cues.objectComplement, role: "complement", plus: true },
    { text: cues.manner, role: "manner", plus: true },
    { text: cues.place, role: "place", plus: true },
    { text: cues.time, role: "time" },
  ];
  return <ul lang="en">{chips.filter(chip => chip.text).map(chip => <li key={`${chip.role}-${chip.text}`}>
    {chip.plus && <span className="plus" aria-hidden="true">+</span>}
    <span className={`chip chip-${chip.role === "modal" ? "cue" : ["complement", "manner", "place"].includes(chip.role) ? "object" : chip.role}`}>{chip.text}</span>
  </li>)}</ul>;
}

function ClausePrompt({ rows, instruction }: { rows: { label: string; detail: string; cues: ClauseCues }[]; instruction: ReactNode }) {
  const { t } = useLocale();
  return <section aria-label={t({ en: "Sentence cues", id: "Bahan kalimat" })} className="relative-prompt">
    <p>{instruction}</p>
    {rows.map(row => <section key={row.label} aria-label={row.label}>
      <header><strong>{row.label}</strong><small>{row.detail}</small></header>
      <ClauseChips cues={row.cues} />
    </section>)}
  </section>;
}

function filterSummary(f: MultiQuizFilter, locale: Locale = "id"): string {
  const en = locale === "en";
  const formsText = en ? `${f.forms.length} ${f.forms.length === 1 ? "form" : "forms"}` : `${f.forms.length} bentuk`;
  const allPatterns = en ? "All patterns" : "Semua pola";
  if (f.focus === "timePrepositions") return `${en ? "Time Prepositions" : "Preposisi waktu"} · ${timePrepositionPatternLabel(f.focusPattern, locale)} · ${f.tenses.map(t => TENSE_LABELS[t]).join(" / ")} · ${formsText}`;
  if (f.focus === "comparisons") return `Comparatives & Superlatives · ${f.focusPattern ?? allPatterns} · ${f.tenses.map(t => TENSE_LABELS[t]).join(" / ")} · ${formsText}`;
  if (f.focus === "gerundInfinitive") return `Gerund & To-infinitive · ${f.gerundFamily ? gerundFamilyInfo(f.gerundFamily, locale).label : (en ? "Mixed" : "Campuran")} · ${gerundPatternLabel(f.focusPattern, locale)} · ${f.tenses.map(t => TENSE_LABELS[t]).join(" / ")} · ${formsText}`;
  if (usesStructureBank(f.focus, f.focusPattern)) {
    const focus = f.focus as StructureFocus;
    const pattern = structurePatternLabel(focus, f.focusPattern, locale);
    return `${structureLabel(focus, locale)} · ${pattern} · ${f.tenses.map(t => TENSE_LABELS[t]).join(" / ")} · ${formsText}`;
  }
  if (f.focus === "modals") return `Modals · ${modalSummary(f, locale)} · Verbal · ${formsText}`;
  if (f.focus === "reasonClause") return `${en ? "Cause & reason" : "Sebab dan alasan"} · ${f.tenses.map(tense => TENSE_LABELS[tense]).join(" / ")}`;
  if (f.focus === "quantifiers" || f.focus === "conditionals") return `${f.focus === "quantifiers" ? "Quantifiers" : "If / Conditionals"} · ${f.focusPattern ?? allPatterns} · ${formsText}${f.focus === "quantifiers" ? ` · ${f.tenses.map(tense => TENSE_LABELS[tense]).join(" / ")}` : ""}`;
  const parts = [
    f.tenses.length === TENSE_ORDER.length ? (en ? "All tenses" : "Semua tense")
      : f.tenses.length === 1 ? TENSE_LABELS[f.tenses[0]] : (en ? `${f.tenses.length} tenses` : `${f.tenses.length} tense`),
    f.modes.length === 3 ? (en ? "All types" : "Semua jenis")
      : f.modes.length === 1 ? MODE_LABELS[f.modes[0]].replace(/\s*\(.*\)/, "") : (en ? `${f.modes.length} types` : `${f.modes.length} jenis`),
    f.forms.length === 4 ? (en ? "All forms" : "Semua bentuk")
      : f.forms.length === 1 ? FORM_LABELS[f.forms[0]].replace(/\s*\(.*\)/, "") : formsText,
  ];
  if (f.focus) parts.unshift(f.focus === "frequencyAdverbs" ? `Adverbs of Frequency · ${f.focusPattern ?? (en ? "All adverbs" : "Semua adverb")}` : "Relative clause");
  return parts.join(" · ");
}

export function SentencePractice({
  onExplore,
  initialFilter,
  onBack,
  routeFocus,
  routeActive,
  onFocusChange,
}: {
  onExplore: (question: Question) => void;
  initialFilter?: MultiQuizFilter;
  onBack?: () => void;
  routeFocus?: MultiQuizFilter["focus"];
  routeActive?: boolean;
  onFocusChange?: (focus: MultiQuizFilter["focus"]) => void;
}) {
  const { locale, t } = useLocale();
  const [initialSettings] = useState(() => {
    const saved = loadSentenceSettings();
    if (initialFilter) {
      return {
        filter: copySentenceFilter(initialFilter),
        practiceMode: "arrange" as const,
        generalFilter: initialFilter.focus ? saved.generalFilter : copySentenceFilter(initialFilter),
      };
    }
    if (routeActive !== undefined) {
      if (routeFocus) {
        const focusedFilter =
          saved.filter.focus === routeFocus
            ? copySentenceFilter(saved.filter)
            : selectSentenceFocus(saved.filter, saved.generalFilter, routeFocus);
        return {
          filter: focusedFilter,
          practiceMode: "arrange" as const,
          generalFilter: copySentenceFilter(saved.generalFilter),
        };
      }
      return {
        filter: copySentenceFilter(saved.generalFilter),
        practiceMode: saved.practiceMode,
        generalFilter: copySentenceFilter(saved.generalFilter),
      };
    }
    return saved;
  });
  const [filter, setFilter] = useState<MultiQuizFilter>(initialSettings.filter);
  const generalFilter = useRef(initialSettings.generalFilter);
  const cycle = useRef<ReturnType<typeof createQuestionCycle> | null>(null);
  if (!cycle.current) cycle.current = createQuestionCycle(initialSettings.filter);
  const [question, setQuestion] = useState<Question>(() =>
    cycle.current!(),
  );
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const celebratedQuestion = useRef<Question | null>(null);
  const successAudio = useRef<HTMLAudioElement>(null);
  const incorrectAudio = useRef<HTMLAudioElement>(null);
  const [praise, setPraise] = useState("");
  const [session, recordSession] = useReducer(sentenceSessionReducer, INITIAL_SENTENCE_SESSION);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [materialOpen, setMaterialOpen] = useState(false);
  const desktop = useDesktopLayout();
  const [studyOpen, setStudyOpen] = useState(false);
  const [studyView, setStudyView] = useState<SentenceStudyView>("material");
  const [materialRequested, setMaterialRequested] = useState(false);
  const studyOpenButton = useRef<HTMLButtonElement>(null);
  const [practiceMode, setPracticeMode] = useState<SentencePracticeMode>(initialSettings.practiceMode);
  const activePracticeMode: SentencePracticeMode = locale === "en" && practiceMode === "translate" ? "arrange" : practiceMode;
  const [showWordHint, setShowWordHint] = useState(false);
  const [hasIncorrectAttempt, setHasIncorrectAttempt] = useState(false);
  const answerRef = useAutoResizeTextarea(input);
  const relative = question.relativeClause;
  const reason = question.reasonClause;
  const focused = question.focused ? resolveFocused(question.focused, locale) : undefined;
  const focusLabel = relative ? "Relative clause" : reason ? t({ en: "Cause & reason", id: "Sebab dan alasan" }) : focused?.label;
  const structureFocus = usesStructureBank(filter.focus, filter.focusPattern) ? filter.focus as StructureFocus : undefined;
  const focusGuide = structureFocus
    ? getBasicsTopicGuide(structureFocus === "relativeClause" ? "relatives" : structureFocus === "reasonClause" ? "conjunctions" : structureFocus, locale)
    : filter.focus === "gerundInfinitive" ? gerundGuide({ ...filter, focusPattern: question.focused?.pattern ?? filter.focusPattern }, locale)
    : filter.focus === "comparisons" ? getBasicsTopicGuide("comparatives", locale)
    : filter.focus === "timePrepositions" ? getBasicsTopicGuide("prepositions", locale)
    : filter.focus === "modals" ? getBasicsTopicGuide("modals", locale)
    : filter.focus === "conditionals" ? getBasicsTopicGuide("conditionals", locale)
    : filter.focus === "quantifiers" ? getBasicsTopicGuide("quantifiers", locale)
    : filter.focus === "frequencyAdverbs" ? getBasicsTopicGuide("adjectives", locale)
    : filter.focus === "relativeClause" ? getBasicsTopicGuide("relatives", locale)
    : filter.focus === "reasonClause" ? getBasicsTopicGuide("conjunctions", locale) : undefined;
  const translation = activePracticeMode === "translate" ? sentenceTranslation(question) : null;
  const relativeFeedback = relative && <p className="basics-explanation">
    {locale === "en" ? (
      <><strong lang="en">{relative.pronoun}</strong> refers to <strong lang="en">{relative.antecedent}</strong>, the {relative.pronoun === "who" ? "person" : "thing"} described in the relative clause.</>
    ) : (
      <><strong lang="en">{relative.pronoun}</strong> merujuk pada <strong lang="en">{relative.antecedent}</strong>, {relative.pronoun === "who" ? "orang" : "benda"} yang dijelaskan dalam sisipan.</>
    )}
  </p>;
  const acceptedClause = result?.correct && relative?.alternatives.find(clause => result.normalizedAnswer.includes(clause.toLowerCase()));
  const fronted = result?.correct && reason && result.normalizedAnswer.startsWith("because ");
  const reviewed = fronted ? { ...question, answer: reason.frontedAnswer } : acceptedClause && relative ? { ...question, answer: question.answer.replace(relative.clause, acceptedClause),
    relativeClause: { ...relative, clause: acceptedClause } } : result?.correct && question.focused?.analysis
      ? { ...question, answer: result.normalizedAnswer } : question;

  const next = useCallback(() => {
    setQuestion(cycle.current!());
    setInput("");
    setResult(null);
    setRevealed(false);
    setPraise("");
    setGuideOpen(false);
    setMaterialOpen(false);
    setStudyOpen(false);
    setStudyView("material");
    setMaterialRequested(false);
    setShowWordHint(false);
    setHasIncorrectAttempt(false);
  }, []);

  const solved = revealed || result?.correct === true;
  const showBadges = activePracticeMode === "arrange" || solved;
  const showFormBadges = activePracticeMode !== "translate" || solved;

  function openMaterial() {
    if (desktop) {
      setStudyOpen(true);
      setStudyView("material");
      setMaterialRequested(true);
    } else setMaterialOpen(true);
  }

  function openGuide() {
    if (desktop) {
      setStudyOpen(true);
      setStudyView("analysis");
    } else setGuideOpen(true);
  }

  // An open mobile sheet becomes a supporting pane when the window grows.
  // Shrinking the window never opens a modal automatically.
  useEffect(() => {
    if (!desktop || (!materialOpen && !guideOpen)) return;
    setStudyOpen(true);
    setStudyView(guideOpen ? "analysis" : "material");
    setMaterialRequested(materialOpen);
    setMaterialOpen(false);
    setGuideOpen(false);
  }, [desktop, materialOpen, guideOpen]);

  const material = (focused?.analysis || relative || reason) && focusGuide ? <TopicGuide guide={focusGuide} />
    : focused ? <p className="note">{focused.explanation}</p>
    : <SentenceMaterial question={reviewed} solved={solved} attempted={hasIncorrectAttempt}
      hint={result && !result.correct && !result.empty ? result.hint : undefined}
      onExplore={selected => { setMaterialOpen(false); onExplore(selected); }} />;
  const explanation = <SentenceExplanation key={question.answer} question={reviewed} solved={solved}
    onExplore={() => { setGuideOpen(false); onExplore(question); }} />;
  const hideStudyMaterial = !solved && (question.focused
    ? !question.focused.analysis || !focusGuide
    : (relative || reason) ? !focusGuide
    : activePracticeMode !== "arrange" && !materialRequested);

  const check = useCallback(() => {
    if (solved) {
      next();
      return;
    }
    const r = activePracticeMode === "translate" ? checkTranslationAnswer(question, input) : checkAnswer(question, input, locale);
    if (r.empty) {
      setResult(r);
      return;
    }
    setResult(r);
    recordSession({ type: r.correct ? "correct" : "incorrect", question });
    if (!r.correct) {
      setHasIncorrectAttempt(true);
      successAudio.current?.pause();
      const audio = incorrectAudio.current;
      if (audio) {
        audio.currentTime = 0;
        // Audio may be blocked by the browser; keep answer feedback working.
        void audio.play().catch(() => {});
      }
    }
    if (r.correct && celebratedQuestion.current !== question) {
      celebratedQuestion.current = question;
      const praisePool = PRAISE[locale];
      setPraise(praisePool[Math.floor(Math.random() * praisePool.length)]);
      setConfetti((c) => c + 1);
      incorrectAudio.current?.pause();
      const audio = successAudio.current;
      if (audio) {
        audio.currentTime = 0;
        // Audio may be blocked by the browser; keep answer feedback working.
        void audio.play().catch(() => {});
      }
    }
  }, [activePracticeMode, input, locale, next, question, solved]);

  function selectPracticeMode(mode: SentencePracticeMode) {
    setPracticeMode(mode);
    savePracticeMode(mode);
    setShowWordHint(false);
  }

  useEffect(() => {
    if (!routeActive) return;
    if (filter.focus === routeFocus) return;
    const nextFilter = routeFocus
      ? selectSentenceFocus(filter, generalFilter.current, routeFocus)
      : copySentenceFilter(generalFilter.current);
    const nextMode: SentencePracticeMode = routeFocus ? "arrange" : practiceMode;
    cycle.current = createQuestionCycle(nextFilter);
    setFilter(nextFilter);
    if (nextMode !== practiceMode) {
      setPracticeMode(nextMode);
    }
    setQuestion(cycle.current());
    setInput("");
    setResult(null);
    setRevealed(false);
    setShowWordHint(false);
    setHasIncorrectAttempt(false);
    setMaterialOpen(false);
    setStudyOpen(false);
    setStudyView("material");
    setMaterialRequested(false);
    setFiltersOpen(false);
  }, [routeActive, routeFocus]);

  function applyFilter(selected: MultiQuizFilter, mode: SentencePracticeMode, general?: MultiQuizFilter) {
    const activeFilter = mode === "arrange" ? selected : { ...selected, focus: undefined };
    cycle.current = createQuestionCycle(activeFilter);
    if (!activeFilter.focus || activeFilter.focus === "relativeClause" && !usesStructureBank(activeFilter.focus, activeFilter.focusPattern)) generalFilter.current = { ...activeFilter, focus: undefined, focusPattern: undefined };
    else if (general && quizCombinations(general).length) generalFilter.current = general;
    saveSentenceSettings({ filter: activeFilter, generalFilter: generalFilter.current, practiceMode: mode });
    setFilter(activeFilter);
    selectPracticeMode(mode);
    onFocusChange?.(activeFilter.focus);
    next();
    setFiltersOpen(false);
  }

  function skip() {
    recordSession({ type: "skipped", question });
    next();
  }

  const { swipeHandlers, cardStyle, cardClass, swipeDirection, swipeProgress, swipeBlocked } = useSwipeCard({
    animated: true,
    questionKey: question.answer,
    canSkip: !input.trim() || solved,
    onSwipeLeft: skip,
    onSwipeRight: openMaterial,
  });

  const fullSummary = `${!filter.focus ? `${matchingSentencePreset(filter, locale)?.label ?? t({ en: "Custom", id: "Kustom" })} · ` : ""}${filterSummary(filter, locale)}${activePracticeMode === "context" ? t({ en: " · Context only", id: " · Tanpa nama tense" }) : activePracticeMode === "translate" ? t({ en: " · Translate", id: " · Terjemahkan" }) : ""}`;

  return (
    <>
      <audio ref={successAudio} src={new URL("../assets/sentence-success.mp3", import.meta.url).href} preload="auto" />
      <audio ref={incorrectAudio} src={new URL("../assets/sentence-incorrect.mp3", import.meta.url).href} preload="auto" />
      <Confetti fire={confetti} />
      {onBack && <button type="button" className="inline-popup-link" onClick={onBack}>{t({ en: "← Back to Grammar Topics", id: "← Kembali ke Grammar Topics" })}</button>}

      <section className="sentence-workspace" aria-label={t({ en: "Sentence practice", id: "Latihan kalimat" })}>
      {desktop && <SentenceSidebar
        filter={filter}
        generalFilter={generalFilter.current}
        practiceMode={activePracticeMode}
        summaryText={fullSummary}
        onSelect={applyFilter}
        onOpenSettings={() => setFiltersOpen(true)}
      />}
      <div className="sentence-practice-column">
      <div className="sentence-workspace-toolbar">
      {desktop ? <h2 className="sentence-question-title">{t({ en: "Sentence practice", id: "Latihan kalimat" })}</h2> : <button
        type="button"
        className="filter-pill-bar"
        onClick={() => setFiltersOpen(true)}
      >
        <span className="filter-toggle-text">
          <span className="filter-toggle-label">{t({ en: "Practice settings", id: "Pengaturan latihan" })}</span>
          <span className="filter-toggle-summary">{fullSummary}</span>
        </span>
        <span className="filter-pill-action">{t({ en: "⚙ Edit", id: "⚙ Ubah" })}</span>
      </button>}
      {desktop && <div className="sentence-session-progress" role="status" aria-label={t({ en: "Session progress", id: "Progres sesi" })} aria-atomic="true">
        <span><strong>{session.completed}</strong> {t({ en: "completed", id: "selesai" })}</span>
        <span><strong>{session.streak}</strong> streak</span>
      </div>}
      </div>

      <div className="swipe-card-surface" {...(desktop ? {} : swipeHandlers)}>
        <main
          className={`card ${cardClass}`}
          style={cardStyle}
        >
          <div className="sentence-exercise-header">
          <div className="tags">
            {focusLabel && ((question.focused?.analysis || relative || reason) && focusGuide ? <button type="button" className="tag tag-tense tag-clickable"
              onClick={openMaterial} title={t({ en: "Open focus guide", id: "Buka materi fokus latihan" })}>{focusLabel} ⓘ</button>
              : <span className="tag tag-tense">{focusLabel}</span>)}
            {showBadges && !focusLabel && (
              <button
                type="button"
                className="tag tag-tense tag-clickable"
                onClick={openMaterial}
                title={t({ en: "Open tense & pattern guide", id: "Buka materi tense dan pola kalimat" })}
              >
                {TENSE_LABELS[question.tense]}{" "}
                <span className="tag-info-icon" aria-hidden="true">
                  ⓘ
                </span>
              </button>
            )}
            {showFormBadges && !focusLabel && (
              <span className="tag tag-mode">
                {MODE_LABELS[question.mode].replace(/\s*\(.*\)/, "")}
              </span>
            )}
            {showFormBadges && !focusLabel && (
              <span className="tag tag-form">
                {FORM_LABELS[question.form].replace(/\s*\(.*\)/, "")}
              </span>
            )}
            {showBadges && question.rare && (
              <span className="tag tag-rare">{t({ en: "⚠ rarely used", id: "⚠ jarang digunakan" })}</span>
            )}

          </div>
          </div>

          {activePracticeMode === "context" && (
            <p className="implicit-context-box">
              🧭 <strong>{implicitContextCue(question, locale)}</strong>
            </p>
          )}

          {focused?.context && <p className="basics-context"><strong>{t({ en: "Context: ", id: "Konteks: " })}</strong>{focused.context}</p>}
          {focused ? <ClausePrompt instruction={focused.instruction} rows={focused.rows} /> : reason ? <ClausePrompt instruction={locale === "en"
            ? <>Connect the event and its reason using <strong lang="en">because</strong>.</>
            : <>Hubungkan kejadian dan alasannya dengan <strong lang="en">because</strong>.</>} rows={[
            { label: t({ en: "Event", id: "Kejadian" }), detail: TENSE_LABELS[question.tense], cues: { subject: question.subject.text, verb: question.verb!.base, complement: question.verb!.object } },
            { label: t({ en: "Reason", id: "Alasan" }), detail: TENSE_LABELS[question.tense], cues: reason.cues },
          ]} /> : relative ? <RelativePrompt q={question} relative={relative} /> : activePracticeMode === "translate" ? <section className="translation-prompt" aria-label="Terjemahkan ke bahasa Inggris">
            <p className="basics-prompt" lang="id">
              {translation?.text ?? "Terjemahan soal ini belum tersedia. Buka petunjuk kata untuk melanjutkan latihan."}
            </p>
            <p className="note">{translation?.context ?? implicitContextCue(question, locale)}</p>
            <p className="note">Gunakan {question.mode === "nominal" ? "be" : question.verb?.base} sesuai konteks kalimat.</p>
            {!solved && hasIncorrectAttempt && <button type="button" className="btn btn-ghost" aria-expanded={showWordHint}
              onClick={() => setShowWordHint(value => !value)}>
              {showWordHint ? "Sembunyikan petunjuk kata" : "Petunjuk kata"}
            </button>}
            {showWordHint && <>
              <PromptChips q={question} />
            </>}
          </section> : <PromptChips q={question} />}

          <div className="sentence-answer-block">
            <label className="sentence-answer-label" htmlFor="sentence-answer">{t({ en: "Your answer", id: "Jawaban Anda" })}</label>
            <form className={`qa-composer sentence-composer ${result && !result.empty ? result.correct ? "is-correct" : "is-incorrect" : ""}`}
              onSubmit={event => { event.preventDefault(); check(); }}>
              <textarea
                ref={answerRef}
                rows={2}
                wrap="soft"
                value={input}
                id="sentence-answer"
                aria-label={t({ en: "Your answer", id: "Jawabanmu" })}
                placeholder={t({ en: "Write the sentence in English…", id: "Tulis kalimat dalam bahasa Inggris…" })}
                readOnly={solved}
                aria-invalid={Boolean(result && !result.correct && !result.empty)}
                aria-describedby={result?.empty ? "sentence-empty-error" : result && !result.correct && !result.empty ? "sentence-answer-hint" : undefined}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                onChange={(e) => {
                  setInput(e.target.value);
                  if (result) setResult(null);
                  setPraise("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    check();
                  }
                }}
              />
              {!solved && <div className="qa-composer-tools">
                <VoiceInputBar
                compact
                value={input}
                disabled={solved}
                onChange={(nextVal) => {
                  setInput(nextVal);
                  if (result) setResult(null);
                  setPraise("");
                }}
                />
                {desktop && <button type="button" className="sentence-skip-action" disabled={Boolean(input.trim())}
                  onClick={skip}>{t({ en: "Skip", id: "Lewati soal" })}</button>}
                <button type="submit" className="btn btn-primary qa-send" title={t({ en: "Check answer", id: "Periksa jawaban" })}>
                  <CheckIcon /><span lang="en">Check</span>
                </button>
              </div>}
            </form>
          </div>

          {!solved && hasIncorrectAttempt && !focusLabel && activePracticeMode !== "translate" && <details key={question.answer} className="sentence-start-hint">
            <summary>{t({ en: "Hint", id: "Petunjuk" })}</summary>
            <p className="sentence-formula">{sentenceGuide(question, locale).formula}</p>
          </details>}

          {result?.correct && (
            <div className="feedback feedback-ok" role="status">
              <span className="feedback-title">
                <SuccessBadge />
                <span>{praise}</span>
              </span>
              <SentencePlayback text={question.focused || activePracticeMode === "translate" ? input.trim() : reviewed.answer} question={question.focused ? undefined : reviewed} />
              {focused && <p className="basics-explanation">{focused.explanation}</p>}
              {relativeFeedback}
              {reason && <p className="basics-explanation">
                {locale === "en" ? (
                  <><strong lang="en">Because {reason.clause}</strong> explains why the event happened.{fronted && !input.includes(",") && " When the reason clause comes first, add a comma before the main clause."}</>
                ) : (
                  <><strong lang="en">Because {reason.clause}</strong> menjelaskan mengapa kejadian itu terjadi.{fronted && !input.includes(",") && " Saat alasan ditulis di awal, tambahkan koma sebelum klausa utama."}</>
                )}
              </p>}
              {relative && input.split(",").length < 3 && <p className="basics-explanation">
                {t({
                  en: "The word order is right. In writing, set off the relative clause with two commas as shown above.",
                  id: "Susunan katanya tepat. Saat menulis, apit sisipan dengan dua koma seperti pada contoh di atas.",
                })}
              </p>}
              {result.alternativeOrder && (
                <p className="basics-explanation">
                  {t({
                    en: "Placing the time expression at the start of the sentence is also accepted. Above is the reference order.",
                    id: "Letak keterangan waktu di awal kalimat juga diterima. Di atas adalah susunan acuan.",
                  })}
                </p>
              )}
              {(!question.focused || question.focused.analysis) && <button
                type="button"
                className="inline-popup-link"
                onClick={openGuide}
              >
                <BookIcon />
                <span>{t({ en: "View analysis & sentence parts →", id: "Lihat analisis & bagian kalimat →" })}</span>
              </button>}
            </div>
          )}

          {result && !result.correct && !result.empty && (
            <div className="feedback feedback-bad" role="status">
              <DiffView diff={result.diff} />
              <p id="sentence-answer-hint" className="hint"><HintIcon /> {result.hint}</p>
            </div>
          )}

          {result?.empty && (
            <p id="sentence-empty-error" className="hint hint-plain" role="status">
              {t({ en: "Write your sentence first, then check your answer.", id: "Tulis kalimatmu terlebih dahulu, lalu periksa jawabannya." })}
            </p>
          )}

          {revealed && !result?.correct && (
            <div className="feedback feedback-reveal">
              <strong>{t({ en: "Example answer", id: "Contoh jawaban" })}</strong>
              <SentencePlayback text={question.answer} question={question.focused ? undefined : question} />
              {focused && <p className="basics-explanation">{focused.explanation}</p>}
              {relativeFeedback}
              {(!question.focused || question.focused.analysis) && <button
                type="button"
                className="inline-popup-link"
                onClick={openGuide}
              >
                <BookIcon />
                <span>{t({ en: "See why it is formed this way →", id: "Lihat mengapa bentuknya begitu →" })}</span>
              </button>}
            </div>
          )}

          {!solved && hasIncorrectAttempt && <button type="button" className="inline-popup-link"
            onClick={() => { recordSession({ type: "revealed", question }); setRevealed(true); }}>{t({ en: "Show example answer", id: "Lihat contoh jawaban" })}</button>}
          {solved && <div className="actions">
            <button type="button" className="btn btn-primary" onClick={next}>{t({ en: "Next exercise →", id: "Soal berikutnya →" })}</button>
          </div>}

        </main>
        {!desktop && <SwipeGuide direction={swipeDirection} progress={swipeProgress} blocked={swipeBlocked} />}
      </div>
      </div>
      {desktop && <SentenceStudyPanel key={question.answer} open={studyOpen} onOpen={openMaterial} openButtonRef={studyOpenButton}
        view={studyView} onViewChange={setStudyView} solved={solved}
        supportsAnalysis={!question.focused || Boolean(question.focused.analysis)}
        onClose={() => { setStudyOpen(false); requestAnimationFrame(() => studyOpenButton.current?.focus()); }}>
        {studyView === "analysis" && solved ? explanation : hideStudyMaterial
          ? <div className="sentence-study-placeholder">
            <LightbulbIcon />
            <h3>{t({ en: "Try solving with the available cues", id: "Kerjakan soal dengan petunjuk yang tersedia" })}</h3>
            <p>{question.focused
              ? t({ en: "The explanation unlocks after you answer or reveal the example answer.", id: "Penjelasan soal ini tersedia setelah Anda menjawab atau membuka contoh jawaban." })
              : t({ en: "Try identifying the pattern from context. You can open the guide if you need help.", id: "Coba tentukan pola dari konteks kalimat. Materi dapat dibuka bila Anda membutuhkan bantuan." })}</p>
            {!question.focused && <button type="button" className="btn btn-ghost" onClick={openMaterial}>{t({ en: "Open guide for help", id: "Buka materi sebagai bantuan" })}</button>}
          </div>
          : material}
      </SentenceStudyPanel>}
      </section>

      {filtersOpen && <SentenceFilters
        filter={filter}
        generalFilter={generalFilter.current}
        practiceMode={activePracticeMode}
        variant="dialog"
        onClose={() => setFiltersOpen(false)}
        onApply={applyFilter}
      />}

      <BottomSheet
        open={!desktop && materialOpen}
        closeButtonOnly
        onClose={() => setMaterialOpen(false)}
        title={t({ en: "Sentence guide", id: "Materi kalimat" })}
      >
        {material}
      </BottomSheet>

      <BottomSheet
        open={!desktop && guideOpen}
        closeButtonOnly
        onClose={() => setGuideOpen(false)}
        title={solved
          ? t({ en: "Formula & Answer Explanation", id: "Rumus & Penjelasan Jawaban" })
          : t({ en: "Formula & Sentence Pattern", id: "Rumus & Pola Kalimat" })}
      >
        {explanation}
      </BottomSheet>

    </>
  );
}
