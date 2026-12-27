import type { MetadataRoute } from "next";
import { CITIES, LOCALES, SERVICES, serviceSlug, type L10n } from "@/lib/domain";
import { cityService } from "@/content/cities";
import { PAGE_META } from "@/content/meta";
import { abs, alternates, same } from "@/lib/seo";
import { articlePaths, articles, journalPaths } from "@/lib/public-data";
export const revalidate = 3600;
/** lastModified n'est donné que pour les articles, dont la date est connue. Les autres pages n'en portent pas : une date de mise en ligne n'est pas une date de modification. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const out: MetadataRoute.Sitemap = [];
  const add = (paths: Partial<L10n>) => { const languages = alternates(paths); for (const p of Object.values(paths)) out.push({ url: abs(p), alternates: { languages } }); };
  for (const p of ["", ...Object.keys(PAGE_META).filter((p) => p !== "/journal"), ...CITIES.map((c) => `/${c}`)]) add(same(p));
  for (const s of SERVICES) { add(Object.fromEntries(LOCALES.map((l) => [l, `/${l}/services/${serviceSlug(s, l)}`]))); for (const c of CITIES) add(Object.fromEntries(LOCALES.filter((l) => cityService(l, c, s)).map((l) => [l, `/${l}/${c}/${serviceSlug(s, l)}`]))); }
  add(await journalPaths());
  for (const l of LOCALES) for (const a of await articles(l)) out.push({ url: abs(`/${l}/journal/${a.slug}`), lastModified: a.updated ?? a.date, alternates: { languages: alternates(await articlePaths(l, a)) } });
  return out;
}
