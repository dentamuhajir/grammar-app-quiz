import type { ReactNode, Ref } from "react";
import { LightbulbIcon } from "./FeedbackIcons";

export type SentenceStudyView = "material" | "analysis";

export function SentenceStudyPanel({ open, onOpen, openButtonRef, view, onViewChange, onClose, solved, supportsAnalysis,
  title = "Materi kalimat", emptyTitle = "Pelajari pola kalimat",
  emptyDescription = "Lihat rumus, penjelasan, dan contoh untuk membantu mengerjakan soal ini.", children }: {
  open: boolean;
  onOpen: () => void;
  openButtonRef?: Ref<HTMLButtonElement>;
  view: SentenceStudyView;
  onViewChange: (view: SentenceStudyView) => void;
  onClose: () => void;
  solved: boolean;
  supportsAnalysis: boolean;
  title?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  children: ReactNode;
}) {
  if (!open) return <aside className="sentence-study-panel is-collapsed" id="sentence-study-panel"
    aria-labelledby="sentence-study-empty-title">
    <div className="sentence-study-empty">
      <LightbulbIcon />
      <h2 id="sentence-study-empty-title">{emptyTitle}</h2>
      <p>{emptyDescription}</p>
      <button type="button" ref={openButtonRef} className="sentence-study-open" onClick={onOpen}
        aria-expanded="false" aria-controls="sentence-study-panel">Buka materi</button>
    </div>
  </aside>;

  return <aside className="sentence-study-panel" id="sentence-study-panel" aria-labelledby="sentence-study-title">
    <div className="sentence-study-header">
      <h2 id="sentence-study-title"><LightbulbIcon /> {title}</h2>
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Tutup panel materi">×</button>
    </div>
    <div className={`sentence-study-views${supportsAnalysis ? "" : " is-single-view"}`} role="group" aria-label={`Isi ${title.toLowerCase()}`}>
      <button type="button" aria-pressed={view === "material"} onClick={() => onViewChange("material")}>Materi</button>
      {supportsAnalysis && <button type="button" aria-pressed={view === "analysis"} disabled={!solved}
        onClick={() => onViewChange("analysis")}>Analisis jawaban</button>}
    </div>
    <div className="sentence-study-body" key={view}>
      {children}
      {!solved && supportsAnalysis && <p className="sentence-study-note">Analisis jawaban tersedia setelah soal selesai.</p>}
    </div>
  </aside>;
}
