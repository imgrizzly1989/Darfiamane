import "server-only";
import { ARTICLES, minutes, parseBody, type Article, type Block } from "@/content/journal";
import { db, dbReady } from "./db";
import type { Locale } from "./domain";
export type PubArticle = { slug: string; category: string; title: string; excerpt: string; date: string; blocks: Block[]; minutes: number } & Pick<Article, "service" | "city" | "updated" | "seoTitle" | "seoDesc">;
/** Le site public reste en ligne même si la base est indisponible ou lente. */
async function safe<T>(f: () => Promise<T>, or: T): Promise<T> { if (!dbReady()) return or; try { return await Promise.race([f(), new Promise<never>((_, no) => { setTimeout(() => no(new Error("délai dépassé")), 8000).unref(); })]); } catch (e) { console.error("public-data", (e as Error).message); return or; } }
/** Pendant la construction, une seule lecture par langue suffit pour toutes les pages. */
const once = new Map<Locale, Promise<PubArticle[]>>();
export function articles(l: Locale): Promise<PubArticle[]> {
  if (process.env.NEXT_PHASE !== "phase-production-build") return load(l);
  if (!once.has(l)) once.set(l, load(l));
  return once.get(l)!;
}
async function load(l: Locale): Promise<PubArticle[]> {
  /* Espace insécable avant : ; ? ! et autour des guillemets : jamais de signe seul en début de ligne. Même règle dans les nombres et devant leur unité. */
  const nb = <T,>(v: T): T => l === "fr" ? JSON.parse(JSON.stringify(v).replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}\b|DH\b|h\b|m²)/g, "$1\u00a0")) : v;
  const own = ARTICLES.filter((a) => a.locale === l && !a.draft).map((a) => ({ ...a, minutes: minutes(a.blocks) }));
  const rows = await safe(async () => (await db()`select slug, category, title, excerpt, body, published_at, updated_at from articles where locale = ${l} and status = 'publie' order by published_at desc`).map((r) => { const blocks = parseBody(r.body), date = new Date(r.published_at).toISOString().slice(0, 10), updated = new Date(r.updated_at).toISOString().slice(0, 10), origin = own.find((a) => a.slug === r.slug); return { slug: r.slug, category: r.category, title: r.title, excerpt: r.excerpt, date, updated: updated > date ? updated : undefined, service: origin?.service, city: origin?.city, blocks, minutes: minutes(blocks) }; }), []);
  const seen = new Set(rows.map((r) => r.slug));
  return nb([...rows, ...own.filter((a) => !seen.has(a.slug))]);
}
export const testimonials = () => safe(async () => (await db()<{ id: string; comment: string; display_name: string | null }[]>`select id, comment, display_name from testimonials where status = 'publie' and publish_consent and comment is not null order by created_at desc limit 3`) as { id: string; comment: string; display_name: string | null }[], []);
