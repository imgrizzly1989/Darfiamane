import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/ops-data";
import { ARTICLES } from "@/content/journal";
export default async function Page() {
  await requireStaff("content.manage"); const rows = await db()`select id, title, locale, category, status, legal_review, reviewed_by, updated_at from articles order by updated_at desc`;
  return <><div className="flex flex-wrap items-center justify-between gap-4"><h1>Le Journal Darfiamane</h1><Link className="btn" href="/operations/journal/nouveau">Écrire un article</Link></div>{rows.length > 0 && <div className="mt-6 overflow-x-auto"><table className="tbl"><thead><tr><th>Titre</th><th>Langue</th><th>Rubrique</th><th>Statut</th><th>Modifié</th></tr></thead><tbody>{rows.map((a) => <tr key={a.id}><td><Link className="link" href={`/operations/journal/${a.id}`}>{a.title}</Link></td><td>{a.locale}</td><td>{a.category}</td><td><span className="tag">{a.status === "publie" ? "Publié" : "Brouillon"}</span> {a.legal_review && !a.reviewed_by && <span className="tag tag-alert">Relecture juridique</span>}</td><td>{fmtDate(a.updated_at)}</td></tr>)}</tbody></table></div>}
    <section className="panel mt-6"><h2>Articles d’origine</h2><p className="text-mute">Livrés avec le site. Un article publié ici avec la même adresse les remplace.</p><ul className="mt-3 grid gap-2">{ARTICLES.map((a) => <li key={a.slug}>{a.draft ? <>{a.title} <span className="tag tag-alert">Non publié</span> <span className="text-mute">{a.draft}</span></> : <a className="link" href={`/${a.locale}/journal/${a.slug}`} target="_blank">{a.title}</a>}{" "}<Link className="link" href={`/operations/journal/nouveau?modele=${a.slug}`}>Modifier une copie</Link></li>)}</ul></section></>;
}
