import { useLocale } from "../i18n/LocaleContext";

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();
  const label =
    locale === "en"
      ? "Language: English. Switch to Indonesian"
      : "Bahasa: Indonesia. Ganti ke bahasa Inggris";

  return (
    <div className="language-picker">
      <button
        type="button"
        className="language-toggle"
        onClick={toggleLocale}
        aria-label={label}
        title={label}
      >
        <span className="language-toggle-code" aria-hidden="true">
          {locale === "en" ? "EN" : "ID"}
        </span>
      </button>
    </div>
  );
}
