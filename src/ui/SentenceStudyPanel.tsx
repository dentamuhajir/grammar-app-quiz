import type { ReactNode } from "react";
import { BookIcon } from "./FeedbackIcons";

export type SentenceStudyView = "material" | "analysis";

export function SentenceStudyPanel({ view, onViewChange, onClose, solved, supportsAnalysis, children }: {
  view: SentenceStudyView;
  onViewChange: (view: SentenceStudyView) => void;
  onClose: () => void;
  solved: boolean;
  supportsAnalysis: boolean;
  children: ReactNode;
}) {
  return <aside className="sentence-study-panel" id="sentence-study-panel" aria-labelledby="sentence-study-title">
    <div className="sentence-study-header">
      <h2 id="sentence-study-title"><BookIcon /> Pendamping belajar</h2>
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Tutup panel materi">×</button>
    </div>
    <div className={`sentence-study-views${supportsAnalysis ? "" : " is-single-view"}`} role="group" aria-label="Isi pendamping belajar">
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
