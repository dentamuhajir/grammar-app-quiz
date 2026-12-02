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
  const guide = writingGuideFor(prompt);
  return <section className="qa-analysis-card personal-writing-guide" aria-label="Panduan mengembangkan tulisan">
    <strong>Bantuan menulis · {guide.label}</strong>
    <p>Pilih pengalaman kecil, pengamatan, atau cerita rekaan. Tidak perlu nama asli atau detail pribadi.</p>
    <ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <details className="personal-tutor-info">
      <summary>Butuh awalan kalimat?</summary>
      <ul>{guide.starters.map(starter => <li key={starter} lang="en">{starter}</li>)}</ul>
      <p>Lanjutkan dengan idemu sendiri. Tiga kalimat sederhana sudah cukup untuk memulai.</p>
    </details>
    <p><strong>Ingin menyampaikan apa?</strong><br />Semua pola opsional. Pilih sesuai makna; tidak perlu memakai semuanya.</p>
    {guide.tools.slice(0, 3).map(tool => <Tool key={tool.purpose} tool={tool} />)}
    <details className="personal-tutor-info">
      <summary>Lebih banyak bantuan: modal, detail, dan pengembangan</summary>
      {guide.tools.slice(3).map(tool => <Tool key={tool.purpose} tool={tool} />)}
    </details>
  </section>;
}
