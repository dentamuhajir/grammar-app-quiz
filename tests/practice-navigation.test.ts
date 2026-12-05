import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { act, create, type ReactTestInstance, type ReactTestRenderer } from "react-test-renderer";
import App from "../src/App";
import { LocaleProvider, useLocale } from "../src/i18n/LocaleContext";
import { GrammarPracticePicker, type GrammarPracticeSelection } from "../src/ui/GrammarPracticePicker";
import { BASICS_LABELS } from "../src/grammar/labels";
import { quizCombinations } from "../src/grammar/generator";
import { selectGeneralTopic, STARTER_SENTENCE_FILTER } from "../src/grammar/sentenceSettings";
import { loadSentenceSettings } from "../src/grammar/sentencePreferences";

// Real React handlers; environment stubs do not verify browser layout/native focus.
function environment(desktop: boolean, pathname = "/id") {
  const names = ["window", "document", "localStorage", "navigator", "HTMLElement", "requestAnimationFrame"] as const;
  const saved = names.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)] as const);
  const events = new EventTarget();
  const storage = new Map<string, string>();
  const location = { pathname, search: "", hash: "", assign(path: string) { this.pathname = path; } };
  const globals = {
    window: { location, history: {
      pushState(_: unknown, __: string, path: string) { location.pathname = path; },
      replaceState(_: unknown, __: string, path: string) { location.pathname = path; },
    }, scrollTo() {}, setTimeout, clearTimeout,
    matchMedia: (query: string) => ({ matches: query.includes("min-width") ? desktop : query.includes("reduced-motion"), addEventListener() {}, removeEventListener() {} }),
    addEventListener: events.addEventListener.bind(events), removeEventListener: events.removeEventListener.bind(events) },
    document: { documentElement: { lang: "id", dataset: {}, style: {} }, querySelector: () => null },
    localStorage: { getItem: (key: string) => storage.get(key) ?? null, setItem: (key: string, value: string) => storage.set(key, value) },
    navigator: { onLine: true }, HTMLElement: class {}, requestAnimationFrame: (callback: () => void) => { callback(); return 0; },
  };
  for (const name of names) Object.defineProperty(globalThis, name, { configurable: true, writable: true, value: globals[name] });
  return { location, restore() { for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor); else Reflect.deleteProperty(globalThis, name);
  } } };
}

const text = (node: ReactTestInstance | string): string => typeof node === "string" ? node : node.children.map(text).join("");
const byClass = (r: ReactTestRenderer, token: string) => r.root.findAll(node => typeof node.type === "string" && String(node.props.className ?? "").split(" ").includes(token));
const click = (node: ReactTestInstance) => act(() => node.props.onClick({ preventDefault() {}, button: 0 }));
const button = (r: ReactTestRenderer, label: string) => r.root.findAllByType("button").find(node => text(node).includes(label))!;
const choose = (r: ReactTestRenderer, value: string) => act(() => r.root.findByProps({ type: "radio", value }).props.onChange());

function LocaleSwitch() {
  const { toggleLocale } = useLocale();
  return createElement("button", { id: "test-locale", onClick: toggleLocale }, "Switch locale");
}
function mountApp() {
  let renderer!: ReactTestRenderer;
  act(() => { renderer = create(createElement(LocaleProvider, { initialLocale: "id", children: [
    createElement(LocaleSwitch, { key: "locale" }), createElement(App, { key: "app" }),
  ] })); });
  return renderer;
}

test("shared picker covers 28 canonical topics, six categories and separate tense/mixed entries in ID and EN", () => {
  const env = environment(true); let r: ReactTestRenderer | undefined;
  try {
    for (const locale of ["id", "en"] as const) {
      act(() => { r = create(createElement(LocaleProvider, { initialLocale: locale }, createElement(GrammarPracticePicker, {
        selection: { entry: "topic", topicId: "prepositions", exercise: "arrange" }, onTensePractice() {}, onCloze() {}, onArrange() {},
      }))); });
      const radios = r!.root.findAllByType("input");
      assert.deepEqual(radios.map(node => node.props.value).sort(), ["general", "all", ...Object.keys(BASICS_LABELS)].sort());
      assert.equal(byClass(r!, "topics-filter-group").length, 6);
      assert.equal(radios.filter(node => node.props.checked).length, 1);
      assert.equal(radios.find(node => node.props.checked)!.props.value, "prepositions");
      assert.match(text(r!.root), locale === "id" ? /Fokus susun: Preposisi waktu/ : /Sentence focus: Time Prepositions/);
      act(() => r!.unmount());
    }
  } finally { env.restore(); }
});

test("picker keeps the exercise type when supported, falls back to cloze and searches legacy focus aliases", () => {
  const env = environment(true); let r!: ReactTestRenderer;
  const calls: string[] = [];
  const props = { selection: { entry: "topic", topicId: "gerunds", exercise: "arrange" } as GrammarPracticeSelection,
    onTensePractice() { calls.push("tense"); }, onCloze(topic: string) { calls.push(`cloze:${topic}`); }, onArrange(focus: string) { calls.push(`arrange:${focus}`); } };
  try {
    act(() => { r = create(createElement(LocaleProvider, { initialLocale: "id" }, createElement(GrammarPracticePicker, props))); });
    choose(r, "modals"); choose(r, "articles"); click(button(r, "Isian"));
    assert.deepEqual(calls, ["arrange:modals", "cloze:articles", "cloze:gerunds"]);
    act(() => r.update(createElement(LocaleProvider, { initialLocale: "id" }, createElement(GrammarPracticePicker, { ...props, query: "timePrepositions" }))));
    assert.deepEqual(r.root.findAllByType("input").map(node => node.props.value), ["prepositions"]);
    assert.equal(byClass(r, "topics-filter-group")[0].props.open, true);
  } finally { act(() => r.unmount()); env.restore(); }
});

