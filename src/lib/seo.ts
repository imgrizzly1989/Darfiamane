import type { Metadata } from "next";
import { INSTAGRAM, SITE_URL, WHATSAPP, company } from "@/config";
import { LOCAL } from "@/content/local";
import { PAGE_META, type PagePath } from "@/content/meta";
import { CITIES, CITY_NAME, LOCALES, type City, type L10n, type Locale, type Service } from "./domain";
export const abs = (p: string) => `${SITE_URL}${p}`;
export const HREFLANG: L10n = { fr: "fr-MA", ar: "ar-MA", en: "en" };
/** paths : seules les langues où la page existe vraiment reçoivent un hreflang. x-default : le français, sinon l'anglais. */
export const alternates = (paths: Partial<L10n>) => { const out: Record<string, string> = {}; for (const l of LOCALES) if (paths[l]) out[HREFLANG[l]] = abs(paths[l]!); const d = paths.fr ?? paths.en; if (d) out["x-default"] = abs(d); return out; };
/** Une image de partage par métier (scripts/build-og.mjs), l'image de la maison sinon. */
export const ogImage = (s?: Service) => abs(s && s !== "gouvernante" ? `/og/${s}.jpg` : "/og.jpg");
type Opts = { noindex?: boolean; absolute?: boolean; service?: Service; alt?: string; article?: { published: string; modified?: string } };
export function meta(l: Locale, paths: Partial<L10n>, title: string, description: string, o: Opts = {}): Metadata {
  const url = abs(paths[l]!), full = o.absolute ? title : `${title} | Darfiamane`, image = ogImage(o.service);
  const base = { title: full, description, url, siteName: "Darfiamane", locale: { fr: "fr_MA", ar: "ar_MA", en: "en_GB" }[l], images: [{ url: image, width: 1200, height: 630, alt: o.alt ?? title }] };
  return {
    title: o.absolute ? { absolute: title } : title, description,
    alternates: { canonical: url, languages: alternates(paths) },
    openGraph: o.article ? { ...base, type: "article", publishedTime: o.article.published, modifiedTime: o.article.modified ?? o.article.published } : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
    ...(o.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
export const same = (p: string): L10n => ({ fr: `/fr${p}`, ar: `/ar${p}`, en: `/en${p}` });
/** Métadonnées d'une page fixe, lues dans content/meta.ts. */
export const pageMeta = (l: Locale, p: PagePath, paths: Partial<L10n> = same(p)) => { const m = PAGE_META[p][l]; return meta(l, paths, m.title, m.desc); };

/* ── Données structurées ── un seul graphe par page ; chaque entité a un @id stable et n'est décrite qu'avec des faits visibles ou confirmés. */
export const ORG_ID = `${SITE_URL}/#organization`, SITE_ID = `${SITE_URL}/#website`;
const ref = (id: string) => ({ "@id": id });
export const cityLd = (c: City) => ({ "@type": "City", name: CITY_NAME[c].fr, containedInPlace: { "@type": "Country", name: "Maroc" } });
export const orgLd = () => ({
  "@type": "Organization", "@id": ORG_ID, name: "Darfiamane", alternateName: ["Dar Fi Amane", "Darfinamane", "دار في أمان"], url: `${SITE_URL}/`, sameAs: [INSTAGRAM],
  logo: { "@type": "ImageObject", "@id": `${SITE_URL}/#logo`, url: abs("/logo.png"), contentUrl: abs("/logo.png"), width: 512, height: 512, caption: "Darfiamane" }, image: ref(`${SITE_URL}/#logo`),
  areaServed: CITIES.map(cityLd), ...(company.legalName ? { legalName: company.legalName } : {}), ...(company.email ? { email: company.email } : {}),
  contactPoint: { "@type": "ContactPoint", telephone: `+${WHATSAPP}`, contactType: "customer service", availableLanguage: ["fr", "ar", "en"], areaServed: "MA" },
});
export const siteLd = () => ({ "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: "Darfiamane", inLanguage: ["fr-MA", "ar-MA", "en"], publisher: ref(ORG_ID) });
export const crumbsLd = (items: [string, string][]) => ({ "@type": "BreadcrumbList", "@id": `${abs(items[items.length - 1][1])}#breadcrumb`, itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) });
/** Ne reçoit que des questions affichées sur la page. */
export const faqLd = (path: string, items: { q: string; a: string }[]) => ({ "@type": "FAQPage", "@id": `${abs(path)}#faq`, isPartOf: ref(`${abs(path)}#webpage`), mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const serviceLd = (path: string, o: { name: string; type: string; description: string; cities: readonly City[] }) => ({ "@type": "Service", "@id": `${abs(path)}#service`, name: o.name, serviceType: o.type, description: o.description, url: abs(path), provider: ref(ORG_ID), areaServed: o.cities.map(cityLd) });
/** Sérialisation sûre : « < » est neutralisé, un texte ne peut donc pas fermer la balise script. */
export const graph = (...nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
/** Graphe complet d'une page : organisation, site, page, fil d'Ariane, puis les entités propres à la page. */
export function pageGraph(l: Locale, path: string, o: { type?: PageType; name: string; description: string; crumbs?: [string, string][]; about?: string; service?: Service; modified?: string }, ...nodes: object[]) {
  const url = abs(path), image = ogImage(o.service), crumbs = o.crumbs ? crumbsLd([[LOCAL[l].home, `/${l}`], ...o.crumbs]) : null;
  return graph(orgLd(), siteLd(), {
    "@type": o.type ?? "WebPage", "@id": `${url}#webpage`, url, name: o.name, description: o.description, inLanguage: HREFLANG[l], isPartOf: ref(SITE_ID), about: ref(o.about ?? ORG_ID),
    primaryImageOfPage: { "@type": "ImageObject", "@id": `${url}#primaryimage`, url: image, contentUrl: image, width: 1200, height: 630 }, ...(o.modified ? { dateModified: o.modified } : {}), ...(crumbs ? { breadcrumb: ref(crumbs["@id"]) } : {}),
  }, ...(crumbs ? [crumbs] : []), ...nodes);
}
/** Page fixe : le graphe reprend exactement le titre et la description publiés. Pas de fil d'Ariane, puisqu'aucun n'est affiché. */
export const fixedGraph = (l: Locale, p: PagePath, type?: PageType, ...nodes: object[]) => pageGraph(l, `/${l}${p}`, { type, name: PAGE_META[p][l].title, description: PAGE_META[p][l].desc }, ...nodes);
