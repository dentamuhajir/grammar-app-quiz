import { useEffect, useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";

export function BackgroundMusic() {
  const { t } = useLocale();
  const audioRef = useRef<HTMLAudioElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(20);
  const [panelOpen, setPanelOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    if (!panelOpen && !error) return;
    function close() {
      setPanelOpen(false);
      setError("");
    }
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panelOpen, error]);

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    setError("");
    setPanelOpen(true);
    // Attach the large track only after the user chooses to listen.
    if (!audio.src) audio.src = `${import.meta.env.BASE_URL}audio/focus-lofi.mp3`;
    else if (audio.error) audio.load();
    audio.volume = volume / 100;
    setPlaying(true);
    void audio.play().catch((cause: unknown) => {
      // Pausing while the track loads intentionally interrupts play().
      if (cause instanceof DOMException && cause.name === "AbortError") return;
      setPlaying(false);
      setError(t({ en: "Could not play music. Check your connection and try again.", id: "Musik belum bisa diputar. Periksa koneksi lalu coba lagi." }));
    });
  }

  const musicLabel = t({ en: "Background music", id: "Musik latar" });

  return <aside ref={rootRef} className="background-music" aria-label={musicLabel}>
    <audio ref={audioRef} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => {
      setPlaying(false);
      setError(t({ en: "Could not play music. Check your connection and try again.", id: "Musik belum bisa diputar. Periksa koneksi lalu coba lagi." }));
    }} />
    <button type="button" ref={buttonRef} className={`background-music-icon${playing ? " is-playing" : ""}`}
      aria-expanded={panelOpen || Boolean(error)} aria-controls="background-music-panel"
      aria-label={playing ? t({ en: "Background music is playing", id: "Musik latar sedang diputar" }) : musicLabel} title={musicLabel}
      onClick={() => { setPanelOpen(open => !open); setError(""); }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-2v13M9 9l12-2" />
        <ellipse cx="6" cy="18" rx="3" ry="3" /><ellipse cx="18" cy="16" rx="3" ry="3" />
      </svg>
    </button>
    {(panelOpen || error) && <div className="background-music-volume" id="background-music-panel">
      <strong>{musicLabel}</strong>
      <button type="button" className="background-music-toggle" aria-pressed={playing}
        aria-label={playing ? t({ en: "Pause lo-fi background music", id: "Jeda musik latar lo-fi" }) : t({ en: "Play lo-fi background music", id: "Putar musik latar lo-fi" })}
        title={playing ? t({ en: "Pause background music", id: "Jeda musik latar" }) : t({ en: "Play background music", id: "Putar musik latar" })} onClick={togglePlayback}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4v16l14-8z" />}
        </svg>
        <span>{playing ? t({ en: "Pause music", id: "Jeda musik" }) : t({ en: "Play music", id: "Putar musik" })}</span>
      </button>
      <label htmlFor="background-music-volume">{t({ en: "Music volume", id: "Volume musik" })} <span>{volume}%</span></label>
      <input id="background-music-volume" type="range" min="0" max="100" step="1"
        value={volume} aria-valuetext={t({ en: `${volume} percent`, id: `${volume} persen` })} onChange={event => setVolume(Number(event.target.value))} />
      <small>Quiet Office Lo-Fi</small>
      {error && <p className="background-music-error" role="status">{error}</p>}
    </div>}
  </aside>;
}
