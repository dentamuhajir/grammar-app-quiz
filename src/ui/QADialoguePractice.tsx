import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { getPlaybookByStarterId, type Playbook } from "../grammar/playbooks";
import { ROLEPLAY_STARTERS, SCENARIO_GROUPS, type RoleplayStarter } from "../grammar/qa/starters";
import { useLocale } from "../i18n/LocaleContext";
import { BottomSheet } from "./BottomSheet";
import { SpokenSentence } from "./SpokenSentence";
import { useDesktopLayout } from "./useDesktopLayout";
import { VoiceInputBar } from "./VoiceInputBar";

interface ConversationTurn {
  question: string;
  answer: string;
  feedback: string;
  correction: string;
  explanation: string;
}

interface TurnHint {
  grammar: string;
  hint: string;
}

type AsideTab = "analysis" | "cheatsheet";

function hasCorrection(turn: ConversationTurn): boolean {
  return Boolean(
    turn.correction &&
      turn.correction.trim().toLowerCase() !== turn.answer.trim().toLowerCase(),
  );
}

function PlaybookCheatContent({
  playbook,
  onOpenPlaybook,
}: {
  playbook: Playbook;
  onOpenPlaybook?: (playbookId: string) => void;
}) {
  const { t } = useLocale();
  return (
    <div className="qa-cheatsheet-body">
      <div className="playbook-cheat-list">
        {playbook.situations.map((item) => (
          <div key={item.id} className="playbook-cheat-row-card">
            <div className="playbook-cheat-row-top">
              <strong>{t(item.cheatLabel)}</strong>
              <span className="tag tag-tense">{item.mainTense}</span>
            </div>
            <code className="playbook-formula-inline">{item.mainFormula}</code>
            <p className="playbook-cheat-support">
              {t({ en: "Supporting:", id: "Pendukung:" })} {t(item.cheatSupport)}
            </p>
          </div>
        ))}
      </div>
      <div className="qa-cheatsheet-mental">
        <strong className="playbook-sub-label">
          {t({ en: "Quick time cues", id: "Patokan waktu cepat" })}
        </strong>
        <div className="qa-cheatsheet-mental-list">
          {playbook.mentalModel.map((row, idx) => (
            <div key={idx} className="qa-cheatsheet-mental-row">
              <span>{t(row.cue)}</span>
              <code className="playbook-formula-mini">{row.pattern}</code>
            </div>
          ))}
        </div>
      </div>
      {onOpenPlaybook && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onOpenPlaybook(playbook.id)}
        >
          {t({ en: "Open full Playbook →", id: "Buka Playbook lengkap →" })}
        </button>
      )}
    </div>
  );
}

