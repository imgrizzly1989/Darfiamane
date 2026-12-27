import Link from "next/link";
import type { Metadata } from "next";
import { CITIES, CITY_NAME, SEARCH_NAME, SERVICES, serviceSlug, type City, type Locale } from "@/lib/domain";
import { CITY_CONTENT, cityService } from "@/content/cities";
import { SERVICE_CONTENT } from "@/content/services";
import { CITY_META } from "@/content/meta";
import { LOCAL, cityQuestions } from "@/content/local";
import { UI } from "@/content/ui";
import { waText } from "@/content/texts";
import { abs, faqLd, meta, pageGraph, same, serviceLd } from "@/lib/seo";
import { Closing, Faq, Ld, Reads } from "@/components/site/parts";
import { WhatsAppForm } from "@/components/site/WhatsApp";
type P = { params: Promise<{ locale: Locale; city: City }> };
export const dynamicParams = false;
export const generateStaticParams = () => CITIES.map((city) => ({ city }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l, city } = await params, m = CITY_META[city][l]; return meta(l, same(`/${city}`), m.title, m.desc); }
export default async function Page({ params }: P) {
  const { locale: l, city } = await params, c = CITY_CONTENT[city][l], m = CITY_META[city][l], t = UI[l], faq = cityQuestions(l, city), path = `/${l}/${city}`;
  return <>
    <Ld json={pageGraph(l, path, { type: "CollectionPage", name: m.title, description: m.desc, about: `${abs(path)}#service` }, serviceLd(path, { name: m.title, type: t.trades.title, description: m.desc, cities: [city] }), faqLd(path, faq))} />
    <header data-pos="accroche" className="wrap grid gap-12 pt-40 pb-20 md:pt-48 lg:grid-cols-12"><div className="lg:col-span-7"><h1 className="d1">{c.h1}</h1><p className="mt-8 max-w-[24ch] font-serif text-[clamp(1.500rem,2.200vw,2rem)] leading-snug text-forest">{c.lead}</p><div className="lead measure mt-8 grid gap-4">{c.body.map((p) => <p key={p}>{p}</p>)}</div></div>
      <aside data-pos="aside" className="self-end bg-linen p-7 md:p-9 lg:col-span-4 lg:col-start-9"><h2 className="d3 mb-6">{t.wa.title}</h2><WhatsAppForm l={l} t={waText(l)} /></aside></header>
    <section className="wrap pb-24"><h2 className="d2">{t.trades.title}</h2><div className="rows mt-10">{SERVICES.map((s) => { const own = cityService(l, city, s); return <Link key={s} href={own ? `/${l}/${city}/${serviceSlug(s, l)}` : `/${l}/services/${serviceSlug(s, l)}`} className="group grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[1fr_1.500fr]"><h3 className="d3 transition-[padding] duration-500 group-hover:ps-3">{SEARCH_NAME[s][l]} {t.service.inCity} {CITY_NAME[city][l]}</h3><p>{own?.lead ?? SERVICE_CONTENT[s][l].signature}</p></Link>; })}</div>
      <h2 className="d3 mt-20">{t.cities.areas}</h2><p className="lead mt-4 max-w-[46rem]">{c.areas}</p></section>
    <Faq title={LOCAL[l].faq(city)} items={faq} />
    <Reads l={l} city={city} />
    <section className="wrap pb-20"><h2 className="d3">{LOCAL[l].allCities}</h2><ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3">{CITIES.filter((x) => x !== city).map((x) => <li key={x}><Link className="link" href={`/${l}/${x}`}>{CITY_META[x][l].title}</Link></li>)}</ul></section>
    <Closing l={l} city={city} /></>;
}
