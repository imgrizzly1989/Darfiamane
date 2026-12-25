"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UI } from "@/content/ui";
import type { Locale } from "@/lib/domain";
export default function NotFound() {
  const p = usePathname().slice(1, 3), l = (["fr", "ar", "en"].includes(p) ? p : "fr") as Locale, t = UI[l].notFound;
  return <div className="wrap grid min-h-[80svh] content-center justify-items-start pt-28"><h1 className="d1 max-w-[12ch]">{t.title}</h1><p className="lead mt-6">{t.text}</p><Link href={`/${l}`} className="btn mt-9">{t.cta}</Link></div>;
}
