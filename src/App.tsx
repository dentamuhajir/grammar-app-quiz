import { useEffect, useState } from "react";
import { PRACTICE_LABELS } from "./grammar/labels";
import { ArticlePractice } from "./ui/ArticlePractice";
import { BottomSheet } from "./ui/BottomSheet";
import { QAPractice } from "./ui/QAPractice";
import { BasicsPractice } from "./ui/BasicsPractice";
import { SentencePractice } from "./ui/SentencePractice";
import { StoryChallengePractice } from "./ui/StoryChallengePractice";
import { InstallPrompt } from "./ui/InstallPrompt";
import { packForLesson } from "./grammar/writingPacks";
import { dueReviews, reviewLesson } from "./grammar/writingReview";
import { SkillWriting, type WritingSession } from "./ui/SkillWriting";
import { TensesExplorer } from "./ui/TensesExplorer";
import type { Question } from "./grammar/types";
import { ThemePicker } from "./ui/ThemePicker";
import { BackgroundMusic } from "./ui/BackgroundMusic";
import { ModeIcon } from "./ui/ModeIcon";
import { BEGINNER_FILTER, type MultiQuizFilter } from "./grammar/generator";

const DYNAMIC_LESSONS: Record<string, Partial<MultiQuizFilter>> = {
  "write-conjunctions-because": { focus: "reasonClause", tenses: ["presentSimple", "pastSimple"], modes: ["verbal"], forms: ["positive"] },
  "write-relatives-who": { focus: "relativeClause", focusPattern: "who", modes: ["verbal"] },
  "write-relatives-which": { focus: "relativeClause", focusPattern: "which", modes: ["verbal"] },
  "write-quantifiers-much": { focus: "quantifiers", focusPattern: "much" },
  "write-quantifiers-many": { focus: "quantifiers", focusPattern: "many" },
  "write-quantifiers-some": { focus: "quantifiers", focusPattern: "some" },
  "write-conditionals-ice": { focus: "conditionals", focusPattern: "zero" },
  "write-conditionals-rain": { focus: "conditionals", focusPattern: "first" },
  "write-conditionals-rich": { focus: "conditionals", focusPattern: "second" },
  "write-conditionals-third": { focus: "conditionals", focusPattern: "third" },
};

type PracticeMode = keyof typeof PRACTICE_LABELS;
type ExtraPracticeMode = "articles" | "story" | "qa" | "explorer";
const DEFAULT_MODE: PracticeMode = "sentences";

const NAV_LABELS: Record<PracticeMode, string> = {
  sentences: "Sentences",
  basics: "Topics",
  articles: "Articles",
  story: "Stories",
  qa: "Chat",
  explorer: "Tenses",
};

const EXTRA_MODES: Array<{
  mode: ExtraPracticeMode;
  description: string;
}> = [
  {
    mode: "explorer",
    description: "Bandingkan verbal, nominal, dan bentuk pertanyaan dengan perubahan kata kerja serta garis waktu.",
  },
  {
    mode: "qa",
    description:
      "Latihan merespons pertanyaan percakapan (Yes/No & WH-Questions).",
  },
  {
    mode: "articles",
    description:
      "Tempel artikel bahasa Inggris untuk memahami grammar tiap kalimat, atau pilih kuis artikel.",
  },
  {
    mode: "story",
    description:
      "Rangkai cerita bebas sesuai topik & checklist misi grammar dengan bedah paragraf warna-warni.",
  },
];

