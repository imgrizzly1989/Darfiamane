import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { PHONE_DISPLAY, company } from "@/config";
import { Ld, PageHead } from "@/components/site/parts";
const L = { fr: { n: "Éditeur", a: "Siège", rc: "Registre du commerce", ice: "ICE", au: "Autorisation d’agence de recrutement", c: "CNDP", e: "E-mail", p: "Directeur de la publication", h: "Hébergement", tel: "Téléphone", ph: "Photographies", pht: "Les photographies de ce site sont des images d’illustration réalisées par ordinateur. Elles ne représentent ni nos collaborateurs, ni nos clients, ni leurs résidences.", d: "Informations sur l’éditeur du site Darfiamane." }, ar: { n: "الناشر", a: "المقر", rc: "السجل التجاري", ice: "ICE", au: "ترخيص وكالة التوظيف", c: "CNDP", e: "البريد الإلكتروني", p: "مدير النشر", h: "الاستضافة", tel: "الهاتف", ph: "الصور", pht: "صور هذا الموقع توضيحية أُنجزت بالحاسوب. لا تمثل العاملين معنا ولا زبناءنا ولا إقاماتهم.", d: "معلومات عن ناشر موقع دارفيامان." }, en: { n: "Publisher", a: "Registered office", rc: "Trade register", ice: "ICE", au: "Recruitment agency authorisation", c: "CNDP", e: "Email", p: "Publication director", h: "Hosting", tel: "Phone", ph: "Photography", pht: "The photographs on this site are computer-generated illustrations. They do not show our staff, our clients or their homes.", d: "Information about the publisher of the Darfiamane website." } } as const;
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/mentions-legales"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, k = L[l];
  const rows: [string, string | null][] = [[k.n, company.legalName ?? "Darfiamane"], [k.a, company.address], [k.rc, company.rc], [k.ice, company.ice], [k.au, company.authorisation], [k.c, company.cndp], [k.p, company.publisher], [k.tel, PHONE_DISPLAY], [k.e, company.email], [k.h, company.host], [k.ph, k.pht]];
  return <><Ld json={fixedGraph(l, "/mentions-legales")} /><PageHead title={UI[l].footer.legal} /><dl className="wrap rows pb-28">{rows.filter(([, v]) => v).map(([a, b]) => <div key={a} className="grid gap-x-12 py-5 md:grid-cols-[16rem_1fr]"><dt className="font-semibold">{a}</dt><dd className="measure"><bdi>{b}</bdi></dd></div>)}</dl></>;
}
