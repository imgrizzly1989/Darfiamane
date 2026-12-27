import assert from "node:assert/strict";
import { test } from "node:test";
import { CITY_META, HOME_META, PAGE_META } from "@/content/meta";
import { SERVICE_CONTENT } from "@/content/services";
import { cityService } from "@/content/cities";
import { ARTICLES } from "@/content/journal";
import { CITIES, CITY_NAME, LOCALES, SERVICES, TITLE_NAME, type Locale } from "@/lib/domain";
import { alternates, graph, meta, same } from "@/lib/seo";

type M = { id: string; title: string; desc: string };
const all = (l: Locale): M[] => [
  { id: "accueil", title: HOME_META[l].title.replace(/ \| .+$/, ""), desc: HOME_META[l].desc },
  ...Object.entries(PAGE_META).map(([id, m]) => ({ id, ...m[l] })),
  ...CITIES.map((c) => ({ id: c, ...CITY_META[c][l] })),
  ...SERVICES.map((s) => ({ id: s, title: SERVICE_CONTENT[s][l].metaTitle, desc: SERVICE_CONTENT[s][l].metaDesc })),
  ...CITIES.flatMap((c) => SERVICES.map((s) => ({ id: `${c}/${s}`, title: `${TITLE_NAME[s][l]} ${CITY_NAME[c][l]}`, desc: cityService(l, c, s)!.desc }))),
  ...ARTICLES.filter((a) => a.locale === l && !a.draft).map((a) => ({ id: a.slug, title: a.metaTitle ?? a.title, desc: a.metaDesc ?? a.excerpt })),
];
for (const l of LOCALES) test(`${l} : titres et descriptions uniques, à la bonne longueur, sans marque en double`, () => {
  const m = all(l);
  for (const k of ["title", "desc"] as const) assert.equal(new Set(m.map((x) => x[k])).size, m.length, `doublon : ${m.map((x) => x[k]).filter((x, i, a) => a.indexOf(x) !== i)}`);
  for (const x of m) {
    assert.ok(!/darfiamane/i.test(x.title), `marque écrite dans le titre : ${x.id}`);
    assert.ok(x.title.length >= 10 && x.title.length <= 54, `${x.id} : titre de ${x.title.length} caractères`);
    assert.ok(x.desc.length >= 100 && x.desc.length <= 170, `${x.id} : description de ${x.desc.length} caractères`);
    if (l !== "ar") assert.ok(!/[\u0600-\u06ff]/.test(x.title), `arabe dans un titre ${l} : ${x.id}`); else assert.ok(/[\u0600-\u06ff]/.test(x.title + x.desc), `texte non traduit : ${x.id}`);
  }
});
test("les pages françaises et arabes n'ont plus de titre anglais", () => { for (const m of Object.values(PAGE_META)) for (const l of ["fr", "ar"] as const) assert.ok(!/\b(the|staff|private service|standard)\b/i.test(m[l].title), m[l].title); });
test("hreflang : réciproque, x-default, et rien pour une langue absente", () => {
  assert.deepEqual(alternates(same("/contact")), { "fr-MA": "https://darfinamane.com/fr/contact", "ar-MA": "https://darfinamane.com/ar/contact", en: "https://darfinamane.com/en/contact", "x-default": "https://darfinamane.com/fr/contact" });
  assert.deepEqual(Object.keys(alternates({ en: "/en/journal/x" })), ["en", "x-default"]);
  assert.deepEqual(Object.keys(alternates({ ar: "/ar/journal/x" })), ["ar-MA"]);
  assert.equal(meta("ar", same("/contact"), "t", "d").alternates?.canonical, "https://darfinamane.com/ar/contact");
});
test("un texte ne peut pas sortir de la balise JSON-LD", () => { const s = graph({ name: "</script><script>alert(1)</script>\u2028" }); assert.ok(!s.includes("<")); assert.equal(JSON.parse(s)["@graph"][0].name, "</script><script>alert(1)</script>\u2028"); });
