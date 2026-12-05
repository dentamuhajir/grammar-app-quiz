import { useEffect, useId, useRef, useState } from "react";
import type { ApplyFocus } from "../grammar/applyPractice";
import { useLocale } from "../i18n/LocaleContext";
import { BottomSheet } from "./BottomSheet";
import "./applyPractice.css";
import { usePracticeState } from "./PracticeWorkspace";

interface Prompt { question: string; hint: string }
interface Turn { question: string; answer: string; evidence: string }
interface Review {
  outcome: "met" | "revise" | "develop" | "clarify";
  targetStatus: "met" | "missing" | "needsWork";
  feedback: string; evidence: string; hint: string; correction: string; nextQuestion: string; nextHint: string;
}

function validReview(data: Review): boolean {
  return ["met", "revise", "develop", "clarify"].includes(data?.outcome)
    && ["met", "missing", "needsWork"].includes(data?.targetStatus)
    && ["feedback", "evidence", "hint", "correction", "nextQuestion", "nextHint"]
      .every(key => typeof data[key as keyof Review] === "string")
    && Boolean(data.feedback.trim())
    && (data.outcome !== "met" || data.targetStatus === "met");
}

export function ApplyPractice({ focus, sessionKey = "standalone" }: { focus: ApplyFocus; sessionKey?: string }) {
  const { locale, t } = useLocale();
  const scope = `apply:${sessionKey}`;
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = usePracticeState<Prompt | null>(scope, "prompt", null);
  const [draft, setDraft] = usePracticeState(scope, "draft", "");
  const [history, setHistory] = usePracticeState<Turn[]>(scope, "history", []);
  const [review, setReview] = usePracticeState<Review | null>(scope, "review", null);
  const [reviewedAnswer, setReviewedAnswer] = usePracticeState(scope, "reviewedAnswer", "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = usePracticeState(scope, "error", "");
  const pending = useRef<AbortController | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const answer = useRef<HTMLTextAreaElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const sessionFocus = useRef(focus);
  const id = useId();
  const complete = history.length === 2 && review?.outcome === "met";

  useEffect(() => () => {
    const controller = pending.current;
    pending.current = null;
    controller?.abort();
  }, []);

  // Keep keyboard focus inside the sheet and restore it to the launch button.
  useEffect(() => {
    if (!open) return;
    const dialog = content.current?.closest<HTMLElement>('[role="dialog"]');
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.querySelector<HTMLButtonElement>("button")?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = [...dialog.querySelectorAll<HTMLElement>('button:not(:disabled), textarea:not(:disabled), summary, [tabindex="0"]')];
      const first = controls[0], last = controls[controls.length - 1];
      if (!first) return;
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    };
    dialog.addEventListener("keydown", trap);
    return () => {
      dialog.removeEventListener("keydown", trap);
      document.body.style.overflow = previousOverflow;
      launcher.current?.focus();
    };
  }, [open]);

  function close() {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
    setOpen(false);
  }

  async function request(action: "start" | "review") {
    if (pending.current || (action === "review" && (!draft.trim() || !prompt || review?.outcome === "met"))) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError("");
    const timeout = window.setTimeout(() => controller.abort(), 25_000);
    try {
      const response = await fetch("/api/roleplay", {
        method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "apply", action, locale, focus: sessionFocus.current,
          history: action === "start" ? [] : history.map(({ question, answer }) => ({ question, answer })),
          ...(action === "review" ? { question: prompt!.question, hint: prompt!.hint, answer: draft.trim() } : {}) }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.error === "unconfigured") throw new Error(t({ en: "The AI tutor has not been configured by the app owner yet.", id: "Tutor AI belum diaktifkan oleh pengelola aplikasi." }));
        if (data.error === "quota") throw new Error(t({ en: "The AI usage limit was reached. Wait a moment, then try again.", id: "Batas penggunaan AI tercapai. Tunggu sebentar, lalu coba lagi." }));
        throw new Error(t({ en: "The AI tutor is unavailable. Please try again.", id: "Tutor AI sedang tidak tersedia. Silakan coba lagi." }));
      }
      if (pending.current !== controller) return;
      if (action === "start") {
        if (typeof data.question !== "string" || !data.question.trim() || typeof data.hint !== "string" || !data.hint.trim()) throw new Error();
        setPrompt(data);
      } else {
        if (!validReview(data) || (data.outcome === "met" && history.length < 2 && (!data.nextQuestion.trim() || !data.nextHint.trim()))) throw new Error();
        setReview(data);
        setReviewedAnswer(draft.trim());
      }
    } catch (err) {
      if (pending.current === controller) {
        setError(controller.signal.aborted
          ? t({ en: "The request timed out. Your answer is saved here; try again.", id: "Waktu permintaan habis. Jawabanmu tetap tersimpan di sini; coba lagi." })
          : err instanceof Error && err.message ? err.message
            : t({ en: "The tutor response was incomplete. Please try again.", id: "Respons tutor belum lengkap. Silakan coba lagi." }));
      }
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }

  function launch() {
    setOpen(true);
    if (!prompt && !pending.current) {
      sessionFocus.current = focus;
      void request("start");
    }
  }

  function next() {
    if (!prompt || review?.outcome !== "met" || complete) return;
    setHistory([...history, { question: prompt.question, answer: draft.trim(), evidence: review.evidence }]);
    setPrompt({ question: review.nextQuestion, hint: review.nextHint });
    setDraft("");
    setReview(null);
    setError("");
    questionHeading.current?.focus();
  }

  function restart() {
    setPrompt(null); setDraft(""); setHistory([]); setReview(null);
    void request("start");
  }

  return <>
    <button ref={launcher} type="button" className="btn btn-ghost apply-launch" onClick={launch}>
      {t({ en: "Try it yourself · AI", id: "Coba pakai sendiri · AI" })}
    </button>
    <BottomSheet open={open} onClose={close} swipeToClose={false}
      title={t({ en: "Try it yourself", id: "Coba pakai sendiri" })} panelClassName="apply-panel">
      <div ref={content} className="apply-practice">
        <div className="tags"><span className="tag tag-tense">{sessionFocus.current.label}</span><span className="tag">AI</span></div>
        <p className="note">{t({ en: "Three short questions. Use the focus naturally in 1–2 sentences per reply. You can invent the details.", id: "Tiga pertanyaan singkat. Pakai fokus grammar secara alami dalam 1–2 kalimat per jawaban. Detailnya boleh kamu karang." })}</p>
        {history.length > 0 && <details className="apply-history"><summary>{t({ en: "Previous replies", id: "Jawaban sebelumnya" })} ({history.length})</summary>
          {history.map((turn, index) => <div key={index}><p lang="en"><strong>{turn.question}</strong></p><p lang="en">{turn.answer}</p></div>)}
        </details>}
        {prompt && <section className="apply-question" aria-labelledby={`${id}-question`}>
          <small>{t({ en: "Question", id: "Pertanyaan" })} {history.length + 1} / 3</small>
          <h3 id={`${id}-question`} ref={questionHeading} tabIndex={-1} lang="en">{prompt.question}</h3>
          <p className="note" id={`${id}-hint`}>{prompt.hint}</p>
        </section>}
        {prompt && <form onSubmit={event => { event.preventDefault(); void request("review"); }}>
          <label className="sentence-answer-label" htmlFor={`${id}-answer`}>{t({ en: "Your answer in English", id: "Jawabanmu dalam bahasa Inggris" })}</label>
          <textarea ref={answer} id={`${id}-answer`} className="apply-answer" value={draft} maxLength={1500} rows={3}
            aria-describedby={`${id}-hint`} lang="en" readOnly={busy || review?.outcome === "met"}
            placeholder={t({ en: "Write your own sentences…", id: "Rangkai kalimatmu sendiri…" })}
            onChange={event => { setDraft(event.target.value); setError(""); }} />
          {review?.outcome !== "met" && <button className="btn btn-primary" type="submit" disabled={busy || !draft.trim()}>
            {busy ? t({ en: "Reviewing…", id: "Memeriksa…" }) : t({ en: "Check my answer", id: "Periksa jawaban" })}
          </button>}
        </form>}
        <div aria-live="polite" aria-atomic="true">
          {busy && !prompt && <p role="status">{t({ en: "AI is preparing your question…", id: "AI sedang menyiapkan pertanyaan…" })}</p>}
          {error && <p className="hint" role="alert">{error}</p>}
          {!prompt && !busy && error && <button className="btn btn-primary" type="button" onClick={() => void request("start")}>{t({ en: "Try again", id: "Coba lagi" })}</button>}
          {review && <section className={`feedback ${review.outcome === "met" ? "feedback-ok" : "feedback-reveal"}`}>
            {draft.trim() !== reviewedAnswer && <small>{t({ en: "Feedback on your previous draft. Check again after revising.", id: "Masukan untuk tulisan sebelumnya. Periksa lagi setelah revisi." })}</small>}
            <strong>{t({ en: "Grammar target", id: "Target grammar" })}: {review.targetStatus === "met" ? t({ en: "Used correctly", id: "Sudah tepat" })
              : review.targetStatus === "missing" ? t({ en: "Not used yet", id: "Belum digunakan" }) : t({ en: "Needs revision", id: "Perlu diperbaiki" })}</strong>
            {review.evidence && <p lang="en" className="apply-evidence">“{review.evidence}”</p>}
            <p>{review.feedback}</p>
            {review.hint && <p>{review.hint}</p>}
            {review.correction && <details className="apply-correction" key={`${prompt?.question}:${draft}`}><summary>{t({ en: "Show a correction", id: "Lihat contoh perbaikan" })}</summary><p lang="en">{review.correction}</p></details>}
          </section>}
        </div>
        {review && review.outcome !== "met" && <button type="button" className="btn btn-ghost" onClick={() => answer.current?.focus()}>
          {t({ en: "Revise my answer", id: "Perbaiki jawabanku" })}
        </button>}
        {review?.outcome === "met" && !complete && <button type="button" className="btn btn-primary" onClick={next}>
          {t({ en: "Next question →", id: "Pertanyaan berikutnya →" })}
        </button>}
        {complete && <section className="apply-summary"><h3>{t({ en: "Three replies completed", id: "Tiga jawaban selesai" })}</h3>
          <p>{t({ en: "You used the grammar focus in three replies. Try using it again in a new situation next time.", id: "Kamu sudah memakai fokus grammar dalam tiga jawaban. Coba gunakan lagi dalam situasi baru pada latihan berikutnya." })}</p>
          <div className="actions"><button type="button" className="btn btn-primary" onClick={close}>{t({ en: "Back to practice", id: "Kembali ke latihan" })}</button>
            <button type="button" className="btn btn-ghost" onClick={restart}>{t({ en: "New AI session", id: "Sesi AI baru" })}</button></div>
        </section>}
      </div>
    </BottomSheet>
  </>;
}
