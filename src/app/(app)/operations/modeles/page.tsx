import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { Submit } from "@/components/app/client";
import { saveTemplate } from "@/lib/ops-actions";
export default async function Page() {
  await requireStaff("content.manage"); const rows = await db()`select * from message_templates order by title`;
  return <><h1>Modèles de messages</h1><p className="mt-1 text-mute">{"{nom} et {ref} sont remplacés automatiquement."}</p><div className="mt-6 grid gap-4 xl:grid-cols-2">{rows.map((t) => <form key={t.id} action={saveTemplate} className="panel grid gap-3"><input type="hidden" name="id" value={t.id} /><input name="title" defaultValue={t.title} aria-label="Titre" className="field" /><textarea name="body" rows={4} defaultValue={t.body} aria-label="Texte" dir="auto" className="field" /><div className="flex gap-4"><Submit className="btn btn-line">Enregistrer</Submit><button name="delete" value="1" className="link">Supprimer</button></div></form>)}<form action={saveTemplate} className="panel grid gap-3"><h2>Nouveau modèle</h2><input name="title" required placeholder="Titre" aria-label="Titre" className="field" /><select name="locale" aria-label="Langue" className="field"><option value="fr">Français</option><option value="ar">Arabe</option><option value="en">Anglais</option></select><textarea name="body" required rows={4} placeholder="Texte" aria-label="Texte" className="field" /><Submit className="btn justify-self-start">Ajouter</Submit></form></div></>;
}
