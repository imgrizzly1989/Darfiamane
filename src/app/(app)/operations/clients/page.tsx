import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, seesPrivilege } from "@/lib/ops-data";
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const u = await requireStaff("clients.read"), q = ((await searchParams).q ?? "").slice(0, 80);
  const rows = await db()`select c.*, count(r.id)::int n, max(r.created_at) last from clients c left join client_requests r on r.client_id = c.id where (c.tier <> 'privilege' or ${seesPrivilege(u)}) and c.name ilike ${`%${q.replace(/[%_]/g, "")}%`} group by c.id order by max(r.created_at) desc nulls last limit 300`;
  return <><h1>Clients</h1><form className="my-5 max-w-sm"><input name="q" defaultValue={q} placeholder="Filtrer par nom" aria-label="Filtrer par nom" className="field" /></form>{rows.length ? <div className="overflow-x-auto"><table className="tbl"><thead><tr><th>Nom</th><th>Téléphone</th><th>Offre</th><th>Demandes</th><th>Dernière demande</th></tr></thead><tbody>{rows.map((c) => <tr key={c.id}><td><Link className="link" href={`/operations/clients/${c.id}`}>{c.name}</Link></td><td>+{c.phone}</td><td>{c.tier === "privilege" ? <span className="tag tag-dark">Privilege</span> : "Signature"}</td><td>{c.n}</td><td>{fmtDate(c.last)}</td></tr>)}</tbody></table></div> : <p className="panel">Aucun client pour l’instant.</p>}</>;
}
