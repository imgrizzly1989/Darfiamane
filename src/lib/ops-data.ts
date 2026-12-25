import "server-only";
import { db } from "./db";
import { can } from "./permissions";
import type { User } from "./auth";
import { scoreMatch, type MatchCandidate, type MatchRequest } from "./matching";
export type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
/** Les dossiers Privilege n'apparaissent que pour les rôles autorisés, dans toutes les listes. */
export const seesPrivilege = (u: User) => can(u.role, "privilege.read");
export async function requestFor(u: User, id: string): Promise<Row | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [r] = await db()<Row[]>`select r.*, c.name client_name, c.phone client_phone, c.whatsapp client_whatsapp, c.email client_email, c.contact_pref, c.locale client_locale, a.name assignee
    from client_requests r join clients c on c.id = r.client_id left join users a on a.id = r.assigned_to where r.id = ${id} and (r.tier <> 'privilege' or ${seesPrivilege(u)})`;
  return r ?? null;
}
export async function suggestions(r: Row) {
  const rows = await db()<(MatchCandidate & Row)[]>`select c.id, c.first_name, c.last_name, c.trades, c.city, c.years, c.languages, c.availability, c.start_date, c.admin_status, c.availability_status,
      coalesce((select array_agg(skill) from candidate_skills s where s.candidate_id = c.id), '{}') skills,
      (select count(*)::int from professional_references p where p.candidate_id = c.id and p.status = 'verifiee') refs_ok,
      (select avg(v.value::numeric)::float from evaluations e, jsonb_each_text(e.scores) v where e.candidate_id = c.id and e.trade = ${r.service}) eval_avg
    from candidates c where ${r.service} = any(c.trades) and c.admin_status in ('nouveau','en_etude','valide') and c.availability_status in ('disponible','en_entretien')
      and not exists (select 1 from matches m where m.request_id = ${r.id} and m.candidate_id = c.id)`;
  return rows.map((c) => ({ ...c, ...scoreMatch(r as unknown as MatchRequest, c) })).sort((a, b) => b.score - a.score).slice(0, 12) as (Row & { score: number; reasons: { ok: boolean; text: string }[] })[];
}
export const fmtDate = (d: unknown) => (d ? new Intl.DateTimeFormat("fr", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Casablanca" }).format(new Date(d as string)) : "");
export const fmtTime = (d: unknown) => (d ? new Intl.DateTimeFormat("fr", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(new Date(d as string)) : "");
export const fmtMad = (n: unknown) => `${new Intl.NumberFormat("fr-FR", { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(Number(n))} DH`;
export const day = (d: unknown) => (d ? new Date(d as string).toISOString().slice(0, 10) : "");
