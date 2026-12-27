import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CITIES, CITY_NAME, LOCALES, SEARCH_NAME, SERVICES, SERVICE_NAME, TITLE_NAME, isCity, serviceFromSlug, serviceSlug, type City, type Locale, type Service } from "@/lib/domain";
import { CITY_CONTENT, cityService } from "@/content/cities";
import { SERVICE_CONTENT } from "@/content/services";
import { LOCAL } from "@/content/local";
import { UI } from "@/content/ui";
import { matchText } from "@/content/texts";
import { PHONE_DISPLAY, WHATSAPP } from "@/config";
import { waLink, waMessage } from "@/lib/wa";
import { abs, faqLd, meta, pageGraph, serviceLd } from "@/lib/seo";
import { Crumbs, Faq, Ld, Photo, Reads, SERVICE_IMG } from "@/components/site/parts";
import { MatchForm } from "@/components/forms/MatchForm";
type P = { params: Promise<{ locale: Locale; city: string; service: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => CITIES.flatMap((city) => SERVICES.filter((s) => cityService(params.locale as Locale, city, s)).map((s) => ({ city, service: serviceSlug(s, params.locale as Locale) })));
const load = async (p: P["params"]) => { const { locale: l, city, service } = await p, s = serviceFromSlug(service, l); if (!s || !isCity(city)) notFound(); const c = cityService(l, city, s); if (!c) notFound(); return { l, city, s, c }; };
const T = (l: Locale, s: Service, city: City) => `${SEARCH_NAME[s][l]} ${UI[l].service.inCity} ${CITY_NAME[city][l]}`;
const AGENCY = { fr: " : agence", ar: ": وكالة", en: ": agency" };
const titleOf = (l: Locale, s: Service, city: City) => `${TITLE_NAME[s][l]} ${UI[l].service.inCity} ${CITY_NAME[city][l]}${s === "jardin" && l === "fr" ? " : jardinage et entretien" : AGENCY[l]}`;
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { l, city, s, c } = await load(params);
  return meta(l, Object.fromEntries(LOCALES.filter((x) => cityService(x, city, s)).map((x) => [x, `/${x}/${city}/${serviceSlug(s, x)}`])), titleOf(l, s, city), c.desc, { service: s, alt: SERVICE_CONTENT[s][l].alt });
}
export default async function Page({ params }: P) {
  const { l, city, s, c } = await load(params), t = UI[l], u = t.service, x = LOCAL[l], title = T(l, s, city), path = `/${l}/${city}/${serviceSlug(s, l)}`;
  return <>
    <Ld json={pageGraph(l, path, { name: titleOf(l, s, city), description: c.desc, service: s, about: `${abs(path)}#service`, crumbs: [[CITY_NAME[city][l], `/${l}/${city}`], [SERVICE_NAME[s][l], path]] }, serviceLd(path, { name: title, type: SERVICE_NAME[s][l], description: c.desc, cities: [city] }), ...(c.faq.length ? [faqLd(path, c.faq)] : []))} />
    <header data-pos="accroche" className="wrap grid gap-10 pt-32 pb-20 md:pt-36 lg:grid-cols-12"><div className="lg:col-span-7"><Crumbs l={l} items={[[CITY_NAME[city][l], `/${l}/${city}`], [SERVICE_NAME[s][l], null]]} /><h1 className="d1 mt-12 lg:mt-20">{title}</h1><p className="mt-8 max-w-[30ch] font-serif text-[clamp(1.500rem,2.200vw,2rem)] leading-snug text-forest">{c.lead}</p>
      <div className="mt-10 flex flex-wrap gap-4"><a href="#demande" className="btn">{u.form}</a><a className="btn btn-line" href={waLink(waMessage(l, city, s))} target="_blank" rel="noopener">{x.wa}</a></div><p className="mt-5">{x.call} <a className="link whitespace-nowrap" href={`tel:+${WHATSAPP}`} dir="ltr">{PHONE_DISPLAY}</a></p></div>
      <Photo src={SERVICE_IMG[s]} alt={SERVICE_CONTENT[s][l].alt} priority sizes="(min-width:64rem) 33vw, 100vw" className="aspect-[4/5] lg:col-span-4 lg:col-start-9" /></header>
    <section className="wrap pb-20 lg:pb-28"><div className="lead measure grid gap-5 lg:max-w-[46rem]">{c.intro.map((p) => <p key={p}>{p}</p>)}</div></section>
    <section className="bg-linen"><div className="wrap band"><h2 className="d2">{u.local}</h2><div className="mt-12 grid gap-12 lg:grid-cols-3">{c.points.map((p) => <div key={p.t}><h3 className="d3">{p.t}</h3><p className="mt-4">{p.b}</p></div>)}</div></div></section>
    <section className="wrap band"><h2 className="d2">{x.org(city)}</h2><div className="rows mt-12">{([[x.time, c.time], [x.area, c.area], [x.money, c.money]] as const).map(([h, b]) => <div key={h} className="grid gap-x-10 gap-y-3 py-7 lg:grid-cols-[1fr_2fr]"><h3 className="d3">{h}</h3><p className="max-w-[46rem]">{b}</p></div>)}</div><p className="mt-8 max-w-[46rem]"><strong className="font-semibold">{t.cities.areas}{l === "fr" ? " : " : ": "}</strong>{CITY_CONTENT[city][l].areas}</p></section>
    <section className="bg-linen"><div className="wrap band"><h2 className="d2">{x.steps}</h2><ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">{t.method.steps.map(([h, b], i) => <li key={h}><h3 className="d3 !text-[1.45rem]"><span className="tabular-nums">{i + 1}.</span> {h}</h3><p className="mt-2.5 text-[1rem] leading-relaxed">{b}</p></li>)}</ol><p className="mt-12">{x.stepsText} <Link className="link" href={`/${l}/standard`}>{x.stepsLink}</Link></p></div></section>
    {c.faq.length > 0 && <Faq title={u.faq} items={c.faq} />}
    <section id="demande" className="wrap band scroll-mt-16 grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="d2">{u.form}</h2><p className="lead mt-5">{u.formText}</p></div><div className="lg:col-span-7 lg:col-start-6"><MatchForm l={l} t={matchText(l)} service={s} city={city} /></div></section>
    <Reads l={l} service={s} city={city} />
    <section className="wrap grid gap-12 border-t border-sand py-20 md:grid-cols-2"><div><h2 className="d3">{u.others}</h2><ul className="mt-5 grid justify-items-start gap-2">{SERVICES.filter((o) => o !== s && cityService(l, city, o)).map((o) => <li key={o}><Link className="link" href={`/${l}/${city}/${serviceSlug(o, l)}`}>{T(l, o, city)}</Link></li>)}<li><Link className="link" href={`/${l}/services/${serviceSlug(s, l)}`}>{SERVICE_CONTENT[s][l].metaTitle}</Link></li></ul></div>
      <div><h2 className="d3">{x.allCities}</h2><ul className="mt-5 grid justify-items-start gap-2">{CITIES.filter((o) => o !== city).map((o) => <li key={o}><Link className="link" href={cityService(l, o, s) ? `/${l}/${o}/${serviceSlug(s, l)}` : `/${l}/${o}`}>{T(l, s, o)}</Link></li>)}</ul></div></section></>;
}
