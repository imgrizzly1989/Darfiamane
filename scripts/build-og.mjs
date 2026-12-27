/** Images de partage 1200 × 630 par métier et logo carré, à partir des images du site. À relancer si src/images change : node scripts/build-og.mjs */
import sharp from "sharp";
/** Haut du cadre, en part de la hauteur : choisi à la main pour ne couper personne. */
const TOP = { nounou: 0.27, menage: 0.28, chauffeur: 0.31, cuisine: 0.15, jardin: 0.33 };
for (const [s, top] of Object.entries(TOP)) {
  const { width, height } = await sharp(`src/images/${s}.jpg`).metadata();
  const i = await sharp(`src/images/${s}.jpg`).extract({ left: 0, top: Math.round(height * top), width, height: Math.round((width * 630) / 1200) }).resize(1200, 630).jpeg({ quality: 78, mozjpeg: true }).toFile(`public/og/${s}.jpg`);
  console.log(s, Math.round(i.size / 1024) + " Ko");
}
await sharp("public/icon.svg", { density: 600 }).resize(512, 512, { fit: "contain", background: "#f8f5ee" }).flatten({ background: "#f8f5ee" }).png({ compressionLevel: 9 }).toFile("public/logo.png");
