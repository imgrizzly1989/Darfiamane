import type { Metadata } from "next";
import type { Locale } from "@/lib/domain";
import { UI } from "@/content/ui";
import { meta, same } from "@/lib/seo";
export const dynamicParams = false;
type P = { params: Promise<{ locale: Locale }> };
import { MatchForm } from "@/components/forms/MatchForm";
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale: l } = await params, t = UI[l]; return meta(l, same("/privilege/consultation"), { fr: "Consultation privée pour votre résidence", ar: "استشارة خاصة لإقامتكم", en: "Private consultation for your residence" }[l], t.privPage.consultText); }
export default async function Page({ params }: P) {
  const { locale: l } = await params, c = UI[l].consult;
  return <div className="wrap grid gap-12 pt-36 pb-28 md:pt-44 lg:grid-cols-12"><header className="lg:col-span-5"><h1 className="d2" dir="ltr" style={{ textAlign: "start" }}>{c.h1}</h1><p className="lead measure mt-6">{c.lead}</p></header><div className="lg:col-span-6 lg:col-start-7"><MatchForm l={l} consult /></div></div>;
}
