import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AVAILABILITY, CITIES, CITY_NAME, LOCALES, SEARCH_NAME, SERVICES, SERVICE_NAME, serviceFromSlug, serviceSlug, type L10n, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { cityService } from "@/content/cities";
import { UI } from "@/content/ui";
import { abs, faqLd, meta, pageGraph, serviceLd } from "@/lib/seo";
import { matchText } from "@/content/texts";
import { waLink, waMessage } from "@/lib/wa";
import { LOCAL } from "@/content/local";
import { Crumbs, Faq, Ld, Method, Photo, Reads, SERVICE_IMG } from "@/components/site/parts";
import { MatchForm } from "@/components/forms/MatchForm";
type P = { params: Promise<{ locale: Locale; service: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => SERVICES.map((s) => ({ service: serviceSlug(s, params.locale as Locale) }));
const load = async (p: P["params"]) => { const { locale: l, service } = await p, s = serviceFromSlug(service, l); if (!s) notFound(); return { l, s }; };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { l, s } = await load(params), c = SERVICE_CONTENT[s][l]; return meta(l, Object.fromEntries(LOCALES.map((x) => [x, `/${x}/services/${serviceSlug(s, x)}`])) as L10n, c.metaTitle, c.metaDesc, { service: s, alt: c.alt }); }
export default async function Page({ params }: P) {
  const { l, s } = await load(params), c = SERVICE_CONTENT[s][l], t = UI[l], u = t.service, path = `/${l}/services/${serviceSlug(s, l)}`, name = SERVICE_NAME[s][l];
  return <>
    <Ld json={pageGraph(l, path, { name: c.metaTitle, description: c.metaDesc, service: s, about: `${abs(path)}#service`, crumbs: [[t.nav.services, `/${l}/services`], [name, path]] }, serviceLd(path, { name: c.metaTitle, type: name, description: c.metaDesc, cities: CITIES }), faqLd(path, c.faq))} />
    <header data-pos="accroche" className="wrap grid gap-10 pt-32 pb-16 md:pt-36 lg:grid-cols-12 lg:pb-24"><div className="flex flex-col lg:col-span-7 lg:pe-8"><Crumbs l={l} items={[[t.nav.services, `/${l}/services`], [name, null]]} /><h1 className="d1 mt-12 lg:mt-20">{c.metaTitle}</h1><p className="mt-8 max-w-[30ch] font-serif text-[clamp(1.500rem,2.200vw,2rem)] leading-snug text-forest">{c.h1}</p><div className="lead measure mt-8 grid gap-4">{c.intro.map((p) => <p key={p}>{p}</p>)}</div><div className="mt-10 flex flex-wrap gap-4"><a href="#demande" className="btn">{u.form}</a><a className="btn btn-line" href={waLink(waMessage(l, "", s))} target="_blank" rel="noopener">{LOCAL[l].wa}</a></div></div>
      <Photo src={SERVICE_IMG[s]} alt={c.alt} priority sizes="(min-width:64rem) 40vw, 100vw" className="arch aspect-[4/5] lg:col-span-5" /></header>
    <section className="bg-linen"><div className="wrap band grid gap-14 lg:grid-cols-2 lg:gap-20"><div><h2 className="d3">{u.seek}</h2><ul className="rows mt-7">{c.seek.map((x) => <li key={x} className="py-3.5">{x}</li>)}</ul></div><div><h2 className="d3">{u.missions}</h2><ul className="rows mt-7">{c.missions.map((x) => <li key={x} className="py-3.5">{x}</li>)}</ul></div></div></section>
    <section className="wrap band"><h2 className="d2">{u.avail}</h2><dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(AVAILABILITY).map(([k, n]) => <div key={k}><dt className="d3 font-serif font-semibold text-forest">{n[l]}</dt><dd className="mt-3">{u.availText[k as keyof typeof u.availText]}</dd></div>)}</dl></section>
    <Method l={l} title={u.process} />
    <section className="wrap band"><h2 className="d2">{u.offers}</h2><div className="mt-12 grid lg:grid-cols-2"><div className="border border-sand p-8 md:p-12"><h3 className="d2" dir="ltr" style={{ textAlign: "start" }}>Signature</h3><p className="mt-5">{c.signature}</p><Link href={`/${l}/signature`} className="link mt-7 inline-block">{t.match.sigT}</Link></div><div className="on-dark bg-forest p-8 text-ivory md:p-12"><h3 className="d2 !text-ivory" dir="ltr" style={{ textAlign: "start" }}>Privilege</h3><p className="mt-5">{c.privilege}</p><Link href={`/${l}/privilege`} className="link mt-7 inline-block">{t.privilege.cta}</Link></div></div></section>
    <section id="demande" className="scroll-mt-16 bg-linen"><div className="wrap band grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="d2">{u.form}</h2><p className="lead mt-5">{u.formText}</p></div><div className="lg:col-span-7 lg:col-start-6"><MatchForm l={l} t={matchText(l)} service={s} /></div></div></section>
    <Faq title={u.faq} items={c.faq} />
    <Reads l={l} service={s} />
    <section className="wrap pb-28"><h2 className="d3">{u.cities}</h2><ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3">{CITIES.map((x) => <li key={x}><Link className="link font-serif text-[1.700rem]" href={cityService(l, x, s) ? `/${l}/${x}/${serviceSlug(s, l)}` : `/${l}/${x}`}>{SEARCH_NAME[s][l]} {u.inCity} {CITY_NAME[x][l]}</Link></li>)}</ul></section>
  </>;
}
