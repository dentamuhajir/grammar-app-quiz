import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server.browser";
import { APP_VERSION, CHANGELOG_ENTRIES, changelogDate, getChangelogMeta, parseChangelog } from "../src/changelog";
import { ChangelogPage } from "../src/ui/ChangelogPage";
import { LocaleProvider } from "../src/i18n/LocaleContext";
import { buildAppHref, parseAppRoute } from "../src/routing";

test("changelog keeps wrapped notes and complete dated history with an explicit unreleased section", () => {
  const parsed = parseChangelog("# History\nIntro\n\n## Unreleased\n\n### Practice\n\n- Keep **drafts**\n  across topics.\n- Use `filters`.\n\nA paragraph\ncontinued here.\n\n## 2026-11-28\n\n- Previous update.\n");
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].unreleased, true);
  assert.deepEqual(parsed[0].blocks[1], { type: "list", items: ["Keep **drafts** across topics.", "Use `filters`."] });
  assert.deepEqual(parsed[0].blocks[2], { type: "paragraph", text: "A paragraph continued here." });
  assert.equal(parsed[1].date, "2026-11-28");
  assert.equal(CHANGELOG_ENTRIES[0].id, "unreleased");
  assert.equal(CHANGELOG_ENTRIES.filter(entry => entry.unreleased).length, 1);
  assert.equal(new Set(CHANGELOG_ENTRIES.map(entry => entry.id)).size, CHANGELOG_ENTRIES.length);
  const dates = CHANGELOG_ENTRIES.flatMap(entry => entry.date ? [entry.date] : []);
  assert.equal(dates[0], "2026-11-28");
  assert.equal(dates[dates.length - 1], "2026-10-31");
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.match(JSON.stringify(CHANGELOG_ENTRIES[0]), /completed\/streak/);
  assert.match(JSON.stringify(CHANGELOG_ENTRIES[0]), /musik latar/);
});

test("Changelog has readable, accessible pages and routes in both locales and deployment bases", () => {
  for (const locale of ["en", "id"] as const) for (const base of ["/", "/grammar-app-quiz/"]) {
    const href = buildAppHref(locale, "changelog", base);
    assert.deepEqual(parseAppRoute(href, base), { locale, mode: "changelog", needsNormalize: false });
    const html = renderToStaticMarkup(createElement(LocaleProvider, { initialLocale: locale }, createElement(ChangelogPage, { base })));
    assert.match(html, /<main class="changelog-page">/);
    assert.match(html, /<details[^>]*id="unreleased"[^>]*open=""/);
    assert.match(html, /lang="id"/);
    assert.match(html, /<code>\/sentences\/\.\.\.\/fill-in<\/code>/);
    assert.match(html, /<strong>completed\/streak<\/strong>/);
    assert.ok(html.includes(APP_VERSION));
    assert.ok(html.includes(changelogDate("2026-11-28", locale)));
    assert.ok(html.includes(buildAppHref(locale, "sentences", base)));
    assert.ok(html.includes(buildAppHref(locale, "about", base)));
    assert.match(getChangelogMeta(locale).title, /Changelog/);
    assert.match(html, locale === "id" ? /Belum dirilis/ : /Unreleased/);
    assert.doesNotMatch(html, /<script|dangerouslySetInnerHTML/);
  }
});
