import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { PERSONAL_PROMPTS, type PersonalPrompt } from "../grammar/story/personal";
import { personalSentences } from "../grammar/story/personalSentences.js";
import { StoryWritingGuide } from "./StoryWritingGuide";
import { SpokenSentence } from "./SpokenSentence";
import { VoiceInputBar } from "./VoiceInputBar";
import { BottomSheet } from "./BottomSheet";
import { getBasicsTopicGuide } from "../grammar/basics/topicGuidesEn";
import { useLocale } from "../i18n/LocaleContext";
import { BASICS_LABELS } from "../grammar/labels";
import { writingHintsFor, type WritingHint } from "../grammar/story/writingHints";

interface Review {
  strength: string;
  sentences: { original: string; revision: string; feedback: string }[];
  nextStep: string;
}

const HISTORY_KEY = "grammar-app-personal-story-history";

function readHistory(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string").slice(-10) : [];
  } catch {
    return [];
  }
}

function randomPrompt(history: string[], currentId?: string): PersonalPrompt {
  const date = new Date();
  const eligible = PERSONAL_PROMPTS.filter(item =>
    item.id !== currentId && (item.id !== "day-highlight" || date.getHours() >= 15));
  const unseen = eligible.filter(item => !history.includes(item.id));
  const choices = unseen.length ? unseen : eligible;
  return choices[Math.floor(Math.random() * choices.length)];
}

