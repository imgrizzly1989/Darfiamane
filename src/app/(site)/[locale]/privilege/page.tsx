import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Photo } from "@/components/site/parts";
import linge from "@/images/linge.jpg";
import chauffeur from "@/images/chauffeur.jpg";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/privilege"), { fr: "Personnel pour résidences privées : Privilege", ar: "طاقم الإقامات الخاصة: Privilege", en: "Private residence staff: Privilege" }[l], t.privPage.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l], p = t.privPage;
  return <div className="on-dark bg-forest text-ivory [&_h1]:text-ivory [&_h2]:text-ivory [&_h3]:text-ivory">
    <header className="wrap pt-44 pb-16 md:pt-60"><p className="text-[.85rem] font-semibold tracking-[.08em] text-sand" dir="ltr" style={{ textAlign: "start" }}>{t.privilege.eyebrow}</p><h1 className="mt-6 text-[clamp(3.200rem,9.500vw,9.500rem)] !leading-[.95]" lang="en" dir="ltr" style={{ fontFamily: "var(--f-serif)", fontWeight: 500, textAlign: "start" }}>{p.h1}</h1><div className="mt-12 grid lg:grid-cols-12"><div className="lg:col-span-5 lg:col-start-8"><p className="lead">{p.lead}</p><p className="mt-9"><Link className="btn btn-ivory" href={`/${l}/privilege/consultation`}>{p.cta}</Link></p></div></div></header>
    <Photo src={linge} alt={t.privilege.alt} sizes="100vw" className="h-[min(62vw,46rem)]" drift />
    <section className="wrap band"><h2 className="d2">{p.standards}</h2><ul className="mt-12 grid gap-x-16 sm:grid-cols-2">{p.items.map((x) => <li key={x} className="border-t border-ivory/25 py-5 font-serif text-[1.500rem] leading-tight">{x}</li>)}</ul></section>
    <section className="bg-olive"><div className="wrap band grid gap-14 lg:grid-cols-12"><div className="lg:col-span-5"><h2 className="d2">{p.dress}</h2><p className="lead mt-6">{p.dressText}</p><Photo src={chauffeur} alt="" sizes="(min-width:64rem) 40vw, 100vw" className="mt-10 aspect-[4/5]" /></div><dl className="self-end lg:col-span-6 lg:col-start-7">{p.outfits.map(([a, b]) => <div key={a} className="border-t border-ivory/25 py-7"><dt className="d3 font-serif font-semibold">{a}</dt><dd className="mt-2">{b}</dd></div>)}</dl></div></section>
    <section className="wrap band grid gap-16 lg:grid-cols-2"><div><h2 className="d2">{p.conf}</h2><p className="lead measure mt-6">{p.confText}</p></div><div><h2 className="d2" lang="en">{p.consult}</h2><p className="lead measure mt-6">{p.consultText}</p><Link className="btn btn-ivory mt-9" href={`/${l}/privilege/consultation`}>{p.cta}</Link></div></section>
  </div>;
}
