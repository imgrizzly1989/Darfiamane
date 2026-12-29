import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Closing, PageHead, Photo } from "@/components/site/parts";
import nounou from "@/images/nounou.jpg";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/signature"), { fr: "Nounou, ménage, cuisine : l’offre Signature", ar: "خدمة Signature للأسر", en: "Household staff for families: Signature" }[l], t.signature.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l], s = t.signature;
  return <><PageHead title={s.h1} lead={s.lead}><p className="mt-10"><Link className="btn" href={`/${l}/recherche`}>{t.nav.find}</Link></p></PageHead>
    <section className="wrap grid gap-14 pb-28 lg:grid-cols-12"><Photo src={nounou} alt="" sizes="(min-width:64rem) 40vw, 100vw" className="unveil aspect-[4/5] lg:col-span-5" /><div className="lg:col-span-6 lg:col-start-7"><dl className="rows">{s.points.map(([a, b]) => <div key={a} className="py-7"><dt className="d3 font-serif font-semibold text-forest">{a}</dt><dd className="mt-2">{b}</dd></div>)}</dl><h2 className="d3 mt-14">{s.for}</h2><p className="mt-3">{s.forText}</p></div></section>
    <Closing l={l} /></>;
}
