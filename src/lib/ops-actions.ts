"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ALL_SERVICES, AVAILABILITY, CITIES, CITY_CODE, CRITERIA, LANGUAGES, LOCALES, SKILLS, STAGES, STAGE_LABEL, TRADE_CRITERIA, type Service } from "./domain";
import { SITE_URL } from "@/config";
import { audit, db } from "./db";
import { createAccessLink, requireStaff, type User } from "./auth";
import { STAFF_ROLES, can } from "./permissions";
import { requestFor, seesPrivilege } from "./ops-data";
import { scoreMatch, type MatchCandidate, type MatchRequest } from "./matching";
import { normalisePhone } from "./phone";
import { sniff } from "./files";
import { sendWhatsApp } from "./whatsapp";

const s = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);
const id = (fd: FormData, k = "id") => { const v = s(fd, k, 36); if (!/^[0-9a-f-]{36}$/.test(v)) throw new Error("Identifiant invalide"); return v; };
const one = <T extends string>(v: string, list: readonly T[]): T => { if (!(list as readonly string[]).includes(v)) throw new Error("Valeur invalide"); return v as T; };
const date = (v: string) => (/^\d{4}-\d\d-\d\d$/.test(v) ? v : null);
const done = () => revalidatePath("/operations", "layout");
async function req(u: User, rid: string) { const r = await requestFor(u, rid); if (!r) throw new Error("Demande introuvable"); return r; }
/** Heure saisie à Casablanca, convertie en UTC. */
function casa(v: string) { if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)) return null; const g = new Date(v + ":00Z"); const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit", hourCycle: "h23", day: "2-digit" }).formatToParts(g); const n = (t: string) => Number(p.find((x) => x.type === t)!.value); let off = (n("hour") - g.getUTCHours()) * 60 + n("minute") - g.getUTCMinutes(); if (off > 720) off -= 1440; if (off < -720) off += 1440; return new Date(g.getTime() - off * 60000); }

