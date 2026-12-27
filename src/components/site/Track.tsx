"use client";
import Script from "next/script";
import { useEffect } from "react";
import { analyticsSrc, context, markLanding, track } from "@/lib/track";
/** Un seul écouteur pour les liens WhatsApp, téléphone et langue de toutes les pages : aucun lien n'est compté deux fois. */
export function Track() {
  const src = analyticsSrc();
  useEffect(() => {
    if (!src) return;
    markLanding();
    const f = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a"); if (!a) return;
      const h = a.getAttribute("href") ?? "", here = context(location.pathname), position = a.closest<HTMLElement>("[data-pos]")?.dataset.pos ?? "page", d = { city: a.dataset.city ?? here.city, service: a.dataset.service ?? here.service, position };
      if (h.startsWith("https://wa.me/")) track("whatsapp_click", d);
      else if (h.startsWith("tel:")) track("phone_click", d);
      else if (a.dataset.lang && a.dataset.lang !== document.documentElement.lang) track("language_changed", { ...d, to: a.dataset.lang });
    };
    document.addEventListener("click", f, { capture: true });
    return () => document.removeEventListener("click", f, { capture: true });
  }, [src]);
  // Les paramètres d'adresse (ville, service, date) sont retirés avant tout envoi.
  return src ? <><Script id="mesure" strategy="afterInteractive">{`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.va("beforeSend",function(e){return Object.assign({},e,{url:e.url.split(/[?#]/)[0]})});`}</Script><Script src={src} strategy="afterInteractive" /></> : null;
}
