import localFont from "next/font/local";
const serif = localFont({ src: [{ path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal" }], weight: "300 700", variable: "--f-serif", display: "swap" });
const sans = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--f-sans", display: "swap" });
/** Police arabe : déclarée dans globals.css pour n'être préchargée que sur les pages arabes. Changer le numéro du fichier à chaque nouvelle version (cache d'un an). */
export const ARABIC_FONT = "/noto-sans-arabic-v1.woff2";
export const fontVars = `${serif.variable} ${sans.variable}`;
