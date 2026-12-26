import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Closing, PageHead, Photo } from "@/components/site/parts";
import seuil from "@/images/seuil.jpg";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/a-propos"), { fr: "Qui sommes-nous", ar: "من نحن", en: "About us" }[l], t.about.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l], a = t.about;
  return <><PageHead title={a.h1} lead={a.lead} />
    <section className="wrap grid gap-14 pb-28 lg:grid-cols-12"><Photo src={seuil} alt={t.manifesto.alt} sizes="(min-width:64rem) 45vw, 100vw" className="arch aspect-[4/5] lg:col-span-6" /><div className="lead grid content-end gap-6 lg:col-span-5 lg:col-start-8">{a.body.map((p) => <p key={p}>{p}</p>)}</div></section>
    <section className="bg-linen"><div className="wrap band"><h2 className="d3">{a.pillars}</h2><ul className="mt-8 grid gap-x-12 gap-y-2 md:grid-cols-2">{a.list.map((x) => <li key={x} className="font-serif text-[clamp(2.200rem,4.500vw,4rem)] leading-tight text-forest">{x}</li>)}</ul><Link href={`/${l}/standard`} className="link mt-10 inline-block">{t.commitments.link}</Link></div></section>
    <div className="[&>section]:!bg-ivory"><Closing l={l} /></div></>;
}
