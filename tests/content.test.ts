import assert from "node:assert/strict";
import { test } from "node:test";
import { cityService } from "@/content/cities";
import { cityQuestions } from "@/content/local";
import { ARTICLES } from "@/content/journal";
import { CITIES, LOCALES, SERVICES, serviceFromSlug, serviceSlug, translate, type Locale } from "@/lib/domain";
import { PAGE_META } from "@/content/meta";

test("les 60 pages ville et métier sont complètes dans chaque langue", () => {
  for (const l of LOCALES) for (const c of CITIES) for (const s of SERVICES) {
    const p = cityService(l, c, s), id = `${l}/${c}/${s}`;
    assert.ok(p, id); assert.ok(p.lead && p.time && p.area && p.money, id); assert.equal(p.points.length, 3, id); assert.ok(p.intro.length >= 2, id); assert.ok(p.faq.length >= 2, `${id} : ${p.faq.length} question(s)`);
    assert.equal(new Set(p.faq.map((f) => f.q)).size, p.faq.length, `question répétée : ${id}`);
  }
});
test("aucun paragraphe n'est repris d'une page ville à l'autre", () => {
  for (const l of LOCALES) { const seen = new Map<string, string>(); for (const c of CITIES) for (const s of SERVICES) { const p = cityService(l, c, s)!; for (const t of [p.lead, p.desc, ...p.intro, p.time, p.area, ...p.points.map((x) => x.b)]) { assert.ok(!seen.has(t), `${l}/${c}/${s} reprend ${seen.get(t)} : ${t.slice(0, 60)}`); seen.set(t, `${c}/${s}`); } } }
});
test("questions par ville présentes et distinctes", () => { for (const l of LOCALES) assert.equal(new Set(CITIES.flatMap((c) => cityQuestions(l, c).map((f) => f.a))).size, CITIES.length * 3); });
test("les adresses des métiers font l'aller-retour entre langues", () => {
  for (const l of LOCALES) for (const s of SERVICES) { assert.equal(serviceFromSlug(serviceSlug(s, l), l), s); for (const x of LOCALES) assert.equal(translate(`/casablanca/${serviceSlug(s, l)}`, l, x), `/${x}/casablanca/${serviceSlug(s, x)}`); }
});
test("articles : liens internes valides, traductions uniques, dates cohérentes, brouillon non publié", () => {
  const live = ARTICLES.filter((a) => !a.draft), known = (l: Locale) => new Set([...Object.keys(PAGE_META), ...CITIES.map((c) => `/${c}`), ...SERVICES.map((s) => `/services/${serviceSlug(s, l)}`), ...CITIES.flatMap((c) => SERVICES.map((s) => `/${c}/${serviceSlug(s, l)}`)), ...live.filter((a) => a.locale === l).map((a) => `/journal/${a.slug}`)]);
  for (const a of live) {
    for (const [, to] of a.blocks.flatMap((b) => b.links ?? [])) assert.ok(known(a.locale).has(to), `${a.slug} → ${to}`);
    for (const s of a.sources ?? []) assert.match(s.url, /^https:\/\//);
    if (a.updated) assert.ok(a.updated >= a.date, a.slug);
    if (/\d[\d \u00a0]*DH/.test(JSON.stringify(a.blocks))) assert.ok(a.sources?.length, `montants sans source : ${a.slug}`);
  }
  const keys = live.filter((a) => a.group).map((a) => `${a.group}/${a.locale}`); assert.equal(new Set(keys).size, keys.length);
  assert.ok(ARTICLES.find((a) => a.slug === "responsabilites-emploi-domestique-maroc")?.draft);
});
