import { useEffect, useState } from "react";

export const AI_COOLDOWN_SECONDS = 60;
const COOLDOWN_KEY = "grammar-drill:apply-cooldown-until";
const COOLDOWN_EVENT = "grammar-drill:apply-cooldown";

export function readAiCooldownSeconds(): number {
  try {
    const until = Number(localStorage.getItem(COOLDOWN_KEY));
    if (!Number.isFinite(until) || until <= Date.now()) return 0;
    return Math.ceil((until - Date.now()) / 1000);
  } catch {
    return 0;
  }
}

function notifyAiCooldown() {
  try { window.dispatchEvent(new Event(COOLDOWN_EVENT)); } catch { /* Ignore in non-DOM environments. */ }
}

export function writeAiCooldown(seconds = AI_COOLDOWN_SECONDS): number {
  const until = Date.now() + seconds * 1000;
  try { localStorage.setItem(COOLDOWN_KEY, String(until)); } catch { /* Session fallback only. */ }
  notifyAiCooldown();
  return seconds;
}

export function clearAiCooldown() {
  try { localStorage.removeItem?.(COOLDOWN_KEY); localStorage.setItem(COOLDOWN_KEY, "0"); } catch { /* Ignore. */ }
  notifyAiCooldown();
}

export function useAiCooldown(): [number, () => number, () => void] {
  const [cooldown, setCooldown] = useState(readAiCooldownSeconds);

  useEffect(() => {
    const sync = () => setCooldown(readAiCooldownSeconds());
    window.addEventListener(COOLDOWN_EVENT, sync);
    window.addEventListener("storage", sync);
    sync();
    return () => {
      window.removeEventListener(COOLDOWN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(readAiCooldownSeconds()), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  function start(): number {
    const next = writeAiCooldown();
    setCooldown(next);
    return next;
  }

  function clear() {
    clearAiCooldown();
    setCooldown(0);
  }

  return [cooldown, start, clear];
}
