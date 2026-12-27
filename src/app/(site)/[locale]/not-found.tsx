"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/domain";
const T: Record<Locale, { title: string; text: string; cta: string; services: string }> = {
  fr: { title: "Cette porte ne mène nulle part.", text: "La page a changé d’adresse ou n’existe pas.", cta: "Revenir à l’accueil", services: "Voir nos services" },
  ar: { title: "هذا الباب لا يؤدي إلى مكان.", text: "تغير عنوان الصفحة أو أنها غير موجودة.", cta: "العودة إلى الرئيسية", services: "الاطلاع على خدماتنا" },
  en: { title: "This door leads nowhere.", text: "The page has moved or does not exist.", cta: "Back to home", services: "See our services" },
};
export default function NotFound() {
  const p = usePathname().slice(1, 3), l = (["fr", "ar", "en"].includes(p) ? p : "fr") as Locale, t = T[l];
  return <div className="wrap grid min-h-[80svh] content-center justify-items-start pt-28"><h1 className="d1 max-w-[12ch]">{t.title}</h1><p className="lead mt-6">{t.text}</p><div className="mt-9 flex flex-wrap gap-4"><Link href={`/${l}`} className="btn">{t.cta}</Link><Link href={`/${l}/services`} className="btn btn-line">{t.services}</Link></div></div>;
}
