import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  PLAYBOOKS,
  PLAYBOOK_CATEGORIES,
  PLAYBOOK_LAYER_META,
  getPlaybookById,
  playbookExampleText,
  type Playbook,
  type PlaybookId,
  type PlaybookSituation,
  type PlaybookGrammarLink,
} from "../grammar/playbooks";
import { BASICS_LABELS, TENSE_LABELS } from "../grammar/labels";
import { getSentenceFocusGroups } from "../grammar/sentenceSettings";
import { buildAppHref, getAppBase, type RouteDetail, type PracticeRouteOptions } from "../routing";
import { useLocale } from "../i18n/LocaleContext";
import { SpokenSentence } from "./SpokenSentence";
import { useDesktopLayout } from "./useDesktopLayout";

type PlaybookTab = "mapping" | "cheatsheet" | "quiz";
type CompanionTab = "cheatsheet" | "quiz";
type GrammarMode = "explorer" | "basics" | "sentences";
type NavigateGrammar = (mode: GrammarMode, detail: RouteDetail, options?: PracticeRouteOptions) => void;

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function GrammarLinks({ links, onNavigateRoute }: {
  links: PlaybookGrammarLink[];
  onNavigateRoute?: NavigateGrammar;
}) {
  const { locale, t } = useLocale();
  return (
    <nav className="playbook-grammar-links" aria-label={t({ en: "Explore this grammar", id: "Pelajari grammar ini" })}>
      {links.map((link) => {
        const mode = link.kind === "tense" ? "explorer" : link.kind === "topic" ? "basics" : "sentences";
        const options: PracticeRouteOptions | undefined = link.kind === "topic" ? { view: "guide" } : undefined;
        const name = link.label ? t(link.label) : link.kind === "tense" ? TENSE_LABELS[link.id]
          : link.kind === "topic" ? BASICS_LABELS[link.id]
          : getSentenceFocusGroups(locale).flatMap((group) => group.items).find((item) => item.value === link.id)?.label;
        const action = link.kind === "sentence" ? t({ en: "Practice", id: "Latihan" }) : t({ en: "Study", id: "Pelajari" });
        return (
          <a key={`${link.kind}-${link.id}`} href={buildAppHref(locale, mode, getAppBase(), link.id, options)}
            onClick={(event) => {
              if (!onNavigateRoute || !isPlainLeftClick(event)) return;
              event.preventDefault();
              onNavigateRoute(mode, link.id, options);
            }}>
            {action}: {name}
          </a>
        );
      })}
    </nav>
  );
}

