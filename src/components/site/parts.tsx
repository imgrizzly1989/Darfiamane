import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CITIES, CITY_NAME, SEARCH_NAME, SERVICES, SERVICE_NAME, serviceSlug, type City, type Locale, type Service } from "@/lib/domain";
import { cityService } from "@/content/cities";
import { UI } from "@/content/ui";
import { LOCAL } from "@/content/local";
import { MAP_PATH, MAP_POINTS } from "@/content/map";
import { INSTAGRAM, WHATSAPP, PHONE_DISPLAY, company, features } from "@/config";
import { articles } from "@/lib/public-data";
import { Mark } from "./Logo";
import { waLink, waMessage } from "@/lib/wa";
import nounou from "@/images/nounou.jpg"; import menage from "@/images/menage.jpg"; import chauffeur from "@/images/chauffeur.jpg";
import cuisine from "@/images/cuisine.jpg"; import jardin from "@/images/jardin.jpg"; import linge from "@/images/linge.jpg";

export const SERVICE_IMG: Record<Service, StaticImageData> = { nounou, menage, chauffeur, cuisine, jardin, gouvernante: linge };

export const Ld = ({ json }: { json: string }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;

export function Photo({ src, alt, className = "", sizes, priority, drift }: { src: StaticImageData; alt: string; className?: string; sizes: string; priority?: boolean; drift?: boolean }) {
  return <div className={`relative overflow-hidden bg-sand ${className}`}><Image src={src} alt={alt} fill sizes={sizes} quality={72} preload={priority} placeholder="blur" className={`object-cover ${drift ? "drift" : ""}`} /></div>;
}

/** Une expression de marque en anglais, au-dessus d'un titre dans la langue de la page. */
export const Brandline = ({ children, className = "text-forest" }: { children: ReactNode; className?: string }) => <p lang="en" dir="ltr" className={`text-[.95rem] font-semibold tracking-[.02em] ${className}`} style={{ textAlign: "start" }}>{children}</p>;

export function PageHead({ title, brand, lead, children }: { title: string; brand?: string; lead?: string; children?: ReactNode }) {
  return <header data-pos="accroche" className="wrap pt-40 pb-16 md:pt-52 md:pb-24">{brand && <Brandline className="mb-5 text-forest">{brand}</Brandline>}<h1 className="d1 max-w-[17ch]">{title}</h1>{lead && <p className="lead measure mt-8">{lead}</p>}{children}</header>;
}

export function Crumbs({ l, items: own }: { l: Locale; items: [string, string | null][] }) {
  const items: [string, string | null][] = [[LOCAL[l].home, `/${l}`], ...own];
  return <nav aria-label={LOCAL[l].crumbs} className="text-[.92rem]"><ol className="flex flex-wrap gap-x-2">{items.map(([n, h], i) => <li key={i} className="flex gap-2">{h ? <Link href={h} className="underline decoration-brass underline-offset-4 hover:decoration-2">{n}</Link> : <span aria-current="page" className="text-mute">{n}</span>}{i < items.length - 1 && <span aria-hidden="true" className="text-mute">/</span>}</li>)}</ol></nav>;
}

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return <section className="wrap band grid gap-10 lg:grid-cols-12"><h2 className="d2 lg:col-span-4">{title}</h2>
    <div className="rows lg:col-span-7 lg:col-start-6">{items.map((f) => <details key={f.q} className="qa"><summary>{f.q}</summary><div>{f.a}</div></details>)}</div></section>;
}

