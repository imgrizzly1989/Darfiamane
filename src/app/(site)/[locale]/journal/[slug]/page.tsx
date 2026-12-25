import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LOCALES, serviceSlug, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { articles } from "@/lib/public-data";
import { abs, crumbsLd, graph, meta } from "@/lib/seo";
import { Closing, Ld } from "@/components/site/parts";
import { SITE_URL } from "@/config";
type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = true;
export const generateStaticParams = async ({ params }: { params: { locale: string } }) => LOCALES.includes(params.locale as Locale) ? (await articles(params.locale as Locale)).map((a) => ({ slug: a.slug })) : [];
const load = async (p: P["params"]) => { const { locale: l, slug } = await p, a = (await articles(l)).find((x) => x.slug === slug); if (!a) notFound(); return { l, a }; };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { l, a } = await load(params); return meta(l, { [l]: `/${l}/journal/${a.slug}` }, a.title, a.excerpt, { type: "article" }); }
export default async function Page({ params }: P) {
  const { l, a } = await load(params), t = UI[l], path = `/${l}/journal/${a.slug}`;
  return <><Ld json={graph({ "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, inLanguage: l, mainEntityOfPage: abs(path), image: abs("/og.jpg"), author: { "@type": "Organization", name: "Darfiamane", url: SITE_URL }, publisher: { "@type": "Organization", name: "Darfiamane", url: SITE_URL } }, crumbsLd([["Darfiamane", `/${l}`], [t.nav.journal, `/${l}/journal`], [a.title, path]]))} />
    <article className="wrap pt-36 pb-24 md:pt-48"><Link href={`/${l}/journal`} className="link">{t.journal.back}</Link><h1 className="d1 mt-10 max-w-[16ch]">{a.title}</h1><p className="mt-6 text-mute">{a.category}, <time dateTime={a.date}>{new Intl.DateTimeFormat(l === "ar" ? "ar-MA" : l, { dateStyle: "long" }).format(new Date(a.date))}</time></p>
      <div className="mt-14 grid lg:grid-cols-12"><div className="lg:col-span-7 lg:col-start-4"><p className="font-serif text-[clamp(1.600rem,2.400vw,2.200rem)] leading-snug text-forest">{a.excerpt}</p>{a.blocks.map((b, i) => <section key={i} className="mt-9">{b.h && <h2 className="d3 mb-3">{b.h}</h2>}{b.p && <p className="text-[1.125rem] leading-[1.75]">{b.p}</p>}{b.ul && <ul className="rows mt-5">{b.ul.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>}</section>)}
        {a.service && <aside className="mt-14 border-s-2 border-brass ps-6"><h2 className="d3">{t.journal.next}</h2><p className="mt-2">{SERVICE_CONTENT[a.service][l].signature}</p><Link href={`/${l}/services/${serviceSlug(a.service, l)}`} className="link mt-4 inline-block">{SERVICE_CONTENT[a.service][l].metaTitle}</Link></aside>}</div></div></article>
    <Closing l={l} service={a.service} /></>;
}