function DialogueSession({
  scenario,
  desktop,
  onOpenPlaybook,
}: {
  scenario: RoleplayStarter;
  desktop: boolean;
  onOpenPlaybook?: (playbookId: string) => void;
}) {
  const { t } = useLocale();
  const linkedPlaybook = getPlaybookByStarterId(scenario.id);
  const [history, setHistory] = useState<ConversationTurn[]>([]);
  const [question, setQuestion] = useState(scenario.question);
  const [turnHint, setTurnHint] = useState<TurnHint>({
    grammar: scenario.goal,
    hint: scenario.grammarHint ?? scenario.goal,
  });
  const [cheatOpen, setCheatOpen] = useState(false);
  const [asideTab, setAsideTab] = useState<AsideTab>("analysis");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const [notice, setNotice] = useState("");
  const [online, setOnline] = useState(navigator.onLine);
  const pending = useRef<AbortController | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const [hasNewMessages, setHasNewMessages] = useState(false);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      pending.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (followLatest.current && chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
    else if (history.length) setHasNewMessages(true);
  }, [history, question, busy]);

  async function submitAnswer() {
    if (pending.current || finished) return;
    if (!answer.trim()) {
      setNotice("Tulis jawaban Anda terlebih dahulu.");
      return;
    }
    if (!navigator.onLine) {
      setNotice("Koneksi internet terputus. Hubungkan kembali, lalu coba kirim lagi.");
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 25_000);
    setBusy(true);
    setNotice("");
    followLatest.current = true;
    let reason = "Tutor AI sedang tidak tersedia. Coba kirim lagi.";
    try {
      const response = await fetch("/api/roleplay", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "conversation", scenario: scenario.context, speaker: `${scenario.speaker} (${scenario.role})`,
          target: scenario.goal, question, answer: answer.trim(),
          history: history.slice(-3).map(({ question: previousQuestion, answer: previousAnswer }) => ({
            question: previousQuestion, answer: previousAnswer,
          })),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        if (typeof data?.message === "string") reason = data.message;
        else if (data?.error === "unconfigured") reason = "Tutor AI belum diaktifkan oleh pengelola aplikasi.";
        else if (response.status === 429) reason = "Batas penggunaan tutor AI tercapai. Coba lagi nanti.";
        throw new Error("Tutor unavailable");
      }
      if (!data || typeof data.feedback !== "string" || !data.feedback.trim()
        || typeof data.correction !== "string" || typeof data.nextQuestion !== "string" || !data.nextQuestion.trim()) {
        throw new Error("Incomplete tutor response");
      }
      if (pending.current !== controller) return;
      setHistory(turns => [...turns, {
        question, answer: answer.trim(), feedback: data.feedback, correction: data.correction,
        explanation: typeof data.explanation === "string" ? data.explanation : "",
      }]);
      setQuestion(data.nextQuestion);
      setTurnHint({
        grammar: typeof data.nextGrammar === "string" && data.nextGrammar.trim()
          ? data.nextGrammar.trim()
          : scenario.goal,
        hint: typeof data.nextHint === "string" && data.nextHint.trim()
          ? data.nextHint.trim()
          : scenario.grammarHint ?? scenario.goal,
      });
      setAnswer("");
    } catch {
      if (pending.current !== controller) return;
      setNotice(!navigator.onLine
        ? "Koneksi internet terputus. Hubungkan kembali, lalu coba kirim lagi."
        : reason);
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }

  function send(event: FormEvent) {
    event.preventDefault();
    void submitAnswer();
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (desktop && event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!busy && online) void submitAnswer();
    }
  }

  function restart() {
    pending.current?.abort();
    pending.current = null;
    setHistory([]);
    setQuestion(scenario.question);
    setTurnHint({
      grammar: scenario.goal,
      hint: scenario.grammarHint ?? scenario.goal,
    });
    setAnswer("");
    setBusy(false);
    setFinished(false);
    setNotice("");
    followLatest.current = true;
    setHasNewMessages(false);
  }

  const naturalCount = history.filter((turn) => !hasCorrection(turn)).length;
  const sessionGoalTurns = 5;
  const progressPct = Math.min(100, Math.round((history.length / sessionGoalTurns) * 100));

  const mainChatCard = (
    <main className={`card qa-dialogue-card ${desktop ? "qa-dialogue-desktop-card" : ""}`} aria-label={scenario.title}>
      {!desktop ? (
        <header className="qa-scenario-intro">
          <div className="qa-scenario-meta">
            <strong>{scenario.group}</strong>
            <div className="qa-scenario-meta-right">
              {history.length > 0 && <span>{history.length} giliran selesai</span>}
              {linkedPlaybook && (
                <button
                  type="button"
                  className="btn btn-ghost qa-cheatsheet-btn"
                  onClick={() => setCheatOpen(true)}
                >
                  📖 {t({ en: "Cheat Sheet", id: "Cheat Sheet" })}
                </button>
              )}
            </div>
          </div>
          <p>{scenario.context}</p>
        </header>
      ) : (
        <header className="qa-desktop-topbar">
          <div className="qa-desktop-topbar-info">
            <div className="qa-interlocutor">
              <span className="qa-avatar" aria-hidden="true">{scenario.speaker.charAt(0)}</span>
              <div>
                <strong>{scenario.title}</strong>
                <span>{scenario.speaker} · <em lang="en">{scenario.role}</em></span>
              </div>
            </div>
          </div>
          <div className="qa-desktop-topbar-actions">
            <span className={`qa-status-pill ${online ? "is-online" : "is-offline"}`}>
              ✦ {online ? "Tutor AI Aktif" : "Offline"}
            </span>
            {!finished && history.length > 0 && (
              <button type="button" className="btn btn-ghost qa-topbar-btn" disabled={busy} onClick={() => setFinished(true)}>
                Akhiri
              </button>
            )}
            <button type="button" className="btn btn-ghost qa-topbar-btn" onClick={restart}>
              Mulai ulang
            </button>
          </div>
        </header>
      )}

      {!desktop && (
        <div className="qa-tutor">
          <span className="qa-tutor-icon" aria-hidden="true">✦</span>
          <div><strong>Tutor AI</strong><p>{online ? "Koreksi otomatis aktif" : "Koneksi internet terputus"}</p>
            <details className="qa-tutor-about"><summary>Tentang tutor</summary>
              <p>Jawaban dan hingga tiga giliran terakhir dikirim ke Groq atau penyedia cadangan Gemini untuk koreksi dan pertanyaan lanjutan.</p>
            </details>
          </div>
        </div>
      )}

      <div className="qa-chat-wrap">
        <div className="qa-chat" ref={chatRef} role="region" aria-label="Percakapan" tabIndex={0} onScroll={() => {
          const chat = chatRef.current;
          if (!chat) return;
          followLatest.current = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 80;
          if (followLatest.current) setHasNewMessages(false);
        }}>
          {desktop && (
            <div className="qa-chat-context-banner">
              <strong>Konteks:</strong> {scenario.context}
            </div>
          )}
          {history.map((turn, index) => {
            const corrected = hasCorrection(turn);
            return (
              <Fragment key={index}>
                <article className="qa-chat-message qa-chat-character">
                  <strong className="qa-chat-author">{scenario.speaker}</strong>
                  <SpokenSentence text={turn.question} />
                </article>
                <article className="qa-chat-message qa-chat-user">
                  <strong className="qa-chat-author">Anda</strong>
                  <p lang="en">{turn.answer}</p>
                  {desktop && (
                    <span className={`qa-turn-status ${corrected ? "is-corrected" : "is-natural"}`}>
                      {corrected ? "✎ Ada saran koreksi · lihat panel kanan" : "✓ Natural"}
                    </span>
                  )}
                </article>
                {!desktop && (
                  <article className="qa-chat-message qa-chat-coach">
                    <strong className="qa-chat-author">Tutor AI</strong>
                    {corrected && <SpokenSentence text={turn.correction} />}
                    <p>{turn.feedback}</p>
                    {turn.explanation && (
                      <details className="qa-tutor-explanation">
                        <summary>Bahas lebih lanjut</summary>
                        <p>{turn.explanation}</p>
                      </details>
                    )}
                  </article>
                )}
              </Fragment>
            );
          })}
          {!finished && <section className="qa-dialogue-question qa-chat-message qa-chat-character" aria-label="Pertanyaan saat ini">
            <div className="qa-interlocutor"><span className="qa-avatar" aria-hidden="true">{scenario.speaker.charAt(0)}</span><div><strong>{scenario.speaker}</strong><span lang="en">{scenario.role}</span></div></div>
            <SpokenSentence text={question} />
            <details className="qa-grammar-hint" key={`${history.length}-${turnHint.grammar}`}>
              <summary>
                💡 {history.length
                  ? t({ en: "Suggested tense & hint", id: "Saran tense & pola jawaban" })
                  : t({ en: "Translation & suggested tense", id: "Terjemahan & saran tense" })}
              </summary>
              {!history.length && <p className="qa-hint-translation">{scenario.translation}</p>}
              <div className="qa-hint-badge-row">
                <span className="tag tag-tense">{turnHint.grammar}</span>
              </div>
              <p className="qa-hint-text">{turnHint.hint}</p>
            </details>
          </section>}
          {busy && <article className="qa-chat-message qa-chat-coach" role="status"><strong className="qa-chat-author">Tutor AI</strong><p>Sedang menyiapkan balasan…</p></article>}
        </div>
        {hasNewMessages && <button type="button" className="btn qa-latest" onClick={() => {
          if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
          followLatest.current = true;
          setHasNewMessages(false);
        }}>Pesan terbaru ↓</button>}
      </div>

      {!finished ? <form className="qa-answer-form" onSubmit={send}>
        <label htmlFor="dialogue-answer">Jawaban Anda</label>
        <div className="qa-composer">
          <textarea
            id="dialogue-answer"
            rows={2}
            maxLength={1500}
            value={answer}
            disabled={busy}
            onKeyDown={handleComposerKeyDown}
            onChange={event => { setAnswer(event.target.value); setNotice(""); }}
            placeholder="Balas dalam bahasa Inggris…"
          />
          <div className="qa-composer-tools">
            <VoiceInputBar compact value={answer} disabled={busy} onChange={setAnswer} />
            <button type="submit" className="btn btn-primary qa-send" disabled={busy || !online}>{busy ? "Menunggu…" : "Kirim"} <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        {desktop && <p className="qa-composer-shortcut">Tekan Enter untuk kirim · Shift+Enter untuk baris baru</p>}
        {!online && <p role="status">Roleplay memerlukan koneksi internet. Jawaban Anda tersimpan di kotak ini.</p>}
        {notice && <p role="status">{notice}</p>}
      </form> : <div className="feedback feedback-ok" role="status"><strong>Percakapan selesai!</strong><p>Anda menyelesaikan {history.length} giliran.</p></div>}

      {!desktop && (
        <div className="actions qa-session-actions">
          {!finished && history.length > 0 && <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => setFinished(true)}>Akhiri percakapan</button>}
          <button type="button" className="btn btn-ghost" onClick={restart}>Mulai ulang skenario</button>
        </div>
      )}

      {!desktop && linkedPlaybook && (
        <BottomSheet
          open={cheatOpen}
          onClose={() => setCheatOpen(false)}
          title={`${linkedPlaybook.icon} ${t(linkedPlaybook.title)}`}
        >
          <PlaybookCheatContent
            playbook={linkedPlaybook}
            onOpenPlaybook={onOpenPlaybook ? (id) => {
              setCheatOpen(false);
              onOpenPlaybook(id);
            } : undefined}
          />
        </BottomSheet>
      )}
    </main>
  );

  if (!desktop) return mainChatCard;

  return (
    <>
      <div className="qa-desktop-main">{mainChatCard}</div>
      <aside className="qa-desktop-aside" aria-label="Panel analisis dan panduan">
        <div className={`qa-aside-tabs ${linkedPlaybook ? "" : "is-single"}`} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={asideTab === "analysis"}
            className={asideTab === "analysis" ? "active" : ""}
            onClick={() => setAsideTab("analysis")}
          >
            ✨ Analisis Tutor
          </button>
          {linkedPlaybook && (
            <button
              type="button"
              role="tab"
              aria-selected={asideTab === "cheatsheet"}
              className={asideTab === "cheatsheet" ? "active" : ""}
              onClick={() => setAsideTab("cheatsheet")}
            >
              📖 Cheat Sheet
            </button>
          )}
        </div>

        <div className="qa-aside-body">
          {asideTab === "analysis" || !linkedPlaybook ? (
            <div className="qa-analysis-stack">
              <section className="qa-progress-card">
                <div className="qa-progress-head">
                  <strong>Progres Sesi Ini</strong>
                  <span>{history.length} / {sessionGoalTurns} giliran</span>
                </div>
                <div className="qa-progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
                  <div className="qa-progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
                <p className="qa-progress-sub">
                  {history.length === 0
                    ? "Kirim jawaban pertamamu untuk melihat analisis grammar langsung."
                    : `${naturalCount} dari ${history.length} jawaban sudah natural tanpa koreksi.`}
                </p>
              </section>

              {history.length === 0 ? (
                <section className="qa-analysis-empty">
                  <strong>Fokus Pertanyaan Saat Ini</strong>
                  <div className="qa-hint-badge-row">
                    <span className="tag tag-tense">{turnHint.grammar}</span>
                  </div>
                  <p>{turnHint.hint}</p>
                  <details className="qa-tutor-about">
                    <summary>Tentang Tutor AI</summary>
                    <p>Jawaban dan hingga tiga giliran terakhir dikirim ke Groq atau penyedia cadangan Gemini untuk koreksi dan pertanyaan lanjutan.</p>
                  </details>
                </section>
              ) : (
                <div className="qa-analysis-list">
                  {[...history].reverse().map((turn, revIdx) => {
                    const turnNumber = history.length - revIdx;
                    const corrected = hasCorrection(turn);
                    return (
                      <article
                        key={turnNumber}
                        className={`qa-analysis-card ${corrected ? "has-correction" : "is-natural"}`}
                      >
                        <div className="qa-analysis-card-head">
                          <span className="qa-analysis-turn">Giliran #{turnNumber}</span>
                          <span className={`qa-turn-status ${corrected ? "is-corrected" : "is-natural"}`}>
                            {corrected ? "Perlu revisi" : "✓ Natural"}
                          </span>
                        </div>
                        <p className="qa-analysis-original" lang="en">“{turn.answer}”</p>
                        {corrected && (
                          <div className="qa-analysis-correction">
                            <span className="playbook-sub-label">Versi lebih natural</span>
                            <SpokenSentence text={turn.correction} />
                          </div>
                        )}
                        <p className="qa-analysis-feedback">{turn.feedback}</p>
                        {turn.explanation && (
                          <details className="qa-tutor-explanation">
                            <summary>Bahas lebih lanjut</summary>
                            <p>{turn.explanation}</p>
                          </details>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="qa-aside-cheatsheet">
              <div className="qa-aside-cheatsheet-head">
                <strong>{linkedPlaybook.icon} {t(linkedPlaybook.title)}</strong>
                <p>{t(linkedPlaybook.subtitle)}</p>
              </div>
              <PlaybookCheatContent
                playbook={linkedPlaybook}
                onOpenPlaybook={onOpenPlaybook}
              />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export function QADialoguePractice({
  initialStarterId,
  onOpenPlaybook,
  modeSwitch,
}: {
  initialStarterId?: string;
  onOpenPlaybook?: (playbookId: string) => void;
  modeSwitch?: ReactNode;
}) {
  const desktop = useDesktopLayout();
  const initialScenario =
    (initialStarterId ? ROLEPLAY_STARTERS.find((item) => item.id === initialStarterId) : undefined) ??
    ROLEPLAY_STARTERS[0];
  const [group, setGroup] = useState<string>(initialScenario.group);
  const [scenarioId, setScenarioId] = useState(initialScenario.id);
  const [sessionKey, setSessionKey] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  const [sessionAvailable, setSessionAvailable] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => { setOnline(navigator.onLine); if (navigator.onLine) setSessionAvailable(true); };
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  useEffect(() => {
    if (!initialStarterId) return;
    const match = ROLEPLAY_STARTERS.find((item) => item.id === initialStarterId);
    if (!match) return;
    setGroup(match.group);
    setScenarioId(match.id);
    setSessionKey((key) => key + 1);
  }, [initialStarterId]);
  const scenario = ROLEPLAY_STARTERS.find(item => item.id === scenarioId)!;
  const groupScenarios = ROLEPLAY_STARTERS.filter(item => item.group === group);

  function choose(item: RoleplayStarter) {
    setGroup(item.group);
    setScenarioId(item.id);
    setSessionKey(key => key + 1);
  }

  function randomScenario() {
    const choices = ROLEPLAY_STARTERS.filter(item => item.id !== scenarioId);
    choose(choices[Math.floor(Math.random() * choices.length)]);
  }

  if (desktop) {
    return (
      <div className="qa-desktop-workspace">
        <aside className="qa-desktop-sidebar" aria-label="Pilih skenario roleplay">
          {modeSwitch && <div className="qa-sidebar-mode-switch">{modeSwitch}</div>}
          <div className="qa-sidebar-controls">
            <label className="qa-scenario-picker" htmlFor="qa-category">Kategori
              <span className="qa-scenario-field">
                <select id="qa-category" value={group} disabled={!online} onChange={event => {
                  const next = ROLEPLAY_STARTERS.find(item => item.group === event.target.value);
                  if (next) choose(next);
                }}>
                  {SCENARIO_GROUPS.map(item => <option key={item} value={item}>{item}</option>)}
                </select>
                <span className="qa-scenario-chevron" aria-hidden="true">▾</span>
              </span>
            </label>
            <button type="button" className="btn btn-ghost qa-random-btn" disabled={!online} onClick={randomScenario}>
              🎲 Pilih skenario acak
            </button>
          </div>

          <div className="qa-sidebar-list-head">
            <span>Skenario ({groupScenarios.length})</span>
          </div>
          <div className="qa-scenario-list" role="listbox" aria-label="Daftar skenario">
            {groupScenarios.map((item) => {
              const active = item.id === scenarioId;
              const hasPlaybook = Boolean(getPlaybookByStarterId(item.id));
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  disabled={!online}
                  className={`qa-scenario-item ${active ? "active" : ""}`}
                  onClick={() => choose(item)}
                >
                  <span className="qa-scenario-item-title">{item.title}</span>
                  <span className="qa-scenario-item-meta">
                    <span>{item.speaker} · {item.role}</span>
                    {hasPlaybook && <span className="qa-playbook-mini-badge">📖 Playbook</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {sessionAvailable ? (
          <DialogueSession key={sessionKey} scenario={scenario} desktop onOpenPlaybook={onOpenPlaybook} />
        ) : (
          <div className="qa-desktop-main">
            <div className="feedback" role="status">Roleplay membutuhkan koneksi internet. Hubungkan perangkat untuk memulai.</div>
          </div>
        )}
      </div>
    );
  }

  return <>
    <label className="qa-scenario-picker" htmlFor="qa-category">Kategori
      <span className="qa-scenario-field"><select id="qa-category" value={group} disabled={!online} onChange={event => {
        const next = ROLEPLAY_STARTERS.find(item => item.group === event.target.value);
        if (next) choose(next);
      }}>{SCENARIO_GROUPS.map(item => <option key={item} value={item}>{item}</option>)}</select>
        <span className="qa-scenario-chevron" aria-hidden="true">▾</span></span>
    </label>
    <label className="qa-scenario-picker" htmlFor="qa-scenario">Skenario roleplay
      <span className="qa-scenario-field"><select id="qa-scenario" value={scenarioId} disabled={!online} onChange={event => {
        const next = ROLEPLAY_STARTERS.find(item => item.id === event.target.value);
        if (next) choose(next);
      }}>{groupScenarios.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
        <span className="qa-scenario-chevron" aria-hidden="true">▾</span></span>
    </label>
    <button type="button" className="btn btn-ghost" disabled={!online} onClick={randomScenario}>Pilih skenario acak</button>
    {sessionAvailable ? <DialogueSession key={sessionKey} scenario={scenario} desktop={false} onOpenPlaybook={onOpenPlaybook} /> : <div className="feedback" role="status">Roleplay membutuhkan koneksi internet. Hubungkan perangkat untuk memulai.</div>}
  </>;
}
