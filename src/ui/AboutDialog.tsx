import { useEffect, useRef } from "react";
import { ABOUT_CONTENT, CREATOR_NAME, PROJECT_REPOSITORY } from "../aboutContent";
import { useLocale } from "../i18n/LocaleContext";
import { buildAppHref, getAppBase } from "../routing";

export function AboutDialog({ open, onClose, onOpenChangelog }: { open: boolean; onClose: () => void; onOpenChangelog?: () => void }) {
  const { locale, t } = useLocale();
  const copy = ABOUT_CONTENT[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    if (!element.open) element.showModal();
    return () => { if (element.open) element.close(); };
  }, [open]);
  if (!open) return null;
  return <dialog ref={dialog} className="about-dialog" aria-labelledby="about-dialog-title" onCancel={event => { event.preventDefault(); onClose(); }}>
    <header className="about-dialog-header"><div><h2 id="about-dialog-title">Grammar Drill</h2><span className="about-badge">{copy.badge}</span></div><button type="button" className="sheet-close" onClick={onClose} aria-label={t({ en: "Close", id: "Tutup" })}>✕</button></header>
    <div className="about-dialog-body"><h3>{copy.storyTitle}</h3><p>{copy.shortStory}</p><p className="about-short-purpose">{copy.shortPurpose}</p><a className="about-full-link" href={buildAppHref(locale, "about", getAppBase())}>{copy.fullStory} →</a></div>
    <footer className="about-credit"><p>{copy.credit} <strong>{CREATOR_NAME}</strong></p><div className="about-links"><a className="changelog-link" href={buildAppHref(locale, "changelog", getAppBase())} onClick={event => { if (!onOpenChangelog || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onOpenChangelog(); }}>{t({ en: "What's new · Changelog", id: "Apa yang baru · Changelog" })}</a><a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={`${PROJECT_REPOSITORY}/issues`} target="_blank" rel="noopener noreferrer">{copy.feedback} ↗</a></div></footer>
  </dialog>;
}
