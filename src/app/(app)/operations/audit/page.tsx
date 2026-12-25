import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtTime } from "@/lib/ops-data";
export default async function Page({ searchParams }: { searchParams: Promise<{ avant?: string }> }) {
  await requireStaff("audit.read"); const b = Number((await searchParams).avant) || null, rows = await db()`select a.*, u.name from audit_log a left join users u on u.id = a.user_id where ${b}::bigint is null or a.id < ${b} order by a.id desc limit 100`;
  return <><h1>Journal d’audit</h1><p className="mt-1 text-mute">Écriture seule : aucune ligne ne peut être modifiée ou effacée.</p><div className="mt-6 overflow-x-auto"><table className="tbl"><thead><tr><th>Date</th><th>Personne</th><th>Action</th><th>Objet</th><th>Détail</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><td className="whitespace-nowrap">{fmtTime(r.created_at)}</td><td>{r.name ?? "Système"}</td><td>{r.action}</td><td>{r.entity} <span className="text-mute">{r.entity_id?.slice(0, 8)}</span></td><td className="text-mute">{r.data ? JSON.stringify(r.data) : ""}</td></tr>)}</tbody></table></div>{rows.length === 100 && <Link className="link mt-4 inline-block" href={`?avant=${rows[99].id}`}>Lignes plus anciennes</Link>}</>;
}
