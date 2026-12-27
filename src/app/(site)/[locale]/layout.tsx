import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../../globals.css";
import { preload } from "react-dom";
import { ARABIC_FONT, fontVars } from "../../fonts";
import { SITE_URL } from "@/config";
import { UI } from "@/content/ui";
import { waText } from "@/content/texts";
import { LOCALES, isLocale, type L10n } from "@/lib/domain";
import { articlePaths, articles, journalPaths } from "@/lib/public-data";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/parts";
import { WhatsAppDock } from "@/components/site/WhatsApp";
import { Track } from "@/components/site/Track";

export const revalidate = 600;
/* dynamicParams se règle page par page : un article publié depuis Operations doit s'ouvrir sans nouvelle mise en ligne. */
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: { default: "Darfiamane", template: "%s | Darfiamane" }, icons: { icon: "/icon.svg", apple: "/apple-icon.png" }, ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}) };
export const viewport: Viewport = { themeColor: "#f8f5ee" };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  if (!isLocale(l)) notFound();
  if (l === "ar") preload(ARABIC_FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  const arts = await articles(l), journal = arts.length > 0;
  /* Seules pages qui n'existent pas partout : un article mène à sa traduction, sinon au Journal de l'autre langue. */
  const all = await journalPaths(), langs: Record<string, Partial<L10n>> = { [`/${l}/journal`]: all };
  for (const a of arts) langs[`/${l}/journal/${a.slug}`] = { ...all, ...(await articlePaths(l, a)) };
  return <html lang={l} dir={l === "ar" ? "rtl" : "ltr"} className={fontVars}><body>
    <a href="#contenu" className="fixed start-4 top-3 z-50 -translate-y-20 bg-forest px-5 py-3 font-semibold text-ivory focus:translate-y-0">{UI[l].nav.skip}</a>
    <Header l={l} t={UI[l].nav} langs={langs} journal={journal} />
    <main id="contenu">{children}</main>
    <Footer l={l} journal={journal} />
    <WhatsAppDock l={l} t={waText(l)} />
    <Track />
  </body></html>;
}
