import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CITIES, LOCALES, serviceSlug, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { CITY_META } from "@/content/meta";
import { LOCAL, findIn } from "@/content/local";
import { UI } from "@/content/ui";
import { articlePaths, articles } from "@/lib/public-data";
import { HREFLANG, ORG_ID, abs, meta, ogImage, pageGraph } from "@/lib/seo";
import { Closing, Crumbs, Ld } from "@/components/site/parts";
type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = true;
export const generateStaticParams = async () => (await Promise.all(LOCALES.map(async (locale) => (await articles(locale)).map((a) => ({ locale, slug: a.slug }))))).flat();
const load = async (p: P["params"]) => { const { locale: l, slug } = await p, a = (await articles(l)).find((x) => x.slug === slug); if (!a) notFound(); return { l, a }; };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { l, a } = await load(params); return meta(l, await articlePaths(l, a), a.metaTitle ?? a.title, a.metaDesc ?? a.excerpt, { service: a.service, article: { published: a.date, modified: a.updated } }); }
export default async function Page({ params }: P) {
  const { l, a } = await load(params), t = UI[l], x = LOCAL[l], path = `/${l}/journal/${a.slug}`, url = abs(path), desc = a.metaDesc ?? a.excerpt;
  const day = (d: string) => <time dateTime={d}>{new Intl.DateTimeFormat(l === "ar" ? "ar-MA" : l === "en" ? "en-GB" : l, { dateStyle: "long" }).format(new Date(d))}</time>;
  /* La lecture suivante : la page ville + métier quand l'article parle d'une ville, sinon le métier et ses quatre villes. */
  const s = a.service, next: [string, string][] = [
    ...(s ? (a.city ? [a.city] : CITIES).map((c): [string, string] => [`/${l}/${c}/${serviceSlug(s, l)}`, findIn(l, s, c)]) : []),
    ...(s ? [[`/${l}/services/${serviceSlug(s, l)}`, SERVICE_CONTENT[s][l].metaTitle] as [string, string]] : []),
    ...(a.city ? [[`/${l}/${a.city}`, CITY_META[a.city][l].title] as [string, string]] : []),
  ];
  return <><Ld json={pageGraph(l, path, { name: a.metaTitle ?? a.title, description: desc, service: a.service, about: `${url}#article`, modified: a.updated ?? a.date, crumbs: [[t.nav.journal, `/${l}/journal`], [a.title, path]] }, {
    "@type": "Article", "@id": `${url}#article`, headline: a.title, description: desc, datePublished: a.date, dateModified: a.updated ?? a.date, inLanguage: HREFLANG[l], mainEntityOfPage: { "@id": `${url}#webpage` },
    image: { "@type": "ImageObject", url: ogImage(a.service), contentUrl: ogImage(a.service), width: 1200, height: 630 }, author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, articleSection: a.category, ...(a.sources?.length ? { citation: a.sources.map((s) => s.url) } : {}) })} />
    <article className="wrap pt-32 pb-24 md:pt-36"><Crumbs l={l} items={[[t.nav.journal, `/${l}/journal`], [a.category, null]]} /><h1 className="d1 mt-10 max-w-[16ch]">{a.title}</h1><p className="mt-6 text-mute">{x.by}, {day(a.date)}{a.updated && <> · {x.updated} {day(a.updated)}</>} · {a.minutes} {t.journal.read}</p>
      <div className="mt-14 grid lg:grid-cols-12"><div className="lg:col-span-7 lg:col-start-4"><p className="font-serif text-[clamp(1.600rem,2.400vw,2.200rem)] leading-snug text-forest">{a.excerpt}</p>{a.blocks.map((b, i) => <section key={i} className="mt-9">{b.h && <h2 className="d3 mb-3">{b.h}</h2>}{b.p && <p className="text-[1.125rem] leading-[1.75]">{b.p}</p>}{b.ul && <ul className="rows mt-5">{b.ul.map((y) => <li key={y} className="py-3">{y}</li>)}</ul>}{b.links && <ul className="mt-4 grid justify-items-start gap-2">{b.links.map(([n, to]) => <li key={to}><Link className="link" href={`/${l}${to}`}>{n}</Link></li>)}</ul>}</section>)}
        {a.sources && a.sources.length > 0 && <section className="mt-12"><h2 className="d3 mb-3">{x.sources}</h2><ul className="grid justify-items-start gap-2">{a.sources.map((s) => <li key={s.url}><a className="link" href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ul></section>}
        {(a.service || a.city) && <aside data-pos="aside" className="mt-14 border-s-2 border-brass ps-6"><h2 className="d3">{t.journal.next}</h2>{a.service && <p className="mt-2">{SERVICE_CONTENT[a.service][l].signature}</p>}<ul className="mt-4 grid justify-items-start gap-2">{next.map(([href, label]) => <li key={href}><Link href={href} className="link">{label}</Link></li>)}</ul></aside>}</div></div></article>
    <Closing l={l} service={a.service} city={a.city} /></>;
}
