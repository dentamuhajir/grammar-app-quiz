import { useEffect, useRef } from "react";
import { ABOUT_CONTENT, ABOUT_YEAR, CREATOR_NAME, PROJECT_REPOSITORY } from "../aboutContent";
import { useLocale } from "../i18n/LocaleContext";
import { buildAppHref, getAppBase } from "../routing";

export function AboutDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale } = useLocale();
  const copy = ABOUT_CONTENT.en;
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    if (!element.open) element.showModal();
    return () => { if (element.open) element.close(); };
  }, [open]);
  if (!open) return null;
  return <dialog ref={dialog} className="about-dialog" lang="en" aria-labelledby="about-dialog-title" onCancel={event => { event.preventDefault(); onClose(); }}>
    <header className="about-dialog-header">
      <div className="about-dialog-brand">
        <h2 id="about-dialog-title">Grammar Drill</h2>
        <span className="about-badge">{copy.badge}</span>
      </div>
      <button type="button" className="sheet-close about-dialog-close" onClick={onClose} aria-label="Close">✕</button>
    </header>
    <div className="about-dialog-body">
      <section className="about-story-card">
        <h3>{copy.storyTitle}</h3>
        <p>{copy.shortStory}</p>
        <a className="about-full-cta" href={buildAppHref(locale, "about", getAppBase())}>{copy.fullStory} →</a>
      </section>
      <footer className="about-credit-card">
        <p>{copy.credit} <strong>{CREATOR_NAME}</strong> · {ABOUT_YEAR}</p>
        <a href={`${PROJECT_REPOSITORY}/issues`} target="_blank" rel="noopener noreferrer">{copy.feedback} ↗</a>
      </footer>
    </div>
  </dialog>;
}
