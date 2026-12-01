import { useEffect, useState } from "react";
import { PRACTICE_LABELS } from "./grammar/labels";
import { ArticlePractice } from "./ui/ArticlePractice";
import { BottomSheet } from "./ui/BottomSheet";
import { QAPractice } from "./ui/QAPractice";
import { BasicsPractice } from "./ui/BasicsPractice";
import { SentencePractice } from "./ui/SentencePractice";
import { StoryChallengePractice } from "./ui/StoryChallengePractice";
import { InstallPrompt } from "./ui/InstallPrompt";
import { PlaybookPractice } from "./ui/PlaybookPractice";
import { TensesExplorer } from "./ui/TensesExplorer";
import type { Question } from "./grammar/types";
import { ThemePicker } from "./ui/ThemePicker";
import { LanguageToggle } from "./ui/LanguageToggle";
import { BackgroundMusic } from "./ui/BackgroundMusic";
import { ModeIcon } from "./ui/ModeIcon";
import { useDesktopLayout } from "./ui/useDesktopLayout";
import { useLocale } from "./i18n/LocaleContext";
import type { LocalizedText } from "./i18n";

type PracticeMode = keyof typeof PRACTICE_LABELS;
type ExtraPracticeMode = "playbooks" | "articles" | "story" | "qa" | "explorer";
const DEFAULT_MODE: PracticeMode = "sentences";
const EN_READY_MODES: ReadonlySet<PracticeMode> = new Set(["explorer", "sentences", "basics", "playbooks"]);

const NAV_LABELS: Record<PracticeMode, string> = {
  sentences: "Sentences",
  basics: "Topics",
  playbooks: "Playbooks",
  articles: "Articles",
  story: "Stories",
  qa: "Chat",
  explorer: "Tenses",
};

const EXTRA_MODES: Array<{
  mode: ExtraPracticeMode;
  description: LocalizedText;
}> = [
  {
    mode: "playbooks",
    description: {
      en: "Real-life tense mapping & cheat sheets for job interviews, holiday stories, daily chats, and more.",
      id: "Panduan cepat pemetaan tense untuk interview kerja, cerita liburan, obrolan harian, dan lainnya.",
    },
  },
  {
    mode: "explorer",
    description: {
      en: "Compare verbal, nominal, passive, and question forms with verb changes and a visual timeline.",
      id: "Bandingkan verbal, nominal, dan bentuk pertanyaan dengan perubahan kata kerja serta garis waktu.",
    },
  },
  {
    mode: "qa",
    description: {
      en: "Practice responding to everyday conversation questions (Yes/No & WH-Questions).",
      id: "Latihan merespons pertanyaan percakapan (Yes/No & WH-Questions).",
    },
  },
  {
    mode: "articles",
    description: {
      en: "Paste an English article to analyze each sentence's grammar, or take an article quiz.",
      id: "Tempel artikel bahasa Inggris untuk memahami grammar tiap kalimat, atau pilih kuis artikel.",
    },
  },
  {
    mode: "story",
    description: {
      en: "Write free stories around a prompt and grammar mission checklist with color-coded feedback.",
      id: "Rangkai cerita bebas sesuai topik & checklist misi grammar dengan bedah paragraf warna-warni.",
    },
  },
];

