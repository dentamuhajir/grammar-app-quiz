import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  articleParagraphs, highlightGroups, sampleArticle, sampleHighlights, sentenceRequest, splitArticle, validHighlights,
  type GrammarHighlight,
} from "../grammar/articles/reader";
import { articleAnalysisKey, createArticleAnalysisCache } from "../grammar/articles/readerCache";
import type { ArticleMode } from "../grammar/articles/engine";
import { useLocale } from "../i18n/LocaleContext";
import { BASICS_LABELS, TENSE_LABELS } from "../grammar/labels";
import { ArticleMaterialLinks, type NavigateArticleMaterial } from "./ArticleMaterialLinks";
import { ArticleTagPractice } from "./ArticleTagPractice";

function formatNoteLabel(label: string): string {
  if (label in BASICS_LABELS) return BASICS_LABELS[label as keyof typeof BASICS_LABELS];
  if (label in TENSE_LABELS) return TENSE_LABELS[label as keyof typeof TENSE_LABELS];
  return label;
}

const DRAFT_KEY = "grammar-app-article-draft-v1";
interface DocumentState { draft: string; text: string; active: number | null; }
function restoreDocument(): DocumentState {
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
    if (typeof saved?.draft === "string" && saved.draft.length <= 40_000 && typeof saved.text === "string" && saved.text.length <= 40_000) {
      return { draft: saved.draft, text: saved.text, active: Number.isInteger(saved.active) && saved.active >= 0 ? saved.active : null };
    }
  } catch { /* Storage is optional. */ }
  return { draft: "", text: "", active: null };
}

function PhraseHighlights({ text, highlights, selected, onSelect }: {
  text: string; highlights: GrammarHighlight[]; selected: number; onSelect: (index: number) => void;
}) {
  const groups = highlightGroups(highlights);
  return <>{groups.map((group, index) => <Fragment key={group.start}>
    {text.slice(index ? groups[index - 1].end : 0, group.start)}
    <button type="button" className="reader-highlight" aria-pressed={selected === index}
      onClick={() => onSelect(index)}>{text.slice(group.start, group.end)}</button>
  </Fragment>)}{text.slice(groups.length ? groups[groups.length - 1].end : 0)}</>;
}

