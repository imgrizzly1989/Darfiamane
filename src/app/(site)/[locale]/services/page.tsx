import { PAGE_META } from "@/content/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES, SERVICE_NAME, serviceSlug, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { choose } from "@/content/local";
import { faqLd, fixedGraph, pageMeta } from "@/lib/seo";
import { Closing, Faq, Ld, PageHead, Photo, SERVICE_IMG } from "@/components/site/parts";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
const H = { fr: ["Nos services de personnel de maison", "Une maison, plusieurs métiers.", "Nounou, ménage, conduite, cuisine, jardin : chaque métier demande des qualités différentes, et une recherche différente."], ar: ["خدماتنا المنزلية", "بيت واحد ومهن متعددة.", "رعاية الأطفال والتنظيف والسياقة والطبخ والبستنة: لكل مهنة صفاتها وطريقتها في البحث."], en: ["Our household staff services", "One home, several professions.", "Childcare, housekeeping, driving, cooking, gardening: each profession calls for different qualities, and a different search."] } as const;
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/services"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l];
  return <><Ld json={fixedGraph(l, "/services", "CollectionPage", faqLd(`/${l}/services`, choose(l).items))} /><PageHead title={PAGE_META["/services"][l].h1} lead={`${H[l][1]} ${H[l][2]}`} />
    <div className="wrap pb-28"><div className="rows">{SERVICES.map((s) => <Link key={s} href={`/${l}/services/${serviceSlug(s, l)}`} className="group grid items-center gap-x-10 gap-y-5 py-8 md:grid-cols-[11rem_1fr_auto]"><Photo src={SERVICE_IMG[s]} alt="" sizes="(min-width:48rem) 11rem, 100vw" className="aspect-[4/3] md:aspect-[4/5]" /><div><h2 className="d2 transition-[padding] duration-500 group-hover:ps-4">{SERVICE_NAME[s][l]}</h2><p className="lead mt-2">{SERVICE_CONTENT[s][l].tagline}</p></div><span className="link">{t.trades.link}</span></Link>)}</div></div>
    <section className="bg-linen"><Faq title={choose(l).title} items={choose(l).items} /></section>
    <div className="[&>section]:!bg-ivory"><Closing l={l} /></div></>;
}
