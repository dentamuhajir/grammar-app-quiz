import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BottomSheet } from "./BottomSheet";
import {
  ACCENT_COLORS, APPEARANCE_STORAGE_KEY, applyAppearance, loadAppearance,
  saveAppearance, THEME_STORAGE_KEY,
  type AppearanceSettings, type ThemePreference,
} from "./theme";

const MODES: Array<{ value: ThemePreference; label: string; icon: string }> = [
  { value: "system", label: "Perangkat", icon: "◐" },
  { value: "light", label: "Terang", icon: "☀" },
  { value: "dark", label: "Gelap", icon: "☾" },
];

export function ThemePicker() {
  const [settings, setSettings] = useState(loadAppearance);
  const [open, setOpen] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    applyAppearance(settings);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const refresh = () => applyAppearance(settings);
    media.addEventListener("change", refresh);
    return () => media.removeEventListener("change", refresh);
  }, [settings]);

  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (event.key === APPEARANCE_STORAGE_KEY || event.key === THEME_STORAGE_KEY || event.key === null) {
        setSettings(loadAppearance());
      }
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const page = document.querySelector<HTMLElement>(".page");
    const previousInert = page?.inert ?? false;
    if (page) page.inert = true;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current!;
    panel.querySelector<HTMLButtonElement>(".sheet-close")?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>("button:not([disabled])"));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    panel.addEventListener("keydown", trapFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (page) page.inert = previousInert;
      panel.removeEventListener("keydown", trapFocus);
      buttonRef.current?.focus();
    };
  }, [open]);

  function update(change: Partial<AppearanceSettings>) {
    const next = { ...settings, ...change };
    applyAppearance(next);
    setStorageAvailable(saveAppearance(next));
    setSettings(next);
  }

  return <div className="theme-picker">
    <button type="button" ref={buttonRef} className="theme-toggle" aria-label="Tampilan"
      aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} title="Tampilan">
      <span aria-hidden="true">{MODES.find(mode => mode.value === settings.mode)!.icon}</span>
    </button>
    {open && createPortal(<div className="appearance-dialog" ref={panelRef}>
      <BottomSheet open swipeToClose={false} onClose={() => setOpen(false)} title="Tampilan">
        <div className="appearance-settings">
          <fieldset className="appearance-group">
            <legend>Mode</legend>
            <div className="appearance-modes">
              {MODES.map(mode => <button key={mode.value} type="button" aria-pressed={settings.mode === mode.value}
                aria-label={mode.value === "system" ? "Ikuti perangkat" : mode.label}
                onClick={() => update({ mode: mode.value })}>
                <span aria-hidden="true">{mode.icon}</span>{mode.label}
              </button>)}
            </div>
          </fieldset>

          <fieldset className="appearance-group">
            <legend>Warna aksen</legend>
            <div className="appearance-accents">
              {ACCENT_COLORS.map(accent => <button key={accent.value} type="button" data-swatch={accent.value}
                aria-pressed={settings.accent === accent.value} onClick={() => update({ accent: accent.value })}>
                <span className="appearance-swatch" aria-hidden="true">{settings.accent === accent.value ? "✓" : ""}</span>
                {accent.label}
              </button>)}
            </div>
          </fieldset>
          <p className="appearance-save-note" role="status">{storageAvailable
            ? "Pilihan langsung diterapkan dan disimpan di perangkat ini."
            : "Pilihan diterapkan. Browser belum mengizinkan penyimpanan untuk kunjungan berikutnya."}</p>
        </div>
      </BottomSheet>
    </div>, document.body)}
  </div>;
}
