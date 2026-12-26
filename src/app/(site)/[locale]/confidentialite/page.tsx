import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { PageHead } from "@/components/site/parts";
import { PRIVACY } from "@/content/privacy";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/confidentialite"), t.footer.privacy, PRIVACY[l].lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, p = PRIVACY[l];
  return <><PageHead title={UI[l].footer.privacy} lead={p.lead} /><div className="wrap rows pb-28">{p.items.map(([a, b]) => <section key={a} className="grid gap-x-12 gap-y-2 py-7 lg:grid-cols-[20rem_1fr]"><h2 className="d3">{a}</h2><p className="max-w-[42rem]">{b}</p></section>)}</div></>;
}
