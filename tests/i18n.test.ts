import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server.browser";
import {
  DEFAULT_LOCALE,
  loadLocale,
  LOCALE_STORAGE_KEY,
  nextLocale,
  saveLocale,
} from "../src/i18n";
import { LocaleProvider } from "../src/i18n/LocaleContext";
import { TENSE_ORDER } from "../src/grammar/labels";
import { getTenseGuide, signalGloss, signalReason } from "../src/grammar/tenseGuides";
import { changeExplorerQuestion, explorerRestriction, initialExplorerQuestion } from "../src/grammar/explorer";
import { sentenceGuide } from "../src/grammar/explanations";
import { TensesExplorer } from "../src/ui/TensesExplorer";
import { LanguageToggle } from "../src/ui/LanguageToggle";

test("locale defaults to English and persists cleanly", () => {
  const store = new Map<string, string>();
  const previousStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    },
  });
  try {
    assert.equal(DEFAULT_LOCALE, "en");
    assert.equal(loadLocale(), "en");
    assert.equal(saveLocale("id"), true);
    assert.equal(store.get(LOCALE_STORAGE_KEY), "id");
    assert.equal(loadLocale(), "id");
    assert.equal(nextLocale("en"), "id");
    assert.equal(nextLocale("id"), "en");
    store.set(LOCALE_STORAGE_KEY, "invalid");
    assert.equal(loadLocale(), "en");
  } finally {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: previousStorage,
    });
  }
});

test("every tense has complete English and Indonesian guides, signals, and explanations", () => {
  const base = initialExplorerQuestion();
  for (const tense of TENSE_ORDER) {
    const en = getTenseGuide(tense, "en");
    const id = getTenseGuide(tense, "id");
    assert.ok(en.summary.length > 10, `EN summary missing for ${tense}`);
    assert.ok(id.summary.length > 10, `ID summary missing for ${tense}`);
    assert.ok(en.uses.length >= 1, `EN uses missing for ${tense}`);
    assert.ok(en.pitfalls.length >= 1, `EN pitfalls missing for ${tense}`);
    assert.notEqual(en.summary, id.summary, `EN summary should differ from ID for ${tense}`);

    const q = changeExplorerQuestion(base, { tense });
    const guideEn = sentenceGuide(q, "en");
    const guideId = sentenceGuide(q, "id");
    assert.ok(guideEn.reasons.length >= 1, `EN reasons missing for ${tense}`);
    assert.ok(guideId.reasons.length >= 1, `ID reasons missing for ${tense}`);
    assert.match(guideEn.formula, /Subject/);
    assert.match(guideId.formula, /Subjek/);
  }

  assert.equal(signalGloss("every day", "en").meaning, undefined);
  assert.equal(signalGloss("every day", "id").meaning, "setiap hari");
  assert.match(signalReason("every day", "en"), /Time signal “every day”/);
  assert.match(signalReason("every day", "id"), /Keterangan “every day”/);

  const nominal = changeExplorerQuestion(base, { mode: "nominal" });
  assert.match(explorerRestriction(nominal, "futureContinuous", "en") ?? "", /Future Continuous with be/);
  assert.match(explorerRestriction(nominal, "futureContinuous", "id") ?? "", /Future Continuous dengan be/);
});

test("TensesExplorer and LanguageToggle render cleanly in English and Indonesian", () => {
  const enHtml = renderToStaticMarkup(
    createElement(LocaleProvider, {
      initialLocale: "en",
      children: [
        createElement(LanguageToggle, { key: "toggle" }),
        createElement(TensesExplorer, { key: "explorer", onBack() {} }),
      ],
    }),
  );
  assert.match(enHtml, />EN<\/span>/);
  assert.match(enHtml, /Core idea/);
  assert.match(enHtml, /Watch out \(common pitfalls\)/);
  assert.match(enHtml, /Copy sentence/);
  assert.doesNotMatch(enHtml, /Padanan Indonesia/);
  assert.doesNotMatch(enHtml, /Emma menulis sepucuk surat setiap hari\./);

  const idHtml = renderToStaticMarkup(
    createElement(LocaleProvider, {
      initialLocale: "id",
      children: [
        createElement(LanguageToggle, { key: "toggle" }),
        createElement(TensesExplorer, { key: "explorer", onBack() {} }),
      ],
    }),
  );
  assert.match(idHtml, />ID<\/span>/);
  assert.match(idHtml, /Padanan Indonesia/);
  assert.match(idHtml, /Salin kalimat/);
  assert.match(idHtml, /Emma menulis sepucuk surat setiap hari\./);
});
