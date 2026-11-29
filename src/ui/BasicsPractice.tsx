import { useEffect, useId, useReducer, useRef, useState } from "react";
import { BASICS_LABELS, BASICS_SUBLABELS } from "../grammar/labels";
import {
  BASICS_TOPIC_GUIDES,
  checkBasicsAnswer,
  completedSentence,
  createDeck,
  mistakeHint,
  NO_WORD,
  type BasicsFilter,
  type BasicsQuestion,
  type BasicsTopic,
} from "../grammar/basics/engine";
import { BottomSheet } from "./BottomSheet";
import { BookIcon, SuccessBadge, CheckIcon } from "./FeedbackIcons";
import { SpokenSentence } from "./SpokenSentence";
import { useSwipeCard } from "./useSwipeCard";
import { SwipeGuide } from "./SwipeGuide";
import { TopicGuide } from "./TopicGuide";
import { useDesktopLayout } from "./useDesktopLayout";
import { SentenceStudyPanel, type SentenceStudyView } from "./SentenceStudyPanel";
import { INITIAL_SENTENCE_SESSION, sentenceSessionReducer } from "./sentenceSession";

export const TOPIC_GROUPS: { label: string; topics: BasicsTopic[] }[] = [
  { label: "Kata benda & penentu", topics: ["articles", "plurals", "pronouns", "determiners", "quantifiers"] },
  { label: "Kata kerja & pola verb", topics: ["agreement", "modals", "gerunds", "passiveVoice", "causatives", "habits"] },
  { label: "Kata sifat, keterangan & preposisi", topics: ["adjectives", "comparatives", "prepositions"] },
  { label: "Struktur kalimat & pertanyaan", topics: ["sentenceStructure", "thereIt", "questions", "reportedSpeech"] },
  { label: "Klausa & pengandaian", topics: ["conjunctions", "relatives", "nounClauses", "conditionals", "wishes"] },
  { label: "Struktur lanjutan & ungkapan", topics: ["participles", "inversion", "ellipsis", "collocations", "phrasalVerbs"] },
];

