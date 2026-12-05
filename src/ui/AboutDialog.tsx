import { useEffect, useRef } from "react";
import { ABOUT_CONTENT, ABOUT_YEAR, CONTACT_EMAIL, CREATOR_NAME } from "../aboutContent";
import { buildAppHref, getAppBase } from "../routing";

export function AboutDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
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
        <h2 id="about-dialog-title">Grammar <span className="about-brand-accent">Drill</span></h2>
        <span className="about-badge">{copy.badge}</span>
      </div>
      <button type="button" className="sheet-close about-dialog-close" onClick={onClose} aria-label="Close">✕</button>
    </header>
    <div className="about-dialog-body">
      <section className="about-story-card">
        <h3>{copy.storyTitle}</h3>
        <p>{copy.shortStory}</p>
        <a className="about-full-link" href={buildAppHref("en", "about", getAppBase())}>{copy.fullStory} →</a>
      </section>
      <footer className="about-credit-card">
        <p>{copy.credit} <strong>{CREATOR_NAME}</strong> · {ABOUT_YEAR}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} title={CONTACT_EMAIL}>{copy.contact} ↗</a>
      </footer>
    </div>
  </dialog>;
}
