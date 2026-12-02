import { useLocale } from "../i18n/LocaleContext";
import type { PersonalPrompt } from "../grammar/story/personal";
import { writingGuideFor, type WritingTool } from "../grammar/story/writingGuides";
import { SpokenSentence } from "./SpokenSentence";

function Tool({ tool }: { tool: WritingTool }) {
  return <details className="personal-writing-tool">
    <summary>{tool.purpose}<span>{tool.pattern}</span></summary>
    <p>{tool.explanation}</p>
    <SpokenSentence text={tool.example} />
    <p className="sentence-glossary">{tool.caution}</p>
  </details>;
}

export function StoryWritingGuide({ prompt }: { prompt: PersonalPrompt }) {
  const { locale, t } = useLocale();
  const guide = writingGuideFor(prompt, locale);
  return <section className="qa-analysis-card personal-writing-guide" aria-label={t({ id: "Panduan mengembangkan tulisan", en: "Writing development guide" })}>
    <strong>{t({ id: "Bantuan menulis", en: "Writing help" })} · {guide.label}</strong>
    <p>{t({ id: "Pilih pengalaman kecil, pengamatan, atau cerita rekaan. Tidak perlu nama asli atau detail pribadi.", en: "Choose a small experience, observation, or fictional story. Real names and personal details are not required." })}</p>
    <ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <details className="personal-tutor-info">
      <summary>{t({ id: "Butuh awalan kalimat?", en: "Need a sentence starter?" })}</summary>
      <ul>{guide.starters.map(starter => <li key={starter} lang="en">{starter}</li>)}</ul>
      <p>{t({ id: "Lanjutkan dengan idemu sendiri. Tiga kalimat sederhana sudah cukup untuk memulai.", en: "Continue with your own ideas. Three simple sentences are enough to get started." })}</p>
    </details>
    <p><strong>{t({ id: "Ingin menyampaikan apa?", en: "What would you like to express?" })}</strong><br />{t({ id: "Semua pola opsional. Pilih sesuai makna; tidak perlu memakai semuanya.", en: "All patterns are optional. Choose what fits your meaning; you do not need to use them all." })}</p>
    {guide.tools.slice(0, 3).map(tool => <Tool key={tool.purpose} tool={tool} />)}
    <details className="personal-tutor-info">
      <summary>{t({ id: "Lebih banyak bantuan: modal, detail, dan pengembangan", en: "More help: modals, details, and development" })}</summary>
      {guide.tools.slice(3).map(tool => <Tool key={tool.purpose} tool={tool} />)}
    </details>
  </section>;
}
