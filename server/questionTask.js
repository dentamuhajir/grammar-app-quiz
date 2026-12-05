// The app owns the learning goal; the model supplies a new situation, not a sample answer.
const tasks = {
  direct: ["Write one direct question to the person in this situation, following the reference's question pattern.", "Susun pertanyaan langsung sesuai pola soal asal. Letakkan auxiliary sebelum subjek, kecuali pada pertanyaan subjek seperti Who + verb."],
  negative: ["Write one negative yes/no question to check your expectation in this situation.", "Periksa dugaanmu dengan auxiliary + n't + subjek, atau auxiliary + subjek + not. Pertahankan maksud pertanyaannya."],
  indirect: ["Write one polite indirect question to ask for this information. Follow the reference's WH or if/whether pattern.", "Gunakan pengantar sopan. Klausa di dalamnya memakai urutan subjek + verb; untuk yes/no, tambahkan if atau whether."],
  opinion: ["Write one question asking for an opinion, using Do you think/suppose + a statement clause.", "Setelah Do you think/suppose, gunakan subjek + verb. That boleh ada atau dihilangkan; pola ini tidak memakai if/whether."],
  tags: ["Write one statement about this situation and add a matching confirmation tag.", "Sesuaikan auxiliary dan pronoun dalam tag dengan pernyataannya. Pada pola awal, positif diikuti tag negatif dan sebaliknya."],
  confirmation: ["Confirm the news with one statement question: keep subject before verb and end with a question mark. Do not add a question tag.", "Pertahankan urutan subjek + verb + …? untuk mengonfirmasi kabar yang baru didengar. Jangan membalik auxiliary atau menambahkan tag."],
  plans: ["Write one question asking about the intended plan, using be going to + base verb.", "Gunakan (WH +) am/is/are + subjek + going to + V1. Ini menanyakan niat atau rencana yang sudah dipertimbangkan."],
};
const englishHints = {
  direct: "Compose a direct question using the reference pattern. Front the auxiliary, except in subject questions such as Who + verb.",
  negative: "Check an expectation with auxiliary + n't + subject, or auxiliary + subject + not. Keep the intended meaning.",
  indirect: "Use a polite introduction, then subject + verb in the embedded clause. Add if/whether for an embedded yes/no question.",
  opinion: "After Do you think/suppose, keep subject + verb. That is optional; this pattern does not use if/whether.",
  tags: "Match the tag's auxiliary and pronoun to the statement. The starting pattern uses opposite polarity.",
  confirmation: "Use subject + verb + …? to confirm news just heard. Do not invert the auxiliary or add a tag.",
  plans: "Use (WH +) am/is/are + subject + going to + V1 for an already considered intention or plan.",
};
const tagTasks = {
  amI: ["Write a statement about yourself with I am / I'm and add its confirmation tag.", "Pada pernyataan positif I am / I'm, tag standar adalah aren't I?", "For an affirmative I am / I'm statement, the standard tag is aren't I?"],
  lets: ["Suggest doing something together with Let's, then add its confirmation tag.", "Ajakan Let's memakai tag shall we?", "A suggestion with Let's takes the tag shall we?"],
  imperative: ["Write an imperative request to the person, then soften it with a modal question tag.", "Setelah perintah, gunakan tag yang sesuai seperti will you / would you / can you / could you.", "After an imperative, use an appropriate modal tag such as will you / would you / can you / could you."],
  negativeAdverb: ["Write a statement using never, then add a matching confirmation tag.", "Never sudah memberi makna negatif, jadi gunakan tag positif dengan auxiliary dan pronoun yang sesuai.", "Never already makes the statement negative, so use an affirmative tag with a matching auxiliary and pronoun."],
  indefinite: ["Write a statement about everyone or someone, then add a confirmation tag using they.", "Everyone/Someone memakai verb tunggal pada pernyataan, tetapi pronoun they pada tag.", "Everyone/Someone takes singular agreement in the statement but the pronoun they in the tag."],
};

export function questionTask(focus, locale) {
  if (focus.questionPattern === undefined && focus.questionTagType === undefined) return undefined;
  if (!Object.hasOwn(tasks, focus.questionPattern)) return null;
  if (focus.questionTagType !== undefined && (focus.questionPattern !== "tags"
      || !["standard", ...Object.keys(tagTasks)].includes(focus.questionTagType))) return null;
  let [instruction, idHint] = tasks[focus.questionPattern];
  let enHint = englishHints[focus.questionPattern];
  if (focus.questionPattern === "direct") {
    const wh = focus.reference.match(/^(how many|how much|how long|what time|who|what|where|when|why|how)\b/i)?.[0];
    const aux = focus.reference.match(/\b(am|is|are|was|were|do|does|did|has|have|had|will|would|can|could|shall|should|may|might|must)\b/i)?.[0];
    if (wh?.toLowerCase() === "who" && !aux) {
      instruction = "Write one direct question asking who did the action. Use Who as the subject, without do/does/did.";
    } else if (wh) {
      instruction = `Write one direct question asking for this information with ${wh}${aux ? ` and the auxiliary ${aux.toLowerCase()}` : ""}.`;
    } else if (aux) {
      instruction = `Write one direct yes/no question using ${aux.toLowerCase()} before the subject.`;
    }
  }
  if (focus.questionPattern === "indirect") {
    if (/\b(?:if|whether)\b/i.test(focus.reference)) {
      instruction = "Write one polite indirect yes/no question about this information, using if or whether followed by subject + verb.";
      idHint = "Gunakan pengantar sopan + if/whether + subjek + verb. Tugas ini menanyakan apakah, bukan informasi WH.";
      enHint = "Use a polite introduction + if/whether + subject + verb. This task asks whether something is true, rather than for WH information.";
    } else {
      const wh = focus.reference.match(/\b(what time|how many|how much|how long|where|when|why|who|what|how)\b/i)?.[0].toLowerCase();
      if (wh) instruction = `Write one polite indirect question asking for this information with ${wh}, followed by statement word order.`;
    }
  }
  const tag = tagTasks[focus.questionTagType];
  const task = tag?.[0] ?? instruction;
  const hint = tag ? tag[locale === "en" ? 2 : 1] : locale === "en" ? enHint : idHint;
  return { instruction: task, hint, prompt(situation) { return `${situation.trim()} ${task}`; } };
}

export function validQuestionSituation(value) {
  return typeof value === "string" && value.trim().length >= 15 && value.length <= 450 && !/[?？]/.test(value);
}
