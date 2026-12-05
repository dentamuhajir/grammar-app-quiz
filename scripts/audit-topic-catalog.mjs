import { build } from "esbuild";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const option = process.argv[2] ?? "--check";
if (process.argv.length > 3 || !["--check", "--write"].includes(option)) throw new Error("Use --check or --write");
const temporary = await mkdtemp(join(root, ".topic-audit-"));
try {
  const entry = join(temporary, "inventory.mjs");
  await build({ entryPoints: [join(root, "src/grammar/topicInventory.ts")], outfile: entry, bundle: true, platform: "node", format: "esm", logLevel: "silent" });
  const { getGrammarInventory, getUnmappedLegacyTopics } = await import(pathToFileURL(entry).href);
  const unmapped = getUnmappedLegacyTopics();
  if (unmapped.topics.length || unmapped.focuses.length) throw new Error(`Unmapped legacy entries: ${JSON.stringify(unmapped)}`);
  const inventory = getGrammarInventory();
  const tableCell = value => String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
  const sourceLink = provider => {
    const [file] = provider.split("#");
    return `[${provider}](../src/grammar/${file})`;
  };
  const sourceNames = { bank: "Bank", generator: "Generator", mixed: "Campuran" };
  const lines = [
    "# Inventaris Topics - Sentences (tahap 1)", "",
    "Dokumen ini dihasilkan dari kode aktif dengan `npm run topics:audit -- --write`.",
    "Jalankan `npm run topics:audit` untuk memeriksa kesesuaiannya. Keputusan migrasi dan batas tahap ada di [rencana migrasi](migrasi-topics-sentences.md).", "",
    `Cakupan: **${inventory.topicCount} topik**, **${inventory.categoryCount} kategori**, **${inventory.legacyFocusCount} fokus Sentence**, **${inventory.bankQuestionCount} soal bank tersimpan**, **${inventory.activeBankQuestionCount} soal bank aktif**.`, "",
    "Soal dinamis dihitung terpisah; jumlah kombinasi filter bukan jumlah soal unik. Bank mencakup template yang dibentuk saat modul dimuat dan soal terkurasi.", "",
    "## Ringkasan pemetaan", "",
    "Semua ID topik dipertahankan. `frequencyAdverbs` dan `timePrepositions` menjadi subtopik, bukan topik baru. Kolom terkait Latihan Tense tidak berarti seluruh topik sudah didukung oleh generator umum.", "",
    "| Kategori | ID topik | Isian bank aktif/tersimpan | Variasi isian dinamis | Fokus Sentence lama | Terkait Latihan Tense |",
    "| --- | --- | --- | --- | --- | --- |",
  ];
  for (const topic of inventory.topics) {
    const category = inventory.categories.find(c => c.id === topic.categoryId);
    lines.push(`| ${category.label.id} | \`${topic.id}\` | ${topic.cloze.activeBankCount}/${topic.cloze.bankCount} | ${topic.cloze.dynamic?.variationCount ?? "-"} | ${topic.sentenceFocuses.map(f => `\`${f}\``).join(", ") || "-"} | ${topic.sentence.generalConnection?.kind ?? "-"} |`);
  }
  lines.push("", "## Entri Latihan Tense dan Campuran Topik", "",
    `Latihan Tense (General Practice lama): ${inventory.entryPoints.tensePractice.practiceModes.join(", ")}; ${inventory.tensePractice.combinations.length} kombinasi umum, ${inventory.tensePractice.includingRare.length} jika kombinasi langka disertakan.`, "",
    `Provider: ${inventory.tensePractice.providers.map(sourceLink).join(", ")}. Materi: ${sourceLink(inventory.tensePractice.guideProvider)}. Pemeriksa: ${sourceLink(inventory.tensePractice.checker)}.`, "",
    "Paket yang tersedia: " + inventory.tensePractice.presets.map(p => `\`${p.id}\` (${p.label}: ${p.combinations.length} kombinasi)`).join(", ") + ". Paket awal: Dasar, bukan semua tense.", "",
    "Campuran Topik (Topics all lama): isian dengan penjadwalan merata per topik. Ini berbeda dari mengacak seluruh kombinasi tense dan tidak otomatis menyertakan soal susun.", "",
    "## Cara membaca filter", "",
    "- Tabel menunjukkan dukungan pola yang tersedia di engine saat ini, bukan pilihan navigasi baru yang sudah aktif.",
    "- Tense/jenis/bentuk pada satu baris adalah ringkasan kombinasi yang sah; jangan menganggap semua nilainya bisa dikalikan bebas.",
    "- `engineSelectionCount` mencakup varian template; hitungan filter pada tabel menghapus duplikasi tense/jenis/bentuk.",
    "- Modals menggunakan fungsi dan waktu/konteks. Conditionals menggunakan jenis conditional. Keduanya tidak menawarkan tense bebas; `presentSimple` pada penjadwalan internal bukan cakupan tense materinya.",
    "- Baris `(tanpa pola)` adalah jalur engine tanpa `focusPattern`, bukan janji bahwa semua subpola ikut pada sesi itu. Pilihan awal UI dapat berbeda, misalnya because pada Conjunctions.",
    "- Kombinasi langka hanya tersedia melalui `includeRare`; dihitung terpisah. Filter rinci dapat diperiksa dengan `getSentenceFocusInventory()` di `src/grammar/topicInventory.ts`.",
    "- Isian selain Question Formation belum memiliki filter pola di UI. Label aturan materi/isian di bawah bukan ID filter baru.",
    "- Fokus Sentence khusus menggunakan mode Susun. Konteks dan Terjemahkan saat ini hanya tersedia pada Latihan Tense; transformasi pasif berada pada mode Susun, belum merupakan mode UI terpisah.", "");
  for (const topic of inventory.topics) {
    lines.push(`## ${topic.label} (\`${topic.id}\`)`, "", topic.coverageNote, "",
      `Materi: ${sourceLink(topic.guide.provider)} (ID/EN).`, "",
      `Aturan materi (ID): ${topic.guide.rules.id.map(tableCell).join("; ")}.`, "",
      `Sumber isian: ${topic.cloze.bankSources.map(s => `${sourceLink(s.provider)} (${s.count})`).join(", ")}. Pemeriksa: ${sourceLink(topic.cloze.checker)}.`, "",
      `Aturan pada bank isian: ${topic.cloze.bankRules.map(tableCell).join("; ")}.`, "");
    if (topic.cloze.selectablePatterns.length) {
      lines.push("Pilihan pola isian: " + topic.cloze.selectablePatterns.map(p => `\`${p.id}\` (${p.bankCount})`).join(", ") + ".", "");
    }
    if (topic.cloze.dynamic) {
      lines.push(`Isian dinamis: ${sourceLink(topic.cloze.dynamic.provider)}, ${topic.cloze.dynamic.variationCount} variasi. Bergantian dengan bank terkurasi; satu soal bank lama digantikan pada stream aktif.`, "",
        ...topic.cloze.dynamic.patterns.map(p => `- \`${p.id}\`: ${p.tense}; ${p.forms.join(", ")}; ${p.variationCount} variasi.`), "");
    }
    for (const focus of topic.sentence.focuses) {
      lines.push(`### Fokus \`${focus.focus}\``, "",
        `Sumber: ${sourceNames[focus.source]} melalui ${focus.providers.map(sourceLink).join(", ")}. Materi: ${sourceLink(focus.guideProvider)}. Pemeriksa: ${sourceLink(topic.sentence.checker)}.`, "",
        ...(focus.gerundFamilies.length ? ["Pilihan keluarga: " + focus.gerundFamilies.map(f => `\`${f.id}\` (${tableCell(f.label)})`).join(", ") + ".", ""] : []),
        ...(focus.modalFunctions.length ? ["Pilihan fungsi: " + focus.modalFunctions.map(f => `\`${f.id}\` (${tableCell(f.label)})`).join(", ") + ".", "",
          "Pilihan waktu/konteks: " + focus.modalTimes.map(t => `\`${t.id}\` (${tableCell(t.label)})`).join(", ") + ".", ""] : []),
        "| Pola | Sumber | Keluarga/fungsi | Tense yang dapat dipilih | Jenis | Bentuk | Kombinasi filter | Tambahan langka |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ...focus.patterns.map(p => `| ${tableCell(p.id ?? "(tanpa pola)")} | ${sourceNames[p.source]} | ${p.gerundFamily ?? p.modalFunction ?? "-"} | ${p.selectableTenses.join(", ") || (focus.tenseControl === "modalContext" ? `Konteks ${p.modalTime ?? "sesuai modal"}` : "Mengikuti jenis conditional")} | ${p.modes.join(", ")} | ${p.forms.join(", ")} | ${p.combinations.length} | ${p.rareCombinations.length} |`), "");
    }
    if (topic.sentence.generalConnection) {
      lines.push(`Kaitan Latihan Tense: **${topic.sentence.generalConnection.kind}**, ${topic.sentence.generalConnection.combinations.length} kombinasi umum; ${topic.sentence.generalConnection.includingRare.length} bila kombinasi langka disertakan. Ini bukan fokus khusus untuk seluruh aturan topik.`, "");
    } else if (!topic.sentence.focuses.length) {
      lines.push("Belum ada fokus Sentence khusus. Isian dan materi tetap menjadi tujuan migrasi tahap awal; generator baru merupakan pengembangan berikutnya.", "");
    }
  }
  const output = lines.join("\n");
  const destination = join(root, "docs/topics-sentences-inventory.md");
  if (option === "--write") await writeFile(destination, output, "utf8");
  else if (await readFile(destination, "utf8") !== output) throw new Error("Inventory is stale. Run npm run topics:audit -- --write");
  process.stdout.write(`Topic catalog ${option === "--write" ? "written" : "verified"}: ${inventory.topicCount} topics, ${inventory.legacyFocusCount} focuses, ${inventory.bankQuestionCount} stored bank questions.\n`);
} finally {
  if (dirname(temporary) !== root) throw new Error("Refusing to remove an audit directory outside the workspace");
  await rm(temporary, { recursive: true, force: true });
}
