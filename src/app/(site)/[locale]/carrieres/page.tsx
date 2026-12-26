import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { PageHead, Photo } from "@/components/site/parts";
import { CandidateForm } from "@/components/forms/CandidateForm";
import mains from "@/images/mains.jpg";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/carrieres"), { fr: "Emploi nounou, femme de ménage, chauffeur", ar: "عمل: مربية، عاملة منزلية، سائق", en: "Jobs for nannies, housekeepers, chauffeurs" }[l], t.careers.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, c = UI[l].careers;
  return <><PageHead title={c.h1} lead={c.lead}><p className="mt-10"><a className="btn" href="#candidature">{c.form}</a></p></PageHead>
    <Photo src={mains} alt={c.alt} sizes="100vw" className="h-[min(56vw,40rem)]" />
    <section className="wrap band grid gap-12 lg:grid-cols-3">{c.points.map(([a, b]) => <div key={a}><h2 className="d3">{a}</h2><p className="mt-4">{b}</p></div>)}</section>
    <section id="candidature" className="scroll-mt-16 bg-linen"><div className="wrap band grid gap-12 lg:grid-cols-12"><h2 className="d2 lg:col-span-4">{c.form}</h2><div className="lg:col-span-7 lg:col-start-6"><CandidateForm l={l} /></div></div></section></>;
}
