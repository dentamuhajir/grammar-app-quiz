import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Vite copies the SVG and its rendered PNG variants from public.
const outDir = "dist";
const base = process.env.DEPLOY_TARGET === "ghpages" ? "/grammar-app-quiz/" : "/";
const assetsDir = join(outDir, "assets");
const assetFiles = readdirSync(assetsDir).map((f) => `${base}assets/${f}`);

const manifest = {
  name: "Grammar Drill",
  short_name: "Grammar Drill",
  description:
    "Latihan grammar bahasa Inggris, panduan 12 tense, Playbooks situasi nyata, dan Reading Lab.",
  start_url: base,
  scope: base,
  display: "standalone",
  background_color: "#fbf6ea",
  theme_color: "#fbf6ea",
  icons: [
    {
      src: `${base}icon-192.png`,
      sizes: "192x192",
      type: "image/png",
      purpose: "any maskable",
    },
    {
      src: `${base}icon-512.png`,
      sizes: "512x512",
      type: "image/png",
      purpose: "any maskable",
    },
    {
      src: `${base}icon.svg`,
      sizes: "any",
      type: "image/svg+xml",
      purpose: "any",
    },
  ],
};
writeFileSync(join(outDir, "manifest.webmanifest"), JSON.stringify(manifest, null, 2));

const precacheUrls = [
  base,
  `${base}index.html`,
  `${base}manifest.webmanifest`,
  `${base}icon.svg`,
  `${base}icon-192.png`,
  `${base}icon-512.png`,
  ...assetFiles,
];
const versionHash = createHash("sha256")
  .update(precacheUrls.join("|"))
  .update(readFileSync(join(outDir, "icon.svg")))
  .update(readFileSync(join(outDir, "icon-192.png")))
  .update(readFileSync(join(outDir, "icon-512.png")))
  .digest("hex")
  .slice(0, 8);
const cacheName = `grammar-drill-${versionHash}`;

const swCode = `const CACHE_NAME = ${JSON.stringify(cacheName)};
const PRECACHE_URLS = ${JSON.stringify(precacheUrls)};
const PRECACHE_REQUESTS = new Set(PRECACHE_URLS.map(path => new URL(path, self.location.origin).href));

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    // The build ships one representation of each precached file. A module
    // request can carry a different Origin header from the install request.
    caches.match(event.request, { cacheName: CACHE_NAME, ignoreVary: PRECACHE_REQUESTS.has(event.request.url) }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match(${JSON.stringify(`${base}index.html`)}) || caches.match(${JSON.stringify(base)});
          }
        });
    })
  );
});
`;
writeFileSync(join(outDir, "sw.js"), swCode);
