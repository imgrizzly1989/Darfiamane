import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { fixedGraph, pageMeta } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { Ld, PageHead } from "@/components/site/parts";
import { PRIVACY, privacyItems } from "@/content/privacy";
import { analyticsSrc } from "@/lib/track";
export async function generateMetadata({ params }: P): Promise<Metadata> { return pageMeta((await params).locale, "/confidentialite"); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, p = PRIVACY[l];
  return <><Ld json={fixedGraph(l, "/confidentialite")} /><PageHead title={UI[l].footer.privacy} lead={p.lead} /><div className="wrap rows pb-28">{privacyItems(l, !!analyticsSrc()).map(([a, b]) => <section key={a} className="grid gap-x-12 gap-y-2 py-7 lg:grid-cols-[20rem_1fr]"><h2 className="d3">{a}</h2><p className="max-w-[42rem]">{b}</p></section>)}</div></>;
}