export function BasicsSession({ filter }: { filter: BasicsFilter }) {
  const desktop = useDesktopLayout();
  const [deck, setDeck] = useState<BasicsQuestion[]>(() => createDeck(filter));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<
    "empty" | "correct" | "incorrect" | "revealed" | null
  >(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [topicGuideOpen, setTopicGuideOpen] = useState(false);
  const [hasIncorrectAttempt, setHasIncorrectAttempt] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [studyView, setStudyView] = useState<SentenceStudyView>("material");
  const studyOpenButton = useRef<HTMLButtonElement>(null);
  const [session, recordSession] = useReducer(sentenceSessionReducer, INITIAL_SENTENCE_SESSION);
  const question = deck[index];
  const topicGuide = BASICS_TOPIC_GUIDES[question.topic];
  const finished = status === "correct" || status === "revealed";

  function record(outcome: "correct" | "incorrect" | "revealed") {
    setStatus(outcome);
    recordSession({ type: outcome, question });
    if (outcome === "incorrect") setHasIncorrectAttempt(true);
  }

  function openHint() {
    if (!hasIncorrectAttempt && !finished) return;
    if (desktop) {
      setStudyOpen(true);
      setStudyView(finished ? "analysis" : "material");
    } else setHintOpen(true);
  }

  function openMaterial() {
    if (desktop) {
      setStudyOpen(true);
      setStudyView("material");
    } else setTopicGuideOpen(true);
  }

  useEffect(() => {
    if (!desktop || (!hintOpen && !topicGuideOpen)) return;
    setStudyOpen(true);
    setStudyView(hintOpen && finished ? "analysis" : "material");
    setHintOpen(false);
    setTopicGuideOpen(false);
  }, [desktop, hintOpen, topicGuideOpen, finished]);

  function next() {
    if (index + 1 < deck.length) setIndex(index + 1);
    else {
      setDeck(createDeck(filter, question.id));
      setIndex(0);
    }
    setInput("");
    setStatus(null);
    setHintOpen(false);
    setTopicGuideOpen(false);
    setStudyOpen(false);
    setStudyView("material");
    setHasIncorrectAttempt(false);
  }

  function change(value: string) {
    setInput(value);
    setStatus(null);
  }

  function skip() {
    recordSession({ type: "skipped", question });
    next();
  }

  const { swipeHandlers, cardStyle, cardClass, swipeDirection, swipeProgress, swipeBlocked } = useSwipeCard({
    animated: true,
    questionKey: question.id,
    canSkip: !input.trim() || finished,
    onSwipeLeft: skip,
    onSwipeRight: openMaterial,
  });

  return (
    <>
      <div className="sentence-practice-column">
      {desktop && <div className="sentence-workspace-toolbar">
        <h2 className="sentence-question-title">Latihan topik grammar</h2>
        <div className="topics-toolbar-meta">
          <div className="sentence-session-progress" role="status" aria-label="Progres sesi topik" aria-atomic="true">
            <span><strong>{session.completed}</strong> selesai</span>
            <span><strong>{session.streak}</strong> streak</span>
          </div>
          {!studyOpen && <button type="button" className="topics-toolbar-guide-btn" onClick={openMaterial}>
            <BookIcon /><span>Materi topik</span>
          </button>}
        </div>
      </div>}
      <div className="swipe-card-surface" {...(desktop ? {} : swipeHandlers)}>
        <main
          className={`card basics-card ${cardClass}`}
          style={cardStyle}
        >
          <div className="tags">
            <button
              type="button"
              className="tag tag-tense tag-clickable"
              onClick={openMaterial}
              title="Klik untuk melihat penjelasan & contoh topik ini"
            >
              {BASICS_LABELS[question.topic]}{" "}
              <span className="tag-info-icon" aria-hidden="true">
                ⓘ
              </span>
            </button>
            {(hasIncorrectAttempt || finished) && <button
              type="button"
              className="tag tag-hint-btn"
              onClick={openHint}
              title="Lihat petunjuk soal ini"
            >
              💡 Hint
            </button>}
          </div>

          {question.context && (
            <p className="basics-context">{question.context}</p>
          )}
          <p className="basics-prompt" id="basics-question">
            {question.prompt}
          </p>
          {question.cue && (
            <p className="basics-cue">
              {question.cue.includes("/") ? "Pilihan:" : "Kata dasar:"}{" "}
              <strong>{question.cue}</strong>
            </p>
          )}

          <form
            className="basics-answer-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (finished) next();
              else {
                const result = checkBasicsAnswer(question, input);
                if (result === "empty") setStatus(result);
                else record(result);
              }
            }}
          >
            <div className="sentence-answer-block">
              <label className="sentence-answer-label" htmlFor="basics-answer">Jawaban Anda</label>
              <div className={`qa-composer basics-composer ${status === "correct" ? "is-correct" : status === "incorrect" ? "is-incorrect" : ""}`}>
                <input
                  id="basics-answer"
                  value={input}
                  readOnly={finished}
                  aria-label="Jawaban"
                  onChange={(event) => change(event.target.value)}
                  placeholder="Ketik kata atau frasa…"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-describedby="basics-question"
                  aria-invalid={status === "incorrect"}
                />
                {!finished && <div className="qa-composer-tools">
                  {desktop && <button type="button" className="sentence-skip-action" disabled={Boolean(input.trim())}
                    onClick={skip}>Lewati soal</button>}
                  <button className="btn btn-primary qa-send" type="submit" title="Periksa jawaban">
                    <CheckIcon /><span lang="en">Check</span>
                  </button>
                </div>}
              </div>
            </div>
            <div aria-live="polite" aria-atomic="true">
              {status === "empty" && (
                <p className="hint hint-plain basics-feedback">
                  Ketik jawaban terlebih dahulu.
                </p>
              )}
              {status === "incorrect" && (
                <div className="feedback feedback-bad basics-feedback">
                  <strong>Belum tepat — coba lagi.</strong>
                  <p className="hint">{mistakeHint(question, input)}</p>
                  <p className="basics-explanation">{question.explanation}</p>
                </div>
              )}
              {finished && (
                <div
                  className={`feedback basics-feedback ${
                    status === "correct" ? "feedback-ok" : "feedback-reveal"
                  }`}
                >
                  {status === "correct" ? (
                    <span className="feedback-title">
                      <SuccessBadge />
                      <span>Benar!</span>
                    </span>
                  ) : (
                    <strong>Jawaban dan penjelasan</strong>
                  )}
                  <SpokenSentence text={completedSentence(question)} />
                  {question.answer === NO_WORD && (
                    <span>Tanpa kata tambahan (ketik -).</span>
                  )}
                  <p className="basics-explanation">{question.explanation}</p>
                </div>
              )}
            </div>
            {!finished && hasIncorrectAttempt && <button type="button" className="inline-popup-link"
              onClick={() => record("revealed")}>Lihat contoh jawaban</button>}
            {finished && <div className="actions basics-actions">
              <button className="btn btn-primary" type="submit">
                Soal berikutnya →
              </button>
            </div>}
          </form>
        </main>
        {!desktop && <SwipeGuide direction={swipeDirection} progress={swipeProgress} blocked={swipeBlocked} />}
      </div>
      </div>
      {desktop && <SentenceStudyPanel key={question.id} open={studyOpen} onOpen={openMaterial} openButtonRef={studyOpenButton}
        view={studyView} onViewChange={setStudyView} solved={finished} supportsAnalysis
        title="Materi topik" emptyTitle="Pelajari topik ini"
        emptyDescription="Lihat aturan, penjelasan, dan contoh untuk topik pada soal ini."
        onClose={() => { setStudyOpen(false); requestAnimationFrame(() => studyOpenButton.current?.focus()); }}>
        <div className="sheet-content-stack">
          <div className="tags"><span className="tag tag-tense">{BASICS_LABELS[question.topic]}</span></div>
          {studyView === "analysis" && finished ? <div className="topics-answer-analysis">
            <span className="sheet-section-label">{question.rule}</span>
            <section><h3>Kalimat lengkap</h3><SpokenSentence text={completedSentence(question)} /></section>
            {question.answer === NO_WORD && <p className="note">Tanpa kata tambahan (ketik -).</p>}
            <section><h3>Mengapa bentuknya begitu?</h3><p>{question.explanation}</p></section>
          </div> : <>
            {hasIncorrectAttempt && !finished && <section className="topics-question-hint">
              <h3>Petunjuk soal</h3><p>{question.hint}</p>
              <button type="button" className="inline-popup-link" onClick={() => record("revealed")}>Lihat contoh jawaban</button>
            </section>}
            <TopicGuide guide={topicGuide} />
          </>}
        </div>
      </SentenceStudyPanel>}

      <BottomSheet
        open={!desktop && hintOpen}
        closeButtonOnly
        onClose={() => setHintOpen(false)}
        title="Hint & Aturan Soal"
      >
        <div className="sheet-content-stack">
          <div className="tags">
            <span className="tag tag-tense">{BASICS_LABELS[question.topic]}</span>
            <span className="tag">{question.rule}</span>
          </div>
          <p className="note">💡 {question.hint}</p>
          {!finished && <button type="button" className="inline-popup-link" onClick={() => {
            record("revealed");
            setHintOpen(false);
          }}>Lihat contoh jawaban</button>}
          {finished && (
            <p className="basics-explanation">{question.explanation}</p>
          )}
        </div>
      </BottomSheet>

      <BottomSheet
        open={!desktop && topicGuideOpen}
        closeButtonOnly
        onClose={() => setTopicGuideOpen(false)}
        title={`Panduan: ${BASICS_LABELS[question.topic]}`}
      >
        <TopicGuide guide={topicGuide} />
      </BottomSheet>
    </>
  );
}

