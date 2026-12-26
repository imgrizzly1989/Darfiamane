import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { MatchForm } from "@/components/forms/MatchForm";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/recherche"), t.nav.find, t.match.lead); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, m = UI[l].match;
  return <div className="wrap grid gap-12 pt-36 pb-28 md:pt-44 lg:grid-cols-12"><header className="lg:col-span-4"><h1 className="d2" dir="ltr" style={{ textAlign: "start" }}>{m.title}</h1><p className="lead mt-6">{m.lead}</p></header><div className="lg:col-span-7 lg:col-start-6"><MatchForm l={l} /></div></div>;
}
