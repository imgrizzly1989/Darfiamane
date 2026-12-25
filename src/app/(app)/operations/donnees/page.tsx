import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/ops-data";
import { Submit } from "@/components/app/client";
import { resolveData } from "@/lib/ops-actions";
export default async function Page() {
  await requireStaff("users.manage"); const rows = await db()`select d.*, u.name, u.phone, u.client_id, u.candidate_id from data_requests d left join users u on u.id = d.user_id order by d.status, d.created_at desc`;
  return <><h1>Données personnelles</h1><p className="mt-1 text-mute">Demandes d’accès, de correction et de suppression faites depuis les espaces privés.</p><div className="mt-6 grid gap-4">{rows.map((d) => <article key={d.id} className="panel flex flex-wrap justify-between gap-5"><div><p><strong>{{ acces: "Copie des données", correction: "Correction", suppression: "Suppression" }[d.kind as "acces"]}</strong> <span className="tag">{d.status === "ouverte" ? "À traiter" : "Traitée"}</span></p><p>{(d.client_id || d.candidate_id) && <Link className="link" href={d.client_id ? `/operations/clients/${d.client_id}` : `/operations/candidats/${d.candidate_id}`}>{d.name}</Link>}, {fmtDate(d.created_at)}</p>{d.body && <p className="mt-2">{d.body}</p>}</div>{d.status === "ouverte" && <div className="grid content-start gap-3"><form action={resolveData}><input type="hidden" name="id" value={d.id} /><Submit className="btn btn-line">Marquer comme traitée</Submit></form>{d.kind === "suppression" && <form action={resolveData} className="flex gap-2"><input type="hidden" name="id" value={d.id} /><input name="erase" required pattern="SUPPRIMER" placeholder="Tapez SUPPRIMER" aria-label="Tapez SUPPRIMER pour confirmer" className="field" /><Submit className="btn" confirm="Effacer définitivement cette personne et toutes ses données ?">Effacer</Submit></form>}</div>}</article>)}{!rows.length && <p className="panel">Aucune demande.</p>}</div></>;
}