function SituationCard({
  situation,
  index,
  highlighted = false,
  onNavigateRoute,
}: {
  situation: PlaybookSituation;
  index: number;
  highlighted?: boolean;
  onNavigateRoute?: NavigateGrammar;
}) {
  const { locale, t } = useLocale();
  const fullExample = playbookExampleText(situation.exampleSegments);

  const legend = situation.exampleSegments.reduce<
    Array<{ tone: NonNullable<PlaybookSituation["exampleSegments"][number]["tone"]>; label: string }>
  >((acc, seg) => {
    if (seg.tone && seg.grammarLabel && !acc.some((item) => item.label === seg.grammarLabel)) {
      acc.push({ tone: seg.tone, label: seg.grammarLabel });
    }
    return acc;
  }, []);

  return (
    <article
      id={`playbook-situation-${situation.id}`}
      className={`playbook-situation-card${highlighted ? " is-highlighted" : ""}`}
    >
      <div className="playbook-situation-header">
        <span className="playbook-step-num" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <h3 className="playbook-situation-title">{t(situation.title)}</h3>
          <div className="playbook-main-tense-row">
            <span className={`tag playbook-layer layer-${situation.mainLayer}`}>
              <span aria-hidden="true">{PLAYBOOK_LAYER_META[situation.mainLayer].icon}</span>{" "}
              {t(PLAYBOOK_LAYER_META[situation.mainLayer].label)}
            </span>
            <span className="tag tag-tense">{situation.mainTense}</span>
            <code className="playbook-formula-inline">{situation.mainFormula}</code>
          </div>
        </div>
      </div>

      <p className="playbook-purpose">{t(situation.purpose)}</p>

      {situation.supporting.length > 0 && (
        <div className="playbook-support-box">
          <strong className="playbook-sub-label">
            {t({ en: "Supporting grammar", id: "Tense / pola pendukung" })}
          </strong>
          <ul className="playbook-support-list">
            {situation.supporting.map((sup) => (
              <li key={`${situation.id}-${sup.tense}`}>
                <span className="playbook-support-name">{sup.tense}</span>{" "}
                <code className="playbook-formula-mini">({sup.formula})</code>
                {" → "}
                <span>{t(sup.use)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="playbook-example-box">
        <div className="playbook-example-top">
          <strong className="playbook-sub-label">
            {t({ en: "Example answer", id: "Contoh jawaban" })}
          </strong>
          {legend.length > 0 && (
            <div className="playbook-legend">
              {legend.map((item) => (
                <span
                  key={item.label}
                  className={`playbook-legend-pill tone-${item.tone}`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <p className="playbook-example-text" lang="en">
          “
          {situation.exampleSegments.map((seg, idx) =>
            seg.tone ? (
              <mark
                key={idx}
                className={`playbook-hl tone-${seg.tone}`}
                title={seg.grammarLabel}
              >
                {seg.text}
              </mark>
            ) : (
              <span key={idx}>{seg.text}</span>
            ),
          )}
          ”
        </p>

        {locale === "id" && (
          <p className="playbook-example-translation">{situation.exampleTranslation}</p>
        )}

        <div className="playbook-audio-row">
          <SpokenSentence text={fullExample} />
        </div>
      </div>
      {situation.commonMistake && (
        <div className="playbook-mistake-box">
          <strong className="playbook-sub-label">{t({ en: "Watch out", id: "Kesalahan umum" })}</strong>
          <p className="playbook-mistake-wrong" lang="en">
            <span className="sr-only">{t({ en: "Incorrect:", id: "Salah:" })} </span>
            <span aria-hidden="true">✕ </span><s>{situation.commonMistake.wrong}</s>
          </p>
          <p className="playbook-mistake-right" lang="en">
            <span className="sr-only">{t({ en: "Correct:", id: "Benar:" })} </span>
            <span aria-hidden="true">✓ </span>{situation.commonMistake.right}
          </p>
          <p>{t(situation.commonMistake.note)}</p>
        </div>
      )}
      {situation.links && <GrammarLinks links={situation.links} onNavigateRoute={onNavigateRoute} />}
    </article>
  );
}

export function PlaybookQuiz({ playbook }: { playbook: Playbook }) {
  const { locale, t } = useLocale();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = playbook.quiz[index];
  const isCorrect = selected === item.answer;

  function choose(option: string) {
    if (selected !== null) return;
    setSelected(option);
    if (option === item.answer) {
      setScore((prev) => prev + 1);
    }
  }

  function next() {
    if (index + 1 < playbook.quiz.length) {
      setIndex((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <section className="playbook-quiz-card">
        <div className="feedback feedback-ok" role="status">
          <strong>
            {t({ en: "Reflex quiz complete!", id: "Latihan refleks selesai!" })}
          </strong>
          <p>
            {t({
              en: `You answered ${score} out of ${playbook.quiz.length} questions correctly.`,
              id: `Kamu menjawab ${score} dari ${playbook.quiz.length} pertanyaan dengan benar.`,
            })}
          </p>
        </div>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={restart}>
            {t({ en: "Try again", id: "Ulangi latihan" })}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="playbook-quiz-card" aria-label={t({ en: "Quick reflex quiz", id: "Latihan refleks cepat" })}>
      <div className="playbook-quiz-meta">
        <span>
          {t({ en: "Question", id: "Pertanyaan" })} {index + 1} / {playbook.quiz.length}
        </span>
        <span className="tag tag-form">{t(item.situationCue)}</span>
        <span className="tag tag-form">{item.kind === "response"
          ? t({ en: "Natural response", id: "Respons natural" })
          : t({ en: "Language pattern", id: "Pola kalimat" })}</span>
      </div>

      <p className="playbook-quiz-instruction">
        {item.kind === "response" ? t({
          en: "Which response best fits this situation? Consider meaning, grammar, and politeness.",
          id: "Respons mana yang paling sesuai dengan situasi ini? Perhatikan makna, grammar, dan kesopanan.",
        }) : t({
          en: "Choose the grammar pattern or form that best fits the prompt.",
          id: "Pilih pola grammar atau bentuk yang paling sesuai dengan soal.",
        })}
      </p>

      <div className="playbook-quiz-prompt">
        <SpokenSentence text={item.prompt} />
        {locale === "id" && (
          <p className="playbook-example-translation">{item.promptTranslation}</p>
        )}
      </div>

      <div className="playbook-quiz-options" role="group" aria-label={t({ en: "Answer options", id: "Pilihan jawaban" })}>
        {item.options.map((option) => {
          const picked = selected === option;
          const correctOption = selected !== null && option === item.answer;
          const wrongOption = picked && option !== item.answer;
          return (
            <button
              key={option}
              type="button"
              disabled={selected !== null}
              className={`playbook-quiz-option ${correctOption ? "is-correct" : ""} ${wrongOption ? "is-wrong" : ""}`}
              onClick={() => choose(option)}
            >
              <span>{option}</span>
              {correctOption && <span aria-hidden="true">✓</span>}
              {wrongOption && <span aria-hidden="true">✕</span>}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className={`feedback ${isCorrect ? "feedback-ok" : "feedback-bad"}`} role="status">
          <strong>
            {isCorrect
              ? t({ en: "Spot on!", id: "Tepat sekali!" })
              : t({
                  en: `Best fit: ${item.answer}`,
                  id: `Yang paling pas: ${item.answer}`,
                })}
          </strong>
          <p>{t(item.explanation)}</p>
        </div>
      )}

      {selected !== null && (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={next}>
            {index + 1 < playbook.quiz.length
              ? t({ en: "Next question →", id: "Pertanyaan berikutnya →" })
              : t({ en: "See result", id: "Lihat hasil" })}
          </button>
        </div>
      )}
    </section>
  );
}

function PlaybookCheatSheet({
  playbook,
  compact = false,
}: {
  playbook: Playbook;
  compact?: boolean;
}) {
  const { t } = useLocale();
  return (
    <div className="playbook-cheatsheet-view">
      <section className="playbook-section-box">
        <h3>{t({ en: "Quick Cheat Sheet", id: "Ringkasan Cepat (Cheat Sheet)" })}</h3>
        {compact ? (
          <div className="playbook-cheat-list">
            {playbook.situations.map((item) => (
              <div key={item.id} className="playbook-cheat-row-card">
                <div className="playbook-cheat-row-top">
                  <strong>{t(item.cheatLabel)}</strong>
                  <span className="tag tag-tense">{item.mainTense}</span>
                </div>
                <div>
                  <code className="playbook-formula-inline">{item.mainFormula}</code>
                </div>
                <p className="playbook-cheat-support">
                  {t({ en: "Supporting:", id: "Pendukung:" })} {t(item.cheatSupport)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="playbook-table-wrap">
            <table className="playbook-cheat-table">
              <thead>
                <tr>
                  <th>{t({ en: "Situation", id: "Situasi / Pertanyaan" })}</th>
                  <th>{t({ en: "Main Pattern", id: "Pola Utama" })}</th>
                  <th>{t({ en: "Formula", id: "Pola Rumus" })}</th>
                  <th>{t({ en: "Supporting", id: "Pendukung" })}</th>
                </tr>
              </thead>
              <tbody>
                {playbook.situations.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{t(item.cheatLabel)}</strong></td>
                    <td><span className="tag tag-tense">{item.mainTense}</span></td>
                    <td><code className="playbook-formula-inline">{item.mainFormula}</code></td>
                    <td>{t(item.cheatSupport)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="playbook-section-box">
        <h3>{t({ en: "Match the Pattern to Your Meaning", id: "Sesuaikan Pola dengan Maksudmu" })}</h3>
        <div className="playbook-mental-grid">
          {playbook.mentalModel.map((row, idx) => (
            <div key={idx} className="playbook-mental-card">
              <span>{t(row.cue)}</span>
              <code className="playbook-formula-inline">{row.pattern}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="playbook-section-box">
        <h3>{t({ en: "Practical Tips", id: "Tips Praktis" })}</h3>
        <div className="playbook-tips-list">
          {playbook.tips.map((tip, idx) => (
            <div key={idx} className="playbook-tip-card">
              <strong>{t(tip.title)}</strong>
              <p>{t(tip.detail)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PlaybookPractice({
  initialPlaybookId,
  onStartRoleplay,
  onNavigateRoute,
  onSelectPlaybook,
}: {
  initialPlaybookId?: string;
  onStartRoleplay?: (starterId: string) => void;
  onNavigateRoute?: NavigateGrammar;
  onSelectPlaybook?: (id: PlaybookId) => void;
}) {
  const desktop = useDesktopLayout();
  const { locale, t } = useLocale();
  const [selectedId, setSelectedId] = useState(
    () => (initialPlaybookId && getPlaybookById(initialPlaybookId)?.id) || PLAYBOOKS[0].id,
  );
  const [tab, setTab] = useState<PlaybookTab>("mapping");
  const [companionTab, setCompanionTab] = useState<CompanionTab>("cheatsheet");
  const [activeSituationId, setActiveSituationId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const mainScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setSelectedId(getPlaybookById(initialPlaybookId ?? "")?.id ?? PLAYBOOKS[0].id);
    setTab("mapping");
    setActiveSituationId(null);
  }, [initialPlaybookId]);

  const playbook = getPlaybookById(selectedId) ?? PLAYBOOKS[0];
  const query = search.trim().toLocaleLowerCase();
  const categories = PLAYBOOK_CATEGORIES.map((category) => ({
    ...category,
    items: PLAYBOOKS.filter((item) => item.category === category.id &&
      (!desktop || !query || [t(item.title), t(item.subtitle), t(item.badge), t(category.label),
        ...item.situations.flatMap((situation) => [t(situation.title), situation.mainTense])]
        .join(" ").toLocaleLowerCase().includes(query))),
  })).filter((category) => category.items.length > 0);

  function selectPlaybook(id: PlaybookId) {
    setSelectedId(id);
    onSelectPlaybook?.(id);
    setTab("mapping");
    setActiveSituationId(null);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToSituation(situationId: string) {
    setActiveSituationId(situationId);
    const target = document.getElementById(`playbook-situation-${situationId}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const roleplayStarterId = playbook.roleplayStarterId;
  const hero = (
    <header className="playbook-hero">
      <div className="playbook-hero-text">
        <div className="playbook-hero-badges">
          <span className="tag tag-tense">
            {playbook.icon} {t(playbook.badge)}
          </span>
          <span className="tag tag-form">
            {playbook.situations.length}{" "}
            {t({ en: "situations", id: "situasi" })}
          </span>
        </div>
        <h2>{t(playbook.title)}</h2>
        <p>{t(playbook.subtitle)}</p>
      </div>
      {onStartRoleplay && roleplayStarterId && (
        <button
          type="button"
          className="btn btn-primary playbook-chat-cta"
          onClick={() => onStartRoleplay(roleplayStarterId)}
        >
          💬 {t({ en: "Practice in AI Chat →", id: "Latih Simulasi di Chat →" })}
        </button>
      )}
    </header>
  );

  if (desktop) {
    return (
      <section
        className="sentence-workspace playbooks-workspace"
        aria-label={t({ en: "Real-Life Playbooks", id: "Playbook Situasi Nyata" })}
      >
        <aside
          className="sentence-settings-sidebar playbooks-sidebar"
          aria-labelledby="playbooks-sidebar-title"
        >
          <div className="sentence-settings-header">
            <h2 id="playbooks-sidebar-title">Playbooks</h2>
            <p>
              {t({
                en: "Choose a real-life scenario to explore useful language patterns.",
                id: "Pilih skenario percakapan nyata untuk mempelajari pola kalimat.",
              })}
            </p>
          </div>
          <div className="sentence-settings-body">
            <label className="playbooks-search">
              <span>{t({ en: "Search playbooks", id: "Cari playbook" })}</span>
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
                placeholder={t({ en: "Scenario or grammar…", id: "Skenario atau grammar…" })} />
            </label>
            {categories.length === 0 && <p role="status">{t({ en: "No playbooks found. Try another search.", id: "Playbook tidak ditemukan. Coba pencarian lain." })}</p>}
            <div
              className="playbooks-sidebar-list"
              role="group"
              aria-label={t({ en: "Choose a playbook", id: "Pilih playbook" })}
            >
              {categories.map((category) => (
                <div key={category.id} className="playbooks-category" role="group" aria-label={t(category.label)}>
                  <h3 className="playbooks-category-title"><span aria-hidden="true">{category.icon}</span> {t(category.label)}</h3>
                  {category.items.map((item) => {
                    const active = item.id === playbook.id;
                    return (
                      <a
                        key={item.id}
                        href={buildAppHref(locale, "playbooks", getAppBase(), item.id)}
                        aria-current={active ? "page" : undefined}
                        className={`playbooks-nav-item ${active ? "active" : ""}`}
                        onClick={(event) => {
                          if (!isPlainLeftClick(event)) return;
                          event.preventDefault();
                          selectPlaybook(item.id);
                        }}
                      >
                        <span className="playbooks-nav-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="playbooks-nav-text">
                          <strong>{t(item.title)}</strong>
                          <small>
                            {t(item.badge)} · {item.situations.length}{" "}
                            {t({ en: "situations", id: "situasi" })}
                          </small>
                        </span>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>

            <nav
              className="playbooks-jump-section"
              aria-label={t({ en: "Jump to situation", id: "Loncat ke situasi" })}
            >
              <h3 className="playbooks-jump-heading">
                {t({ en: "Situations in this playbook", id: "Situasi di playbook ini" })}
              </h3>
              {playbook.situations.map((situation, index) => {
                const active = activeSituationId === situation.id;
                return (
                  <button
                    key={situation.id}
                    type="button"
                    className={`playbooks-jump-item ${active ? "active" : ""}`}
                    onClick={() => jumpToSituation(situation.id)}
                  >
                    <span className="playbooks-jump-num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="playbooks-jump-label">{t(situation.cheatLabel)}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <main ref={mainScrollRef} className="playbooks-main-column">
          <div className="playbooks-main-inner">
            {hero}
            <div className="playbook-situation-list">
              {playbook.situations.map((situation, index) => (
                <SituationCard
                  key={situation.id}
                  situation={situation}
                  index={index}
                  highlighted={activeSituationId === situation.id}
                  onNavigateRoute={onNavigateRoute}
                />
              ))}
            </div>
          </div>
        </main>

        <aside
          className="sentence-study-panel playbooks-companion-panel"
          aria-labelledby="playbooks-companion-title"
        >
          <div className="sentence-study-header">
            <h2 id="playbooks-companion-title">
              {t({ en: "Playbook Companion", id: "Pendamping Playbook" })}
            </h2>
          </div>
          <div
            className="sentence-study-views"
            role="group"
            aria-label={t({ en: "Companion view", id: "Tampilan pendamping" })}
          >
            <button
              type="button"
              aria-pressed={companionTab === "cheatsheet"}
              onClick={() => setCompanionTab("cheatsheet")}
            >
              ⚡ {t({ en: "Cheat Sheet", id: "Cheat Sheet" })}
            </button>
            <button
              type="button"
              aria-pressed={companionTab === "quiz"}
              onClick={() => setCompanionTab("quiz")}
            >
              🎯 {t({ en: "Reflex Quiz", id: "Latihan Refleks" })}
            </button>
          </div>
          <div className="sentence-study-body">
            {companionTab === "cheatsheet" ? (
              <PlaybookCheatSheet playbook={playbook} compact />
            ) : (
              <PlaybookQuiz key={playbook.id} playbook={playbook} />
            )}
          </div>
        </aside>
      </section>
    );
  }

  return (
    <main className="card playbook-page" aria-label={t({ en: "Real-Life Playbooks", id: "Playbook Situasi Nyata" })}>
      <div className="playbook-picker playbook-picker-grouped" role="group" aria-label={t({ en: "Choose a playbook", id: "Pilih playbook" })}>
        {categories.map((category) => (
          <div key={category.id} className="playbooks-category" role="group" aria-label={t(category.label)}>
            <h3 className="playbooks-category-title"><span aria-hidden="true">{category.icon}</span> {t(category.label)}</h3>
            <div className="playbook-category-pills">
              {category.items.map((item) => {
                const active = item.id === playbook.id;
                return (
                  <a
                    key={item.id}
                    href={buildAppHref(locale, "playbooks", getAppBase(), item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`playbook-pill ${active ? "active" : ""}`}
                    onClick={(event) => {
                      if (!isPlainLeftClick(event)) return;
                      event.preventDefault();
                      selectPlaybook(item.id);
                    }}
                  >
                    <span aria-hidden="true">{item.icon}</span>
                    <span>{t(item.title)}</span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {hero}

      <div className="playbook-tabs" role="tablist" aria-label={t({ en: "Playbook sections", id: "Bagian playbook" })}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mapping"}
          className={`btn ${tab === "mapping" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setTab("mapping")}
        >
          🗺️ {t({ en: "Language Map", id: "Peta Pola Kalimat" })}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "cheatsheet"}
          className={`btn ${tab === "cheatsheet" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setTab("cheatsheet")}
        >
          ⚡ {t({ en: "Cheat Sheet & Tips", id: "Cheat Sheet & Tips" })}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quiz"}
          className={`btn ${tab === "quiz" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setTab("quiz")}
        >
          🎯 {t({ en: "Reflex Quiz", id: "Latihan Refleks" })}
        </button>
      </div>

      {tab === "mapping" && (
        <div className="playbook-situation-list">
          {playbook.situations.map((situation, index) => (
            <SituationCard key={situation.id} situation={situation} index={index} onNavigateRoute={onNavigateRoute} />
          ))}
        </div>
      )}

      {tab === "cheatsheet" && <PlaybookCheatSheet playbook={playbook} />}

      {tab === "quiz" && <PlaybookQuiz key={playbook.id} playbook={playbook} />}
    </main>
  );
}
