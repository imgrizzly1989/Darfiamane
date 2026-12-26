import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CITIES, CITY_NAME, LOCALES, SEARCH_NAME, SERVICES, SERVICE_NAME, TITLE_NAME, isCity, serviceFromSlug, serviceSlug, type Locale } from "@/lib/domain";
import { CITY_CONTENT, cityService } from "@/content/cities";
import { cityFaq } from "@/content/city-faq";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { abs, crumbsLd, faqLd, graph, meta } from "@/lib/seo";
import { SITE_URL } from "@/config";
import { Crumbs, Faq, Ld, Photo, Reads, SERVICE_IMG } from "@/components/site/parts";
import { MatchForm } from "@/components/forms/MatchForm";
type P = { params: Promise<{ locale: Locale; city: string; service: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => CITIES.flatMap((city) => SERVICES.filter((s) => cityService(params.locale as Locale, city, s)).map((s) => ({ city, service: serviceSlug(s, params.locale as Locale) })));
const load = async (p: P["params"]) => { const { locale: l, city, service } = await p, s = serviceFromSlug(service, l); if (!s || !isCity(city)) notFound(); const c = cityService(l, city, s); if (!c) notFound(); return { l, city, s, c }; };
const T = (l: Locale, s: Parameters<typeof cityService>[2], city: Parameters<typeof cityService>[1]) => `${SEARCH_NAME[s][l]} ${UI[l].service.inCity} ${CITY_NAME[city][l]}`;
const AGENCY = { fr: " : agence", ar: ": وكالة", en: ": agency" };
const DESC: Record<Locale, (t: string, a: string) => string> = {
  fr: (t, a) => `${t} (${a}) : temps plein, temps partiel ou sur place. Dites-nous votre besoin, rencontrez les profils retenus, puis décidez.`,
  ar: (t, a) => `${t} (${a}): دوام كامل أو جزئي أو مع الإقامة. أخبرونا بحاجتكم، والتقوا بالمرشحين، ثم قرروا.`,
  en: (t, a) => `${t} (${a}): full time, part time or live-in. Tell us what you need, meet the selected candidates, then decide.`,
};
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { l, city, s, c } = await load(params);
  return meta(l, Object.fromEntries(LOCALES.filter((x) => cityService(x, city, s)).map((x) => [x, `/${x}/${city}/${serviceSlug(s, x)}`])), `${TITLE_NAME[s][l]} ${UI[l].service.inCity} ${CITY_NAME[city][l]}${s === "jardin" && l === "fr" ? " : jardinage et entretien" : AGENCY[l]}`, DESC[l](T(l, s, city), CITY_CONTENT[city][l].areas.split(l === "ar" ? "، " : ", ").slice(0, 3).join(l === "ar" ? "، " : ", ")));
}
export default async function Page({ params }: P) {
  const { l, city, s, c } = await load(params), t = UI[l], u = t.service, faq = l === "fr" ? cityFaq(city, s) : [], title = T(l, s, city), path = `/${l}/${city}/${serviceSlug(s, l)}`;
  return <>
    <Ld json={graph({ "@type": "Service", name: title, serviceType: SERVICE_NAME[s][l], description: c.lead, url: abs(path), provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Darfiamane", url: SITE_URL }, areaServed: { "@type": "City", name: CITY_NAME[city].fr } }, crumbsLd([["Darfiamane", `/${l}`], [CITY_NAME[city][l], `/${l}/${city}`], [title, path]]), ...(faq.length ? [faqLd(faq)] : []))} />
    <header className="wrap grid gap-10 pt-32 pb-20 md:pt-36 lg:grid-cols-12"><div className="lg:col-span-7"><Crumbs items={[[CITY_NAME[city][l], `/${l}/${city}`], [SERVICE_NAME[s][l], null]]} /><h1 className="d1 mt-12 lg:mt-20">{title}</h1><p className="mt-8 max-w-[30ch] font-serif text-[clamp(1.500rem,2.200vw,2rem)] leading-snug text-forest">{c.lead}</p><p className="mt-10"><a href="#demande" className="btn">{u.form}</a></p></div>
      <Photo src={SERVICE_IMG[s]} alt={SERVICE_CONTENT[s][l].alt} priority sizes="(min-width:64rem) 33vw, 100vw" className="aspect-[4/5] lg:col-span-4 lg:col-start-9" /></header>
    <section className="bg-linen"><div className="wrap band"><h2 className="d2">{u.local}</h2><div className="mt-12 grid gap-12 lg:grid-cols-3">{c.points.map((p) => <div key={p.t}><h3 className="d3">{p.t}</h3><p className="mt-4">{p.b}</p></div>)}</div><p className="mt-14 max-w-[46rem]"><strong className="font-semibold">{t.cities.areas} : </strong>{CITY_CONTENT[city][l].areas}</p></div></section>
    {faq.length > 0 && <Faq title={u.faq} items={faq} />}
    <section id="demande" className="wrap band scroll-mt-16 grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="d2">{u.form}</h2><p className="lead mt-5">{u.formText}</p></div><div className="lg:col-span-7 lg:col-start-6"><MatchForm l={l} service={s} city={city} /></div></section>
    <Reads l={l} service={s} />
    <section className="wrap grid gap-12 border-t border-sand py-20 md:grid-cols-2"><div><h2 className="d3">{u.others}</h2><ul className="mt-5 grid justify-items-start gap-2">{SERVICES.filter((x) => x !== s && cityService(l, city, x)).map((x) => <li key={x}><Link className="link" href={`/${l}/${city}/${serviceSlug(x, l)}`}>{T(l, x, city)}</Link></li>)}<li><Link className="link" href={`/${l}/services/${serviceSlug(s, l)}`}>{SERVICE_CONTENT[s][l].metaTitle}</Link></li></ul></div>
      <div><h2 className="d3">{t.nav.cities}</h2><ul className="mt-5 grid justify-items-start gap-2">{CITIES.filter((x) => x !== city).map((x) => <li key={x}><Link className="link" href={cityService(l, x, s) ? `/${l}/${x}/${serviceSlug(s, l)}` : `/${l}/${x}`}>{T(l, s, x)}</Link></li>)}</ul></div></section></>;
}
