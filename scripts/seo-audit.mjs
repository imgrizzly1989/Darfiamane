// npm run seo:audit — parcourt le site construit et contrôle ce que Google lit réellement dans le HTML servi.
//   npm run build && npm run seo:audit
//   npm run seo:audit -- --base https://darfinamane.com     (site en ligne)
//   npm run seo:audit -- --json docs/seo/data/audit.json    (inventaire complet)
// Code de sortie 1 s'il reste une erreur critique. Aucune dépendance.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined; };
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PRIVATE = /^\/(operations|espace|connexion|acces|api)(\/|$)/;
const LANG = { fr: "fr-MA", ar: "ar-MA", en: "en" };
const TITLE = [25, 65], DESC = [70, 170], THIN = 150, SIMILAR = 0.5;

/** Exceptions assumées : [règle, motif sur le chemin, raison]. Elles restent affichées en information. */
const EXCEPTIONS = [
  ["thin", /\/(contact|mentions-legales|recherche|privilege\/consultation|partenaires)$/, "page utilitaire : formulaire ou informations légales"],
];

const found = [];
const add = (level, rule, path, detail = "") => { const ex = level === "warning" && EXCEPTIONS.find(([r, p]) => r === rule && p.test(path)); found.push({ level: ex ? "info" : level, rule, path, detail: ex ? `${detail} (exception : ${ex[2]})` : detail }); };

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : entities[e] ?? m);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].slice(1).map(([, k, v]) => [k.toLowerCase(), decode(v ?? "")]));
const all = (html, re) => [...html.matchAll(re)];
const text = (html) => decode(html.replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, "").replace(/<\/?(?:span|a|strong|em|bdi|b|i|time)\b[^>]*>/gi, "").replace(/<[^>]+>/g, " ")).replace(/[\s\u00a0]+/g, " ").trim();
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const shingles = (s) => { const w = words(s.toLowerCase()), out = new Set(); for (let i = 0; i + 5 <= w.length; i++) out.add(w.slice(i, i + 5).join(" ")); return out; };
const jaccard = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };

