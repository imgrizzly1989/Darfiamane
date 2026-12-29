import type { MetadataRoute } from "next";
import { CITIES, LOCALES, SERVICES, serviceSlug, type L10n } from "@/lib/domain";
import { cityService } from "@/content/cities";
import { abs, same } from "@/lib/seo";
import { articles } from "@/lib/public-data";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const out: MetadataRoute.Sitemap = [];
  const add = (paths: Partial<L10n>, extra: object = {}) => { const languages = Object.fromEntries(Object.entries(paths).map(([k, v]) => [k === "fr" ? "fr-MA" : k === "ar" ? "ar-MA" : k, abs(v!)])); if (paths.fr) languages["x-default"] = abs(paths.fr); for (const p of Object.values(paths)) out.push({ url: abs(p!), alternates: { languages }, ...extra }); };
  for (const p of ["", "/services", "/signature", "/privilege", "/privilege/consultation", "/standard", "/recherche", "/carrieres", "/partenaires", "/a-propos", "/contact", "/confidentialite", "/mentions-legales", ...CITIES.map((c) => `/${c}`)]) add(same(p));
  for (const s of SERVICES) { add(Object.fromEntries(LOCALES.map((l) => [l, `/${l}/services/${serviceSlug(s, l)}`]))); for (const c of CITIES) { const ls = LOCALES.filter((l) => cityService(l, c, s)); if (ls.length) add(Object.fromEntries(ls.map((l) => [l, `/${l}/${c}/${serviceSlug(s, l)}`]))); } }
  for (const l of LOCALES) { const a = await articles(l); if (a.length) add({ [l]: `/${l}/journal` }); for (const x of a) add({ [l]: `/${l}/journal/${x.slug}` }, { lastModified: x.updated ?? x.date }); }
  return out;
}