export function ArticleReader({ onNavigateMaterial }: { onPractice?: (mode: ArticleMode) => void; onNavigateMaterial?: NavigateArticleMaterial }) {
  const { locale, t } = useLocale();
  const [document, setDocument] = useState(restoreDocument);
  const [cache] = useState(() => createArticleAnalysisCache());
  const [, refreshCache] = useState(0);
  const [phrase, setPhrase] = useState(0);
  const [view, setView] = useState<"reading" | "practice">("reading");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [inputError, setInputError] = useState("");
  const pending = useRef<{ controller: AbortController; key: string } | null>(null);
  const sentences = useMemo(() => splitArticle(document.text), [document.text]);
  const paragraphs = useMemo(() => articleParagraphs(sentences), [sentences]);
  const example = document.text.trim() === sampleArticle;
  const active = document.active !== null && sentences[document.active] ? document.active : null;
  const sentence = active === null ? undefined : sentences[active];
  const notes = sentence ? cache.get(sentence, locale, example) : undefined;
  const groups = highlightGroups(notes ?? []);
  const selectedGroup = groups[phrase] ?? groups[0];
  const text = sentence ? sentence.paragraph.slice(sentence.start, sentence.end) : "";

  useEffect(() => {
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(document)); } catch { /* Continue without persistence. */ }
  }, [document]);
  useEffect(() => {
    setError("");
    setInputError("");
    setBusy(false);
    setPhrase(0);
    return () => { pending.current?.controller.abort(); pending.current = null; };
  }, [locale]);

  function read(value: string) {
    if (!value.trim() || value.length > 40_000) {
      setInputError(t({ en: "Enter between 1 and 40,000 characters of English text.", id: "Masukkan teks bahasa Inggris antara 1 dan 40.000 karakter." }));
      return;
    }
    pending.current?.controller.abort();
    pending.current = null;
    setBusy(false);
    setError("");
    setInputError("");
    setPhrase(0);
    setDocument(current => ({ draft: current.draft.trim() ? current.draft : value, text: value, active: null }));
    void select(0, false, { sentences: splitArticle(value), example: value.trim() === sampleArticle });
  }

  async function select(index: number, refresh = false, source = { sentences, example }) {
    const target = source.sentences[index];
    if (!target) return;
    const key = articleAnalysisKey(target, locale, source.example);
    if (pending.current?.key === key) return;
    pending.current?.controller.abort();
    pending.current = null;
    setBusy(false);
    setDocument(current => ({ ...current, active: index }));
    setPhrase(0);
    setError("");
    if (!refresh && cache.get(target, locale, source.example) !== undefined) return;
    if (source.example) {
      cache.set(target, locale, sampleHighlights(index, locale), true);
      refreshCache(value => value + 1);
      return;
    }
    if (target.end - target.start > 4000) {
      setError(t({ en: "This sentence exceeds 4,000 characters. Edit the text to split it into shorter sentences.", id: "Kalimat ini melebihi 4.000 karakter. Ubah teks untuk membaginya menjadi kalimat yang lebih pendek." }));
      return;
    }
    const controller = new AbortController();
    pending.current = { controller, key };
    const timeout = window.setTimeout(() => controller.abort(), 32_000);
    setBusy(true);
    try {
      const response = await fetch("/api/article", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ ...sentenceRequest(target), locale }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error === "unconfigured"
          ? t({ en: "AI analysis is not configured yet. Your text is still here; try again later.", id: "Analisis AI belum diaktifkan. Teksmu tetap tersimpan; coba lagi nanti." })
          : response.status === 429 ? t({ en: "The AI usage limit was reached. Saved analyses are still available; try again later.", id: "Batas penggunaan AI tercapai. Analisis tersimpan tetap bisa dibuka; coba lagi nanti." })
            : t({ en: "Analysis is unavailable. Your text is still here. Please try again.", id: "Analisis belum tersedia. Teksmu tetap tersimpan. Coba lagi." }));
      }
      if (!validHighlights(data?.highlights, target.paragraph.slice(target.start, target.end))) {
        throw new Error(t({ en: "The analysis did not match this sentence. Please try again.", id: "Hasil analisis belum sesuai dengan kalimat ini. Coba lagi." }));
      }
      if (pending.current?.controller !== controller) return;
      cache.set(target, locale, data.highlights);
      refreshCache(value => value + 1);
    } catch (reason) {
      if (pending.current?.controller !== controller) return;
      setError(controller.signal.aborted
        ? t({ en: "Analysis took too long. Please retry this sentence.", id: "Analisis terlalu lama. Coba kalimat ini lagi." })
        : reason instanceof Error ? reason.message : t({ en: "Please check your connection and try again.", id: "Periksa koneksi lalu coba lagi." }));
    } finally {
      window.clearTimeout(timeout);
      if (pending.current?.controller === controller) { pending.current = null; setBusy(false); }
    }
  }

  const compose = <form className="reader-compose" onSubmit={event => { event.preventDefault(); read(document.draft); }}>
    <label htmlFor="reader-draft">{t({ en: "Paste English text", id: "Tempel teks bahasa Inggris" })}</label>
    <div className="reader-compose-box">
    <textarea className="story-textarea" id="reader-draft" value={document.draft} rows={7} maxLength={40_000} lang="en"
      placeholder={t({ en: "Paste an article, a short passage, or something you are reading…", id: "Tempel artikel, paragraf singkat, atau bacaan yang ingin kamu pahami…" })}
      spellCheck={false} onChange={event => { setDocument(current => ({ ...current, draft: event.target.value })); setInputError(""); }} />
    <div className="reader-compose-tools">
      <small>{document.draft.length.toLocaleString(locale)} / 40,000</small>
      <button className="btn reader-analyze-action" type="submit" disabled={busy || !document.draft.trim()}><span>{busy ? t({ en: "Analyzing…", id: "Menganalisis…" }) : t({ en: "Analyze text", id: "Analisis teks" })}</span><span className="reader-ai-badge">AI</span></button>
    </div>
    </div>
    <small className="reader-compose-help">{t({ en: "Start with the first sentence, then explore the rest.", id: "Mulai dari kalimat pertama, lalu jelajahi kalimat lainnya." })}</small>
    {inputError && <p role="alert">{inputError}</p>}
  </form>;

  return <div className={`article-workspace${sentences.length ? " has-reading" : ""}`}>
    <aside className="article-library" aria-label={t({ en: "Text and sentences", id: "Teks dan daftar kalimat" })}>
      <header className="article-panel-heading"><h2>{t({ en: "Your reading", id: "Bacaanmu" })}</h2><p>{t({ en: "Read. Notice. Understand.", id: "Baca. Perhatikan. Pahami." })}</p></header>
      {sentences.length ? <>
        <details className="reader-edit"><summary>{t({ en: "Edit or replace text", id: "Ubah atau ganti teks" })}</summary>{compose}</details>
        <div className="article-panel-heading"><strong>{t({ en: "Sentences", id: "Daftar kalimat" })} ({sentences.length})</strong><small>{t({ en: "Choose one to analyze", id: "Pilih satu untuk dianalisis" })}</small></div>
        <div className="article-sentence-list">{sentences.map((row, index) => <button type="button" key={index}
          className={`article-sentence-item ${active === index ? "active" : ""}`} aria-current={active === index ? "true" : undefined}
          onClick={() => void select(index)}>
          <span>{index + 1}</span><span lang="en">{row.paragraph.slice(row.start, Math.min(row.end, row.start + 100))}{row.end - row.start > 100 ? "…" : ""}</span>
          {cache.get(row, locale, example) !== undefined && <span className="reader-saved" aria-label={t({ en: "Saved analysis", id: "Analisis tersimpan" })}>✓</span>}
        </button>)}</div>
      </> : <div className="reader-start-guide">
        <span className="reader-guide-label">{t({ en: "How it works", id: "Cara pakai" })}</span>
        <ol className="reader-steps">
          <li><span className="reader-step-num" aria-hidden="true">1</span><span>{t({ en: "Paste a passage you want to understand.", id: "Tempel bacaan yang ingin kamu pahami." })}</span></li>
          <li><span className="reader-step-num" aria-hidden="true">2</span><span>{t({ en: "Analyze the first sentence, then choose another.", id: "Analisis kalimat pertama, lalu pilih kalimat lainnya." })}</span></li>
          <li><span className="reader-step-num" aria-hidden="true">3</span><span>{t({ en: "Select a highlighted phrase to learn how it works.", id: "Pilih frasa yang disorot untuk memahami penggunaannya." })}</span></li>
        </ol>
      </div>}
    </aside>

    <main className="article-reading-pane">
      <header className="article-reading-heading"><div><span className="article-eyebrow">READING LAB</span><h1>{sentences.length ? t({ en: "Read in context", id: "Baca dalam konteks" }) : t({ en: "Learn grammar from your reading", id: "Pahami grammar dari bacaanmu" })}</h1></div>
        {sentences.length > 0 && <span className="tag">{t({ en: "Your text", id: "Teks kamu" })}</span>}
      </header>
      <p className="reader-subtitle">{t({ en: "See how familiar rules work together in real English.", id: "Lihat bagaimana pola grammar saling terhubung dalam bacaan nyata." })}</p>
      {sentences.length ? <>
        <div className="reader-view-switch" role="group" aria-label={t({ en: "Reading or tagging practice", id: "Mode membaca atau latihan tag" })}>
          <button type="button" className={view === "reading" ? "active" : ""} aria-pressed={view === "reading"} onClick={() => setView("reading")}>{t({ en: "Read & understand", id: "Baca & pahami" })}</button>
          <button type="button" className={view === "practice" ? "active" : ""} aria-pressed={view === "practice"} onClick={() => setView("practice")}>{t({ en: "Practice tags", id: "Latihan tag" })}</button>
        </div>
        <p className="reader-help">{view === "reading" ? t({ en: "Choose a sentence in the text or the list. Only your selected sentence is analyzed.", id: "Pilih kalimat pada teks atau daftar. Hanya kalimat yang dipilih yang dianalisis." }) : t({ en: "Choose a sentence, then identify tags for its phrases in the practice panel. Saved analyses are reused; a new sentence needs analysis first.", id: "Pilih kalimat, lalu kenali tag frasanya pada panel latihan. Analisis tersimpan dipakai ulang; kalimat baru perlu dianalisis terlebih dahulu." })}</p>
        {active !== null && <a className="reader-mobile-analysis" href="#article-explanation">{view === "reading" ? t({ en: "View explanation ↓", id: "Lihat penjelasan ↓" }) : t({ en: "Go to practice ↓", id: "Buka latihan ↓" })}</a>}
        <article className="article-original" aria-label={t({ en: "Original article", id: "Artikel asli" })} lang="en">
          <div className="reader-document-meta" lang={locale}><span>{t({ en: "The original passage", id: "Teks asli" })}</span><span>{sentences.length} {t({ en: "sentences", id: "kalimat" })}</span></div>
          {paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="reader-text">{paragraph.rows.map(({ sentence: row, index }, rowIndex) => <Fragment key={index}>
            {paragraph.paragraph.slice(rowIndex ? paragraph.rows[rowIndex - 1].sentence.end : 0, row.start)}
            {view === "reading" && active === index && notes !== undefined && notes.length > 0
              ? <span className="reader-inline-active"><PhraseHighlights text={row.paragraph.slice(row.start, row.end)} highlights={notes} selected={phrase} onSelect={setPhrase} /></span>
              : <button type="button" className={`reader-inline-select ${active === index ? "active" : ""}`} aria-pressed={active === index}
                  onClick={() => void select(index)}>{row.paragraph.slice(row.start, row.end)}</button>}
          </Fragment>)}{paragraph.paragraph.slice(paragraph.rows[paragraph.rows.length - 1].sentence.end)}</p>)}
          <footer className="reader-document-footer" lang={locale}><span>{active === null ? t({ en: "Choose a sentence to explore", id: "Pilih kalimat untuk dipelajari" }) : t({ en: `Sentence ${active + 1} of ${sentences.length}`, id: `Kalimat ${active + 1} dari ${sentences.length}` })}</span><span>{t({ en: "Text stays as written", id: "Teks asli dipertahankan" })}</span></footer>
        </article>
        <section className="reader-reading-tip"><span>{t({ en: "A small shift in how you read", id: "Cara baru memahami bacaan" })}</span><h2>{t({ en: "Notice the phrase. Understand the choice.", id: "Perhatikan frasanya. Pahami penggunaannya." })}</h2><p>{t({ en: "Start with one useful pattern, then explore its explanation or a related lesson.", id: "Mulai dari satu pola, lalu pelajari penjelasan atau materi terkaitnya." })}</p></section>
      </> : <div className="article-welcome"><p>{t({ en: "Bring a passage you want to understand. Explore its grammar one sentence at a time.", id: "Gunakan bacaan yang ingin kamu pahami. Pelajari grammar-nya satu kalimat setiap kali." })}</p>{compose}
      </div>}
    </main>

    <aside id="article-explanation" className="article-analysis-pane" aria-label={t({ en: "Grammar explanation", id: "Penjelasan grammar" })} aria-busy={busy}>
      <header className="article-panel-heading"><h2>{view === "reading" ? t({ en: "Sentence guide", id: "Panduan kalimat" }) : t({ en: "Practice from your text", id: "Latihan tag dari teksmu" })}</h2><p>{view === "reading" ? t({ en: "Explore 1–3 key constructions, not every possible grammar label.", id: "Pelajari 1–3 struktur utama, bukan semua label grammar yang mungkin ada." }) : t({ en: "Try a tag before opening the explanation. Questions come from this sentence's saved analysis.", id: "Coba pilih tag sebelum membuka penjelasan. Soal berasal dari analisis tersimpan kalimat ini." })}</p></header>
      <div className="article-analysis-body" aria-live="polite">
        {sentence ? <>
          <span className="tag">{t({ en: "Sentence", id: "Kalimat" })} {active! + 1}</span>{view === "reading" && <blockquote lang="en">{text}</blockquote>}
          {busy ? <p role="status">{t({ en: "Analyzing this sentence…", id: "Menganalisis kalimat ini…" })}</p>
            : error ? <div className="reader-status" role="alert"><p>{error}</p><button className="btn btn-ghost" onClick={() => void select(active!)}>{t({ en: "Try again", id: "Coba lagi" })}</button></div>
              : notes === undefined ? <><p>{t({ en: "No saved explanation in this language yet. Analyze this sentence when you are ready.", id: "Belum ada penjelasan tersimpan dalam bahasa ini. Analisis kalimat saat kamu siap." })}</p><button className="btn btn-primary" onClick={() => void select(active!)}>{t({ en: "Analyze sentence", id: "Analisis kalimat" })}</button></>
                : notes.length === 0 ? <p>{t({ en: "No suitable construction was identified in this sentence. Try another sentence.", id: "Belum ditemukan struktur yang cocok untuk dijelaskan. Coba kalimat lain." })}</p>
                  : <>
                    <small className="reader-saved">{example ? t({ en: "Offline example notes", id: "Penjelasan contoh offline" }) : t({ en: "Saved AI analysis", id: "Analisis AI tersimpan" })}</small>
                    {view === "practice" ? <ArticleTagPractice key={`${articleAnalysisKey(sentence, locale, example)}:${JSON.stringify(notes)}`} text={text} notes={notes} onNavigateMaterial={onNavigateMaterial} /> : <>
                    <div className="reader-phrase-list">{groups.map((group, index) => <button type="button" key={group.start} className={`reader-phrase-choice ${selectedGroup === group ? "active" : ""}`} aria-pressed={selectedGroup === group} onClick={() => setPhrase(index)} lang="en">{text.slice(group.start, group.end)}</button>)}</div>
                    {selectedGroup?.notes.map((note, index) => <section key={index} className="reader-explanation"><span className="tag">{formatNoteLabel(note.label)}</span><h3 lang="en">{text.slice(note.start, note.end)}</h3><p>{note.explanation}</p><ArticleMaterialLinks note={note} onNavigate={onNavigateMaterial} /></section>)}
                    </>}
                    {notes.some(note => note.topicIds === undefined && note.tenseIds === undefined) && <div className="reader-legacy-update"><p>{t({ en: "Your saved explanation is still available. Update this sentence to add material links; no update runs automatically.", id: "Penjelasan lama tetap tersimpan. Perbarui kalimat ini untuk menambahkan tautan materi; pembaruan tidak berjalan otomatis." })}</p><button className="btn btn-ghost" onClick={() => void select(active!, true)}>{example ? t({ en: "Update example notes", id: "Perbarui penjelasan contoh" }) : t({ en: "Update analysis with AI", id: "Perbarui analisis dengan AI" })}</button></div>}
                  </>}
        </> : <div className="reader-analysis-empty"><span className="reader-empty-icon" aria-hidden="true">📖</span><strong>{t({ en: "A closer look at real English", id: "Kenali pola dalam bahasa Inggris nyata" })}</strong><p>{t({ en: "After opening a text, choose a sentence. Its phrases and explanations will appear here.", id: "Setelah membuka teks, pilih satu kalimat. Frasa dan penjelasannya akan tampil di sini." })}</p></div>}
        <details className="reader-about"><summary>{t({ en: "About analysis and saved results", id: "Tentang analisis dan penyimpanan" })}</summary><p>{t({ en: "For your own text, the selected sentence and nearby context are sent to AI. The original text is not rewritten. Up to 40 analyses are saved in this browser and reused for the same context and language. The draft stays in this tab's session. AI explanations can be mistaken.", id: "Untuk teks sendiri, kalimat terpilih dan konteks di sekitarnya dikirim ke AI. Teks asli tidak ditulis ulang. Hingga 40 analisis disimpan di browser dan dipakai ulang untuk konteks serta bahasa yang sama. Draf tersimpan selama sesi tab ini. Penjelasan AI bisa keliru." })}</p></details>
      </div>
    </aside>
  </div>;
}
