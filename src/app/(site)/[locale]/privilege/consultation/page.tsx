import { matchText } from "@/content/texts";
import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { PAGE_META } from "@/content/meta";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Brandline, Ld } from "@/components/site/parts";
import { MatchForm } from "@/components/forms/MatchForm";
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/privilege/consultation"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, c = UI[l].consult, m = PAGE_META["/privilege/consultation"][l];
  return <><Ld json={fixedGraph(l, "/privilege/consultation")} /><div className="wrap grid gap-12 pt-36 pb-28 md:pt-44 lg:grid-cols-12"><header className="lg:col-span-5"><Brandline className="mb-4 text-forest">{c.h1}</Brandline><h1 className="d2">{m.h1}</h1><p className="lead measure mt-6">{c.lead}</p></header><div className="lg:col-span-6 lg:col-start-7"><MatchForm l={l} t={matchText(l)} consult /></div></div></>;
}
