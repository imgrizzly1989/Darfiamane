import { partnerText } from "@/content/texts";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Ld, PageHead } from "@/components/site/parts";
import { PartnerForm } from "@/components/forms/PartnerForm";
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/partenaires"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, p = UI[l].partners;
  return <><Ld json={fixedGraph(l, "/partenaires")} /><PageHead title={p.h1} lead={p.lead} /><section className="wrap grid gap-14 pb-28 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="d3">{p.who}</h2><ul className="rows mt-6">{Object.entries(p.kinds).filter(([k]) => k !== "autre").map(([k, n]) => <li key={k} className="py-3">{n}</li>)}</ul></div><div className="bg-linen p-6 md:p-12 lg:col-span-7 lg:col-start-6"><h2 className="d3 mb-8">{p.form}</h2><PartnerForm l={l} t={partnerText(l)} /></div></section></>;
}