test("desktop App connects canonical topic choices to existing exercises while keeping hidden features out of navigation", () => {
  const env = environment(true); let r: ReactTestRenderer | undefined;
  try {
    r = mountApp();
    const nav = byClass(r, "desktop-nav")[0];
    assert.ok(text(nav).includes("Articles"));
    assert.doesNotMatch(text(nav), /Chat|Stories/);
    choose(r, "modals");
    assert.equal(env.location.pathname, "/id/sentences/modals");
    const answer = r.root.findByProps({ id: "sentence-answer" });
    act(() => answer.props.onChange({ target: { value: "My draft" } }));
    click(r.root.findByProps({ id: "test-locale" }));
    assert.equal(r.root.findByProps({ id: "sentence-answer" }).props.value, "My draft");
    click(button(r, "Fill in"));
    assert.equal(env.location.pathname, "/topics/modals");
    assert.ok(r.root.findByProps({ id: "basics-answer" }));
    click(button(r, "Build sentences"));
    assert.equal(env.location.pathname, "/sentences/modals");
    assert.equal(loadSentenceSettings().filter.focus, "modals");
    choose(r, "articles");
    assert.equal(env.location.pathname, "/topics/articles");
    assert.equal(button(r, "Build sentences"), undefined);
    choose(r, "all");
    assert.equal(env.location.pathname, "/topics");
    choose(r, "passiveVoice");
    click(byClass(r, "grammar-related-practice")[0]);
    assert.equal(env.location.pathname, "/");
    assert.deepEqual(loadSentenceSettings().filter.modes, ["passive"]);
    assert.equal(loadSentenceSettings().practiceMode, "arrange");
    assert.ok(r.root.findByProps({ id: "sentence-answer" }));
  } finally { if (r) act(() => r!.unmount()); env.restore(); }
});

test("mobile App uses the same picker, applies a focused draft and hides Chat/Stories from the extra menu", () => {
  const env = environment(false); let r: ReactTestRenderer | undefined;
  try {
    r = mountApp(); click(byClass(r, "filter-pill-bar")[0]);
    choose(r, "gerunds");
    assert.equal(env.location.pathname, "/id");
    click(button(r, "Terapkan"));
    assert.equal(env.location.pathname, "/id/sentences/gerund-infinitive");
    click(byClass(r, "filter-pill-bar")[0]);
    click(button(r, "Isian"));
    assert.equal(env.location.pathname, "/id/topics/gerunds");
    assert.equal(byClass(r, "sheet-backdrop").length, 0);
    const extra = byClass(r, "bottom-nav-item").find(node => node.type === "button")!;
    click(extra);
    const menu = byClass(r, "extra-mode-list")[0];
    assert.equal(menu.findAllByType("a").length, 3);
    assert.match(text(menu), /Article Lab|Tenses Explorer|Playbooks/);
    assert.doesNotMatch(text(menu), /Chat|Stories|Story Challenge/);
  } finally { if (r) act(() => r!.unmount()); env.restore(); }
});

test("Playbooks hides the Chat CTA and a direct Tenses visit returns to visible Sentence practice", () => {
  for (const path of ["/id/playbooks/job-interview", "/id/tenses"]) {
    const env = environment(path.includes("playbooks"), path); let r: ReactTestRenderer | undefined;
    try {
      r = mountApp();
      assert.ok(!r.root.findAllByType("a").some(node => /\/(chat|stories)(?:$|\/)/.test(node.props.href ?? "")));
      if (path.includes("playbooks")) assert.ok(!r.root.findAllByType("button").some(node => text(node).includes("Latih Simulasi di Chat")));
      else {
        const back = r.root.findAllByType("button").find(node => String(node.props.className ?? "").includes("explorer-back"))
          ?? r.root.findAllByType("button").find(node => text(node).includes("Kembali"));
        assert.ok(back); click(back);
        assert.equal(env.location.pathname, "/id");
        assert.ok(r.root.findByProps({ id: "sentence-answer" }));
      }
    } finally { if (r) act(() => r!.unmount()); env.restore(); }
  }
});

test("related question/passive shortcuts produce supported general filters and recover from rare-only tenses", () => {
  for (const topic of ["questions", "passiveVoice"] as const) {
    const filter = selectGeneralTopic({ ...STARTER_SENTENCE_FILTER, tenses: ["presentPerfectContinuous"] }, topic);
    assert.equal(filter.focus, undefined);
    assert.ok(quizCombinations(filter).length);
    assert.ok(topic !== "questions" || filter.forms.every(form => form === "yesNoQuestion" || form === "whQuestion"));
    assert.ok(topic !== "passiveVoice" || filter.modes.every(mode => mode === "passive"));
  }
});