export function PersonalStoryPractice({ desktop = false, modeSwitch }: {
  desktop?: boolean;
  modeSwitch?: ReactNode;
} = {}) {
  const { locale, t } = useLocale();
  const [history, setHistory] = useState(readHistory);
  const [prompt, setPrompt] = useState(() => randomPrompt(readHistory()));
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [review, setReview] = useState<Review | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState<WritingHint | null>(null);
  const [asideTab, setAsideTab] = useState<"guide" | "feedback">("guide");
  const pending = useRef<AbortController | null>(null);
  const answer = drafts[prompt.id] ?? "";
  const grammarLabel = locale === "en" ? prompt.grammar.replace("untuk saran", "for suggestions").replace("untuk kemungkinan", "for possibilities").replace("untuk solusi", "for solutions").replace("untuk pendapat", "for opinions").replace("untuk gagasan", "for ideas") : prompt.grammar;
  const hints = writingHintsFor(prompt, locale);
  const activeDesktopHint = hint && hints.some(h => h.label === hint.label) ? hints.find(item => item.label === hint.label)! : (hints[0] ?? null);
  const sentences = personalSentences(answer);
  const sentenceCount = sentences.filter(sentence => /[a-zA-Z]/.test(sentence)).length;

  useEffect(() => {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
    setHint(null);
    setReview(null);
    setNotice("");
  }, [locale]);

  useEffect(() => () => { pending.current?.abort(); pending.current = null; }, []);
  useEffect(() => {
    setHistory(current => {
      const recent = [...current.filter(id => id !== prompt.id), prompt.id].slice(-10);
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(recent)); } catch { /* Storage is optional. */ }
      return recent;
    });
  }, [prompt.id]);

  function select(next: PersonalPrompt) {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
    setReview(null);
    setNotice("");
    setHint(null);
    setPrompt(next);
  }

  function insertWord(word: string) {
    setDrafts(current => {
      const prev = current[prompt.id] ?? "";
      const next = prev.trim().length === 0 ? word : `${prev.trimEnd()} ${word}`;
      return { ...current, [prompt.id]: next };
    });
    setReview(null);
    setNotice("");
  }

  function nextPrompt() {
    select(randomPrompt(history, prompt.id));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (pending.current) return;
    if (!answer.trim()) { setNotice(t({ id: "Tulis ceritamu terlebih dahulu.", en: "Write your story first." })); return; }
    if (sentenceCount < 3) { setNotice(t({ id: "Tulis minimal 3 kalimat untuk meminta umpan balik.", en: "Write at least 3 sentences to request feedback." })); return; }
    if (answer.length > 8000) { setNotice(t({ id: "Cerita dapat berisi hingga 8.000 karakter.", en: "Your story can contain up to 8,000 characters." })); return; }
    const controller = new AbortController();
    pending.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 75_000);
    setBusy(true);
    setNotice("");
    setReview(null);
    try {
      const response = await fetch("/api/story", {
        method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "personal", locale, story: answer.trim(), scenario: prompt.question,
          missions: [{ label: grammarLabel, formula: locale === "en" ? hints[0].explanation : prompt.formula }] }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(typeof data?.message === "string" ? data.message
          : data?.error === "unconfigured" ? t({ id: "Tutor AI belum diaktifkan.", en: "The AI tutor is not configured yet." })
            : t({ id: "Tutor AI belum tersedia. Coba lagi.", en: "The AI tutor is unavailable. Please try again." }));
      }
      if (typeof data?.strength !== "string" || typeof data.nextStep !== "string"
        || !Array.isArray(data.sentences) || data.sentences.length !== sentences.length
        || !sentences.every((original, index) => {
          const row = data.sentences[index];
          return row?.original === original && typeof row.revision === "string" && typeof row.feedback === "string";
        })) {
        throw new Error(t({ id: "Jawaban tutor belum dapat diproses. Coba lagi.", en: "The tutor response could not be processed. Please try again." }));
      }
      if (pending.current === controller) {
        setReview(data);
        setAsideTab("feedback");
      }
    } catch (error) {
      if (pending.current === controller) setNotice(!navigator.onLine
        ? t({ id: "Koneksi internet terputus. Ceritamu tetap tersimpan di kotak jawaban.", en: "You are offline. Your story is still in the answer box." })
        : error instanceof Error && error.name !== "AbortError" ? error.message : t({ id: "Tutor terlalu lama merespons. Coba lagi.", en: "The tutor took too long to respond. Please try again." }));
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === controller) { pending.current = null; setBusy(false); }
    }
  }

  const reviewContent = review && (
    <section className="feedback feedback-reveal" aria-label={t({ id: "Umpan balik tutor", en: "Tutor feedback" })} role="status">
      <strong>{t({ id: "Umpan balik tutor", en: "Tutor feedback" })}</strong><p>{review.strength}</p>
      <ol className="personal-review-list" aria-label={t({ id: "Umpan balik per kalimat", en: "Sentence-by-sentence feedback" })}>
        {review.sentences.map((row, index) => <li key={index}>
          <strong>{t({ id: "Kalimat", en: "Sentence" })} {index + 1}{row.revision ? "" : t({ id: " \u00b7 Sudah tepat", en: " \u00b7 Looks good" })}</strong>
          <p lang="en">{row.original}</p>
          {row.revision && <>
            <strong>{t({ id: "Saran perbaikan", en: "Suggested revision" })}</strong>
            <SpokenSentence text={row.revision} />
            <p>{row.feedback}</p>
          </>}
        </li>)}
      </ol>
      {review.nextStep && <><strong>{t({ id: "Kembangkan cerita", en: "Develop your story" })}</strong><p>{review.nextStep}</p></>}
    </section>
  );

  if (desktop) {
    return <>
      <aside className="qa-desktop-sidebar" aria-label={t({ id: "Daftar topik menulis", en: "Writing topics" })}>
        {modeSwitch && <div className="qa-sidebar-mode-switch">{modeSwitch}</div>}
        <div className="qa-sidebar-controls">
          <button type="button" className="btn btn-ghost qa-random-btn" disabled={busy} onClick={nextPrompt}>
            ↻ {t({ id: "Acak Pertanyaan", en: "Random Question" })}
          </button>
        </div>
        <div className="qa-sidebar-list-head">{t({ id: "Topik Tulisan", en: "Writing Topics" })} ({PERSONAL_PROMPTS.length})</div>
        <div className="qa-scenario-list" role="list">
          {PERSONAL_PROMPTS.map(item => {
            const active = item.id === prompt.id;
            const hasDraft = Boolean(drafts[item.id]?.trim());
            return (
              <button
                key={item.id}
                type="button"
                className={`qa-scenario-item ${active ? "active" : ""}`}
                aria-current={active ? "true" : undefined}
                disabled={busy}
                onClick={() => select(item)}
              >
                <span className="qa-scenario-item-title">{item.question}</span>
                <span className="qa-scenario-item-meta">
                  <span>{locale === "en" ? item.grammar.replace("untuk saran", "for suggestions").replace("untuk kemungkinan", "for possibilities").replace("untuk solusi", "for solutions").replace("untuk pendapat", "for opinions").replace("untuk gagasan", "for ideas") : item.grammar}</span>
                  {hasDraft && <span className="qa-playbook-mini-badge">Draft</span>}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="qa-desktop-main story-desktop-main">
        <main className="card story-challenge-card personal-story story-desktop-card">
          <section className="story-scenario-box personal-prompt">
            <p className="story-box-eyebrow">{t({ id: "Topik tulisan", en: "Writing topic" })}</p>
            <h2 className="story-scenario-title">{prompt.question}</h2>
            {locale === "id" && <p className="story-scenario-prompt">{prompt.translation}</p>}
            <button type="button" className="btn btn-ghost personal-next" disabled={busy} onClick={nextPrompt}>↻ {t({ id: "Ganti pertanyaan", en: "Change question" })}</button>
          </section>

          <form className="writing-answer-form" onSubmit={submit}>
            <div className="sentence-answer-block">
              <label className="sentence-answer-label" htmlFor="personal-story-answer">{t({ id: "Tulisan Anda", en: "Your writing" })}</label>
              <div className="qa-composer sentence-composer">
                <textarea id="personal-story-answer" rows={6} maxLength={8000} value={answer} disabled={busy}
                  onChange={event => { setDrafts(current => ({ ...current, [prompt.id]: event.target.value })); setReview(null); setNotice(""); }}
                  placeholder={t({ id: "Tulis jawaban dalam bahasa Inggris\u2026", en: "Write your answer in English\u2026" })} />
                <div className="qa-composer-tools">
                  <VoiceInputBar compact multiline value={answer} disabled={busy} onChange={value => { setDrafts(current => ({ ...current, [prompt.id]: value })); setReview(null); setNotice(""); }} />
                  <button type="submit" className="btn btn-primary qa-send" disabled={busy || sentenceCount < 3}>{busy ? t({ id: "Memeriksa\u2026", en: "Checking\u2026" }) : t({ id: "Minta umpan balik", en: "Request feedback" })} ↗</button>
                </div>
              </div>
            </div>
            <p className="personal-sentence-count" aria-live="polite">{sentenceCount} {t({ id: "dari minimal 3 kalimat", en: "of at least 3 sentences" })}{sentenceCount < 3 ? t({ id: " \u00b7 Pisahkan kalimat dengan titik, tanda tanya, atau tanda seru.", en: " \u00b7 Separate sentences with a period, question mark, or exclamation mark." }) : ""}</p>
            {notice && <p role="status">{notice}</p>}
          </form>
        </main>
      </div>

      <aside className="qa-desktop-aside" aria-label={t({ id: "Bantuan menulis dan umpan balik", en: "Writing help and feedback" })}>
        <div className="qa-aside-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={asideTab === "guide"} className={asideTab === "guide" ? "active" : ""} onClick={() => setAsideTab("guide")}>
            {t({ id: "Bantuan Menulis", en: "Writing Help" })}
          </button>
          <button type="button" role="tab" aria-selected={asideTab === "feedback"} className={asideTab === "feedback" ? "active" : ""} onClick={() => setAsideTab("feedback")}>
            {t({ id: "Umpan Balik", en: "Feedback" })}{review ? " •" : ""}
          </button>
        </div>
        <div className="qa-aside-body">
          {asideTab === "guide" ? (
            <div className="qa-analysis-stack">
              <StoryWritingGuide key={prompt.id} prompt={prompt} />
              <details className="qa-analysis-card personal-extra-patterns">
                <summary>{t({ id: "Pola tambahan sesuai topik", en: "More patterns for this topic" })}</summary>
                <div className="story-missions-header">
                  <span className="story-box-eyebrow">{t({ id: "Pola kalimat", en: "Sentence patterns" })}</span>
                  <span className="personal-optional">{t({ id: "Opsional", en: "Optional" })}</span>
                </div>
                <div className="personal-hints">
                  {hints.map(item => (
                    <button
                      type="button"
                      key={item.label}
                      className={`story-mission-chip personal-hint-${item.category} ${activeDesktopHint?.label === item.label ? "passed" : ""}`}
                      onClick={() => setHint(item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {activeDesktopHint && (
                  <div className="sheet-content-stack">
                    <p>{activeDesktopHint.explanation}</p>
                    <div className="story-sample-card">
                      <div className="feedback-answer">
                        <SpokenSentence text={activeDesktopHint.example} />
                      </div>
                    </div>
                    {activeDesktopHint.topic && (
                      <details className="personal-tutor-info">
                        <summary>{t({ id: "Materi", en: "Learn more:" })} {BASICS_LABELS[activeDesktopHint.topic]}</summary>
                        <p>{getBasicsTopicGuide(activeDesktopHint.topic, locale).summary}</p>
                        {getBasicsTopicGuide(activeDesktopHint.topic, locale).rules.map(rule => (
                          <p key={rule.label}><strong>{rule.label}</strong><br />{rule.detail}</p>
                        ))}
                      </details>
                    )}
                  </div>
                )}
              </details>

              <section className="qa-analysis-card" aria-label={t({ id: "Ide kata", en: "Word ideas" })}>
                <span className="story-box-eyebrow">{t({ id: "Ide kata (klik untuk sisipkan)", en: "Word ideas (click to insert)" })}</span>
                <div className="story-keywords-list">
                  {prompt.words.map(word => (
                    <button
                      type="button"
                      key={word}
                      className="story-keyword-pill"
                      disabled={busy}
                      onClick={() => insertWord(word)}
                      title={t({ id: "Klik untuk menyisipkan kata ini", en: "Click to insert this word" })}
                    >
                      + {word}
                    </button>
                  ))}
                </div>
              </section>

              <section className="qa-analysis-card">
                <span className="story-box-eyebrow">{t({ id: "Tentang umpan balik AI", en: "About AI feedback" })}</span>
                <p className="sentence-glossary">
                  {t({ id: "Tulis minimal 3 kalimat dalam bahasa Inggris, lalu klik", en: "Write at least 3 sentences in English, then click" })} <strong>{t({ id: "Minta umpan balik", en: "Request feedback" })}</strong>.
                  {t({ id: "Tulisan dan topik dikirim ke Groq atau Gemini untuk diperiksa per kalimat.", en: "Your writing and topic are sent to Groq or Gemini for sentence-by-sentence review." })}
                </p>
              </section>
            </div>
          ) : (
            <div className="qa-analysis-stack">
              {reviewContent ?? (
                <div className="qa-analysis-empty">
                  <strong>{t({ id: "Belum ada umpan balik", en: "No feedback yet" })}</strong>
                  <p>{t({ id: "Tulis minimal 3 kalimat lalu klik", en: "Write at least 3 sentences, then click" })} <strong>{t({ id: "Minta umpan balik", en: "Request feedback" })}</strong> {t({ id: "untuk melihat koreksi dan saran pengembangan dari Tutor AI.", en: "to see corrections and writing suggestions from the AI tutor." })}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>;
  }

  return <main className="card story-challenge-card personal-story">
    <div className="tags"><span className="tag tag-tense">{t({ id: "Menulis Bebas", en: "Free Writing" })}</span></div>
    <section className="story-scenario-box personal-prompt">
      <p className="story-box-eyebrow">{t({ id: "Topik tulisan", en: "Writing topic" })}</p>
      <h2 className="story-scenario-title">{prompt.question}</h2>
      {locale === "id" && <p className="story-scenario-prompt">{prompt.translation}</p>}
      <button type="button" className="btn btn-ghost personal-next" disabled={busy} onClick={nextPrompt}>↻ {t({ id: "Ganti pertanyaan", en: "Change question" })}</button>
    </section>
    <StoryWritingGuide key={prompt.id} prompt={prompt} />
    <details className="story-missions-box personal-guidance personal-extra-patterns">
      <summary>{t({ id: "Pola tambahan dan ide kata", en: "More patterns and word ideas" })}</summary>
      <div className="story-missions-header">
        <span className="story-box-eyebrow">{t({ id: "Bantuan menulis", en: "Writing help" })}</span>
        <span className="personal-optional">{t({ id: "Opsional", en: "Optional" })}</span>
      </div>
      <p className="personal-grammar">{t({ id: "Pilih pola untuk melihat contoh.", en: "Choose a pattern to see an example." })}</p>
      <div className="personal-hints" aria-label={t({ id: "Saran pola kalimat", en: "Suggested sentence patterns" })}>
        {hints.slice(0, 3).map(item => <button type="button" key={item.label}
          className={`story-mission-chip personal-hint-${item.category}`} onClick={() => setHint(item)}>{item.label} <span aria-hidden="true">ⓘ</span></button>)}
      </div>
      {hints.length > 3 && <details className="personal-tutor-info">
        <summary>{t({ id: "Lebih banyak pola", en: "More patterns" })}</summary>
        <div className="personal-hints">
          {hints.slice(3).map(item => <button type="button" key={item.label}
            className={`story-mission-chip personal-hint-${item.category}`} onClick={() => setHint(item)}>{item.label} <span aria-hidden="true">ⓘ</span></button>)}
        </div>
      </details>}
      <div className="story-keywords-bar">
        <span className="story-keywords-label">{t({ id: "Ide kata", en: "Word ideas" })}</span>
        <div className="story-keywords-list">{prompt.words.map(word => <span className="personal-word" key={word}>{word}</span>)}</div>
      </div>
    </details>
    <form className="writing-answer-form" onSubmit={submit}>
      <div className="sentence-answer-block">
        <label className="sentence-answer-label" htmlFor="personal-story-answer">{t({ id: "Tulisan Anda", en: "Your writing" })}</label>
        <div className="qa-composer sentence-composer">
          <textarea id="personal-story-answer" rows={4} maxLength={8000} value={answer} disabled={busy}
            onChange={event => { setDrafts(current => ({ ...current, [prompt.id]: event.target.value })); setReview(null); setNotice(""); }}
            placeholder={t({ id: "Tulis jawaban dalam bahasa Inggris\u2026", en: "Write your answer in English\u2026" })} />
          <div className="qa-composer-tools">
            <VoiceInputBar compact multiline value={answer} disabled={busy} onChange={value => { setDrafts(current => ({ ...current, [prompt.id]: value })); setReview(null); setNotice(""); }} />
            <button type="submit" className="btn btn-primary qa-send" disabled={busy || sentenceCount < 3}>{busy ? t({ id: "Memeriksa\u2026", en: "Checking\u2026" }) : t({ id: "Minta umpan balik", en: "Request feedback" })} ↗</button>
          </div>
        </div>
      </div>
      <p className="personal-sentence-count" aria-live="polite">{sentenceCount} {t({ id: "dari minimal 3 kalimat", en: "of at least 3 sentences" })}{sentenceCount < 3 ? t({ id: " \u00b7 Pisahkan kalimat dengan titik, tanda tanya, atau tanda seru.", en: " \u00b7 Separate sentences with a period, question mark, or exclamation mark." }) : ""}</p>
      <details className="personal-tutor-info"><summary>{t({ id: "Tentang umpan balik AI", en: "About AI feedback" })}</summary><p>{t({ id: "Tulisan dan topik dikirim ke Groq atau Gemini untuk diperiksa.", en: "Your writing and topic are sent to Groq or Gemini for review." })}</p></details>
      {notice && <p role="status">{notice}</p>}
      {review && <section className="feedback feedback-reveal" aria-label={t({ id: "Umpan balik tutor", en: "Tutor feedback" })} role="status">
        <strong>{t({ id: "Umpan balik tutor", en: "Tutor feedback" })}</strong><p>{review.strength}</p>
        <ol className="personal-review-list" aria-label={t({ id: "Umpan balik per kalimat", en: "Sentence-by-sentence feedback" })}>
          {review.sentences.map((row, index) => <li key={index}>
            <strong>{t({ id: "Kalimat", en: "Sentence" })} {index + 1}{row.revision ? "" : t({ id: " \u00b7 Sudah tepat", en: " \u00b7 Looks good" })}</strong>
            <p lang="en">{row.original}</p>
            {row.revision && <>
              <strong>{t({ id: "Saran perbaikan", en: "Suggested revision" })}</strong>
              <SpokenSentence text={row.revision} />
              <p>{row.feedback}</p>
            </>}
          </li>)}
        </ol>
        {review.nextStep && <><strong>{t({ id: "Kembangkan cerita", en: "Develop your story" })}</strong><p>{review.nextStep}</p></>}
      </section>}
    </form>
    <BottomSheet open={hint !== null} onClose={() => setHint(null)} title={hint?.label ?? t({ id: "Bantuan menulis", en: "Writing help" })}>
      {hint && <div className="sheet-content-stack">
        <p>{hint.explanation}</p>
        <div className="feedback feedback-reveal"><strong>{t({ id: "Contoh kalimat", en: "Example sentence" })}</strong><SpokenSentence text={hint.example} /></div>
        {hint.topic && <details>
          <summary>{t({ id: "Materi", en: "Learn more:" })} {BASICS_LABELS[hint.topic]}</summary>
          <p>{getBasicsTopicGuide(hint.topic, locale).summary}</p>
          {getBasicsTopicGuide(hint.topic, locale).rules.map(rule => <p key={rule.label}><strong>{rule.label}</strong><br />{rule.detail}</p>)}
        </details>}
      </div>}
    </BottomSheet>
  </main>;
}