export default function App() {
  const desktop = useDesktopLayout();
  const { locale, setLocale, t } = useLocale();
  const [practice, setPractice] = useState<PracticeMode>(DEFAULT_MODE);
  const [extraMode, setExtraMode] = useState<ExtraPracticeMode>("playbooks");
  const [extraOpen, setExtraOpen] = useState(false);
  const [qaStarterId, setQaStarterId] = useState<string | undefined>(undefined);
  const [playbookId, setPlaybookId] = useState<string | undefined>(undefined);
  const [explorer, setExplorer] = useState<{source?: Question; from: PracticeMode; scrollY: number} | null>(null);

  const isExtraActive =
    practice === "playbooks" || practice === "articles" || practice === "story" || practice === "qa" || practice === "explorer";
  const navModes: PracticeMode[] = desktop
    ? ["sentences", "basics", ...EXTRA_MODES.map(item => item.mode)]
    : ["sentences", "basics"];

  useEffect(() => { if (desktop) setExtraOpen(false); }, [desktop]);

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
    setExtraMode(mode);
    if (mode === "explorer") openExplorer();
    else {
      setPractice(mode);
      setExplorer(null);
    }
    setExtraOpen(false);
  }

  function openRoleplayFromPlaybook(starterId: string) {
    setQaStarterId(starterId);
    setExtraMode("qa");
    setPractice("qa");
    setExplorer(null);
    window.scrollTo(0, 0);
  }

  function openPlaybookFromChat(id: string) {
    setPlaybookId(id);
    setExtraMode("playbooks");
    setPractice("playbooks");
    setExplorer(null);
    window.scrollTo(0, 0);
  }

  const navigation = <nav className={desktop ? "desktop-nav" : "bottom-nav"} aria-label={t({ en: "Practice modes", id: "Mode latihan" })}>
    <div className={desktop ? "desktop-nav-inner" : "bottom-nav-inner"}>
      {navModes.map((mode) => (
        <button
          key={mode}
          type="button"
          className={desktop ? "desktop-nav-item" : "bottom-nav-item"}
          title={PRACTICE_LABELS[mode]}
          aria-pressed={practice === mode}
          onClick={() => {
            if (practice === mode) return;
            if (mode === "sentences" || mode === "basics") {
              setExplorer(null);
              setPractice(mode);
            } else selectExtraMode(mode);
          }}
        >
          <ModeIcon mode={mode} />
          <span>{NAV_LABELS[mode]}</span>
        </button>
      ))}
      {!desktop && <button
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
      </button>}
    </div>
  </nav>;

  return (
    <div className={`page${practice === "sentences" ? " page-sentences" : practice === "basics" ? " page-topics" : practice === "explorer" ? " page-explorer" : practice === "qa" ? " page-chat" : practice === "story" ? " page-stories" : ""}`}>
      <header className="header">
        <h1 className="brand">
          Grammar{" "}
          <span className="brand-accent">
            Dr<span className="brand-i">i</span>ll
          </span>
        </h1>
        {desktop && navigation}
        <div className="header-controls">
          <BackgroundMusic />
          <LanguageToggle />
          <ThemePicker />
        </div>
      </header>

      {locale === "en" && !EN_READY_MODES.has(practice) && (
        <div className="locale-banner" role="status">
          <span>
            English explanations for <strong>{PRACTICE_LABELS[practice]}</strong> are coming soon — currently shown in Indonesian.
          </span>
          <button
            type="button"
            className="locale-banner-action"
            onClick={() => setLocale("id")}
          >
            Switch to ID
          </button>
        </div>
      )}

      {practice === "basics" && <BasicsPractice />}
      {(practice === "sentences" || explorer?.from === "sentences") && (
        <div style={{display: practice === "sentences" ? "contents" : "none"}}>
          <SentencePractice onExplore={openExplorer} />
        </div>
      )}
      {practice === "explorer" ? (
        <TensesExplorer key={explorer?.source?.answer ?? "free"} source={explorer?.source} onBack={exitExplorer} />
      ) : practice === "sentences" || practice === "basics" ? null : practice === "playbooks" ? (
        <PlaybookPractice initialPlaybookId={playbookId} onStartRoleplay={openRoleplayFromPlaybook} />
      ) : practice === "articles" ? (
        <ArticlePractice />
      ) : practice === "story" ? (
        <StoryChallengePractice />
      ) : (
        <QAPractice initialStarterId={qaStarterId} onOpenPlaybook={openPlaybookFromChat} />
      )}

      <InstallPrompt showInstall={!desktop} />
      {!desktop && navigation}

      <BottomSheet
        open={!desktop && extraOpen}
        onClose={() => setExtraOpen(false)}
        title={t({ en: "Choose Practice Mode", id: "Pilih Mode Latihan" })}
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
                  <span>{t(item.description)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
