import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { can } from "@/lib/permissions";
import { SERVICE_NAME, type Service } from "@/lib/domain";
import { seesPrivilege } from "@/lib/ops-data";
import { normalisePhone } from "@/lib/phone";
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const u = await requireStaff(), q = ((await searchParams).q ?? "").trim().slice(0, 80), like = `%${q.replace(/[%_]/g, "")}%`, ph = q.replace(/\D/g, "").length >= 6 ? `%${(normalisePhone(q) ?? q.replace(/\D/g, "")).slice(-9)}%` : null, sql = db(), vip = seesPrivilege(u);
  const rs = q.length > 1 && can(u.role, "requests.read") ? await sql`select r.id, r.ref, r.service, r.city, r.stage, c.name from client_requests r join clients c on c.id = r.client_id where (r.ref ilike ${like} or c.name ilike ${like} or (${ph}::text is not null and c.phone like ${ph})) and (r.tier <> 'privilege' or ${vip}) order by r.created_at desc limit 20` : [];
  const cl = q.length > 1 && can(u.role, "clients.read") ? await sql`select id, name from clients where (name ilike ${like} or email ilike ${like} or (${ph}::text is not null and phone like ${ph})) and (tier <> 'privilege' or ${vip}) limit 20` : [];
  const ca = q.length > 1 && can(u.role, "candidates.read") ? await sql`select id, first_name, last_name, trades from candidates where first_name || ' ' || last_name ilike ${like} or (${ph}::text is not null and ${can(u.role, "candidates.contact")} and phone like ${ph}) limit 20` : [];
  return <><h1>Résultats pour « {q} »</h1>{!rs.length && !cl.length && !ca.length && <p className="mt-4">Aucun résultat. Essayez un nom, les derniers chiffres d’un téléphone ou une référence.</p>}<div className="mt-6 grid gap-6 lg:grid-cols-3">{rs.length > 0 && <section className="panel"><h2>Demandes</h2><ul className="mt-3 grid gap-2">{rs.map((r) => <li key={r.id}><Link className="link" href={`/operations/demandes/${r.id}`}>{r.ref}</Link> {r.name}, {SERVICE_NAME[r.service as Service].fr}</li>)}</ul></section>}{cl.length > 0 && <section className="panel"><h2>Clients</h2><ul className="mt-3 grid gap-2">{cl.map((r) => <li key={r.id}><Link className="link" href={`/operations/clients/${r.id}`}>{r.name}</Link></li>)}</ul></section>}{ca.length > 0 && <section className="panel"><h2>Candidats</h2><ul className="mt-3 grid gap-2">{ca.map((r) => <li key={r.id}><Link className="link" href={`/operations/candidats/${r.id}`}>{r.first_name} {r.last_name}</Link> {r.trades.map((t: Service) => SERVICE_NAME[t].fr).join(", ")}</li>)}</ul></section>}</div></>;
}