/** Cinq portes, de fermée à grande ouverte : la recherche avance, la maison s'ouvre. */
export function Method({ l, title }: { l: Locale; title: string }) {
  const steps = UI[l].method.steps;
  return <section className="bg-linen"><div className="wrap band"><h2 className="d2 max-w-[16ch]">{title}</h2>
    <ol className="mt-14 grid gap-x-8 gap-y-12 md:mt-20 lg:grid-cols-5">{steps.map(([t, d], i) => <li key={t} className="grid grid-cols-[4.5rem_1fr] gap-x-6 lg:block">
      <svg viewBox="0 0 72 96" className="h-24 w-18 rtl:-scale-x-100" aria-hidden="true"><path d="M3 95V36a33 33 0 0 1 66 0v59" fill={i === 4 ? "var(--color-brass)" : "var(--color-sand)"} />{i < 4 && <path d={leaf(i)} fill="var(--color-forest)" />}<path d="M3 95V36a33 33 0 0 1 66 0v59M0 95h72" fill="none" stroke="var(--color-forest)" strokeWidth="1.500" /></svg>
      <div className="lg:mt-7"><h3 className="d3 !text-[1.55rem]"><span className="tabular-nums">{i + 1}.</span> {t}</h3><p className="mt-2.5 text-[1rem] leading-relaxed">{d}</p></div></li>)}</ol></div></section>;
}
function leaf(i: number) {
  const w = [66, 50, 34, 18][i], x = 3 + w; // bord libre du battant
  if (i === 0) return "M3 95V36a33 33 0 0 1 66 0v59z";
  const dx = x - 36, y = 36 - Math.sqrt(Math.max(0, 33 * 33 - dx * dx));
  return `M3 95V36A33 33 0 0 1 ${x} ${y.toFixed(1)}V95z`;
}

export function Cities({ l }: { l: Locale }) {
  const t = UI[l].cities;
  const off: Record<City, [number, number, "start" | "end"]> = { tanger: [-14, 2, "end"], rabat: [-14, 2, "end"], casablanca: [-14, 10, "end"], marrakech: [16, 6, "start"] };
  return <section id="villes" className="cities wrap band grid scroll-mt-16 items-center gap-14 lg:grid-cols-12">
    <div className="lg:order-2 lg:col-span-6 lg:col-start-7"><h2 className="d2 max-w-[14ch]">{t.title}</h2><p className="lead measure mt-5">{t.text}</p>
      <ul className="rows mt-10">{CITIES.map((c) => <li key={c}><Link href={`/${l}/${c}`} data-city={c} className="block py-4 font-serif text-[clamp(2.2rem,4.200vw,3.750rem)] leading-tight text-forest transition-[padding] duration-500 hover:ps-5 focus-visible:ps-5">{CITY_NAME[c][l]}</Link></li>)}</ul></div>
    <svg viewBox="0 0 600 700" role="img" aria-label={t.map} className="mx-auto w-full max-w-[30rem] lg:order-1 lg:col-span-5"><path d={MAP_PATH} fill="var(--color-linen)" stroke="var(--color-sand)" strokeWidth="1.500" />
      {CITIES.map((c) => { const [x, y] = MAP_POINTS[c], [dx, dy, a] = off[c]; return <g key={c}><circle className={`halo halo-${c}`} cx={x} cy={y} r="17" /><circle className="pt" cx={x} cy={y} r="5.500" /><text x={x + dx} y={y + dy} textAnchor={a} direction="ltr" fontSize="18" fontWeight="600" fill="var(--color-forest)">{CITY_NAME[c][l]}</text></g>; })}</svg>
  </section>;
}

export function Closing({ l, city, service }: { l: Locale; city?: City; service?: Service }) {
  const t = UI[l].closing;
  const q = new URLSearchParams({ ...(service ? { service } : {}), ...(city ? { ville: city } : {}) }).toString();
  return <section data-pos="conclusion" className="bg-linen"><div className="wrap band grid gap-8 lg:grid-cols-12"><h2 className="d2 lg:col-span-7">{t.title}</h2><div className="lg:col-span-4 lg:col-start-9"><p className="lead">{t.text}</p><div className="mt-8 flex flex-wrap gap-4"><Link className="btn" href={`/${l}/recherche${q ? `?${q}` : ""}`}>{t.cta}</Link><a className="btn btn-line" href={waLink(waMessage(l, city, service))} target="_blank" rel="noopener">{t.cta2}</a></div></div></div></section>;
}

const FREQ: [City, Service][] = [["casablanca", "menage"], ["casablanca", "nounou"], ["rabat", "menage"], ["rabat", "nounou"], ["marrakech", "menage"], ["marrakech", "nounou"], ["marrakech", "jardin"], ["marrakech", "cuisine"], ["tanger", "menage"], ["casablanca", "chauffeur"], ["casablanca", "jardin"], ["tanger", "nounou"]];
const FREQ_T = { fr: "Accès directs par ville", ar: "روابط مباشرة حسب المدينة", en: "Go straight to your city" };
/** Mène directement aux pages métier + ville : les visiteurs et Google y arrivent en un clic depuis l'accueil. */
export function Frequent({ l }: { l: Locale }) {
  return <section className="wrap pb-24"><h2 className="d3">{FREQ_T[l]}</h2><ul className="mt-6 grid justify-items-start gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">{FREQ.filter(([c, s]) => cityService(l, c, s)).map(([c, s]) => <li key={c + s}><Link className="link" href={`/${l}/${c}/${serviceSlug(s, l)}`}>{SEARCH_NAME[s][l]} {UI[l].service.inCity} {CITY_NAME[c][l]}</Link></li>)}</ul></section>;
}

