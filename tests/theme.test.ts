import assert from "node:assert/strict";
import test from "node:test";
import {
  ACCENT_COLORS, APPEARANCE_STORAGE_KEY, applyAppearance, DEFAULT_APPEARANCE,
  loadAppearance, resolveDisplayMode, saveAppearance, THEME_STORAGE_KEY,
  type ThemePreference,
} from "../src/ui/theme";

test("appearance restores legacy mode and safely recovers incomplete or damaged preferences", () => {
  const values = new Map<string, string>();
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  } });
  try {
    assert.equal(DEFAULT_APPEARANCE.accent, "teal");
    assert.deepEqual(ACCENT_COLORS.map(item => [item.value, item.label]), [["teal", "Teal"], ["orange", "Orange"], ["indigo", "Indigo"], ["rose", "Rose"]]);
    assert.deepEqual(loadAppearance(), DEFAULT_APPEARANCE);
    values.set(THEME_STORAGE_KEY, "dark");
    assert.deepEqual(loadAppearance(), { ...DEFAULT_APPEARANCE, mode: "dark" });
    assert.equal(values.has(APPEARANCE_STORAGE_KEY), false, "loading must not overwrite a user's settings");
    for (const invalid of ["{", "null", "[]", '"invalid"', '{"mode":"removed","accent":"removed"}']) {
      values.set(APPEARANCE_STORAGE_KEY, invalid);
      assert.deepEqual(loadAppearance(), { ...DEFAULT_APPEARANCE, mode: "dark" });
    }
    values.set(APPEARANCE_STORAGE_KEY, '{"mode":"light","theme":"mint","accent":"rose"}');
    assert.deepEqual(loadAppearance(), { mode: "light", accent: "rose" }, "discard retired scenery without losing mode or accent");
    values.set(APPEARANCE_STORAGE_KEY, '{"mode":"dark","accent":"amber"}');
    assert.deepEqual(loadAppearance(), { mode: "dark", accent: "orange" }, "retired Amber maps to Orange without changing mode");
    assert.equal(JSON.parse(values.get(APPEARANCE_STORAGE_KEY)!).accent, "amber", "migration on read must not overwrite saved preferences");
    values.set(APPEARANCE_STORAGE_KEY, '{"mode":"light","accent":"indigo"}');
    assert.deepEqual(loadAppearance(), { mode: "light", accent: "indigo" }, "existing supported choices are retained");
    for (const mode of ["system", "light", "dark"] as ThemePreference[]) {
      for (const accent of ACCENT_COLORS) {
        const settings = { mode, accent: accent.value };
        assert.equal(saveAppearance(settings), true);
        assert.deepEqual(loadAppearance(), settings);
      }
    }
    assert.equal(values.get(THEME_STORAGE_KEY), "dark", "legacy preference remains intact");
  } finally {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});

test("appearance remains usable when browser storage is blocked", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new Error("blocked"); } });
  try {
    assert.deepEqual(loadAppearance(), DEFAULT_APPEARANCE);
    assert.equal(saveAppearance({ mode: "dark", accent: "teal" }), false);
  } finally {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});

test("system mode follows the device while explicit modes stay fixed", () => {
  assert.equal(resolveDisplayMode("system", true), "dark");
  assert.equal(resolveDisplayMode("system", false), "light");
  for (const systemDark of [true, false]) {
    assert.equal(resolveDisplayMode("light", systemDark), "light");
    assert.equal(resolveDisplayMode("dark", systemDark), "dark");
  }
});

test("applying appearance updates document and browser chrome without writing other preferences", () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const root = { dataset: { appearance: "mint" } as Record<string, string>, style: { colorScheme: "" } };
  let browserColor = "";
  let systemDark = true;
  Object.defineProperty(globalThis, "window", { configurable: true, value: { matchMedia: () => ({ matches: systemDark }) } });
  Object.defineProperty(globalThis, "document", { configurable: true, value: {
    documentElement: root,
    querySelector: () => ({ setAttribute: (_name: string, value: string) => { browserColor = value; } }),
  } });
  try {
    applyAppearance({ mode: "system", accent: "rose" });
    assert.deepEqual(root.dataset, { theme: "dark", accent: "rose" });
    assert.equal(root.style.colorScheme, "dark");
    assert.equal(browserColor, "#181b22");
    systemDark = false;
    applyAppearance({ mode: "system", accent: "rose" });
    assert.equal(root.dataset.theme, "light");
    assert.equal(root.dataset.accent, "rose", "the accent survives a change in the device's mode");
    assert.equal(browserColor, "#fbf6ea");
  } finally {
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument);
    else Reflect.deleteProperty(globalThis, "document");
  }
});
