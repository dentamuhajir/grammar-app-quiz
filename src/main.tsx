import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./appearance.css";
import "./about.css";
import "./changelog.css";
import "./practice.css";
import "./tenses.css";
import "./playbooks.css";
import "./readingLab.css";
import "./mobileNavigation.css";
import "./transitions.css";
import { applyAppearance, loadAppearance } from "./ui/theme";
import { applyRouteMeta, getAppBase, readCurrentRoute, restoreStaticRoute } from "./routing";
import { LocaleProvider } from "./i18n/LocaleContext";

restoreStaticRoute();
applyAppearance(loadAppearance());
const initialRoute = readCurrentRoute();
applyRouteMeta(initialRoute.locale, initialRoute.mode, initialRoute.detail);

if (
  "serviceWorker" in navigator &&
  location.hostname !== "localhost" &&
  location.hostname !== "127.0.0.1"
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${getAppBase()}sw.js`).catch(() => {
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
