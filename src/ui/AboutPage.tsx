import { ABOUT_CONTENT, CREATOR_NAME, PROJECT_REPOSITORY } from "../aboutContent";
import { useLocale } from "../i18n/LocaleContext";
import { buildAppHref, getAppBase } from "../routing";

export function AboutPage({ base = getAppBase() }: { base?: string }) {
  const { locale, t } = useLocale();
  const copy = ABOUT_CONTENT[locale];
  return <main className="about-page">
    <nav className="about-page-nav" aria-label={t({ en: "About page navigation", id: "Navigasi halaman Tentang" })}>
      <a href={buildAppHref(locale, "changelog", base)}>{t({ en: "What's new · Changelog", id: "Apa yang baru · Changelog" })}</a>
      <a href={buildAppHref(locale, "sentences", base)}>← {copy.start}</a>
      <a href={buildAppHref(locale === "en" ? "id" : "en", "about", base)} hrefLang={locale === "en" ? "id" : "en"}>{locale === "en" ? "Bahasa Indonesia" : "English"}</a>
    </nav>
    <header className="about-hero"><span className="about-badge">{copy.badge}</span><p className="about-eyebrow">{copy.title}</p><h1>{copy.headline}</h1><p className="about-summary">{copy.summary}</p></header>
    <section className="about-story"><h2>{copy.storyTitle}</h2>{copy.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
    <section className="about-approach"><h2>{copy.approachTitle}</h2><div className="about-approach-grid">{copy.approach.map((item, index) => <article key={item.title}><span aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
    <section className="about-purpose"><h2>{copy.purposeTitle}</h2><p>{copy.purpose}</p></section>
    <section className="about-ai"><h2>{copy.aiTitle}</h2><p>{copy.ai}</p></section>
    <footer className="about-credit"><p>{copy.credit} <strong>{CREATOR_NAME}</strong></p><div className="about-links"><a href={PROJECT_REPOSITORY} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={`${PROJECT_REPOSITORY}/issues`} target="_blank" rel="noopener noreferrer">{copy.feedback} ↗</a></div></footer>
  </main>;
}
