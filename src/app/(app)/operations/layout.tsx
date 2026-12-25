import Link from "next/link";
import type { ReactNode } from "react";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { ROLE_LABEL, can, type Perm } from "@/lib/permissions";
import { features } from "@/config";
import { Logo } from "@/components/site/Logo";
import { Submit } from "@/components/app/client";
import { logout } from "@/lib/session-actions";
export const metadata = { title: { default: "Operations", template: "%s | Darfiamane Operations" } };
export default async function Layout({ children }: { children: ReactNode }) {
  const u = await requireStaff(), perms = (["requests.read", "requests.write", "privilege.read", "clients.write", "candidates.write", "documents.read", "content.manage", "partners.read", "users.manage"] as Perm[]).filter((p) => can(u.role, p));
  const [{ n }] = await db()`select count(*)::int n from notifications where (user_id = ${u.id} or perm = any(${perms})) and id > coalesce((select last_id from notification_reads where user_id = ${u.id}), 0)`;
  const nav: [string, string, Perm | null][] = [["Tableau de bord", "", null], ["Demandes", "/demandes", "requests.read"], ["Clients", "/clients", "clients.read"], ["Candidats", "/candidats", "candidates.read"], ["Calendrier", "/calendrier", "requests.read"], ["Messages", "/messages", "clients.write"], ...(features.facturation ? [["Devis", "/devis", "quotes.read"] as [string, string, Perm]] : []), ["Rapports", "/rapports", "reports.read"], ["Partenaires", "/partenaires", "partners.read"], ["Journal", "/journal", "content.manage"], ["Avis clients", "/avis", "content.manage"], ["Modèles", "/modeles", "content.manage"], ["Équipe", "/equipe", "users.manage"], ["Données personnelles", "/donnees", "users.manage"], ["Journal d’audit", "/audit", "audit.read"]];
  return <div className="ops min-h-svh lg:grid lg:grid-cols-[15rem_1fr]">
    <aside className="on-dark bg-forest text-ivory lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto"><div className="flex items-center justify-between p-5 lg:block"><Link href="/operations"><Logo /></Link><p className="hidden pt-1 text-[.85rem] text-sand lg:block">Operations</p></div>
      <nav aria-label="Navigation" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:grid lg:pb-8">{nav.filter(([, , p]) => !p || can(u.role, p)).map(([l, h]) => <Link key={h} href={`/operations${h}`} className="flex min-h-10 items-center px-3 whitespace-nowrap hover:bg-olive">{l}{!h && n > 0 && <span className="ms-2 bg-brass px-1.5 text-[.8rem] font-semibold text-ink">{n}</span>}</Link>)}</nav></aside>
    <div className="min-w-0"><header className="flex flex-wrap items-center justify-between gap-4 border-b border-sand px-5 py-3 lg:px-8"><form action="/operations/recherche" className="w-full max-w-md"><input name="q" type="search" placeholder="Rechercher un nom, un téléphone, une référence" aria-label="Recherche globale" className="field" /></form><div className="flex items-center gap-5"><p>{u.name} <span className="text-mute">({ROLE_LABEL[u.role]})</span></p><form action={logout}><Submit className="link">Quitter</Submit></form></div></header><main className="px-5 py-7 lg:px-8">{children}</main></div></div>;
}
