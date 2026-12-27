import type { Locale } from "./domain";
/** Français : espace insécable avant : ; ? ! » et après « , pour qu'aucun signe ne commence une ligne. */
export const nb = <T,>(l: Locale, v: T): T => l === "fr" ? JSON.parse(JSON.stringify(v).replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0")) : v;
