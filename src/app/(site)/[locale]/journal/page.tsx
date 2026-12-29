import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { articles } from "@/lib/public-data";
import { meta } from "@/lib/seo";
import { PageHead } from "@/components/site/parts";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l].journal; return meta(l, { [l]: `/${l}/journal` }, { fr: "Conseils pour la maison : le Journal", ar: "المجلة: نصائح لتنظيم البيت", en: "Advice for your home: the Journal" }[l], t.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, t = UI[l].journal, list = await articles(l);
  if (!list.length) notFound();
  return <><PageHead title={t.title} lead={t.lead} /><div className="wrap rows pb-28">{list.map((a) => <Link key={a.slug} href={`/${l}/journal/${a.slug}`} className="group grid gap-x-12 gap-y-3 py-9 lg:grid-cols-[14rem_1fr]"><p className="text-mute">{a.category}<br />{a.minutes} {t.read}</p><div><h2 className="d2 max-w-[22ch] underline decoration-transparent decoration-1 underline-offset-[.2em] transition-colors duration-500 group-hover:decoration-brass">{a.title}</h2><p className="lead measure mt-3">{a.excerpt}</p></div></Link>)}</div></>;
}
