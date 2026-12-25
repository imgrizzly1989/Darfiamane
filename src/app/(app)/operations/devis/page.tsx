import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { can } from "@/lib/permissions";
import { fmtDate, fmtMad, seesPrivilege } from "@/lib/ops-data";
import { saveQuote } from "@/lib/ops-actions";
export default async function Page() {
  const u = await requireStaff("quotes.read"), rows = await db()`select q.*, r.ref rref, r.id rid, c.name from quotes q join client_requests r on r.id = q.request_id join clients c on c.id = r.client_id where r.tier <> 'privilege' or ${seesPrivilege(u)} order by q.created_at desc limit 400`;
  const sum = (s: string) => rows.filter((r) => r.status === s).reduce((a, r) => a + Number(r.amount_mad), 0);
  return <><h1>Devis</h1><p className="mt-2">Acceptés : <strong>{fmtMad(sum("accepte"))}</strong>. En attente de réponse : <strong>{fmtMad(sum("envoye"))}</strong>.</p>{rows.length ? <div className="mt-6 overflow-x-auto"><table className="tbl"><thead><tr><th>Devis</th><th>Client</th><th>Intitulé</th><th>Montant</th><th>Statut</th><th>Créé le</th><th></th></tr></thead><tbody>{rows.map((q) => <tr key={q.id}><td>{q.ref}</td><td>{can(u.role, "requests.read") ? <Link className="link" href={`/operations/demandes/${q.rid}`}>{q.name}</Link> : q.name}</td><td>{q.label}</td><td className="whitespace-nowrap">{fmtMad(q.amount_mad)}</td><td><span className="tag">{{ brouillon: "Brouillon", envoye: "Envoyé", accepte: "Accepté", decline: "Refusé" }[q.status as "envoye"]}</span></td><td>{fmtDate(q.created_at)}</td><td>{can(u.role, "quotes.write") && q.status === "brouillon" && <form action={saveQuote}><input type="hidden" name="id" value={q.id} /><button name="status" value="envoye" className="link">Rendre visible au client</button></form>}</td></tr>)}</tbody></table></div> : <p className="panel mt-6">Les devis se préparent depuis la fiche d’une demande.</p>}</>;
}
