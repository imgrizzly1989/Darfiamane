import type { Metadata } from "next";
import { CRITERIA, SERVICES, SERVICE_NAME, TRADE_CRITERIA, type Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Closing, PageHead } from "@/components/site/parts";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/standard"), { fr: "Comment nous sélectionnons le personnel", ar: "كيف نختار العاملين في البيوت", en: "How we select household staff" }[l], t.standardPage.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, s = UI[l].standardPage;
  return <><PageHead title={s.h1} lead={s.lead} />
    <section className="bg-linen"><div className="wrap band"><h2 className="d2">{s.common}</h2><ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">{CRITERIA.map((c) => <li key={c.key} className="border-t border-sand py-5 font-serif text-[1.500rem] leading-tight text-forest">{c.label[l]}</li>)}</ul></div></section>
    <section className="wrap band"><h2 className="d2">{s.trade}</h2><div className="rows mt-12">{SERVICES.map((x) => <div key={x} className="grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[1fr_2fr]"><h3 className="d3">{SERVICE_NAME[x][l]}</h3><ul className="grid gap-2">{TRADE_CRITERIA[x].map((c) => <li key={c.fr}>{c[l]}</li>)}</ul></div>)}</div></section>
    <section className="on-dark bg-forest text-ivory"><div className="wrap band grid gap-8 lg:grid-cols-12"><h2 className="d2 !text-ivory lg:col-span-5">{s.never}</h2><p className="lead lg:col-span-6 lg:col-start-7">{s.neverText}</p></div></section>
    <section className="wrap band grid gap-16 lg:grid-cols-2"><div><h2 className="d3">{s.refs}</h2><p className="measure mt-4">{s.refsText}</p></div><div><h2 className="d3">{s.human}</h2><p className="measure mt-4">{s.humanText}</p></div></section>
    <Closing l={l} /></>;
}
