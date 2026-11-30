import { useEffect, useState } from "react";
import {
  PLAYBOOKS,
  getPlaybookById,
  playbookExampleText,
  type Playbook,
  type PlaybookSituation,
} from "../grammar/playbooks";
import { useLocale } from "../i18n/LocaleContext";
import { SpokenSentence } from "./SpokenSentence";

type PlaybookTab = "mapping" | "cheatsheet" | "quiz";

function SituationCard({
  situation,
  index,
}: {
  situation: PlaybookSituation;
  index: number;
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
    <article className="playbook-situation-card">
      <div className="playbook-situation-header">
        <span className="playbook-step-num" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <h3 className="playbook-situation-title">{t(situation.title)}</h3>
          <div className="playbook-main-tense-row">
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
    </article>
  );
}

function PlaybookQuiz({ playbook }: { playbook: Playbook }) {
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
              en: `You picked the right tense on ${score} out of ${playbook.quiz.length} questions.`,
              id: `Kamu memilih tense yang tepat pada ${score} dari ${playbook.quiz.length} pertanyaan.`,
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
      </div>

      <p className="playbook-quiz-instruction">
        {t({
          en: "Which main tense or structure fits best to answer this question?",
          id: "Tense atau pola utama mana yang paling pas untuk menjawab pertanyaan ini?",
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

export function PlaybookPractice({
  initialPlaybookId,
  onStartRoleplay,
}: {
  initialPlaybookId?: string;
  onStartRoleplay?: (starterId: string) => void;
}) {
  const { t } = useLocale();
  const [selectedId, setSelectedId] = useState(
    () => (initialPlaybookId && getPlaybookById(initialPlaybookId)?.id) || PLAYBOOKS[0].id,
  );
  const [tab, setTab] = useState<PlaybookTab>("mapping");

  useEffect(() => {
    if (initialPlaybookId && getPlaybookById(initialPlaybookId)) {
      setSelectedId(initialPlaybookId);
      setTab("mapping");
    }
  }, [initialPlaybookId]);

  const playbook = getPlaybookById(selectedId) ?? PLAYBOOKS[0];

  function selectPlaybook(id: string) {
    setSelectedId(id);
    setTab("mapping");
  }

  return (
    <main className="card playbook-page" aria-label={t({ en: "Real-Life Playbooks", id: "Playbook Situasi Nyata" })}>
      <div className="playbook-picker" role="tablist" aria-label={t({ en: "Choose a playbook", id: "Pilih playbook" })}>
        {PLAYBOOKS.map((item) => {
          const active = item.id === playbook.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`playbook-pill ${active ? "active" : ""}`}
              onClick={() => selectPlaybook(item.id)}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{t(item.title)}</span>
            </button>
          );
        })}
      </div>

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
        {onStartRoleplay && (
          <button
            type="button"
            className="btn btn-primary playbook-chat-cta"
            onClick={() => onStartRoleplay(playbook.roleplayStarterId)}
          >
            💬 {t({ en: "Practice in AI Chat →", id: "Latih Simulasi di Chat →" })}
          </button>
        )}
      </header>

      <div className="playbook-tabs" role="tablist" aria-label={t({ en: "Playbook sections", id: "Bagian playbook" })}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mapping"}
          className={`btn ${tab === "mapping" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setTab("mapping")}
        >
          🗺️ {t({ en: "Tense Mapping", id: "Pemetaan Tense" })}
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
            <SituationCard key={situation.id} situation={situation} index={index} />
          ))}
        </div>
      )}

      {tab === "cheatsheet" && (
        <div className="playbook-cheatsheet-view">
          <section className="playbook-section-box">
            <h3>{t({ en: "Quick Cheat Sheet", id: "Ringkasan Cepat (Cheat Sheet)" })}</h3>
            <div className="playbook-table-wrap">
              <table className="playbook-cheat-table">
                <thead>
                  <tr>
                    <th>{t({ en: "Situation", id: "Situasi / Pertanyaan" })}</th>
                    <th>{t({ en: "Main Tense", id: "Tense Utama" })}</th>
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
          </section>

          <section className="playbook-section-box">
            <h3>{t({ en: "Think in Time, Not Labels", id: "Fokus pada Waktu Kejadian" })}</h3>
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
      )}

      {tab === "quiz" && <PlaybookQuiz key={playbook.id} playbook={playbook} />}
    </main>
  );
}