async function serve() {
  const port = await new Promise((ok) => { const s = createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
  const p = spawn(process.execPath, [join(ROOT, "node_modules/next/dist/bin/next"), "start", "-p", String(port)], { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] });
  for (let i = 0; i < 60; i++) { try { await fetch(`http://localhost:${port}/robots.txt`); return { base: `http://localhost:${port}`, stop: () => p.kill() }; } catch { await new Promise((r) => setTimeout(r, 500)); } }
  p.kill(); throw new Error("Le serveur n'a pas démarré : lancez d'abord « npm run build ».");
}

const { base, stop } = arg("base") ? { base: arg("base").replace(/\/$/, ""), stop() {} } : await serve();
try {
  const get = async (p) => { const r = await fetch(base + p, { redirect: "manual", headers: { "user-agent": "darfiamane-seo-audit" } }); return { status: r.status, location: r.headers.get("location"), xrobots: r.headers.get("x-robots-tag") ?? "", type: r.headers.get("content-type") ?? "", body: await r.text() }; };

  /* robots.txt et sitemap */
  const robots = await get("/robots.txt"), sm = await get("/sitemap.xml");
  const smUrl = /Sitemap:\s*(\S+)/i.exec(robots.body)?.[1];
  const SITE = arg("site") ?? (smUrl ? new URL(smUrl).origin : base);
  if (robots.status !== 200) add("critical", "robots", "/robots.txt", `HTTP ${robots.status}`);
  if (smUrl !== `${SITE}/sitemap.xml`) add("critical", "robots", "/robots.txt", "adresse du sitemap absente ou incorrecte");
  if (/^Disallow:\s*\/\s*$/m.test(robots.body) || /Disallow:\s*\/_next/.test(robots.body)) add("critical", "robots", "/robots.txt", "bloque des ressources publiques");
  const entries = all(sm.body, /<url>([\s\S]*?)<\/url>/g).map(([, u]) => ({ loc: decode(/<loc>(.*?)<\/loc>/.exec(u)?.[1] ?? ""), lastmod: /<lastmod>(.*?)<\/lastmod>/.exec(u)?.[1], alt: Object.fromEntries(all(u, /<xhtml:link\b[^>]*>/g).map(([t]) => { const a = attrs(t); return [a.hreflang, a.href]; })) }));
  if (sm.status !== 200 || !entries.length) add("critical", "sitemap", "/sitemap.xml", `HTTP ${sm.status}, ${entries.length} adresses`);
  const listed = new Map();
  for (const e of entries) { if (!e.loc.startsWith(`${SITE}/`)) { add("critical", "sitemap", e.loc, "hors du domaine de production"); continue; } const p = e.loc.slice(SITE.length); if (listed.has(p)) add("warning", "sitemap", p, "adresse en double"); listed.set(p, e); if (e.lastmod && Date.parse(e.lastmod) > Date.now() + 864e5) add("warning", "sitemap", p, `lastmod dans le futur : ${e.lastmod}`); }

  /* parcours */
  const pages = new Map(), inbound = new Map(), params = new Set(), queue = ["/", ...listed.keys()], seen = new Set(queue);
  const link = (from, to) => { if (!inbound.has(to)) inbound.set(to, new Set()); if (from !== to) inbound.get(to).add(from); };
  const visit = async (p) => {
    const r = await get(p), page = { path: p, status: r.status };
    pages.set(p, page);
    if (r.status >= 300 && r.status < 400) { page.location = r.location; return; }
    if (r.status !== 200 || !r.type.includes("text/html")) return;
    const h = r.body, head = h.slice(0, h.indexOf("</head>") + 1 || h.length), main = /<main\b[\s\S]*<\/main>/.exec(h)?.[0] ?? h;
    const metas = all(h, /<meta\b[^>]*>/g).map(([t]) => attrs(t)), links = all(h, /<link\b[^>]*>/g).map(([t]) => attrs(t)), m = (k) => metas.find((x) => x.name === k || x.property === k)?.content;
    const html = attrs(/<html\b[^>]*>/.exec(h)?.[0] ?? "");
    Object.assign(page, { lang: html.lang, dir: html.dir, title: decode(/<title>([\s\S]*?)<\/title>/.exec(h)?.[1] ?? ""), titles: all(head, /<title>/g).length, description: m("description") ?? "", robots: `${m("robots") ?? ""} ${r.xrobots}`.trim(),
      canonical: links.filter((x) => x.rel === "canonical").map((x) => x.href), hreflang: Object.fromEntries(links.filter((x) => x.rel === "alternate" && x.hreflang).map((x) => [x.hreflang, x.href])),
      og: { title: m("og:title"), description: m("og:description"), url: m("og:url"), image: m("og:image"), locale: m("og:locale") }, twitter: m("twitter:card"),
      h1: all(main, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g).map(([, x]) => text(x)), headings: all(main, /<h([1-6])\b/g).map(([, n]) => +n), main: text(main) });
    page.words = words(page.main).length; page.bytes = h.length;
    for (const [t] of all(h, /<img\b[^>]*>/g)) { const a = attrs(t); if (!("alt" in a)) add("critical", "img-alt", p, a.src?.slice(0, 90)); if (!(a.width && a.height) && a["data-nimg"] !== "fill") add("warning", "img-size", p, a.src?.slice(0, 90)); }
    page.ld = [];
    for (const [, j] of all(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { const d = JSON.parse(j); if (d["@context"] !== "https://schema.org") add("critical", "json-ld", p, "@context incorrect"); page.ld.push(...(d["@graph"] ?? [d])); } catch (e) { add("critical", "json-ld", p, `illisible : ${e.message}`); }
    page.out = new Set();
    for (const [t] of all(h, /<a\b[^>]*>/g)) {
      const a = attrs(t); if (!a.href) { add("warning", "lien-vide", p, t.slice(0, 90)); continue; }
      if (/^(https?:|tel:|mailto:)/.test(a.href) && !a.href.startsWith(SITE) && !a.href.startsWith(base)) continue;
      const u = new URL(a.href, base + p); if (PRIVATE.test(u.pathname)) continue;
      if (u.search) { params.add(u.pathname + u.search); page.out.add(u.pathname); link(p, u.pathname); continue; }
      page.out.add(u.pathname); link(p, u.pathname);
      if (!seen.has(u.pathname)) { seen.add(u.pathname); queue.push(u.pathname); }
      if (u.hash && u.pathname === p && !h.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) add("warning", "ancre", p, u.hash);
    }
    const src = h.replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "");
    if (/localhost|127\.0\.0\.1|\.vercel\.app/.test(src)) add("critical", "adresse-de-test", p, /[^"'\s]*(localhost|127\.0\.0\.1|\.vercel\.app)[^"'\s]*/.exec(src)[0]);
    const ph = /lorem ipsum|\bTODO\b|\bTBD\b|à compléter|undefined|\[object Object\]|\bNaN\b/.exec(page.main); if (ph) add("critical", "texte-provisoire", p, ph[0]);
  };
  while (queue.length) await Promise.all(queue.splice(0, 12).map(visit));

  const live = [...pages.values()].filter((p) => p.status === 200 && p.title !== undefined), open = live.filter((p) => !/noindex/.test(p.robots)), byPath = new Map(live.map((p) => [p.path, p]));

  /* page par page */
  for (const p of pages.values()) if (p.status >= 400) add("critical", "http", p.path, `HTTP ${p.status}, lié depuis ${[...(inbound.get(p.path) ?? [])].slice(0, 3).join(", ") || "le sitemap"}`); else if (p.location && p.path !== "/" && inbound.get(p.path)?.size) add("warning", "lien-redirige", p.path, `vers ${p.location}, depuis ${[...inbound.get(p.path)].slice(0, 3).join(", ")}`);
  for (const p of live) {
    const l = p.path.slice(1, 3), self = SITE + p.path, T = p.title.length, D = p.description.length;
    if (!p.title) add("critical", "titre", p.path, "absent"); else { if (p.titles > 1) add("warning", "titre", p.path, "plusieurs balises title"); if (all(p.title, /darfiamane/gi).length > 1) add("critical", "titre", p.path, `marque répétée : ${p.title}`); if (T > TITLE[1] || T < TITLE[0]) add("warning", "titre-longueur", p.path, `${T} caractères : ${p.title}`); }
    if (!p.description) add("critical", "description", p.path, "absente"); else if (D > DESC[1] || D < DESC[0]) add("warning", "description-longueur", p.path, `${D} caractères`);
    if (l === "ar" && !/[\u0600-\u06ff]/.test(p.title)) add("critical", "langue", p.path, `titre sans arabe : ${p.title}`);
    if (l !== "en" && /\b(the|your|private consultation|find my|household)\b/i.test(p.title)) add("critical", "langue", p.path, `titre en anglais : ${p.title}`);
    for (const h of p.h1) if (l !== "en" && /^(the |darfiamane (private|personal))/i.test(h)) add("warning", "langue", p.path, `H1 en anglais : ${h}`);
    if (p.h1.length !== 1 || !p.h1[0]) add("critical", "h1", p.path, `${p.h1.length} H1`);
    p.headings.reduce((a, b) => { if (b > a + 1) add("info", "niveaux-de-titres", p.path, `H${a} puis H${b}`); return b; }, 1);
    if (p.lang?.slice(0, 2) !== l || (p.dir === "rtl") !== (l === "ar")) add("critical", "langue", p.path, `lang=${p.lang} dir=${p.dir}`);
    if (/noindex/.test(p.robots)) add(listed.has(p.path) ? "critical" : "info", "noindex", p.path, p.robots);
    if (p.canonical.length !== 1 || p.canonical[0] !== self) add("critical", "canonique", p.path, p.canonical.join(", ") || "absente");
    if (p.og.url !== self || !p.og.title || !p.og.description || !p.og.image?.startsWith(SITE) || !p.twitter) add("critical", "partage", p.path, "Open Graph ou Twitter incomplet");
    if (p.hreflang[LANG[l]] !== self) add("critical", "hreflang", p.path, "pas de renvoi vers elle-même");
    for (const [k, href] of Object.entries(p.hreflang)) {
      const to = href.slice(SITE.length), q = byPath.get(to);
      if (!href.startsWith(SITE) || !q) { add("critical", "hreflang", p.path, `${k} mène à une page absente ou redirigée : ${href}`); continue; }
      if (k !== "x-default" && LANG[to.slice(1, 3)] !== k) add("critical", "hreflang", p.path, `${k} mène à ${to}`);
      if (k !== "x-default" && q.hreflang[LANG[l]] !== self) add("critical", "hreflang", p.path, `non réciproque avec ${to}`);
    }
    if (Object.keys(p.hreflang).length > 1 && !p.hreflang["x-default"] && p.hreflang["fr-MA"]) add("warning", "hreflang", p.path, "x-default absent");
    if (p.words < THIN) add("warning", "thin", p.path, `${p.words} mots`);
    if (!listed.has(p.path) && !/noindex/.test(p.robots)) add("warning", "sitemap", p.path, "page indexable absente du sitemap");
    if (!inbound.get(p.path)?.size) add("critical", "orpheline", p.path, "aucun lien interne"); else if (inbound.get(p.path).size < 2) add("info", "peu-de-liens", p.path, `1 lien depuis ${[...inbound.get(p.path)][0]}`);

    /* données structurées */
    const ids = new Set(), types = p.ld.flatMap((n) => n["@type"]);
    if (!p.ld.length) add("warning", "json-ld", p.path, "aucune donnée structurée");
    const walk = (n, f) => { if (Array.isArray(n)) n.forEach((x) => walk(x, f)); else if (n && typeof n === "object") { f(n); Object.values(n).forEach((x) => walk(x, f)); } };
    walk(p.ld, (n) => { if (n["@id"] && n["@type"]) ids.add(n["@id"]); }); // une entité peut être décrite à l'intérieur d'une autre
    walk(p.ld, (n) => {
      if (n["@id"] && !/^https:\/\//.test(n["@id"])) add("critical", "json-ld", p.path, `@id relatif : ${n["@id"]}`);
      if (n["@id"] && Object.keys(n).length === 1 && !ids.has(n["@id"])) add("critical", "json-ld", p.path, `référence sans nœud : ${n["@id"]}`);
      if (/^(AggregateRating|Review)$/.test(n["@type"])) add("critical", "json-ld", p.path, `${n["@type"]} : avis non vérifiés`);
      if (/^(LocalBusiness|EmploymentAgency)$/.test(n["@type"]) && !n.address) add("critical", "json-ld", p.path, `${n["@type"]} sans adresse`);
      if (n["@type"] === "SearchAction") add("critical", "json-ld", p.path, "SearchAction sans moteur de recherche");
      if (/Article|BlogPosting/.test(n["@type"]) && !(n.headline && n.image && n.datePublished && n.author)) add("critical", "json-ld", p.path, "article incomplet");
      if (n["@type"] === "BreadcrumbList") for (const i of n.itemListElement) if (!(i.position && i.name && byPath.has(String(i.item).slice(SITE.length)))) add("critical", "json-ld", p.path, `fil d'Ariane : ${i.item}`);
      if (n["@type"] === "ItemList") for (const i of n.itemListElement) if (!byPath.has(String(i.url).slice(SITE.length))) add("critical", "json-ld", p.path, `liste vers une page absente : ${i.url}`);
      if (n["@type"] === "Question" && !(p.main.includes(n.name.replace(/\s+/g, " ")) && p.main.includes(n.acceptedAnswer.text.replace(/\s+/g, " ").slice(0, 80)))) add("critical", "json-ld", p.path, `question absente de la page : ${n.name}`);
    });
    p.types = [...new Set(types)];
  }

  /* doublons */
  const dup = (key, rule) => { const g = new Map(); for (const p of open) g.set(p[key], [...(g.get(p[key]) ?? []), p.path]); for (const [v, ps] of g) if (v && ps.length > 1) for (const p of ps) add("warning", rule, p, `identique à ${ps.filter((x) => x !== p).join(", ")} : ${v.slice(0, 80)}`); };
  dup("title", "titre-double"); dup("description", "description-double");
  /* textes trop proches entre pages d'une même langue : le risque « page satellite » */
  const local = open.filter((p) => /^\/..\/(casablanca|rabat|marrakech|tanger)\/[^/]+$/.test(p.path)); let worst = 0;
  const sh = new Map(local.map((p) => [p.path, shingles(p.main)]));
  for (const a of local) { let top = [0, ""]; for (const b of local) if (a !== b && a.path.slice(0, 3) === b.path.slice(0, 3)) { const j = jaccard(sh.get(a.path), sh.get(b.path)); if (j > top[0]) top = [j, b.path]; } a.similar = +top[0].toFixed(2); a.similarTo = top[1]; worst = Math.max(worst, top[0]); if (top[0] > SIMILAR) add("warning", "texte-proche", a.path, `${Math.round(top[0] * 100)} % de séquences communes avec ${top[1]}`); }

  /* sitemap, paramètres, 404, espaces privés */
  for (const [p, e] of listed) { const q = pages.get(p); if (q?.status !== 200) add("critical", "sitemap", p, `HTTP ${q?.status}`); for (const [k, v] of Object.entries(e.alt)) if (byPath.get(p)?.hreflang[k] !== v) add("critical", "sitemap", p, `hreflang ${k} différent de celui de la page`); }
  for (const p of params) { const r = await get(p), clean = SITE + p.split("?")[0], c = all(r.body, /<link\b[^>]*>/g).map(([t]) => attrs(t)).find((x) => x.rel === "canonical")?.href; if (r.status !== 200 || c !== clean) add("critical", "parametres", p, `HTTP ${r.status}, canonique ${c}`); else add("info", "parametres", p, "canonique vers l'adresse sans paramètre"); }
  for (const p of ["/fr/page-absente", "/ar/x/y", "/en/journal/absent", "/fr/casablanca/plombier", "/de/services"]) { let r = await get(p); if (r.status === 308) r = await get(new URL(r.location, base).pathname); if (r.status !== 404) add("critical", "soft-404", p, `HTTP ${r.status}`); }
  for (const p of ["/operations", "/espace", "/connexion"]) { const r = await get(p); if (r.status === 200 && !/noindex/.test(r.xrobots + (/<meta name="robots" content="([^"]*)"/.exec(r.body)?.[1] ?? ""))) add("critical", "espace-prive", p, "indexable"); if (p !== "/connexion" && r.status === 200) add("critical", "espace-prive", p, "accessible sans connexion"); }

  /* bilan */
  const n = (lv) => found.filter((f) => f.level === lv).length, by = (l) => open.filter((p) => p.path.startsWith(`/${l}`)).length;
  const summary = { base, site: SITE, pages: live.length, indexables: open.length, fr: by("fr"), ar: by("ar"), en: by("en"), sitemap: listed.size, critical: n("critical"), warning: n("warning"), info: n("info"), similariteMax: +worst.toFixed(2),
    rules: Object.fromEntries([...found.filter((f) => f.level !== "info").reduce((g, f) => g.set(`${f.level}:${f.rule}`, (g.get(`${f.level}:${f.rule}`) ?? 0) + 1), new Map())]) };
  for (const lv of ["critical", "warning", "info"]) for (const f of found.filter((x) => x.level === lv)) if (lv !== "info" || process.argv.includes("--info")) console.log(`${{ critical: "CRITIQUE", warning: "ATTENTION", info: "INFO" }[lv]}  [${f.rule}] ${f.path}  ${f.detail}`);
  console.log(JSON.stringify(summary, null, 2));
  const out = arg("json"); if (out) { mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, JSON.stringify({ summary, findings: found, pages: live.sort((a, b) => a.path.localeCompare(b.path)).map(({ main, ld, headings, out: o, titles, ...p }) => ({ ...p, inSitemap: listed.has(p.path), linksIn: inbound.get(p.path)?.size ?? 0, linksOut: o.size })) }, null, 1) + "\n"); }
  process.exitCode = n("critical") ? 1 : 0;
} finally { stop(); }
