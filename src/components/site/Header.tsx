"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/domain";
import type { UI } from "@/content/ui";
import { features } from "@/config";
import { Logo } from "./Logo";

export function Header({ l, t, langs, journal }: { l: Locale; t: UI["nav"]; langs: Record<string, Partial<Record<Locale, string>>>; journal: boolean }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const dark = /\/privilege$/.test(path), home = /^\/(fr|ar|en)$/.test(path);
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { dlg.current?.close(); }, [path]);
  const items: [string, string][] = [[t.brand, "/a-propos"], [t.services, "/services"], [t.standard, "/standard"], [t.privilege, "/privilege"], [t.cities, "/#villes"], [t.careers, "/carrieres"]];
  // Un article renvoie vers sa traduction, ou vers le Journal de l'autre langue : jamais vers une page absente.
  const swap = (to: Locale) => langs[path] ? langs[path][to] ?? `/${to}` : translate(path.slice(3), l, to);
  const lang = (cls: string, short?: boolean) => <nav aria-label={t.lang} className={cls}>{(["fr", "ar", "en"] as const).map((x) => <Link key={x} href={swap(x)} hrefLang={x} data-lang={x} lang={short ? undefined : x} aria-label={short ? `${x.toUpperCase()}, ${NAMES[x]}` : undefined} aria-current={x === l ? "true" : undefined} className="px-1.5 py-2 text-[.92rem] font-semibold opacity-75 hover:opacity-100 aria-[current]:opacity-100 aria-[current]:underline underline-offset-[.4em] decoration-brass">{short ? x.toUpperCase() : NAMES[x]}</Link>)}</nav>;
  const tone = dark && !solid ? "text-ivory on-dark" : "text-forest";
  return <>
    <header data-pos="entete" className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 ${tone} ${solid ? "bg-ivory shadow-[0_1px_0_var(--color-sand)]" : home ? "lg:bg-gradient-to-b lg:from-ivory lg:from-25% lg:to-ivory/0" : ""}`}>
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link href={`/${l}`} aria-label="Darfiamane" className="shrink-0"><Logo /></Link>
        <nav aria-label={t.menu} className="hidden gap-6 xl:flex">{items.map(([n, h]) => <Link key={h} href={`/${l}${h}`} aria-current={path === `/${l}${h}` ? "page" : undefined} className="py-2 text-[.95rem] font-semibold underline-offset-[.5em] decoration-brass hover:underline aria-[current]:underline">{n}</Link>)}</nav>
        <div className="flex items-center gap-4">
          {lang("hidden xl:flex", true)}
          <Link href={`/${l}/contact`} className="hidden py-2 text-[.95rem] font-semibold underline-offset-[.5em] decoration-brass hover:underline xl:block">{t.contact}</Link>
          <Link href={`/${l}/recherche`} className={`btn !min-h-11 !px-5 !py-2 !text-[.95rem] max-md:!hidden ${dark && !solid ? "btn-ivory" : ""}`}>{t.find}</Link>
          <button type="button" onClick={() => dlg.current?.showModal()} className="min-h-11 px-1 font-semibold xl:hidden">{t.menu}</button>
        </div>
      </div>
    </header>
    <dialog ref={dlg} data-pos="menu" aria-label={t.menu} className="on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-forest text-ivory backdrop:bg-transparent">
      <div className="wrap flex min-h-dvh flex-col">
        <div className="flex h-[4.75rem] items-center justify-between"><Logo /><button type="button" onClick={() => dlg.current?.close()} className="min-h-11 px-1 font-semibold">{t.close}</button></div>
        <nav aria-label={t.menu} className="flex flex-col py-8">{items.map(([n, h]) => <Link key={h} href={`/${l}${h}`} onClick={() => dlg.current?.close()} className="py-1.5 font-serif text-[clamp(2.1rem,9vw,3.4rem)] leading-[1.15] hover:text-brass">{n}</Link>)}</nav>
        <div className="mt-auto grid gap-5 border-t border-ivory/25 py-7">
          <div className="flex flex-wrap gap-x-7 gap-y-2 font-semibold">
            {([[t.contact, `/${l}/contact`], [t.signature, `/${l}/signature`], ...(journal ? [[t.journal, `/${l}/journal`]] : []), [t.partners, `/${l}/partenaires`], ...(features.espaces ? [[t.space, "/connexion"]] : [])] as [string, string][]).map(([n, h]) => <Link key={h} href={h} className="py-1.5 hover:underline underline-offset-4">{n}</Link>)}
          </div>
          {lang("-mx-1.5 flex gap-3")}
        </div>
      </div>
    </dialog>
  </>;
}

const NAMES = { fr: "Français", ar: "العربية", en: "English" };
const SLUGS: Record<string, string> = { nounou: "nanny", "femme-de-menage": "housekeeper", "chauffeur-prive": "private-chauffeur", cuisiniere: "private-cook", jardinier: "gardener", gouvernante: "house-manager" };
function translate(rest: string, from: Locale, to: Locale) {
  const parts = rest.split("/").map((p) => from === "fr" && to !== "fr" ? SLUGS[p] ?? p : from !== "fr" && to === "fr" ? Object.keys(SLUGS).find((k) => SLUGS[k] === p) ?? p : p);
  return `/${to}${parts.join("/")}`;
}
