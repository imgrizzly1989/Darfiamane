import Link from "next/link";
import type { Metadata } from "next";
import { CITIES, CITY_NAME, SEARCH_NAME, SERVICES, serviceSlug, type City, type Locale } from "@/lib/domain";
import { CITY_CONTENT, cityService } from "@/content/cities";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { cityHubFaq } from "@/content/city-faq";
import { abs, crumbsLd, faqLd, graph, meta, orgLd, same } from "@/lib/seo";
import { SITE_URL } from "@/config";
import { Closing, Crumbs, Faq, Ld } from "@/components/site/parts";
import { WhatsAppForm } from "@/components/site/WhatsApp";
type P = { params: Promise<{ locale: Locale; city: City }> };
export const dynamicParams = false;
export const generateStaticParams = () => CITIES.map((city) => ({ city }));
const TITLE = { fr: "Agence de personnel de maison à ", ar: "وكالة عاملات منزليات في ", en: "Household staff agency in " };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l, city } = await params, c = CITY_CONTENT[city][l]; return meta(l, same(`/${city}`), TITLE[l] + CITY_NAME[city][l], c.metaDesc); }
export default async function Page({ params }: P) {
  const { locale: l, city } = await params, c = CITY_CONTENT[city][l], t = UI[l], faq = l === "fr" ? cityHubFaq(city) : [], path = `/${l}/${city}`;
  return <>
    <Ld json={graph(orgLd(), { "@type": "Service", name: TITLE[l] + CITY_NAME[city][l], serviceType: TITLE[l] + CITY_NAME[city][l], description: c.metaDesc, url: abs(path), provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "City", name: CITY_NAME[city].fr } }, crumbsLd([["Darfiamane", `/${l}`], [CITY_NAME[city][l], path]]), ...(faq.length ? [faqLd(faq)] : []))} />
    <header className="wrap grid gap-12 pt-32 pb-20 md:pt-36 lg:grid-cols-12"><div className="lg:col-span-7"><Crumbs l={l} items={[["Darfiamane", `/${l}`], [CITY_NAME[city][l], null]]} /><h1 className="d1 mt-12">{c.h1}</h1><p className="mt-8 max-w-[24ch] font-serif text-[clamp(1.500rem,2.200vw,2rem)] leading-snug text-forest">{c.lead}</p><div className="lead measure mt-8 grid gap-4">{c.body.map((p) => <p key={p}>{p}</p>)}</div></div>
      <aside className="self-end bg-linen p-7 md:p-9 lg:col-span-4 lg:col-start-9"><h2 className="d3 mb-6">{t.wa.title}</h2><WhatsAppForm l={l} /></aside></header>
    <section className="wrap pb-24"><h2 className="d2">{t.trades.title}</h2><div className="rows mt-10">{SERVICES.map((s) => { const own = cityService(l, city, s); return <Link key={s} href={own ? `/${l}/${city}/${serviceSlug(s, l)}` : `/${l}/services/${serviceSlug(s, l)}`} className="group grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[1fr_1.500fr]"><h3 className="d3 transition-[padding] duration-500 group-hover:ps-3">{SEARCH_NAME[s][l]} {t.service.inCity} {CITY_NAME[city][l]}</h3><p>{own?.lead ?? SERVICE_CONTENT[s][l].signature}</p></Link>; })}</div>
      <h2 className="d3 mt-20">{t.cities.areas}</h2><p className="lead mt-4 max-w-[46rem]">{c.areas}</p></section>
    {faq.length > 0 && <div className="border-t border-sand"><Faq title={t.service.faq} items={faq} /></div>}
    <Closing l={l} city={city} /></>;
}
