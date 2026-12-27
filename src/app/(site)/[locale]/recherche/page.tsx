import { PAGE_META } from "@/content/meta";
import { matchText } from "@/content/texts";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Brandline, Ld } from "@/components/site/parts";
import { MatchForm } from "@/components/forms/MatchForm";
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/recherche"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, m = UI[l].match;
  return <><Ld json={fixedGraph(l, "/recherche")} /><div className="wrap grid gap-12 pt-36 pb-28 md:pt-44 lg:grid-cols-12"><header className="lg:col-span-4"><Brandline className="mb-4 text-forest">{m.title}</Brandline><h1 className="d2">{PAGE_META["/recherche"][l].h1}</h1><p className="lead mt-6">{m.lead}</p></header><div className="lg:col-span-7 lg:col-start-6"><MatchForm l={l} t={matchText(l)} /></div></div></>;
}
