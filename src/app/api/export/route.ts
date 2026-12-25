import writeXlsxFile from "write-excel-file/node";
import { currentUser } from "@/lib/auth";
import { audit, db } from "@/lib/db";
import { CITY_NAME, SERVICE_NAME, STAGE_LABEL, type City, type Service, type Stage } from "@/lib/domain";
import { can } from "@/lib/permissions";
import { day } from "@/lib/ops-data";
/** Neutralise les formules qu'un tableur exécuterait à l'ouverture. */
const safe = (v: unknown) => { const t = v == null ? "" : String(v); return /^[=+\-@\t\r]/.test(t) ? `'${t}` : t; };
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams, u = await currentUser();
  if (!u || !can(u.role, "export")) return new Response(null, { status: 404 });
  const type = q.get("type") === "candidats" ? "candidats" : "demandes", sql = db();
  if (type === "candidats" && !can(u.role, "candidates.contact")) return new Response(null, { status: 404 });
  const rows: unknown[][] = type === "demandes"
    ? [["Référence", "Date", "Client", "Téléphone", "Métier", "Ville", "Offre", "Étape", "Attribuée à", "Début souhaité", "Budget", "Origine"], ...(await sql`select r.*, c.name, c.phone, a.name an from client_requests r join clients c on c.id = r.client_id left join users a on a.id = r.assigned_to where r.tier <> 'privilege' or ${can(u.role, "privilege.read")} order by r.created_at desc`).map((r) => [r.ref, day(r.created_at), r.name, r.phone, SERVICE_NAME[r.service as Service].fr, CITY_NAME[r.city as City].fr, r.tier, STAGE_LABEL[r.stage as Stage], r.an, day(r.start_date), r.budget, r.source])]
    : [["Date", "Prénom", "Nom", "Téléphone", "Ville", "Métiers", "Expérience (ans)", "Langues", "Dossier", "Disponibilité"], ...(await sql`select * from candidates order by created_at desc`).map((c) => [day(c.created_at), c.first_name, c.last_name, c.phone, CITY_NAME[c.city as City].fr, c.trades.map((t: Service) => SERVICE_NAME[t].fr).join(", "), c.years, c.languages.join(", "), c.admin_status, c.availability_status])];
  await audit(u.id, "export", type, undefined, { lignes: rows.length - 1 });
  const name = `darfiamane-${type}-${new Date().toISOString().slice(0, 10)}`;
  if (q.get("format") === "csv") return new Response("\ufeff" + rows.map((r) => r.map((v) => `"${safe(v).replace(/"/g, '""')}"`).join(";")).join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${name}.csv"`, "Cache-Control": "no-store" } });
  const buf = await writeXlsxFile(rows.map((r, i) => r.map((v) => (typeof v === "number" ? { value: v, type: Number } : { value: String(v ?? ""), type: String, ...(i ? {} : { fontWeight: "bold" as const }) }))), { columns: rows[0].map(() => ({ width: 20 })), stickyRowsCount: 1 }).toBuffer();
  return new Response(new Uint8Array(buf), { headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="${name}.xlsx"`, "Cache-Control": "no-store" } });
}
