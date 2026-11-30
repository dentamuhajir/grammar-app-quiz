import { useLocale } from "../i18n/LocaleContext";

export function SwipeGuide({direction, progress, blocked}: {
  direction: "left" | "right" | null;
  progress: number;
  blocked: boolean;
}) {
  const { t } = useLocale();
  const skipLabel = t({ en: "← Skip", id: "← Skip Soal" });
  const guideLabel = t({ en: "Guide →", id: "Materi →" });

  return <>
    <div className="swipe-guide" aria-label={t({ en: "Swipe left to skip, swipe right for guide", id: "Geser kartu ke kiri untuk Skip Soal, ke kanan untuk Materi" })}>
      <span>{skipLabel}</span><small>{t({ en: "Swipe card", id: "Geser kartu" })}</small><span>{guideLabel}</span>
    </div>
    {direction && <div className={`swipe-feedback swipe-feedback-${direction} ${blocked ? "is-blocked" : ""}`}
      role="status" aria-live="polite">
      <strong>{direction === "left" ? skipLabel : guideLabel}</strong>
      <span>{blocked
        ? t({ en: "Finish or clear your draft to skip", id: "Selesaikan atau hapus draft untuk skip" })
        : progress >= 1
          ? t({ en: "Release to continue", id: "Lepaskan untuk melanjutkan" })
          : t({ en: "Swipe a bit further", id: "Geser sedikit lagi" })}</span>
      <div className="swipe-feedback-meter"><i style={{transform: `scaleX(${progress})`}} /></div>
    </div>}
  </>;
}
