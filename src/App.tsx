import { useEffect, useRef, useState, type MouseEvent } from "react";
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
import { AboutDialog } from "./ui/AboutDialog";
import { AboutPage } from "./ui/AboutPage";
import { useDesktopLayout } from "./ui/useDesktopLayout";
import { useLocale } from "./i18n/LocaleContext";
import type { LocalizedText } from "./i18n";
import { PracticeWorkspaceProvider } from "./ui/PracticeWorkspace";
import {
  applyRouteMeta,
  buildAppHref,
  getAppBase,
  isBasicsTopicId,
  isPlaybookId,
  isSentenceFocusId,
  isTenseId,
  navigateAppRoute,
  readCurrentRoute,
  type PracticeMode,
  type RouteDetail,
} from "./routing";

type ExtraPracticeMode = "playbooks" | "articles" | "explorer";
const EN_READY_MODES: ReadonlySet<PracticeMode> = new Set(["explorer", "sentences", "basics", "playbooks", "articles", "about"]);

function isExtraPracticeMode(mode: PracticeMode): mode is ExtraPracticeMode {
  return mode === "playbooks" || mode === "articles" || mode === "explorer";
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

const NAV_LABELS: Record<PracticeMode, string> = {
  sentences: "Sentences",
  basics: "Topics",
  playbooks: "Playbooks",
  articles: "Articles",
  story: "Stories",
  qa: "Chat",
  explorer: "Tenses",
  about: "About",
};

const EXTRA_MODES: Array<{
  mode: ExtraPracticeMode;
  description: LocalizedText;
}> = [
  {
    mode: "playbooks",
    description: {
      en: "Explore language patterns, common mistakes, and quizzes across 20 real-life scenarios.",
      id: "Pelajari pola kalimat, kesalahan umum, dan kuis dalam 20 skenario kehidupan nyata.",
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
    mode: "articles",
    description: {
      en: "Paste an English article to analyze each sentence's grammar, or take an article quiz.",
      id: "Tempel artikel bahasa Inggris untuk memahami grammar tiap kalimat, atau pilih kuis artikel.",
    },
  },
];

export default function App() {
  return <PracticeWorkspaceProvider><AppContent /></PracticeWorkspaceProvider>;
}

function AppContent() {
  const desktop = useDesktopLayout();
  const { locale, setLocale, t } = useLocale();
  const appBase = getAppBase();
  const [practice, setPractice] = useState<PracticeMode>(() => readCurrentRoute(appBase).mode);
  const [routeDetail, setRouteDetail] = useState<RouteDetail | undefined>(() => readCurrentRoute(appBase).detail);
  const [extraMode, setExtraMode] = useState<ExtraPracticeMode>(() => {
    const initialMode = readCurrentRoute(appBase).mode;
    return isExtraPracticeMode(initialMode) ? initialMode : "playbooks";
  });
  const [extraOpen, setExtraOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [explorer, setExplorer] = useState<{source?: Question; from: PracticeMode; fromDetail?: RouteDetail; scrollY: number} | null>(null);
  const lastPractice = useRef<{ mode: "sentences" | "basics"; detail?: RouteDetail }>({ mode: "sentences" });
  useEffect(() => {
    if (practice === "sentences" || practice === "basics") lastPractice.current = { mode: practice, detail: routeDetail };
  }, [practice, routeDetail]);

  const isExtraActive = isExtraPracticeMode(practice);
  const navModes: PracticeMode[] = desktop
    ? ["sentences", ...EXTRA_MODES.map(item => item.mode)]
    : ["sentences"];

  useEffect(() => { if (desktop) setExtraOpen(false); }, [desktop]);

  useEffect(() => {
    const initial = readCurrentRoute(appBase);
    if (initial.needsNormalize) {
      navigateAppRoute(initial.locale, initial.mode, { detail: initial.detail, replace: true, base: appBase });
    }
  }, [appBase]);

  useEffect(() => {
    const onPopState = () => {
      const next = readCurrentRoute(appBase);
      setPractice(next.mode);
      setRouteDetail(next.detail);
      if (isExtraPracticeMode(next.mode)) {
        setExtraMode(next.mode);
      }
      if (next.mode !== "explorer") {
        setExplorer(null);
      }
      setExtraOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [appBase]);

  useEffect(() => {
    applyRouteMeta(locale, practice, routeDetail);
  }, [locale, practice, routeDetail]);

  function openExplorer(source?: Question) {
    const nextDetail = source?.tense;
    setExtraMode("explorer");
    setExplorer({
      source,
      from: practice === "explorer" || practice === "qa" || practice === "story" ? "sentences" : practice,
      fromDetail: practice === "explorer" ? undefined : routeDetail,
      scrollY: window.scrollY,
    });
    setPractice("explorer");
    setRouteDetail(nextDetail);
    navigateAppRoute(locale, "explorer", { detail: nextDetail, base: appBase });
    window.scrollTo(0, 0);
  }

  function exitExplorer() {
    const previous = explorer;
    const targetMode = previous?.from ?? "sentences";
    const targetDetail = previous?.fromDetail;
    setPractice(targetMode);
    setRouteDetail(targetDetail);
    if (isExtraPracticeMode(targetMode)) {
      setExtraMode(targetMode);
    }
    setExplorer(null);
    navigateAppRoute(locale, targetMode, { detail: targetDetail, base: appBase });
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
      setRouteDetail(undefined);
      setExplorer(null);
      navigateAppRoute(locale, mode, { base: appBase });
    }
    setExtraOpen(false);
  }

  function selectMode(mode: PracticeMode) {
    if (mode === "sentences") {
      if (practice === "sentences" || practice === "basics") return;
      const previous = lastPractice.current;
      setExplorer(null);
      setPractice(previous.mode);
      setRouteDetail(previous.detail);
      navigateAppRoute(locale, previous.mode, { detail: previous.detail, base: appBase });
      return;
    }
    if (practice === mode && !routeDetail) return;
    if (mode === "basics" || mode === "about") {
      setExplorer(null);
      setPractice(mode);
      setRouteDetail(undefined);
      navigateAppRoute(locale, mode, { base: appBase });
    } else if (isExtraPracticeMode(mode)) {
      selectExtraMode(mode);
    }
  }

  function openPlaybookFromChat(id: string) {
    if (!isPlaybookId(id)) return;
    setExtraMode("playbooks");
    setPractice("playbooks");
    setRouteDetail(id);
    setExplorer(null);
    navigateAppRoute(locale, "playbooks", { detail: id, base: appBase });
    window.scrollTo(0, 0);
  }

  const navigation = <nav className={desktop ? "desktop-nav" : "bottom-nav"} aria-label={t({ en: "Practice modes", id: "Mode latihan" })}>
    <div className={desktop ? "desktop-nav-inner" : "bottom-nav-inner"}>
      {navModes.map((mode) => (
        <a
          key={mode}
          href={buildAppHref(locale, mode, appBase)}
          className={desktop ? "desktop-nav-item" : "bottom-nav-item"}
          title={PRACTICE_LABELS[mode]}
          aria-current={practice === mode || mode === "sentences" && practice === "basics" ? "page" : undefined}
          onClick={(event) => {
            if (!isPlainLeftClick(event)) return;
            event.preventDefault();
            selectMode(mode);
          }}
        >
          <ModeIcon mode={mode} />
          <span>{NAV_LABELS[mode]}</span>
        </a>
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
    <div className={`page${practice === "sentences" ? " page-sentences" : practice === "basics" ? " page-topics" : practice === "playbooks" ? " page-playbooks" : practice === "explorer" ? " page-explorer" : practice === "qa" ? " page-chat" : practice === "story" ? " page-stories" : practice === "articles" ? " page-articles" : practice === "about" ? " page-about" : ""}`}>
      <header className="header">
        <a
          className="brand"
          href={buildAppHref(locale, "sentences", appBase)}
          onClick={(event) => {
            if (!isPlainLeftClick(event)) return;
            event.preventDefault();
            setExplorer(null);
            setPractice("sentences");
            setRouteDetail(undefined);
            navigateAppRoute(locale, "sentences", { base: appBase });
          }}
        >
          Grammar{" "}
          <span className="brand-accent">
            Dr<span className="brand-i">i</span>ll
          </span>
        </a>
        {desktop && navigation}
        <div className="header-controls">
          <BackgroundMusic />
          <LanguageToggle />
          <ThemePicker />
          <span className="about-info-control"><a className="about-info-button" href={buildAppHref(locale, "about", appBase)} aria-label={t({ en: "About Grammar Drill", id: "Tentang Grammar Drill" })} title={t({ en: "About Grammar Drill", id: "Tentang Grammar Drill" })} aria-haspopup="dialog" onClick={event => { if (!isPlainLeftClick(event)) return; event.preventDefault(); setAboutOpen(true); }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><circle cx="12" cy="7" r=".5" fill="currentColor" /></svg></a></span>
        </div>
      </header>

      {locale === "en" && practice !== "story" && !EN_READY_MODES.has(practice) && (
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

      {practice === "basics" && (
        <BasicsPractice
          routeTopic={isBasicsTopicId(routeDetail) ? routeDetail : "all"}
          onTopicChange={(topic) => {
            const nextDetail = topic === "all" ? undefined : topic;
            setRouteDetail(nextDetail);
            navigateAppRoute(locale, "basics", { detail: nextDetail, base: appBase });
          }}
          onOpenSentences={(focus) => {
            setPractice("sentences");
            setRouteDetail(focus);
            setExplorer(null);
            navigateAppRoute(locale, "sentences", { detail: focus, base: appBase });
            window.scrollTo(0, 0);
          }}
        />
      )}
      {(practice === "sentences" || explorer?.from === "sentences") && (
        <div style={{display: practice === "sentences" ? "contents" : "none"}}>
          <SentencePractice
            onExplore={openExplorer}
            onOpenTopic={(topic) => {
              const detail = topic === "all" ? undefined : topic;
              setPractice("basics");
              setRouteDetail(detail);
              setExplorer(null);
              navigateAppRoute(locale, "basics", { detail, base: appBase });
              window.scrollTo(0, 0);
            }}
            routeActive={practice === "sentences"}
            routeFocus={practice === "sentences" && isSentenceFocusId(routeDetail) ? routeDetail : undefined}
            onFocusChange={(focus) => {
              setRouteDetail(focus);
              navigateAppRoute(locale, "sentences", { detail: focus, base: appBase });
            }}
          />
        </div>
      )}
      {practice === "explorer" ? (
        <TensesExplorer
          key={explorer?.source?.answer ?? "free"}
          source={explorer?.source}
          routeTense={isTenseId(routeDetail) ? routeDetail : undefined}
          onTenseChange={(tense) => {
            setRouteDetail(tense);
            navigateAppRoute(locale, "explorer", { detail: tense, base: appBase });
          }}
          onBack={exitExplorer}
        />
      ) : practice === "sentences" || practice === "basics" ? null : practice === "about" ? <AboutPage /> : practice === "playbooks" ? (
        <PlaybookPractice initialPlaybookId={isPlaybookId(routeDetail) ? routeDetail : undefined}
          onSelectPlaybook={(id) => {
            setRouteDetail(id);
            navigateAppRoute(locale, "playbooks", { detail: id, base: appBase });
          }}
          onNavigateRoute={(mode, detail) => {
            setExplorer(mode === "explorer" ? { from: "playbooks", fromDetail: routeDetail, scrollY: window.scrollY } : null);
            setPractice(mode);
            setRouteDetail(detail);
            if (isExtraPracticeMode(mode)) setExtraMode(mode);
            navigateAppRoute(locale, mode, { detail, base: appBase });
            window.scrollTo(0, 0);
          }} />
      ) : practice === "articles" ? (
        <ArticlePractice onNavigateMaterial={(mode, detail) => {
          setExplorer(mode === "explorer" ? { from: "articles", scrollY: window.scrollY } : null);
          setPractice(mode);
          setRouteDetail(detail);
          if (mode === "explorer") setExtraMode(mode);
          navigateAppRoute(locale, mode, { detail, base: appBase });
          window.scrollTo(0, 0);
        }} />
      ) : practice === "story" ? (
        <StoryChallengePractice />
      ) : (
        <QAPractice onOpenPlaybook={openPlaybookFromChat} />
      )}

      <InstallPrompt showInstall={!desktop} />
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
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
              <a
                key={item.mode}
                href={buildAppHref(locale, item.mode, appBase)}
                className={`extra-mode-card ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={(event) => {
                  if (!isPlainLeftClick(event)) return;
                  event.preventDefault();
                  selectExtraMode(item.mode);
                }}
              >
                <span className="extra-mode-icon">
                  <ModeIcon mode={item.mode} />
                </span>
                <span className="extra-mode-info">
                  <strong>{PRACTICE_LABELS[item.mode]}</strong>
                  <span>{t(item.description)}</span>
                </span>
              </a>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
