import localFont from "next/font/local";
const serif = localFont({ src: [{ path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal" }], weight: "300 700", variable: "--f-serif", display: "swap" });
const sans = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--f-sans", display: "swap" });
const arabic = localFont({ src: "../fonts/noto-sans-arabic-arabic-wght-normal.woff2", weight: "100 900", variable: "--f-arabic", display: "swap", preload: false });
export const fontVars = `${serif.variable} ${sans.variable} ${arabic.variable}`;
