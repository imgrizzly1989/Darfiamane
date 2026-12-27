import { waText } from "@/content/texts";
import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { INSTAGRAM, PHONE_DISPLAY, WHATSAPP } from "@/config";
import { Ld, PageHead } from "@/components/site/parts";
import { WhatsAppForm } from "@/components/site/WhatsApp";
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/contact"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l], c = t.contact;
  return <><Ld json={fixedGraph(l, "/contact", "ContactPage")} /><PageHead title={c.h1} lead={c.lead} /><section className="wrap grid gap-14 pb-28 lg:grid-cols-12"><div className="bg-linen p-7 md:p-12 lg:col-span-6"><h2 className="d3 mb-6">{c.wa}</h2><WhatsAppForm l={l} t={waText(l)} /></div>
    <div className="rows self-start lg:col-span-5 lg:col-start-8">{([[c.call, PHONE_DISPLAY, `tel:+${WHATSAPP}`], ["Instagram", "@dar.faman", INSTAGRAM], [c.request, t.match.title, `/${l}/recherche`], [c.candidate, t.careers.form, `/${l}/carrieres`], [t.nav.partners, t.partners.form, `/${l}/partenaires`]] as const).map(([a, b, h]) => <div key={h} className="py-6"><h2 className="!font-sans !text-base !font-normal !tracking-normal !text-mute">{a}</h2><Link href={h} className="mt-1 inline-block font-serif text-[1.700rem] leading-tight text-forest hover:underline decoration-brass decoration-1 underline-offset-4"><bdi>{b}</bdi></Link></div>)}</div></section></>;
}
