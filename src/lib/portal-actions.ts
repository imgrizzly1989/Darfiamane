"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { audit, db, notify } from "./db";
import { currentUser, requireCandidate, requireClient, type User } from "./auth";
import { sniff } from "./files";

const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);
const uuid = (v: string) => (/^[0-9a-f-]{36}$/.test(v) ? v : "00000000-0000-0000-0000-000000000000");
const done = () => revalidatePath("/espace");
async function owner(): Promise<User> { const u = await currentUser(); if (!u || (!u.client_id && !u.candidate_id)) redirect("/connexion"); return u; }
const ownRequest = async (clientId: string, id: string) => (await db()`select id, ref, tier from client_requests where id = ${uuid(id)} and client_id = ${clientId}`)[0];
/** Le nom d'un client Privilege ne doit apparaître que dans les notifications des rôles autorisés. */
const clientPerm = async (id: string, base: string) => { const [c] = await db()`select tier from clients where id = ${id}`; return c?.tier === "privilege" ? "privilege.read" : base; };
const perm = (tier: string) => (tier === "privilege" ? "privilege.read" : "requests.write");

export async function answerProfile(fd: FormData) {
  const u = await requireClient(), v = str(fd, "answer") === "yes" ? "interesse" : "decline";
  const [m] = await db()`update matches m set status = ${v} from client_requests r where m.id = ${uuid(str(fd, "id"))} and r.id = m.request_id and r.client_id = ${u.client_id} and m.status in ('partage','interesse','decline') returning r.id, r.ref, r.tier`;
  if (m) { await notify(perm(m.tier), `${m.ref} : le client ${v === "interesse" ? "souhaite rencontrer un profil" : "a décliné un profil"}`, `/operations/demandes/${m.id}`); await audit(u.id, `profil.${v}`, "matches", str(fd, "id")); }
  done();
}
export async function askMeeting(fd: FormData) {
  const u = await owner(), wish = str(fd, "wish", 300);
  if (!wish) return;
  if (u.client_id) { const r = await ownRequest(u.client_id, str(fd, "request")); if (!r) return; await db()`insert into interviews (request_id, wish, status) values (${r.id}, ${wish}, 'demande')`; await notify(perm(r.tier), `${r.ref} : demande de rendez-vous`, `/operations/demandes/${r.id}`); }
  else { await db()`insert into interviews (candidate_id, wish, status) values (${u.candidate_id}, ${wish}, 'demande')`; await notify("candidates.write", `${u.name} demande un rendez-vous`, `/operations/candidats/${u.candidate_id}`); }
  done();
}
export async function answerMeeting(fd: FormData) {
  const u = await owner(), s = str(fd, "answer") === "yes" ? "confirme" : "annule";
  const [i] = await db()`update interviews i set status = ${s} where i.id = ${uuid(str(fd, "id"))} and i.status in ('propose','confirme','demande') and not (${s} = 'confirme' and i.starts_at is null)
    and (exists (select 1 from client_requests r where r.id = i.request_id and r.client_id = ${u.client_id}) or (i.candidate_id = ${u.candidate_id} and i.request_id is null)) returning id`;
  if (i) await notify(u.client_id ? await clientPerm(u.client_id, "requests.write") : "requests.write", `Rendez-vous ${s === "confirme" ? "confirmé" : "annulé"} par ${u.name}`, "/operations/calendrier");
  done();
}
export async function answerQuote(fd: FormData) {
  const u = await requireClient(), s = str(fd, "answer") === "yes" ? "accepte" : "decline";
  const [q] = await db()`update quotes q set status = ${s}, decided_at = now() from client_requests r where q.id = ${uuid(str(fd, "id"))} and q.status = 'envoye' and (q.valid_until is null or q.valid_until >= current_date) and r.id = q.request_id and r.client_id = ${u.client_id} returning q.ref, r.id, r.tier`;
  if (q) { await notify(perm(q.tier), `Devis ${q.ref} ${s === "accepte" ? "accepté" : "refusé"}`, `/operations/demandes/${q.id}`); await audit(u.id, `devis.${s}`, "quotes", str(fd, "id")); }
  done();
}
export async function sendMessage(fd: FormData) {
  const u = await owner(), body = str(fd, "body", 4000);
  if (!body) return;
  await db()`insert into messages (channel, client_id, candidate_id, direction, body, author_id) values ('portail', ${u.client_id}, ${u.candidate_id}, 'entrant', ${body}, ${u.id})`;
  await notify(u.client_id ? await clientPerm(u.client_id, "clients.write") : "candidates.write", `Message de ${u.name}`, `/operations/messages?${u.client_id ? "client" : "candidat"}=${u.client_id ?? u.candidate_id}`);
  done();
}
export async function uploadDocument(_: { error?: boolean } | null, fd: FormData): Promise<{ error?: boolean } | null> {
  const u = await owner(), f = fd.get("file");
  if (!(f instanceof File) || !f.size) return { error: true };
  const b = Buffer.from(await f.arrayBuffer()), mime = sniff(b);
  if (!mime || b.length > 3_145_728) return { error: true };
  const [{ n }] = await db()`select count(*)::int n from documents where client_id is not distinct from ${u.client_id} and candidate_id is not distinct from ${u.candidate_id}`;
  if (n >= 30) return { error: true };
  await db()`insert into documents (client_id, candidate_id, name, mime, size, data, uploaded_by) values (${u.client_id}, ${u.candidate_id}, ${f.name.slice(0, 120)}, ${mime}, ${b.length}, ${b}, ${u.id})`;
  await notify(u.client_id ? await clientPerm(u.client_id, "documents.read") : "documents.read", `Document ajouté par ${u.name}`, u.client_id ? `/operations/clients/${u.client_id}` : `/operations/candidats/${u.candidate_id}`);
  done(); return null;
}
export async function rate(fd: FormData) {
  const u = await requireClient(), r = await ownRequest(u.client_id, str(fd, "request")), score = Number(fd.get("score"));
  if (!r || !(score >= 1 && score <= 5)) return;
  const [x] = await db()`select 1 from testimonials where request_id = ${r.id}`; if (x) return;
  await db()`insert into testimonials (request_id, client_id, score, comment, display_name, publish_consent) values (${r.id}, ${u.client_id}, ${Math.round(score)}, ${str(fd, "comment", 1000) || null}, ${str(fd, "display_name", 80) || null}, ${fd.get("publish") === "on"})`;
  await notify("content.manage", `Nouvel avis client (${r.ref})`, "/operations/avis"); done();
}
export async function dataRequest(fd: FormData) {
  const u = await owner(), k = str(fd, "kind");
  if (!["acces", "correction", "suppression"].includes(k)) return;
  await db()`insert into data_requests (user_id, kind, body) values (${u.id}, ${k}, ${str(fd, "body", 1000) || null})`;
  await notify("users.manage", `Demande sur les données : ${u.name}`, "/operations/donnees"); done();
}
export async function setAvailability(fd: FormData) {
  const u = await requireCandidate(), d = str(fd, "start_date", 10), s = str(fd, "status") === "disponible" ? "disponible" : "indisponible";
  // Un placement en cours ne peut être modifié que par l'équipe.
  await db()`update candidates set availability_status = ${s}, start_date = ${/^\d{4}-\d\d-\d\d$/.test(d) ? d : null}, updated_at = now() where id = ${u.candidate_id} and availability_status <> 'place'`;
  done();
}
