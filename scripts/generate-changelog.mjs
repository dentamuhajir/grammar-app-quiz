import { build } from "esbuild";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const base = process.env.DEPLOY_TARGET === "ghpages" ? "/grammar-app-quiz/" : "/";
const origin = new URL(process.env.SITE_URL || "https://grammardrill.online").origin;
const template = await readFile(join(root, "dist/index.html"), "utf8");
await mkdir(join(root, ".tmp"), { recursive: true });
const bundleFile = join(root, ".tmp", `changelog-prerender-${process.pid}-${Date.now()}.mjs`);
const bundled = await build({ stdin: { contents: `
  import React from 'react';
  import { renderToStaticMarkup } from 'react-dom/server';
  import { LocaleProvider } from './src/i18n/LocaleContext';
  import { ChangelogPage } from './src/ui/ChangelogPage';
  export { getChangelogMeta } from './src/changelog';
  export function render(locale, base) {
    return renderToStaticMarkup(<LocaleProvider initialLocale={locale}><div className="page page-changelog"><ChangelogPage base={base} /></div></LocaleProvider>);
  }`, loader: "tsx", resolveDir: root }, bundle: true, write: false, format: "esm", platform: "node", packages: "external", jsx: "automatic", loader: { ".md": "text" } });
const escape = value => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
try {
  await writeFile(bundleFile, bundled.outputFiles[0].text);
  const { render, getChangelogMeta } = await import(pathToFileURL(bundleFile).href);
  const urls = { en: new URL(`${base}changelog`, origin).href, id: new URL(`${base}id/changelog`, origin).href };
  for (const locale of ["en", "id"]) {
    const meta = getChangelogMeta(locale);
    const html = template.replace('<html lang="en">', `<html lang="${locale}">`)
      .replace(/<title>.*?<\/title>/s, `<title>${escape(meta.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escape(meta.description)}" />`)
      .replace("</head>", `<link rel="canonical" href="${urls[locale]}" />
        <link rel="alternate" hreflang="en" href="${urls.en}" />
        <link rel="alternate" hreflang="id" href="${urls.id}" />
        <link rel="alternate" hreflang="x-default" href="${urls.en}" />
        <meta property="og:type" content="website" /><meta property="og:title" content="${escape(meta.title)}" />
        <meta property="og:description" content="${escape(meta.description)}" /><meta property="og:url" content="${urls[locale]}" /></head>`)
      .replace('<div id="root"></div>', `<div id="root">${render(locale, base)}</div>`);
    const destination = join(root, "dist", ...(locale === "id" ? ["id", "changelog"] : ["changelog"]));
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, "index.html"), html);
  }
  console.log("Generated English and Indonesian Changelog pages from CHANGELOG.md.");
} finally { await unlink(bundleFile).catch(() => {}); }
