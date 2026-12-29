import type { Metadata } from "next";
import { INSTAGRAM, SITE_URL, WHATSAPP, company } from "@/config";
import { LOCALES, type L10n, type Locale } from "./domain";
export const abs = (p: string) => `${SITE_URL}${p}`;
/** paths : seules les langues où la page existe vraiment reçoivent un hreflang. */
export function meta(l: Locale, paths: Partial<L10n>, title: string, description: string, opts: { noindex?: boolean; absolute?: boolean; article?: { published: string; modified: string } } = {}): Metadata {
  const languages = Object.fromEntries(LOCALES.filter((x) => paths[x]).map((x) => [x === "fr" ? "fr-MA" : x === "ar" ? "ar-MA" : "en", abs(paths[x]!)]));
  if (paths.fr) languages["x-default"] = abs(paths.fr);
  return {
    title: opts.absolute ? { absolute: title } : title, description,
    alternates: { canonical: abs(paths[l]!), languages },
    openGraph: { title, description, url: abs(paths[l]!), siteName: "Darfiamane", locale: { fr: "fr_MA", ar: "ar_MA", en: "en_GB" }[l], ...(opts.article ? { type: "article" as const, publishedTime: opts.article.published, modifiedTime: opts.article.modified } : { type: "website" as const }), images: [{ url: abs("/og.jpg"), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [abs("/og.jpg")] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
export const same = (p: string): L10n => ({ fr: `/fr${p}`, ar: `/ar${p}`, en: `/en${p}` });
export const orgLd = () => ({ "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Darfiamane", alternateName: ["Dar Fi Amane", "Darfinamane", "دار في أمان"], sameAs: [INSTAGRAM], url: SITE_URL, logo: abs("/icon.svg"),
  ...(company.legalName ? { legalName: company.legalName } : {}), contactPoint: { "@type": "ContactPoint", telephone: `+${WHATSAPP}`, contactType: "customer service", availableLanguage: ["fr", "ar", "en"], areaServed: "MA" } });
export const crumbsLd = (items: [string, string][]) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) });
export const faqLd = (items: { q: string; a: string }[]) => ({ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const graph = (...nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
