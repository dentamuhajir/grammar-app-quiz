import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./appearance.css";
import { applyAppearance, loadAppearance } from "./ui/theme";
import { applyLocale, loadLocale } from "./i18n";
import { LocaleProvider } from "./i18n/LocaleContext";

applyAppearance(loadAppearance());
applyLocale(loadLocale());

if (
  "serviceWorker" in navigator &&
  location.hostname !== "localhost" &&
  location.hostname !== "127.0.0.1"
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Ignore registration errors in restricted environments
    });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
);