export async function setStage(rid: string, stage: string, reason?: string) {
  const u = await requireStaff("requests.write"), r = await req(u, rid), to = one(stage, STAGES);
  if (r.stage === to) return;
  await db().begin(async (tx) => {
    await tx`update client_requests set stage = ${to}, updated_at = now(), first_contact_at = case when first_contact_at is null and ${!["nouvelle", "a_contacter"].includes(to)} then now() else first_contact_at end, closed_at = ${to === "cloture" ? new Date() : null} where id = ${rid}`;
    await tx`insert into request_events (request_id, from_stage, to_stage, user_id) values (${rid}, ${r.stage}, ${to}, ${u.id})`;
    if (reason) await tx`insert into notes (entity, entity_id, body, author_id) values ('request', ${rid}, ${reason.slice(0, 1000)}, ${u.id})`;
  });
  await audit(u.id, "demande.etape", "client_requests", rid, { de: STAGE_LABEL[r.stage as never], vers: STAGE_LABEL[to] });
  done();
}
export async function stageForm(fd: FormData) { await setStage(id(fd), s(fd, "stage")); }
export async function assignRequest(fd: FormData) {
  const u = await requireStaff("requests.write"), r = await req(u, id(fd)), a = s(fd, "user", 36) || null;
  if (a) { const [x] = await db()`select role from users where id = ${a} and active`; if (!x || !can(x.role, "requests.read") || (r.tier === "privilege" && !can(x.role, "privilege.read"))) throw new Error("Cette personne n'a pas accès à ce dossier"); await db()`insert into notifications (user_id, body, href) values (${a}, ${`${r.ref} vous est attribuée`}, ${`/operations/demandes/${r.id}`})`; }
  await db()`update client_requests set assigned_to = ${a}, updated_at = now() where id = ${r.id}`;
  await audit(u.id, "demande.attribuee", "client_requests", r.id, { a }); done();
}
export async function addNote(fd: FormData) {
  const e = one(s(fd, "entity"), ["request", "client", "candidate"] as const), eid = id(fd), body = s(fd, "body", 4000);
  const u = await requireStaff(e === "request" ? "requests.write" : e === "client" ? "clients.write" : "candidates.write");
  if (e === "request") await req(u, eid);
  if (body) await db()`insert into notes (entity, entity_id, body, author_id) values (${e}, ${eid}, ${body}, ${u.id})`; done();
}
export async function createRequest(fd: FormData) {
  const u = await requireStaff("requests.write"), phone = normalisePhone(s(fd, "phone", 40)), name = s(fd, "name", 120);
  if (!phone || name.length < 2) redirect("/operations/demandes/nouvelle?erreur=telephone");
  const service = one(s(fd, "service"), ALL_SERVICES), city = one(s(fd, "city"), CITIES), tier = one(s(fd, "tier") || "signature", ["signature", "privilege"] as const);
  if (tier === "privilege" && !seesPrivilege(u)) throw new Error("Accès refusé");
  const rid = await db().begin(async (tx) => {
    const [c] = await tx`insert into clients (name, phone, whatsapp, email, tier) values (${name}, ${phone}, ${phone}, ${s(fd, "email", 160).toLowerCase() || null}, ${tier}) on conflict (phone) do update set tier = case when excluded.tier = 'privilege' then 'privilege' else clients.tier end returning id`;
    const y = new Date().getFullYear();
    const [n] = await tx`insert into ref_counters values (${CITY_CODE[city]}, ${y}, 1) on conflict (kind, year) do update set n = ref_counters.n + 1 returning n`;
    const [r] = await tx`insert into client_requests (ref, client_id, service, city, tier, start_date, availability, budget, message, source, assigned_to) values (${`DF-${CITY_CODE[city]}-${y}-${String(n.n).padStart(5, "0")}`}, ${c.id}, ${service}, ${city}, ${tier}, ${date(s(fd, "start_date"))}, ${s(fd, "availability") in AVAILABILITY ? s(fd, "availability") : null}, ${s(fd, "budget", 80) || null}, ${s(fd, "message") || null}, ${one(s(fd, "source") || "telephone", ["telephone", "whatsapp", "recommandation", "autre"] as const)}, ${u.id}) returning id`;
    await tx`insert into request_events (request_id, to_stage, user_id) values (${r.id}, 'nouvelle', ${u.id})`; return r.id as string;
  });
  await audit(u.id, "demande.creee", "client_requests", rid, { source: "equipe" }); redirect(`/operations/demandes/${rid}`);
}
export async function shortlist(fd: FormData) {
  const u = await requireStaff("requests.write"), r = await req(u, id(fd)), cid = id(fd, "candidate");
  const [c] = await db()`select c.*, coalesce((select array_agg(skill) from candidate_skills k where k.candidate_id = c.id), '{}') skills, (select count(*)::int from professional_references p where p.candidate_id = c.id and p.status = 'verifiee') refs_ok, null::float eval_avg from candidates c where id = ${cid}`;
  if (!c) return;
  const m = scoreMatch(r as unknown as MatchRequest, c as unknown as MatchCandidate);
  await db()`insert into matches (request_id, candidate_id, score, reasons, created_by) values (${r.id}, ${cid}, ${m.score}, ${db().json(m.reasons)}, ${u.id}) on conflict do nothing`;
  await audit(u.id, "profil.preselectionne", "client_requests", r.id, { candidat: cid }); done();
}
export async function shareMatch(fd: FormData) {
  const u = await requireStaff("requests.write"), mid = id(fd), share = s(fd, "share") === "1";
  const [m] = await db()`select m.request_id, m.candidate_id, c.admin_status from matches m join candidates c on c.id = m.candidate_id where m.id = ${mid}`;
  if (!m) return; await req(u, m.request_id);
  if (share && m.admin_status !== "valide") throw new Error("Le dossier du candidat doit être validé avant d'être partagé");
  if (share) await db()`update matches set status = 'partage', shared_at = now(), summary = ${s(fd, "summary", 1500) || null} where id = ${mid}`;
  else await db()`delete from matches where id = ${mid} and status = 'preselectionne'`;
  await audit(u.id, share ? "profil.partage" : "profil.retire", "client_requests", m.request_id, { candidat: m.candidate_id }); done();
}
export async function saveInterview(fd: FormData) {
  const u = await requireStaff("requests.write"), at = casa(s(fd, "starts_at")), iid = s(fd, "id", 36);
  if (iid) {
    const st = one(s(fd, "status"), ["propose", "confirme", "termine", "annule"] as const);
    const [i] = await db()`select request_id from interviews where id = ${id(fd)}`; if (!i) return; if (i.request_id) await req(u, i.request_id);
    await db()`update interviews set status = ${st}, starts_at = coalesce(${at}, starts_at), place = coalesce(${s(fd, "place", 300) || null}, place) where id = ${iid}`;
  } else {
    if (!at) return; const rid = s(fd, "request", 36) || null, cid = s(fd, "candidate", 36) || null; if (rid) await req(u, rid);
    await db()`insert into interviews (request_id, candidate_id, starts_at, place, status) values (${rid}, ${cid}, ${at}, ${s(fd, "place", 300) || null}, 'propose')`;
  }
  await audit(u.id, "entretien.enregistre", "interviews", iid || undefined); done();
}
export async function savePlacement(fd: FormData) {
  const u = await requireStaff("requests.write"), r = await req(u, id(fd)), cid = id(fd, "candidate"), start = date(s(fd, "start_date")); if (!start) return;
  await db().begin(async (tx) => { await tx`insert into placements (request_id, candidate_id, start_date, terms) values (${r.id}, ${cid}, ${start}, ${s(fd, "terms") || null})`; await tx`update candidates set availability_status = 'place' where id = ${cid}`; });
  await audit(u.id, "placement.confirme", "client_requests", r.id, { candidat: cid }); await setStage(r.id, "placement"); done();
}
export async function endPlacement(fd: FormData) {
  const u = await requireStaff("requests.write");
  const [p] = await db()`select request_id, candidate_id from placements where id = ${id(fd)}`; if (!p) return; await req(u, p.request_id);
  await db()`update placements set status = ${one(s(fd, "status"), ["termine", "interrompu"] as const)}, end_date = current_date where id = ${id(fd)}`;
  await db()`update candidates set availability_status = 'indisponible' where id = ${p.candidate_id}`; await audit(u.id, "placement.termine", "placements", id(fd)); done();
}
export async function saveQuote(fd: FormData) {
  const u = await requireStaff("quotes.write"), qid = s(fd, "id", 36), sql = db();
  if (qid) {
    const st = one(s(fd, "status"), ["envoye", "brouillon", "decline"] as const);
    const [q] = await sql`select q.request_id, r.tier from quotes q join client_requests r on r.id = q.request_id where q.id = ${id(fd)}`; if (!q || (q.tier === "privilege" && !seesPrivilege(u))) return;
    await sql`update quotes set status = ${st} where id = ${qid} and status in ('brouillon','envoye')`; await audit(u.id, `devis.${st}`, "quotes", qid); return done();
  }
  const [r] = await sql`select id, tier from client_requests where id = ${id(fd, "request")}`, amount = Number(s(fd, "amount").replace(/\s/g, "").replace(",", "."));
  if (!r || (r.tier === "privilege" && !seesPrivilege(u)) || !(amount >= 0) || !s(fd, "label")) return;
  const y = new Date().getFullYear(); const [n] = await sql`insert into ref_counters values ('DEVIS', ${y}, 1) on conflict (kind, year) do update set n = ref_counters.n + 1 returning n`;
  await sql`insert into quotes (ref, request_id, label, amount_mad, terms, valid_until) values (${`DV-${y}-${String(n.n).padStart(4, "0")}`}, ${r.id}, ${s(fd, "label", 200)}, ${amount}, ${s(fd, "terms", 4000) || null}, ${date(s(fd, "valid_until"))})`;
  await audit(u.id, "devis.cree", "client_requests", r.id); done();
}
export async function saveClient(fd: FormData) {
  const u = await requireStaff("clients.write"), cid = id(fd);
  const [c] = await db()`select tier from clients where id = ${cid}`; if (!c || (c.tier === "privilege" && !seesPrivilege(u))) return;
  await db()`update clients set name = ${s(fd, "name", 120)}, email = ${s(fd, "email", 160).toLowerCase() || null}, contact_pref = ${one(s(fd, "contact_pref"), ["whatsapp", "telephone", "email"] as const)}, preferences = ${s(fd, "preferences") || null} where id = ${cid}`;
  await audit(u.id, "client.modifie", "clients", cid); done();
}
export async function saveCandidate(fd: FormData) {
  const u = await requireStaff("candidates.write"), cid = id(fd), sql = db();
  const trades = fd.getAll("trades").map(String).filter((t): t is Service => (ALL_SERVICES as readonly string[]).includes(t)), valid = new Set(trades.flatMap((t) => Object.keys(SKILLS[t])));
  if (!trades.length) return;
  await sql.begin(async (tx) => {
    await tx`update candidates set admin_status = ${one(s(fd, "admin_status"), ["nouveau", "en_etude", "valide", "refuse", "archive"] as const)}, availability_status = ${one(s(fd, "availability_status"), ["disponible", "en_entretien", "place", "indisponible"] as const)}, city = ${one(s(fd, "city"), CITIES)}, years = ${Math.max(0, Math.min(60, Number(s(fd, "years")) || 0))},
      trades = ${trades}, languages = ${fd.getAll("languages").map(String).filter((k) => k in LANGUAGES)}, availability = ${fd.getAll("availability").map(String).filter((k) => k in AVAILABILITY)}, qualifications = ${s(fd, "qualifications") || null}, experience = ${s(fd, "experience", 4000) || null}, updated_at = now() where id = ${cid}`;
    await tx`delete from candidate_skills where candidate_id = ${cid}`;
    for (const k of new Set(fd.getAll("skills").map(String).filter((k) => valid.has(k)))) await tx`insert into candidate_skills values (${cid}, ${k})`;
  });
  await audit(u.id, "candidat.modifie", "candidates", cid, { statut: s(fd, "admin_status") }); done();
}
export async function saveReference(fd: FormData) {
  const u = await requireStaff("candidates.write"), rid = s(fd, "id", 36);
  if (rid) {
    const st = one(s(fd, "status"), ["a_verifier", "verifiee", "injoignable", "non_concluante"] as const);
    // Une référence ne peut être vérifiée qu'avec l'accord du candidat.
    await db()`update professional_references set status = ${st}, notes = ${s(fd, "notes") || null}, contact_allowed = contact_allowed or ${fd.get("allowed") === "on"}, checked_by = ${u.id}, checked_at = now() where id = ${id(fd)} and (${st} = 'a_verifier' or contact_allowed or ${fd.get("allowed") === "on"})`;
    await audit(u.id, `reference.${st}`, "professional_references", rid);
  } else if (s(fd, "name")) await db()`insert into professional_references (candidate_id, name, relation, phone, contact_allowed) values (${id(fd, "candidate")}, ${s(fd, "name", 120)}, ${s(fd, "relation", 160) || null}, ${s(fd, "phone", 40) || null}, ${fd.get("allowed") === "on"})`;
  done();
}
export async function saveEvaluation(fd: FormData) {
  const u = await requireStaff("candidates.write"), cid = id(fd), trade = one(s(fd, "trade"), ALL_SERVICES), scores: Record<string, number> = {};
  for (const c of [...CRITERIA.map((c) => c.key), ...TRADE_CRITERIA[trade].map((_, i) => `metier_${i + 1}`)]) { const v = Number(fd.get(c)); if (v >= 1 && v <= 5) scores[c] = Math.round(v); }
  if (Object.keys(scores).length < 6 || !s(fd, "conclusion")) redirect(`/operations/candidats/${cid}?evaluation=incomplete`);
  await db()`insert into evaluations (candidate_id, trade, scores, comment, conclusion, evaluator) values (${cid}, ${trade}, ${db().json(scores)}, ${s(fd, "comment", 3000) || null}, ${s(fd, "conclusion", 200)}, ${u.id})`;
  await audit(u.id, "candidat.evalue", "candidates", cid); redirect(`/operations/candidats/${cid}`);
}
export async function staffUpload(fd: FormData) {
  const forClient = !!s(fd, "client"), u = await requireStaff("documents.read"), f = fd.get("file"); if (!(f instanceof File) || !f.size) return;
  const b = Buffer.from(await f.arrayBuffer()), mime = sniff(b); if (!mime || b.length > 3_145_728) throw new Error("Fichier refusé : PDF, JPG ou PNG de 3 Mo maximum");
  const owner = id(fd, forClient ? "client" : "candidate");
  if (forClient) { const [c] = await db()`select tier from clients where id = ${owner}`; if (!c || (c.tier === "privilege" && !seesPrivilege(u))) return; }
  await db()`insert into documents (client_id, candidate_id, name, kind, mime, size, data, uploaded_by, visible_to_owner) values (${forClient ? owner : null}, ${forClient ? null : owner}, ${f.name.slice(0, 120)}, ${s(fd, "kind", 40) || "autre"}, ${mime}, ${b.length}, ${b}, ${u.id}, ${fd.get("visible") === "on"})`;
  await audit(u.id, "document.ajoute", forClient ? "clients" : "candidates", owner); done();
}
export async function reply(fd: FormData) {
  const kind = one(s(fd, "kind"), ["client", "candidat", "wa"] as const), body = s(fd, "body", 4000), to = s(fd, "to", 36), u = await requireStaff(kind === "candidat" ? "candidates.contact" : "clients.write");
  if (!body) return;
  if (kind === "wa") { const r = await sendWhatsApp(to, body, { author: u.id }); if (!r) redirect(`/operations/messages?wa=${to}&echec=1`); await db()`update wa_conversations set human = true, updated_at = now() where wa_id = ${to}`; }
  else {
    if (kind === "client") { const [c] = await db()`select tier from clients where id = ${to}`; if (!c || (c.tier === "privilege" && !seesPrivilege(u))) return; }
    await db()`insert into messages (channel, client_id, candidate_id, direction, body, author_id) values ('portail', ${kind === "client" ? to : null}, ${kind === "candidat" ? to : null}, 'sortant', ${body}, ${u.id})`;
  }
  done();
}
export async function resumeBot(fd: FormData) { await requireStaff("clients.write"); await db()`update wa_conversations set human = false, step = 'start', data = '{}' where wa_id = ${s(fd, "wa", 20)}`; done(); }