export function BasicsTopicPicker({ filter, onChange, compact = false, query = "" }: {
  filter: BasicsFilter;
  onChange: (filter: BasicsFilter) => void;
  compact?: boolean;
  query?: string;
}) {
  const groupName = useId();
  const normalizedQuery = query.trim().toLowerCase();
  const matchesTopic = (topic: BasicsTopic) => !normalizedQuery
    || BASICS_LABELS[topic].toLowerCase().includes(normalizedQuery)
    || BASICS_SUBLABELS[topic].toLowerCase().includes(normalizedQuery)
    || topic.toLowerCase().includes(normalizedQuery);
  const visibleGroups = TOPIC_GROUPS
    .map(group => ({ ...group, topics: group.topics.filter(matchesTopic) }))
    .filter(group => group.topics.length > 0);

  if (compact) return <div className="sheet-form topics-filter-list">
    <fieldset className="sentence-filter-group">
      <legend className="topics-nav-legend">Fokus latihan</legend>
      {!normalizedQuery && <label className="sentence-compact-choice topics-nav-choice topics-nav-all">
        <input type="radio" name={groupName} value="all" checked={filter === "all"} onChange={() => onChange("all")} />
        <span className="topics-nav-text">
          <strong>Campuran · semua topik</strong>
          <small>28 topik grammar secara acak</small>
        </span>
      </label>}
      {visibleGroups.length === 0 && <p className="topics-search-empty">Topik tidak ditemukan.</p>}
      {visibleGroups.map(group => {
        const hasActive = filter !== "all" && group.topics.includes(filter);
        return <details className={`topics-filter-group${hasActive ? " has-active" : ""}`} key={group.label}
          open={Boolean(normalizedQuery) || hasActive}>
          <summary>
            <span className="topics-group-title">
              <span>{group.label}</span>
              {hasActive && <span className="topics-group-active-dot" aria-hidden="true" />}
            </span>
            <span className="topics-group-meta">
              <span className="topics-group-count">{group.topics.length}</span>
              <svg className="topics-group-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3 4.5 3 3 3-3" />
              </svg>
            </span>
          </summary>
          <fieldset className="sentence-filter-group topics-group-items" aria-label={group.label}>
            {group.topics.map(topic => <label key={topic} className="sentence-compact-choice topics-nav-choice">
              <input type="radio" name={groupName} value={topic} checked={filter === topic} onChange={() => onChange(topic)} />
              <span className="topics-nav-text">
                <strong>{BASICS_LABELS[topic]}</strong>
                <small>{BASICS_SUBLABELS[topic]}</small>
              </span>
            </label>)}
          </fieldset>
        </details>;
      })}
    </fieldset>
  </div>;

  return <>
    {!normalizedQuery && <div className="topic-grid">
      <button type="button" className={`topic-pill ${filter === "all" ? "active" : ""}`} onClick={() => onChange("all")}>
        Campuran · semua topik
      </button>
    </div>}
    {visibleGroups.length === 0 && <p className="topics-search-empty">Topik tidak ditemukan.</p>}
    {visibleGroups.map(group => <section key={group.label} className="topic-group">
      <h3 className="topic-group-heading">{group.label}</h3>
      <div className="topic-grid">
        {group.topics.map(topic => <button type="button" key={topic}
          className={`topic-pill ${filter === topic ? "active" : ""}`} onClick={() => onChange(topic)}>
          <span className="topic-pill-title">{BASICS_LABELS[topic]}</span>
          <small className="topic-pill-sub">{BASICS_SUBLABELS[topic]}</small>
        </button>)}
      </div>
    </section>)}
  </>;
}

