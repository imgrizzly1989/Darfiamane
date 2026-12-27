import localFont from "next/font/local";
const serif = localFont({ src: [{ path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal" }], weight: "300 700", variable: "--f-serif", display: "swap" });
const sans = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--f-sans", display: "swap" });
/** La police arabe est déclarée dans globals.css et préchargée sur les seules pages arabes : next/font ne sait précharger que pour toutes les langues ou aucune, et son arrivée tardive déplaçait la page. */
export const ARABIC_FONT = "/fonts/noto-sans-arabic-v1.woff2";
export const fontVars = `${serif.variable} ${sans.variable}`;
