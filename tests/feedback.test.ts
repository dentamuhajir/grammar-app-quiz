import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server.browser";
import { DiffView } from "../src/ui/DiffView";
import { SuccessBadge } from "../src/ui/FeedbackIcons";
import { checkAnswer } from "../src/grammar/check";
import type { Question } from "../src/grammar/types";
import { useState } from "react";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import { useFeedbackScroll } from "../src/ui/useFeedbackScroll";

test("feedback scroll waits for a submitted card, repeats on retries and respects reduced motion", () => {
  const saved = ["window", "requestAnimationFrame"].map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)] as const);
  const frames: FrameRequestCallback[] = [];
  const calls: { result: string; options: ScrollIntoViewOptions }[] = [];
  let reduced = false;
  Object.defineProperty(globalThis, "window", { configurable: true, value: { matchMedia: () => ({ matches: reduced }) } });
  Object.defineProperty(globalThis, "requestAnimationFrame", { configurable: true, value: (callback: FrameRequestCallback) => frames.push(callback) });
  function Harness() {
    const [result, setResult] = useState("");
    const { feedbackRef, scrollToFeedback } = useFeedbackScroll();
    return createElement("section", {},
      createElement("button", { onClick: (value: string) => { setResult(value); scrollToFeedback(); } }),
      result ? createElement("div", { ref: feedbackRef, "data-result": result, key: result }) : null);
  }
  let renderer: ReactTestRenderer | undefined;
  try {
    act(() => { renderer = create(createElement(Harness), { createNodeMock: element => ({
      scrollIntoView: (options: ScrollIntoViewOptions) => calls.push({ result: element.props["data-result"], options }),
    }) }); });
    assert.equal(frames.length, 0, "restoring a practice must not scroll");
    for (const result of ["incorrect", "incorrect", "correct"]) {
      act(() => renderer!.root.findByType("button").props.onClick(result));
      assert.equal(frames.length, 1);
      frames.shift()!(0);
      assert.deepEqual(calls.at(-1), { result, options: { block: "start", behavior: reduced ? "auto" : "smooth" } });
      reduced = true;
    }
    act(() => renderer!.root.findByType("button").props.onClick("incorrect"));
    act(() => renderer!.unmount()); renderer = undefined;
    frames.shift()!(0);
    assert.equal(calls.length, 3, "unmounted cards must not scroll");
  } finally {
    if (renderer) act(() => renderer!.unmount());
    for (const [name, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor); else Reflect.deleteProperty(globalThis, name);
    }
  }
});

test("feedback highlights only submitted words and never renders a reference", () => {
  const q: Question = { tense: "presentContinuous", mode: "nominal", form: "negative",
    subject: { text: "the children", number: "plural", person: 3, entity: "person" },
    complement: { text: "careful", kind: "adjective" }, answer: "The children are not being careful right now." };
  const result = checkAnswer(q, "the children being care right now");
  assert.equal(result.correct, false);
  const markup = renderToStaticMarkup(createElement(DiffView, { diff: result.diff }));
  assert.match(markup, /Jawabanmu/);
  assert.doesNotMatch(markup, /Acuan/);
  assert.match(markup, /care: periksa kata ini/);
  for (const word of ["are", "not", "careful"]) assert.ok(!markup.includes(`>${word}</span>`), markup);
  assert.doesNotMatch(markup, /Ada kata yang kurang|diff-legend|dw-gap/);
  assert.match(markup, /dw-match">the/);
});

test("success trophy is decorative", () => {
  const icon = renderToStaticMarkup(createElement(SuccessBadge));
  assert.match(icon, /success-trophy/);
  assert.match(icon, /aria-hidden="true"/);
});

