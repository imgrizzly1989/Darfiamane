import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtTime } from "@/lib/ops-data";
import { AccessLink, EditUser, NewUser } from "@/components/app/client";
import { ROLE_LABEL, STAFF_ROLES } from "@/lib/permissions";
export default async function Page() {
  const u = await requireStaff("users.manage"), rows = await db()`select id, name, email, role, active, last_login_at from users where client_id is null and candidate_id is null order by active desc, name`, roles = STAFF_ROLES.map((r) => [r, ROLE_LABEL[r]] as [string, string]);
  return <><h1>Équipe</h1><section className="panel mt-6"><h2 className="mb-4">Ajouter une personne</h2><NewUser roles={roles} /></section><div className="mt-6 overflow-x-auto"><table className="tbl"><thead><tr><th>Nom</th><th>Rôle</th><th>Dernière connexion</th><th>Accès</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><td>{r.name}<br /><span className="text-mute">{r.email}</span></td><td>{r.id === u.id ? `${ROLE_LABEL[r.role]} (vous)` : <EditUser id={r.id} role={r.role} active={r.active} roles={roles} />}</td><td>{r.last_login_at ? fmtTime(r.last_login_at) : "Jamais"}</td><td>{r.active && <AccessLink kind="user" id={r.id} />}</td></tr>)}</tbody></table></div></>;
}
