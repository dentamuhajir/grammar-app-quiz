import { useEffect, useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
  length: number;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function joinTranscript(base: string, spoken: string): string {
  const b = base.trim();
  const s = spoken.trim();
  if (!b) return s;
  if (!s) return b;
  return `${b} ${s}`;
}

export interface VoiceInputBarProps {
  compact?: boolean;
  value: string;
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  multiline?: boolean;
}

export function VoiceInputBar({
  compact = false,
  value,
  onChange,
  disabled = false,
  multiline = false,
}: VoiceInputBarProps) {
  const { t } = useLocale();
  const [supported] = useState<boolean>(() =>
    Boolean(getSpeechRecognitionCtor()),
  );
  const [listening, setListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const wantListeningRef = useRef(false);
  const baseTextRef = useRef("");
  const finalSessionRef = useRef("");
  const latestValueRef = useRef(value);
  const onChangeRef = useRef(onChange);

  latestValueRef.current = value;
  onChangeRef.current = onChange;

  useEffect(() => {
    return () => {
      wantListeningRef.current = false;
      recognitionRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (disabled && listening) {
      stopListening();
    }
  }, [disabled, listening]);

  function startListening() {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorMsg(t({ en: "This browser does not support voice input.", id: "Browser ini belum mendukung fitur input suara." }));
      return;
    }

    setErrorMsg(null);
    baseTextRef.current = latestValueRef.current.trim();
    finalSessionRef.current = "";
    wantListeningRef.current = true;

    try {
      const rec = new Ctor();
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;

      rec.onresult = (event: SpeechRecognitionEventLike) => {
        let finalChunk = "";
        let interimChunk = "";

        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          const transcript = res[0]?.transcript ?? "";
          if (res.isFinal) {
            finalChunk += `${transcript} `;
          } else {
            interimChunk += transcript;
          }
        }

        finalSessionRef.current = finalChunk.trim();
        const currentSpoken = joinTranscript(
          finalSessionRef.current,
          interimChunk,
        );
        const nextText = joinTranscript(baseTextRef.current, currentSpoken);
        latestValueRef.current = nextText;
        onChangeRef.current(nextText);
      };

      rec.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (event.error === "no-speech") {
          // User is pausing/thinking — keep text intact and allow seamless resume
          return;
        }
        wantListeningRef.current = false;
        setListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setErrorMsg(
            t({
              en: "Microphone permission was denied. Enable microphone access in your browser or type manually.",
              id: "Izin mikrofon ditolak. Aktifkan izin mikrofon di browser atau ketik manual.",
            }),
          );
        } else if (event.error === "network") {
          setErrorMsg(
            t({
              en: "Voice input requires a network connection or offline speech pack on this device.",
              id: "Fitur suara membutuhkan jaringan atau paket suara offline di perangkat ini.",
            }),
          );
        } else {
          setErrorMsg(
            t({
              en: "Microphone stopped. You can keep editing or speak again.",
              id: "Mikrofon berhenti. Anda tetap bisa mengedit teks atau bicara lagi.",
            }),
          );
        }
      };

      rec.onend = () => {
        // Commit whatever was spoken so far as the new base text so pauses never lose words
        baseTextRef.current = latestValueRef.current.trim();
        finalSessionRef.current = "";

        if (wantListeningRef.current) {
          // Auto-restart if user paused to think while mic is still toggled ON
          try {
            rec.start();
            return;
          } catch {
            // Fall through if browser blocks immediate restart
          }
        }
        wantListeningRef.current = false;
        setListening(false);
      };

      recognitionRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      wantListeningRef.current = false;
      setListening(false);
      setErrorMsg(t({ en: "Could not start the microphone. Try again or type manually.", id: "Gagal memulai mikrofon. Silakan coba lagi atau ketik manual." }));
    }
  }

  function stopListening() {
    wantListeningRef.current = false;
    setListening(false);
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
  }

  function toggleListening() {
    if (listening) {
      stopListening();
    } else {
      startListening();
    }
  }

  function handleRepeatFromScratch() {
    stopListening();
    setErrorMsg(null);
    baseTextRef.current = "";
    finalSessionRef.current = "";
    latestValueRef.current = "";
    onChange("");
  }

  function handleAppendPeriod() {
    const trimmed = value.trim();
    if (!trimmed) return;
    const withPeriod = /[.!?]$/.test(trimmed) ? `${trimmed} ` : `${trimmed}. `;
    baseTextRef.current = withPeriod.trim();
    finalSessionRef.current = "";
    latestValueRef.current = withPeriod;
    onChange(withPeriod);
  }

  if (!supported) return null;

  const hasText = value.trim().length > 0;
  const micLabel = listening
    ? t({ en: "Stop voice recording", id: "Berhenti merekam suara" })
    : hasText
      ? t({ en: "Continue speaking (keep existing text)", id: "Sambung bicara (tanpa menghapus teks yang sudah ada)" })
      : t({ en: "Answer by voice (English)", id: "Jawab dengan suara (Bahasa Inggris)" });

  return (
    <div className="voice-input-bar">
      <div className="voice-input-controls">
        <button
          type="button"
          disabled={disabled}
          className={`voice-mic-btn${compact ? " voice-mic-icon-only" : ""}${listening ? " listening" : ""}`}
          onClick={toggleListening}
          aria-pressed={listening}
          aria-label={micLabel}
          title={micLabel}
        >
          <span className="voice-mic-dot" aria-hidden="true">
            {listening ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="6" width="12" height="12" rx="2.5" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0" />
                <path d="M12 18v3" />
                <path d="M9 21h6" />
              </svg>
            )}
          </span>
          {!compact && <span>
            {listening
              ? t({ en: "Listening… (Click to stop)", id: "Mendengarkan… (Klik untuk selesai)" })
              : hasText
                ? t({ en: "Continue Voice", id: "Sambung Suara" })
                : t({ en: "Answer by Voice", id: "Jawab pakai Suara" })}
          </span>}
        </button>

        {multiline && hasText && !disabled && (
          <button
            type="button"
            className="voice-aux-btn"
            onClick={handleAppendPeriod}
            title={t({ en: "Add a period at the end of the sentence", id: "Tambahkan titik di akhir kalimat" })}
          >
            {t({ en: "+ Period (.)", id: "+ Titik (.)" })}
          </button>
        )}

        {hasText && !disabled && (
          <button
            type="button"
            className={`voice-aux-btn${compact ? " voice-aux-icon-only" : ""}`}
            onClick={handleRepeatFromScratch}
            title={t({ en: "Clear all and start over", id: "Hapus semua dan ulangi dari awal" })}
            aria-label={t({ en: "Clear text and restart", id: "Hapus teks dan ulangi" })}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            {!compact && <span>{t({ en: "Restart", id: "Ulangi" })}</span>}
          </button>
        )}
      </div>

      {errorMsg && <p className="voice-error-hint">{errorMsg}</p>}
    </div>
  );
}
