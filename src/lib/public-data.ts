import "server-only";
import { ARTICLES, minutes, parseBody, type Article, type Block } from "@/content/journal";
import { db, dbReady } from "./db";
import type { Locale } from "./domain";
export type PubArticle = { slug: string; category: string; title: string; excerpt: string; date: string; blocks: Block[]; minutes: number; service?: Article["service"] };
/** Le site public reste en ligne même si la base est indisponible. */
async function safe<T>(f: () => Promise<T>, or: T): Promise<T> { if (!dbReady()) return or; try { return await f(); } catch (e) { console.error("public-data", (e as Error).message); return or; } }
export async function articles(l: Locale): Promise<PubArticle[]> {
  const own = ARTICLES.filter((a) => a.locale === l && !a.draft).map((a) => ({ ...a, minutes: minutes(a.blocks) }));
  const rows = await safe(async () => (await db()`select slug, category, title, excerpt, body, published_at from articles where locale = ${l} and status = 'publie' order by published_at desc`).map((r) => { const blocks = parseBody(r.body); return { slug: r.slug, category: r.category, title: r.title, excerpt: r.excerpt, date: new Date(r.published_at).toISOString().slice(0, 10), blocks, minutes: minutes(blocks) }; }), []);
  const seen = new Set(rows.map((r) => r.slug));
  return [...rows, ...own.filter((a) => !seen.has(a.slug))];
}
export const testimonials = () => safe(async () => (await db()<{ id: string; comment: string; display_name: string | null }[]>`select id, comment, display_name from testimonials where status = 'publie' and publish_consent and comment is not null order by created_at desc limit 3`) as { id: string; comment: string; display_name: string | null }[], []);
