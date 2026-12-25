import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/ops-data";
import { moderate } from "@/lib/ops-actions";
export default async function Page() {
  await requireStaff("content.manage"); const rows = await db()`select t.*, r.ref from testimonials t left join client_requests r on r.id = t.request_id order by t.created_at desc`;
  return <><h1>Avis clients</h1><p className="mt-1 text-mute">Seuls les avis écrits par des clients, avec leur accord, peuvent paraître sur le site.</p><div className="mt-6 grid gap-4">{rows.map((t) => <article key={t.id} className="panel flex flex-wrap justify-between gap-5"><div className="max-w-2xl"><p><strong>{t.score} sur 5</strong> <span className="text-mute">{t.ref}, {fmtDate(t.created_at)}, {t.display_name ?? "sans nom"}</span></p><p className="mt-2 whitespace-pre-line">{t.comment ?? "Sans commentaire."}</p></div><div className="text-end">{t.publish_consent ? <form action={moderate} className="flex gap-3"><input type="hidden" name="id" value={t.id} />{t.status !== "publie" && t.comment && <button name="status" value="publie" className="btn">Publier</button>}{t.status === "publie" ? <button name="status" value="en_attente" className="btn btn-line">Retirer du site</button> : <button name="status" value="refuse" className="btn btn-line">Ne pas publier</button>}</form> : <span className="tag">Publication non autorisée</span>}</div></article>)}{!rows.length && <p className="panel">Les avis laissés depuis l’espace client apparaîtront ici.</p>}</div></>;
}
