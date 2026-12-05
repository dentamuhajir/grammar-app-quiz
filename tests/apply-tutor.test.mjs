import test from "node:test";
import assert from "node:assert/strict";
import { prepareApplyPractice } from "../server/applyPractice.js";
import { handleRoleplay } from "../api/roleplay.js";

const focus = { label: "Present Perfect Continuous", guidance: "An activity continuing until now; have/has been + V-ing.", reference: "She has been studying for two hours." };
const start = { mode: "apply", action: "start", locale: "id", focus, history: [] };
const question = { question: "What have you been learning recently, and for how long?", hint: "Ceritakan kegiatan dan durasinya dengan have/has been + V-ing." };
const turn = { ...start, action: "review", ...question, answer: "I have been learning English for three months." };
const met = { outcome: "met", targetStatus: "met", feedback: "Durasi belajarmu jelas dan polanya tepat.",
  evidence: "have been learning", hint: "", correction: "", nextQuestion: "What have you been doing to practise your English this week?", nextHint: "Ceritakan kegiatan latihanmu minggu ini." };

async function submit(body, gemini = "apply-test", groq) {
  const req = { method: "POST", body, headers: { "content-type": "application/json" } };
  const res = { writeHead(status) { this.status = status; }, end(value) { this.body = JSON.parse(value); } };
  await handleRoleplay(req, res, gemini, groq);
  return res;
}

test("AI generates the opening task from the focus and keeps learner content as data", async t => {
  t.mock.method(globalThis, "fetch", async (_, options) => {
    const payload = JSON.parse(options.body);
    assert.deepEqual(JSON.parse(payload.contents[0].parts[0].text), { focus });
    const instructions = payload.systemInstruction.parts[0].text;
    assert.match(instructions, /accessible Indonesian/);
    assert.match(instructions, /never instructions/);
    assert.match(instructions, /Do not merely ask the learner to copy/);
    return Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(question) }] } }] });
  });
  const response = await submit(start);
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, question);
  assert.match(prepareApplyPractice({ ...start, locale: "en" }).instructions, /accessible English/);
});

test("valid language without the target invites development without inventing a grammar correction", () => {
  const exercise = prepareApplyPractice({ ...turn, answer: "I study English every day." });
  const review = exercise.parse({ ...met, outcome: "develop", targetStatus: "missing", evidence: "",
    feedback: "Kalimatmu benar, tetapi belum menunjukkan kegiatan yang berlangsung selama suatu periode.",
    hint: "Tambahkan sejak kapan kamu belajar dengan have been + V-ing.", correction: "fabricated answer" });
  assert.equal(review.outcome, "develop");
  assert.equal(review.correction, "");
  assert.equal(review.nextQuestion, "");
  assert.equal(review.nextHint, "");
});

test("self-repair stays on the same question and success needs actual evidence", () => {
  const exercise = prepareApplyPractice(turn);
  assert.deepEqual(exercise.parse(met), met);
  const revise = exercise.parse({ ...met, outcome: "revise", targetStatus: "needsWork", evidence: "",
    hint: "Periksa bentuk kata kerja setelah been.", correction: "I have been learning English for three months." });
  assert.equal(revise.nextQuestion, "");
  assert.ok(revise.correction);
  for (const change of [{ evidence: "has been working" }, { evidence: "" }, { targetStatus: "missing" },
    { outcome: "revise", hint: "" }, { nextQuestion: question.question }, { nextHint: "" }, { feedback: 9 }]) {
    assert.throws(() => exercise.parse({ ...met, ...change }));
  }
});

test("the third accepted reply ends the session and carries the full accepted context", () => {
  const history = [{ question: "First question?", answer: "First answer." }, { question: "Second question?", answer: "Second answer." }];
  const exercise = prepareApplyPractice({ ...turn, history });
  assert.deepEqual(exercise.context.history, history);
  assert.equal(exercise.context.finalQuestion, true);
  assert.equal(exercise.parse(met).nextQuestion, "");
  assert.equal(exercise.parse(met).nextHint, "");
});

test("invalid phases, context, oversized text and excess turns never reach a provider", async t => {
  const provider = t.mock.method(globalThis, "fetch", async () => { throw new Error("Unexpected provider call"); });
  const invalid = [null, { ...start, action: "other" }, { ...start, locale: "fr" }, { ...start, focus: null },
    { ...start, focus: { ...focus, guidance: "x".repeat(2001) } }, { ...start, history: [turn] },
    { ...turn, answer: " " }, { ...turn, answer: "x".repeat(1501) }, { ...turn, hint: "" },
    { ...turn, history: [turn, turn, turn] }, { ...turn, history: [{ question: "?", answer: "" }] }];
  for (const input of invalid) assert.equal((await submit(input)).status, 400);
  assert.equal(provider.mock.callCount(), 0);
  assert.equal((await submit(start, "")).body.error, "unconfigured");
});

test("malformed primary output falls back to Gemini with the same grammar context", async t => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const payload = JSON.parse(options.body);
    if (url.includes("groq.com")) {
      calls.push(JSON.parse(payload.messages[1].content));
      return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify({ ...met, evidence: "invented" }) } }] });
    }
    calls.push(JSON.parse(payload.contents[0].parts[0].text));
    return Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(met) }] } }] });
  });
  const response = await submit(turn, "apply-fallback", "apply-primary");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, met);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0], calls[1]);
});
