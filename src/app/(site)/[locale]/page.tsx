import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AVAILABILITY, CITIES, CITY_NAME, SERVICES, SERVICE_NAME, serviceSlug, type Locale } from "@/lib/domain";
import { SERVICE_CONTENT } from "@/content/services";
import { UI } from "@/content/ui";
import { testimonials } from "@/lib/public-data";
import { faqLd, graph, meta, orgLd, same } from "@/lib/seo";
import { SITE_URL } from "@/config";
import { Cities, Faq, Frequent, Ld, Method, Photo, SERVICE_IMG } from "@/components/site/parts";
import { waLink, waMessage } from "@/lib/wa";
import cour from "@/images/cour.jpg"; import courM from "@/images/cour-mobile.jpg"; import seuil from "@/images/seuil.jpg"; import linge from "@/images/linge.jpg"; import salon from "@/images/salon.jpg";

export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
const HEAD = {
  fr: ["Agence de personnel de maison au Maroc | Darfiamane", "Nounou, femme de ménage, chauffeur, cuisinière ou jardinier à Casablanca, Rabat, Marrakech et Tanger. Une recherche personnalisée, puis votre décision."],
  ar: ["وكالة عاملات منزليات ومربيات بالمغرب | دارفيامان", "مربية أطفال، عاملة منزلية، سائق خاص، طباخة أو بستاني في الدار البيضاء والرباط ومراكش وطنجة. بحث شخصي ولقاء ثم قراركم."],
  en: ["Household staff agency in Morocco | Darfiamane", "Nannies, housekeepers, chauffeurs, cooks and gardeners in Casablanca, Rabat, Marrakech and Tangier. A personal search, a meeting, your decision."],
} as const;
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params; return meta(l, same(""), HEAD[l][0], HEAD[l][1], { absolute: true }); }

