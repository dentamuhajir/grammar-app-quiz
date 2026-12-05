import { build } from "esbuild";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

// Pass suite names to bundle and run only the relevant tests: npm test -- qa i18n.
const bundledSuites = ["agreement", "topics-interaction", "articles", "basics", "feedback", "i18n", "qa", "sentence", "story", "theme"];
const directSuites = ["roleplay", "story-tutor"];
const requested = [...new Set(process.argv.slice(2))];
for (const suite of requested) {
  if (![...bundledSuites, ...directSuites].includes(suite)) throw new Error(`Unknown test suite: ${suite}`);
}
const selected = requested.length ? requested : [...bundledSuites, ...directSuites];
const bundled = bundledSuites.filter(suite => selected.includes(suite));
// Windows short-name TEMP paths can fail Node's realpath check in the sandbox.
const temporary = await mkdtemp(join(process.platform === "win32" ? process.cwd() : tmpdir(), ".grammar-tests-"));
try {
  if (bundled.length) await build({ entryPoints: bundled.map(suite => `tests/${suite}.test.ts`), outdir: temporary, outExtension: { ".js": ".mjs" }, bundle: true, platform: "node", format: "esm", jsx: "automatic" });
  const files = [
    ...directSuites.filter(suite => selected.includes(suite)).map(suite => `tests/${suite}.test.mjs`),
    ...bundled.map(suite => join(temporary, `${suite}.test.mjs`)),
  ];
  const result = spawnSync(process.execPath, ["--test", ...files], { stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await rm(temporary, { recursive: true, force: true });
}