/** Articles liés : d'abord ceux de la même ville, jamais ceux d'une autre ville. */
export async function Reads({ l, service, city, max = 5 }: { l: Locale; service?: Service; city?: City; max?: number }) {
  const list = (await articles(l)).filter((a) => (!service || a.service === service) && (!city || !a.city || a.city === city)).sort((a, b) => Number(!!city && b.city === city) - Number(!!city && a.city === city)).slice(0, max);
  return list.length ? <section className="wrap pb-20"><h2 className="d3">{LOCAL[l].reads}</h2><ul className="mt-5 grid justify-items-start gap-2">{list.map((a) => <li key={a.slug}><Link className="link" href={`/${l}/journal/${a.slug}`}>{a.title}</Link></li>)}</ul></section> : null;
}

export function Footer({ l, journal }: { l: Locale; journal: boolean }) {
  const t = UI[l];
  const col = (title: string, items: [string, string][]) => <div><h2 className="!font-sans !text-[1rem] !font-semibold !tracking-normal !text-sand">{title}</h2><ul className="mt-4 grid gap-1">{items.map(([n, h]) => <li key={h}>{h.startsWith("http") ? <a href={h} target="_blank" rel="noopener" className="inline-block py-1 underline-offset-4 hover:underline">{n}</a> : <Link href={h} className="inline-block py-1 underline-offset-4 hover:underline">{n}</Link>}</li>)}</ul></div>;
  return <footer data-pos="pied" className="on-dark bg-forest pb-24 text-ivory md:pb-16"><div className="wrap pt-20 pb-10">
    <div className="grid gap-14 lg:grid-cols-12"><div className="lg:col-span-5"><Mark className="h-14" /><p className="mt-7 max-w-[14ch] font-serif text-[clamp(2rem,3vw,2.900rem)] leading-[1.1] rtl:leading-normal">{t.footer.sign}</p>{l !== "ar" && <p lang="ar" dir="rtl" className="mt-4 text-start text-xl text-sand ltr:text-left" style={{ fontFamily: "var(--f-arabic)", textAlign: "left" }}>دار في أمان</p>}</div>
      <nav aria-label={t.footer.explore} className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
        {col(t.nav.services, SERVICES.map((s) => [SERVICE_NAME[s][l], `/${l}/services/${serviceSlug(s, l)}`]))}
        {col(t.nav.cities, CITIES.map((c) => [CITY_NAME[c][l], `/${l}/${c}`]))}
        {col(t.footer.explore, [[t.nav.brand, `/${l}/a-propos`], [t.nav.signature, `/${l}/signature`], [t.nav.privilege, `/${l}/privilege`], [t.nav.standard, `/${l}/standard`], ...(journal ? [[t.nav.journal, `/${l}/journal`] as [string, string]] : [])])}
        {col(t.footer.help, [[t.nav.contact, `/${l}/contact`], [t.nav.careers, `/${l}/carrieres`], [t.nav.partners, `/${l}/partenaires`], ...(features.espaces ? [[t.nav.space, "/connexion"] as [string, string]] : []), ["WhatsApp", waLink(waMessage(l))], ["Instagram", INSTAGRAM]])}
      </nav></div>
    <div className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-ivory/20 pt-7 text-[.92rem] text-sand"><p>{company.legalName ?? "Darfiamane"} {new Date().getFullYear()}. <a href={`tel:+${WHATSAPP}`} dir="ltr" className="underline-offset-4 hover:underline">{PHONE_DISPLAY}</a></p><p>{t.footer.photos}</p><p className="flex gap-6"><Link href={`/${l}/mentions-legales`} className="underline-offset-4 hover:underline">{t.footer.legal}</Link><Link href={`/${l}/confidentialite`} className="underline-offset-4 hover:underline">{t.footer.privacy}</Link></p></div>
  </div></footer>;
}