export default async function Home({ params }: P) {
  const { locale: l } = await params;
  const t = UI[l], said = await testimonials(), faq = t.faq.items.map(([q, a]) => ({ q, a }));
  const wide = getImageProps({ src: cour, alt: "", fill: true, sizes: "100vw", quality: 80 }).props;
  return <>
    {/* Sur téléphone, cette photo est masquée : on ne la précharge que sur grand écran. */}
    <link rel="preload" as="image" imageSrcSet={wide.srcSet} imageSizes="100vw" media="(min-width: 64rem)" />
    <Ld json={graph(orgLd(), { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Darfiamane", inLanguage: ["fr", "ar", "en"], publisher: { "@id": `${SITE_URL}/#organization` } }, faqLd(faq))} />

    <section className="relative lg:min-h-[min(100svh,64rem)]">
      <div className="threshold absolute inset-0 hidden lg:block rtl:-scale-x-100"><Image src={cour} alt={t.hero.alt} fill sizes="100vw" quality={80} className="object-cover object-[86%_50%] xl:object-[78%_50%]" /></div>
      <div className="wrap relative flex flex-col justify-end pt-32 pb-10 lg:min-h-[min(100svh,64rem)] lg:pt-36 lg:pb-20">
        <p className="text-[.85rem] font-semibold tracking-[.08em] text-forest rtl:tracking-normal">{t.hero.eyebrow}</p>
        <h1 className="d1 mt-5 lg:max-w-[10.500em] lg:max-xl:max-w-[48%] lg:max-xl:text-[clamp(2.500rem,5.200vw,4rem)]">{t.hero.title.map((x) => <span key={x} className="block">{x}</span>)}</h1>
        <p className="lead mt-7 max-w-[33rem] text-ink lg:max-xl:max-w-[42%]">{t.hero.text}</p>
        <div className="mt-9 flex flex-wrap gap-4"><Link href={`/${l}/recherche`} className="btn">{t.nav.find}</Link><Link href={`/${l}/a-propos`} className="btn btn-line">{t.hero.cta2}</Link></div>
        <p className="mt-10 font-semibold text-forest">{(["casablanca", "rabat", "marrakech", "tanger"] as const).map((c) => CITY_NAME[c][l]).join(" — ")}</p>
      </div>
      <div className="arch relative mx-5 aspect-[4/5] md:mx-auto md:max-w-[34rem] lg:hidden"><Image src={courM} alt={t.hero.alt} fill sizes="(min-width:48rem) 34rem, 100vw" quality={72} className="object-cover" /></div>
    </section>

    <section className="on-dark bg-forest text-ivory"><form action={`/${l}/recherche`} className="wrap py-12 md:py-14">
      <h2 className="d3 !text-ivory">{t.quick.title}</h2>
      <div className="mt-7 grid items-end gap-5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
        <label><span className="lbl !text-ivory">{t.quick.service}</span><select name="service" className="field" defaultValue=""><option value="">{t.quick.any}</option>{SERVICES.map((s) => <option key={s} value={s}>{SERVICE_NAME[s][l]}</option>)}</select></label>
        <label><span className="lbl !text-ivory">{t.quick.city}</span><select name="ville" className="field" defaultValue=""><option value="">{t.quick.any}</option>{CITIES.map((c) => <option key={c} value={c}>{CITY_NAME[c][l]}</option>)}</select></label>
        <label><span className="lbl !text-ivory">{t.quick.availability}</span><select name="dispo" className="field" defaultValue=""><option value="">{t.quick.any}</option>{Object.entries(AVAILABILITY).map(([k, v]) => <option key={k} value={k}>{v[l]}</option>)}</select></label>
        <label><span className="lbl !text-ivory">{t.quick.date}</span><input type="date" name="date" className="field" /></label>
        <button className="btn btn-ivory sm:col-span-2 lg:col-span-1">{t.quick.go}</button>
      </div></form></section>

    <section className="wrap band grid items-center gap-12 lg:grid-cols-12">
      <Photo src={seuil} alt={t.manifesto.alt} sizes="(min-width:64rem) 40vw, 100vw" className="unveil aspect-[4/5] lg:col-span-5" />
      <div className="lg:col-span-6 lg:col-start-7"><h2 className="d2">{t.manifesto.title}</h2><p className="lead measure mt-8">{t.manifesto.text}</p></div>
    </section>

    <section className="wrap pb-[clamp(5rem,11vw,10rem)]"><h2 className="d2">{t.trades.title}</h2>
      <div className="mt-14 grid items-start gap-14 lg:grid-cols-12 lg:gap-x-8">{([["nounou", "cuisine", "gouvernante"], ["menage", "chauffeur", "jardin"]] as const).map((column, n) => <div key={n} className={`grid gap-14 lg:gap-24 ${n ? "lg:col-span-4 lg:col-start-9 lg:mt-36" : "lg:col-span-6"}`}>{column.filter((s) => SERVICES.includes(s)).map((s) => <Link key={s} href={`/${l}/services/${serviceSlug(s, l)}`} className="group block">
        <Photo src={SERVICE_IMG[s]} alt={SERVICE_CONTENT[s][l].alt} sizes={n ? "(min-width:64rem) 33vw, 100vw" : "(min-width:64rem) 50vw, 100vw"} className="unveil aspect-[4/5] [&_img]:transition-transform [&_img]:duration-[1.2s] group-hover:[&_img]:scale-[1.025]" />
        <h3 className="d3 mt-6 underline decoration-transparent decoration-1 underline-offset-[.25em] transition-colors duration-500 group-hover:decoration-brass">{SERVICE_NAME[s][l]}</h3><p className="mt-1.5 text-mute">{SERVICE_CONTENT[s][l].tagline}</p></Link>)}</div>)}</div></section>

    <section className="bg-linen"><div className="wrap band grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><div className="lg:sticky lg:top-32"><h2 className="d2">{t.commitments.title}</h2><Link href={`/${l}/standard`} className="link mt-8 inline-block py-1">{t.commitments.link}</Link></div></div>
      <dl className="rows lg:col-span-7 lg:col-start-6">{t.commitments.items.map(([a, b]) => <div key={a} className="grid gap-x-8 gap-y-1.5 py-6 md:grid-cols-[15rem_1fr]"><dt className="font-serif text-[1.45rem] leading-tight font-semibold text-forest">{a}</dt><dd>{b}</dd></div>)}</dl></div></section>

    <section className="on-dark relative overflow-hidden bg-forest text-ivory"><div className="grid lg:min-h-[46rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-20 lg:ps-[max(3.500rem,calc((100vw-84rem)/2))] lg:pe-16"><p className="text-[.85rem] font-semibold tracking-[.08em] text-sand" dir="ltr" style={{ textAlign: "start" }}>{t.privilege.eyebrow}</p><h2 className="d1 mt-6 !text-ivory">{t.privilege.title}</h2><p className="lead mt-7 max-w-[30rem]">{t.privilege.text}</p><p className="mt-10"><Link href={`/${l}/privilege`} className="btn btn-ivory">{t.privilege.cta}</Link></p></div>
      <Photo src={linge} alt={t.privilege.alt} sizes="(min-width:64rem) 50vw, 100vw" className="min-h-[24rem]" drift /></div></section>

    <Cities l={l} />
    <Frequent l={l} />
    <Method l={l} title={t.method.title} />

    <section className="wrap band"><h2 className="d1 max-w-[15ch]">{t.talents.title}</h2><div className="mt-12 grid gap-8 lg:grid-cols-12"><p className="lead lg:col-span-5 lg:col-start-6">{t.talents.text}</p><div className="lg:col-span-5 lg:col-start-6"><p className="border-s-2 border-brass ps-5 font-semibold">{t.talents.note}</p><Link href={`/${l}/carrieres`} className="link mt-8 inline-block py-1">{t.talents.cta}</Link></div></div></section>

    {said.length > 0 && <section className="bg-linen"><div className="wrap band"><h2 className="d2">{t.testimonials.title}</h2><div className="mt-12 grid gap-12 md:grid-cols-2">{said.map((x) => <figure key={x.id}><blockquote className="font-serif text-[1.700rem] leading-snug text-forest">{x.comment}</blockquote>{x.display_name && <figcaption className="mt-4 font-semibold">{x.display_name}</figcaption>}</figure>)}</div></div></section>}

    <div className="border-t border-sand"><Faq title={t.faq.title} items={faq} /></div>

    <section className="relative"><div className="wrap relative z-10 py-16 md:absolute md:inset-x-0 md:top-0 md:pt-24"><div className="max-w-[29rem]"><h2 className="d2">{t.closing.title}</h2><p className="lead mt-6">{t.closing.text}</p><div className="mt-9 flex flex-wrap gap-4"><Link href={`/${l}/recherche`} className="btn">{t.closing.cta}</Link><a href={waLink(waMessage(l))} target="_blank" rel="noopener" className="btn btn-line">{t.closing.cta2}</a></div></div></div>
      <Photo src={salon} alt={t.closing.alt} sizes="100vw" className="aspect-[4/3] md:aspect-auto md:h-[min(58vw,62rem)] md:min-h-[44rem] rtl:md:-scale-x-100" /></section>
  </>;
}
