import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyLocale,
  loadLocale,
  LOCALE_STORAGE_KEY,
  nextLocale,
  pick,
  saveLocale,
  t,
  type Locale,
  type LocalizedText,
} from "./index";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (text: LocalizedText) => string;
  pick: <T>(value: Record<Locale, T>) => T;
}

const FALLBACK_CONTEXT: LocaleContextValue = {
  locale: "id",
  setLocale: () => {},
  toggleLocale: () => {},
  t: (text: LocalizedText) => t("id", text),
  pick: <T,>(record: Record<Locale, T>) => pick(record, "id"),
};

const LocaleContext = createContext<LocaleContextValue>(FALLBACK_CONTEXT);

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? loadLocale());

  useEffect(() => {
    applyLocale(locale);
  }, [locale]);

  useEffect(() => {
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key === LOCALE_STORAGE_KEY || event.key === null) {
        setLocaleState(loadLocale());
      }
    };
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    applyLocale(next);
    saveLocale(next);
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => {
      const next = nextLocale(current);
      applyLocale(next);
      saveLocale(next);
      return next;
    });
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: (text: LocalizedText) => t(locale, text),
      pick: <T,>(record: Record<Locale, T>) => pick(record, locale),
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
