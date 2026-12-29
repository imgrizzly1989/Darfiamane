import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CITIES, CITY_NAME, LOCALES, SEARCH_NAME, serviceSlug, type Locale } from "@/lib/domain";
import { CITY_CONTENT, cityService } from "@/content/cities";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { articles } from "@/lib/public-data";
import { abs, crumbsLd, graph, meta } from "@/lib/seo";
import { Closing, Crumbs, Ld, Photo, SERVICE_IMG } from "@/components/site/parts";
import { SITE_URL } from "@/config";
import linge from "@/images/linge.jpg";
type P = { params: Promise<{ locale: Locale; slug: string }> };
const ALSO = { fr: "À lire aussi", ar: "اقرأوا أيضا", en: "Read next" }, UPDATED = { fr: "Mis à jour le", ar: "آخر تحديث:", en: "Updated" };
export const dynamicParams = true;
export const generateStaticParams = async () => (await Promise.all(LOCALES.map(async (locale) => (await articles(locale)).map((a) => ({ locale, slug: a.slug }))))).flat();
const load = async (p: P["params"]) => { const { locale: l, slug } = await p, a = (await articles(l)).find((x) => x.slug === slug); if (!a) notFound(); return { l, a }; };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { l, a } = await load(params); return meta(l, { [l]: `/${l}/journal/${a.slug}` }, a.seoTitle ?? a.title, a.seoDesc ?? a.excerpt, { article: { published: a.date, modified: a.updated ?? a.date } }); }
export default async function Page({ params }: P) {
  const { l, a } = await load(params), t = UI[l], path = `/${l}/journal/${a.slug}`, s = a.service;
  const img = s ? SERVICE_IMG[s] : linge, alt = s ? SERVICE_CONTENT[s][l].alt : t.privilege.alt;
  const day = (d: string) => new Intl.DateTimeFormat(l === "ar" ? "ar-MA" : l, { dateStyle: "long" }).format(new Date(d));
  /* D'abord la ville de l'article, puis les autres ; sans métier, on mène aux pages ville. */
  const local = [...CITIES].sort((x, y) => Number(y === a.city) - Number(x === a.city)).filter((c) => !s || cityService(l, c, s))
    .map((c) => s ? { href: `/${l}/${c}/${serviceSlug(s, l)}`, label: `${SEARCH_NAME[s][l]} ${t.service.inCity} ${CITY_NAME[c][l]}` } : { href: `/${l}/${c}`, label: CITY_CONTENT[c][l].h1 });
  const near = (await articles(l)).filter((x) => x.slug !== a.slug).map((x) => ({ x, n: (s && x.service === s ? 2 : 0) + (x.category === a.category ? 1 : 0) })).filter((x) => x.n).sort((x, y) => y.n - x.n).slice(0, 4).map((x) => x.x);
  return <><Ld json={graph({ "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, dateModified: a.updated ?? a.date, inLanguage: l, mainEntityOfPage: abs(path), image: { "@type": "ImageObject", url: abs(img.src), width: img.width, height: img.height }, author: { "@type": "Organization", name: "Darfiamane", url: SITE_URL }, publisher: { "@type": "Organization", name: "Darfiamane", url: SITE_URL } }, crumbsLd([["Darfiamane", `/${l}`], [t.nav.journal, `/${l}/journal`], [a.title, path]]))} />
    <article className="wrap pt-36 pb-24 md:pt-48"><Crumbs l={l} items={[[t.nav.journal, `/${l}/journal`], [a.title, null]]} /><h1 className="d1 mt-10 max-w-[16ch]">{a.title}</h1><p className="mt-6 text-mute">{a.category}, <time dateTime={a.date}>{day(a.date)}</time>{a.updated && <>. {UPDATED[l]} <time dateTime={a.updated}>{day(a.updated)}</time></>}</p>
      <div className="mt-14 grid gap-y-12 lg:grid-cols-12"><Photo src={img} alt={alt} priority sizes="(min-width:64rem) 20vw, 100vw" className="aspect-[4/3] self-start lg:col-span-3 lg:me-10 lg:aspect-[4/5]" /><div className="lg:col-span-7 lg:col-start-4"><p className="font-serif text-[clamp(1.600rem,2.400vw,2.200rem)] leading-snug text-forest">{a.excerpt}</p>{a.blocks.map((b, i) => <section key={i} className="mt-9">{b.h && <h2 className="d3 mb-3">{b.h}</h2>}{b.p && <p className="text-[1.125rem] leading-[1.75]">{b.p}</p>}{b.ul && <ul className="rows mt-5">{b.ul.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>}</section>)}
        <aside className="mt-14 border-s-2 border-brass ps-6"><h2 className="d3">{t.journal.next}</h2>{s && <p className="mt-2">{SERVICE_CONTENT[s][l].signature}</p>}<ul className="mt-4 grid justify-items-start gap-2">{s && <li><Link href={`/${l}/services/${serviceSlug(s, l)}`} className="link">{SERVICE_CONTENT[s][l].metaTitle}</Link></li>}{local.map((x) => <li key={x.href}><Link href={x.href} className="link">{x.label}</Link></li>)}</ul></aside>
        {near.length > 0 && <nav aria-labelledby="aussi" className="mt-14"><h2 id="aussi" className="d3">{ALSO[l]}</h2><ul className="mt-4 grid justify-items-start gap-2">{near.map((x) => <li key={x.slug}><Link href={`/${l}/journal/${x.slug}`} className="link">{x.title}</Link></li>)}</ul></nav>}</div></div></article>
    <Closing l={l} service={s} city={a.city} /></>;
}