export function BasicsPractice() {
  const desktop = useDesktopLayout();
  const [filter, setFilter] = useState<BasicsFilter>("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [search, setSearch] = useState("");
  useEffect(() => { if (desktop) setFiltersOpen(false); }, [desktop]);

  function selectTopic(topic: BasicsFilter) {
    setFilter(topic);
    setFiltersOpen(false);
  }

  const summary =
    filter === "all" ? "Campuran · semua topik" : BASICS_LABELS[filter];

  return (
    <>
      {!desktop && <button
        type="button"
        className="filter-pill-bar"
        onClick={() => setFiltersOpen(true)}
      >
        <span className="filter-toggle-text">
          <span className="filter-toggle-label">Grammar Topics</span>
          <span className="filter-toggle-summary">{summary}</span>
        </span>
        <span className="filter-pill-action">⚙ Pilih Topik</span>
      </button>}
      <section className="sentence-workspace topics-workspace" aria-label="Latihan Grammar Topics">
        {desktop && <aside className="sentence-settings-sidebar topics-settings-sidebar" aria-labelledby="topics-settings-title">
          <div className="sentence-settings-header">
            <div className="sentence-settings-title-row">
              <h2 id="topics-settings-title">Pengaturan topik</h2>
              {filter !== "all" && <button type="button" className="sentence-settings-reset" title="Reset ke semua topik"
                onClick={() => selectTopic("all")}>Reset</button>}
            </div>
            <p>Pilih satu topik atau latihan campuran.</p>
            <div className="topics-search-box">
              <input
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Cari topik (mis. modal, pasif, if)…"
                aria-label="Cari topik grammar"
              />
              {search && <button type="button" className="topics-search-clear" onClick={() => setSearch("")}
                aria-label="Bersihkan pencarian">×</button>}
            </div>
          </div>
          <div className="sentence-settings-body">
            <BasicsTopicPicker compact filter={filter} query={search} onChange={selectTopic} />
          </div>
        </aside>}
        <BasicsSession key={filter} filter={filter} />
      </section>

      <BottomSheet
        open={!desktop && filtersOpen}
        onClose={() => { setFiltersOpen(false); setSearch(""); }}
        title="Pilih Topik Grammar"
      >
        <div className="topics-mobile-search">
          <input
            type="search"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Cari topik (mis. modal, pasif, if)…"
            aria-label="Cari topik grammar"
          />
        </div>
        <BasicsTopicPicker filter={filter} query={search} onChange={topic => { selectTopic(topic); setSearch(""); }} />
      </BottomSheet>
    </>
  );
}