function WritingReviewLink({ from, onOpen }: {
  from: WritingSession["from"]; onOpen: (session: WritingSession) => void;
}) {
  const [due, setDue] = useState(() => dueReviews()[0]);
  useEffect(() => {
    const refresh = () => setDue(dueReviews()[0]);
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return due ? <button type="button" className="btn btn-ghost"
    onClick={() => onOpen({ from, lessonId: reviewLesson(due).id, review: due })}>
    Latihan ulang · {packForLesson(due.lessonId).label}
  </button> : null;
}

export default function App() {
  const [practice, setPractice] = useState<PracticeMode>(DEFAULT_MODE);
  const [extraMode, setExtraMode] = useState<ExtraPracticeMode>("qa");
  const [extraOpen, setExtraOpen] = useState(false);
  const [writing, setWriting] = useState<WritingSession | null>(null);
  const [dynamicFilter, setDynamicFilter] = useState<MultiQuizFilter | null>(null);
  const [explorer, setExplorer] = useState<{source?: Question; from: PracticeMode; scrollY: number} | null>(null);
  const isCorePractice = practice === "basics" || practice === "sentences";

  function openWriting(session: WritingSession) {
    setWriting(session);
    setPractice("sentences");
  }

  function openBasicsWriting(lessonId: string) {
    const focus = DYNAMIC_LESSONS[lessonId];
    if (!focus) return openWriting({ from: "basics", lessonId });
    const focusedDefaults = focus.focus === "quantifiers"
      ? { tenses: ["presentSimple"] as const, modes: ["verbal"] as const, forms: ["positive", "negative", "yesNoQuestion"] as const }
      : focus.focus === "conditionals"
        ? { modes: ["verbal"] as const, forms: ["positive", "negative", "yesNoQuestion"] as const }
        : {};
    setDynamicFilter({ ...BEGINNER_FILTER, ...focusedDefaults, ...focus } as MultiQuizFilter);
    setPractice("sentences");
  }

  function exitWriting() {
    if (writing) setPractice(writing.from);
    setWriting(null);
  }

  const isExtraActive =
    practice === "articles" || practice === "story" || practice === "qa" || practice === "explorer";

  function openExplorer(source?: Question) {
    setExtraMode("explorer");
    setExplorer({source, from: practice === "explorer" ? "qa" : practice, scrollY: window.scrollY});
    setPractice("explorer");
    window.scrollTo(0, 0);
  }

  function exitExplorer() {
    const previous = explorer;
    setPractice(previous?.from ?? "qa");
    setExplorer(null);
    requestAnimationFrame(() => window.scrollTo(0, previous?.scrollY ?? 0));
  }

  function handleExtraNavClick() {
    setExtraOpen(true);
  }

  function selectExtraMode(mode: ExtraPracticeMode) {
    setWriting(null);
    setDynamicFilter(null);
    setExtraMode(mode);
    if (mode === "explorer") openExplorer();
    else {
      setPractice(mode);
      setExplorer(null);
    }
    setExtraOpen(false);
  }

  return (
    <div className="page">
      <header className="header">
        <h1 className="brand">
          Grammar{" "}
          <span className="brand-accent">
            Dr<span className="brand-i">i</span>ll
          </span>
        </h1>
        <div className="header-controls">
          <BackgroundMusic />
          <ThemePicker />
        </div>
      </header>

      {isCorePractice && !writing && <WritingReviewLink key={practice} from={practice} onOpen={openWriting} />}
      {(practice === "basics" || writing?.from === "basics" || dynamicFilter) && <div style={{display: writing || dynamicFilter ? "none" : "contents"}}>
        <BasicsPractice onWrite={openBasicsWriting} />
      </div>}
      {!writing && (practice === "sentences" || explorer?.from === "sentences") && (
        <div style={{display: practice === "sentences" ? "contents" : "none"}}>
          <SentencePractice onExplore={openExplorer} initialFilter={dynamicFilter ?? undefined}
            onBack={dynamicFilter ? () => { setDynamicFilter(null); setPractice("basics"); } : undefined} />
        </div>
      )}
      {writing ? <SkillWriting session={writing} onExit={exitWriting} />
      : practice === "explorer" ? (
        <TensesExplorer key={explorer?.source?.answer ?? "free"} source={explorer?.source} onBack={exitExplorer} />
      ) : practice === "sentences" || practice === "basics" ? null : practice === "articles" ? (
        <ArticlePractice />
      ) : practice === "story" ? (
        <StoryChallengePractice />
      ) : (
        <QAPractice />
      )}

      <InstallPrompt />

      <nav className="bottom-nav" aria-label="Mode latihan">
        <div className="bottom-nav-inner">
          {(["sentences", "basics"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className="bottom-nav-item"
              title={PRACTICE_LABELS[mode]}
              aria-pressed={practice === mode}
              onClick={() => { setWriting(null); setDynamicFilter(null); setExplorer(null); setPractice(mode); }}
            >
              <ModeIcon mode={mode} />
              <span>{NAV_LABELS[mode]}</span>
            </button>
          ))}
          <button
            type="button"
            className="bottom-nav-item"
            aria-pressed={isExtraActive}
            aria-haspopup="dialog"
            aria-expanded={extraOpen}
            title={PRACTICE_LABELS[extraMode]}
            onClick={handleExtraNavClick}
          >
            <ModeIcon mode={extraMode} />
            <span className="bottom-nav-label-switch">
              {NAV_LABELS[extraMode]}
              <svg className="bottom-nav-chevron" width="10" height="10" viewBox="0 0 12 12" fill="none"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3 4.5 3 3 3-3" />
              </svg>
            </span>
          </button>
        </div>
      </nav>

      <BottomSheet
        open={extraOpen}
        onClose={() => setExtraOpen(false)}
        title="Pilih Mode Latihan"
      >
        <div className="extra-mode-list">
          {EXTRA_MODES.map((item) => {
            const active = practice === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                className={`extra-mode-card ${active ? "active" : ""}`}
                onClick={() => selectExtraMode(item.mode)}
              >
                <span className="extra-mode-icon">
                  <ModeIcon mode={item.mode} />
                </span>
                <span className="extra-mode-info">
                  <strong>{PRACTICE_LABELS[item.mode]}</strong>
                  <span>{item.description}</span>
                </span>
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
