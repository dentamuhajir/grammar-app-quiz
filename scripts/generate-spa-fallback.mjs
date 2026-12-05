import { writeFile } from "node:fs/promises";

// GitHub Pages has no rewrite rule for SPA routes. Return to the app root once,
// then main.tsx restores the original in-scope path before the first React render.
if (process.env.DEPLOY_TARGET === "ghpages") {
  const base = "/grammar-app-quiz/";
  await writeFile("dist/404.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Opening Grammar Drill</title>
<script>location.replace(${JSON.stringify(base)} + "?__grammar_route=" + encodeURIComponent(location.pathname + location.search + location.hash));</script>
</head><body><a href="${base}">Open Grammar Drill</a></body></html>`);
  console.log("Generated GitHub Pages deep-link fallback.");
}
