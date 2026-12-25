import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/ops-data";
import { UI } from "@/content/ui";
import { AutoSelect } from "@/components/app/client";
import { setPartner } from "@/lib/ops-actions";
export default async function Page() {
  await requireStaff("partners.read"); const rows = await db()`select * from partner_requests order by created_at desc`;
  return <><h1>Partenaires</h1>{rows.length ? <div className="mt-6 grid gap-4">{rows.map((p) => <article key={p.id} className="panel flex flex-wrap justify-between gap-5"><div className="max-w-2xl"><h2>{p.company}</h2><p>{UI.fr.partners.kinds[p.kind as "autre"]}{p.city && `, ${p.city}`}. {p.name}, <a className="link" href={`tel:+${p.phone}`}>+{p.phone}</a>{p.email && `, ${p.email}`}</p>{p.message && <p className="mt-3 whitespace-pre-line">{p.message}</p>}<p className="hint mt-2">{fmtDate(p.created_at)}</p></div><form action={setPartner}><input type="hidden" name="id" value={p.id} /><AutoSelect label="Statut" name="status" value={p.status} options={[["nouveau", "Nouveau"], ["en_discussion", "En discussion"], ["actif", "Actif"], ["clos", "Clos"]]} /></form></article>)}</div> : <p className="panel mt-6">Aucune demande de partenariat pour l’instant.</p>}</>;
}
