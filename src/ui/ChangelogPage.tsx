import { useEffect, useRef } from "react";
import { APP_VERSION, CHANGELOG_ENTRIES, changelogDate } from "../changelog";
import { useLocale } from "../i18n/LocaleContext";
import { buildAppHref, getAppBase } from "../routing";

function InlineNote({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => part.startsWith("**") && part.endsWith("**")
    ? <strong key={index}>{part.slice(2, -2)}</strong> : part.startsWith("`") && part.endsWith("`")
      ? <code key={index}>{part.slice(1, -1)}</code> : part)}</>;
}

export function ChangelogPage({ base = getAppBase(), onBack }: { base?: string; onBack?: () => void }) {
  const { locale, t } = useLocale();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  return <main className="changelog-page">
    <nav className="changelog-page-nav" aria-label={t({ en: "Changelog navigation", id: "Navigasi changelog" })}>
      <a href={buildAppHref(locale, "sentences", base)} onClick={event => {
        if (!onBack || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); onBack();
      }}>← {t({ en: "Back to Practice", id: "Kembali ke Practice" })}</a>
      <a href={buildAppHref(locale, "about", base)}>{t({ en: "About Grammar Drill", id: "Tentang Grammar Drill" })}</a>
    </nav>
    <header className="changelog-hero">
      <span className="changelog-eyebrow">CHANGELOG</span>
      <h1 ref={heading} tabIndex={-1}>{t({ en: "What's new in Grammar Drill", id: "Perubahan di Grammar Drill" })}</h1>
      <p>{t({ en: "Follow the improvements to your practice, learning guides, and reading experience.", id: "Ikuti pembaruan latihan, materi belajar, dan pengalaman membaca di Grammar Drill." })}</p>
      <span className="changelog-version">{t({ en: "App version", id: "Versi aplikasi" })} {APP_VERSION}</span>
      {locale === "en" && <p className="changelog-language-note">Release notes are currently written in Indonesian.</p>}
    </header>
    <section className="changelog-timeline" aria-label={t({ en: "Updates and development history", id: "Pembaruan dan riwayat pengembangan" })}>
      {CHANGELOG_ENTRIES.map((entry, index) => <details key={entry.id} id={entry.id} className={`changelog-entry${entry.unreleased ? " is-unreleased" : ""}`} open={index === 0}>
        <summary>
          <span className="changelog-entry-heading">{entry.unreleased ? <>
            <span className="changelog-status">{t({ en: "Unreleased", id: "Belum dirilis" })}</span>
            <span className="changelog-entry-title">{t({ en: "Coming in the next update", id: "Untuk pembaruan berikutnya" })}</span>
          </> : <span className="changelog-entry-title">{entry.date ? <time dateTime={entry.date}>{changelogDate(entry.date, locale)}</time> : entry.title}</span>}</span>
          <span className="changelog-chevron" aria-hidden="true">⌄</span>
        </summary>
        <div className="changelog-entry-body" lang="id">
          {entry.blocks.map((block, blockIndex) => block.type === "list" ? <ul key={blockIndex}>{block.items.map((item, itemIndex) => <li key={itemIndex}><InlineNote text={item} /></li>)}</ul>
            : block.type === "heading" ? <h2 key={blockIndex}><InlineNote text={block.text} /></h2> : <p key={blockIndex}><InlineNote text={block.text} /></p>)}
        </div>
      </details>)}
    </section>
    <p className="changelog-history-note">{t({ en: "Dated entries describe development history. Unreleased changes are awaiting deployment.", id: "Entri bertanggal merangkum riwayat pengembangan. Perubahan belum dirilis masih menunggu deployment." })}</p>
  </main>;
}
