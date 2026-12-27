import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, SERVICE_NAME, serviceSlug, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { PAGE_META } from "@/content/meta";
import { articles, journalPaths } from "@/lib/public-data";
import { abs, fixedGraph, pageMeta } from "@/lib/seo";
import { Ld, PageHead } from "@/components/site/parts";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/journal", await journalPaths()); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l].journal, list = await articles(l);
  if (!list.length) notFound();
  return <><Ld json={fixedGraph(l, "/journal", "CollectionPage", { "@type": "ItemList", "@id": `${abs(`/${l}/journal`)}#articles`, name: PAGE_META["/journal"][l].title, itemListElement: list.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/${l}/journal/${a.slug}`), name: a.title })) })} /><PageHead title={t.title} lead={t.lead} /><div className="wrap rows pb-28">{list.map((a) => <Link key={a.slug} href={`/${l}/journal/${a.slug}`} className="group grid gap-x-12 gap-y-3 py-9 lg:grid-cols-[14rem_1fr]"><p className="text-mute">{a.category}<br />{a.minutes} {t.read}</p><div><h2 className="d2 max-w-[22ch] underline decoration-transparent decoration-1 underline-offset-[.2em] transition-colors duration-500 group-hover:decoration-brass">{a.title}</h2><p className="lead measure mt-3">{a.excerpt}</p></div></Link>)}</div>
    <section className="wrap border-t border-sand py-20"><h2 className="d2">{t.next}</h2><div className="rows mt-10">{SERVICES.map((s) => <div key={s} className="grid gap-x-10 gap-y-2 py-6 lg:grid-cols-[1fr_1.500fr]"><h3 className="d3"><Link className="link" href={`/${l}/services/${serviceSlug(s, l)}`}>{SERVICE_NAME[s][l]}</Link></h3><p>{SERVICE_CONTENT[s][l].h1}</p></div>)}</div></section></>;
}