export type LinkState = { url?: string; error?: string } | null;
/** Lien d'accès à usage unique, à transmettre par l'équipe. Remplace l'envoi par e-mail. */
export async function accessLink(_: LinkState, fd: FormData): Promise<LinkState> {
  const sql = db(), kind = one(s(fd, "kind"), ["client", "candidate", "user"] as const), eid = id(fd);
  const u = await requireStaff(kind === "user" ? "users.manage" : kind === "client" ? "clients.write" : "candidates.write");
  let uid = eid;
  if (kind !== "user") {
    const [p] = kind === "client" ? await sql`select name, phone, locale, tier from clients where id = ${eid}` : await sql`select first_name || ' ' || last_name name, phone, locale, 'signature' tier from candidates where id = ${eid}`;
    if (!p || (p.tier === "privilege" && !seesPrivilege(u))) return { error: "Introuvable" };
    const [x] = kind === "client" ? await sql`select id from users where client_id = ${eid}` : await sql`select id from users where candidate_id = ${eid}`;
    if (x) uid = x.id;
    else { const [taken] = await sql`select 1 from users where phone = ${p.phone}`; if (taken) return { error: "Ce numéro est déjà utilisé par un autre compte." }; const [n] = await sql`insert into users (role, name, phone, locale, client_id, candidate_id) values (${kind === "client" ? "client" : "candidat"}, ${p.name}, ${p.phone}, ${p.locale}, ${kind === "client" ? eid : null}, ${kind === "candidate" ? eid : null}) returning id`; uid = n.id; }
  }
  await audit(u.id, "lien_acces.cree", "users", uid);
  return { url: `${SITE_URL}/acces/${await createAccessLink(uid, 72, u.id)}` };
}
export async function saveUser(_: LinkState, fd: FormData): Promise<LinkState> {
  const u = await requireStaff("users.manage"), role = one(s(fd, "role"), STAFF_ROLES), uid = s(fd, "id", 36), sql = db();
  if (uid) {
    if (uid === u.id) return { error: "Vous ne pouvez pas modifier votre propre rôle." };
    const active = fd.get("active") === "on"; await sql`update users set role = ${role}, active = ${active} where id = ${id(fd)} and client_id is null and candidate_id is null`;
    await sql`delete from sessions where user_id = ${uid}`; await audit(u.id, "utilisateur.modifie", "users", uid, { role, active }); done(); return null;
  }
  const name = s(fd, "name", 120), email = s(fd, "email", 160).toLowerCase(); if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Vérifiez le nom et l'adresse e-mail." };
  const [n] = await sql`insert into users (role, name, email) values (${role}, ${name}, ${email}) on conflict (email) do nothing returning id`; if (!n) return { error: "Cette adresse est déjà utilisée." };
  await audit(u.id, "utilisateur.cree", "users", n.id, { role }); done(); return { url: `${SITE_URL}/acces/${await createAccessLink(n.id, 72, u.id)}` };
}
export async function saveArticle(fd: FormData) {
  const u = await requireStaff("content.manage"), aid = s(fd, "id", 36), slug = (s(fd, "slug", 90) || s(fd, "title", 90)).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `article-${Date.now()}`, l = one(s(fd, "locale"), LOCALES), legal = fd.get("legal_review") === "on", by = s(fd, "reviewed_by", 120) || null, pub = s(fd, "status") === "publie";
  if (!s(fd, "title") || !s(fd, "excerpt") || !s(fd, "body", 60000)) redirect(`/operations/journal${aid ? `/${aid}` : "/nouveau"}?erreur=champs`);
  if (pub && legal && !by) redirect(`/operations/journal${aid ? `/${aid}` : "/nouveau"}?erreur=relecture`);
  const v = { slug, locale: l, category: s(fd, "category", 80) || "Personnel de maison", title: s(fd, "title", 200), excerpt: s(fd, "excerpt", 400), body: s(fd, "body", 60000), status: pub ? "publie" : "brouillon", legal_review: legal, reviewed_by: by };
  if (aid) await db()`update articles set ${db()(v)}, published_at = case when ${pub} then coalesce(published_at, now()) else published_at end, updated_at = now() where id = ${id(fd)}`;
  else { const [dup] = await db()`select 1 from articles where locale = ${l} and slug = ${slug}`; await db()`insert into articles ${db()({ ...v, slug: dup ? `${slug}-${Date.now() % 10000}` : slug, published_at: pub ? new Date() : null })}`; }
  await audit(u.id, pub ? "article.publie" : "article.enregistre", "articles", aid || slug); revalidatePath("/(site)/[locale]", "layout"); redirect("/operations/journal");
}
export async function moderate(fd: FormData) {
  const u = await requireStaff("content.manage"), st = one(s(fd, "status"), ["publie", "refuse", "en_attente"] as const);
  await db()`update testimonials set status = ${st} where id = ${id(fd)} and (${st} <> 'publie' or publish_consent)`; await audit(u.id, `avis.${st}`, "testimonials", id(fd)); revalidatePath("/(site)/[locale]", "layout"); done();
}
export async function setPartner(fd: FormData) { const u = await requireStaff("partners.read"); await db()`update partner_requests set status = ${one(s(fd, "status"), ["nouveau", "en_discussion", "actif", "clos"] as const)} where id = ${id(fd)}`; await audit(u.id, "partenaire.statut", "partner_requests", id(fd)); done(); }
export async function saveTemplate(fd: FormData) {
  await requireStaff("content.manage"); const tid = s(fd, "id", 36);
  if (s(fd, "delete")) await db()`delete from message_templates where id = ${id(fd)}`;
  else if (tid) await db()`update message_templates set title = ${s(fd, "title", 120)}, body = ${s(fd, "body")} where id = ${id(fd)}`;
  else if (s(fd, "title") && s(fd, "body")) await db()`insert into message_templates (title, locale, body) values (${s(fd, "title", 120)}, ${one(s(fd, "locale"), LOCALES)}, ${s(fd, "body")})`; done();
}
/** Suppression définitive d'une personne et de toutes ses données liées ; le journal ne garde que l'identifiant technique. */
export async function resolveData(fd: FormData) {
  const u = await requireStaff("users.manage"); const [d] = await db()`select d.*, x.client_id, x.candidate_id from data_requests d left join users x on x.id = d.user_id where d.id = ${id(fd)}`; if (!d) return;
  if (s(fd, "erase") === "SUPPRIMER" && d.kind === "suppression") {
    await db().begin(async (tx) => {
      await tx`delete from notes where entity_id in (${d.client_id ?? d.candidate_id}) or entity_id in (select id from client_requests where client_id = ${d.client_id})`;
      await tx`delete from notifications where href like ${`%${d.client_id ?? d.candidate_id}%`}`;
      if (d.client_id) { await tx`delete from messages where wa_id in (select whatsapp from clients where id = ${d.client_id})`; await tx`delete from wa_conversations where wa_id in (select whatsapp from clients where id = ${d.client_id})`; await tx`delete from clients where id = ${d.client_id}`; }
      if (d.candidate_id) { await tx`delete from placements where candidate_id = ${d.candidate_id}`; await tx`delete from candidates where id = ${d.candidate_id}`; }
    });
    await audit(u.id, "donnees.supprimees", d.client_id ? "clients" : "candidates", d.client_id ?? d.candidate_id);
  } else await db()`update data_requests set status = 'traitee' where id = ${d.id}`;
  done();
}
export async function readNotifications() { const u = await requireStaff(); await db()`insert into notification_reads (user_id, last_id) select ${u.id}, coalesce(max(id), 0) from notifications on conflict (user_id) do update set last_id = excluded.last_id`; done(); }

