"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { ALL_SERVICES, AVAILABILITY, CITIES, CITY_CODE, LANGUAGES, LOCALES, SERVICES, SERVICE_NAME, CITY_NAME, SKILLS, type City, type Service } from "./domain";
import { QUESTIONS } from "@/content/questions";
import { allow, audit, db, dbReady, notify } from "./db";
import { createAccessLink, sha } from "./auth";
import { normalisePhone } from "./phone";
import { sniff } from "./files";

export type Result = { ok: true; ref?: string; access?: string | null } | { ok: false; error: "limit" | "server" | "fields"; fields?: Record<string, "required" | "phone" | "email" | "file"> };

const txt = (max: number) => z.string().trim().max(max).optional().or(z.literal("")).transform((v) => v || null);
const optDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")).transform((v) => v || null);
const email = z.email().max(160).optional().or(z.literal("")).transform((v) => v?.toLowerCase() || null);
const keys = (o: Record<string, unknown>) => z.array(z.string()).max(20).default([]).transform((a) => [...new Set(a.filter((k) => k in o))]);

async function limited(kind: string, max = 6) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  // L'adresse IP n'est jamais stockée en clair.
  return !(await allow(`${kind}:${sha(ip + (process.env.VERCEL_PROJECT_ID ?? "dfm"))}`, max, 60));
}
const invalid = (e: z.ZodError): Result => ({ ok: false, error: "fields", fields: Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.path[0] === "email" ? "email" : "required"])) });

const requestSchema = z.object({
  locale: z.enum(LOCALES), service: z.enum(ALL_SERVICES).refine((s) => SERVICES.includes(s)), city: z.enum(CITIES),
  tier: z.enum(["signature", "privilege"]).default("signature"), headcount: z.coerce.number().int().min(1).max(50).default(1),
  start_date: optDate, schedule: txt(200), availability: z.string().optional().transform((v) => (v && v in AVAILABILITY ? v : null)),
  languages: keys(LANGUAGES), experience_min: z.coerce.number().int().min(0).max(30).default(0), budget: txt(80), message: txt(2000),
  details: z.record(z.string().max(30), z.unknown()).default({}),
  name: z.string().trim().min(2).max(120), phone: z.string().min(1).max(40), whatsapp: z.string().max(40).optional(), email,
  contact_pref: z.enum(["whatsapp", "telephone", "email"]).default("whatsapp"), consent: z.literal(true), website: z.string().optional(),
});
export type RequestInput = z.input<typeof requestSchema>;

/** Ne garde que les réponses aux questions prévues, avec le bon type. */
function cleanDetails(service: Service, d: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const q of QUESTIONS[service]) {
    const v = d[q.key];
    if (q.type === "number" && v !== "" && v != null && Number.isFinite(Number(v))) out[q.key] = Math.max(0, Math.min(100000, Math.round(Number(v))));
    if (q.type === "text" && typeof v === "string" && v.trim()) out[q.key] = v.trim().slice(0, 600);
    if (q.type === "one" && typeof v === "string" && q.options![v]) out[q.key] = v;
    if (q.type === "many" && Array.isArray(v)) { const a = v.filter((x) => typeof x === "string" && q.options![x]); if (a.length) out[q.key] = a; }
  }
  for (const k of ["roles", "residence_desc", "staff", "protocols", "coordination"]) {
    const v = d[k];
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, 1200);
    if (Array.isArray(v)) out[k] = v.filter((x) => typeof x === "string" && x in SERVICE_NAME).slice(0, 6);
    if (typeof v === "boolean" && v) out[k] = true;
  }
  return out;
}

export async function submitRequest(input: RequestInput): Promise<Result> {
  if (input.website) return { ok: true, ref: "DF" }; // champ piège rempli par un robot
  const p = requestSchema.safeParse(input);
  if (!p.success) return invalid(p.error);
  const d = p.data, phone = normalisePhone(d.phone), wa = d.whatsapp ? normalisePhone(d.whatsapp) : phone;
  if (!phone) return { ok: false, error: "fields", fields: { phone: "phone" } };
  if (!wa) return { ok: false, error: "fields", fields: { whatsapp: "phone" } };
  if (!dbReady()) return { ok: false, error: "server" };
  try {
    if (await limited("demande")) return { ok: false, error: "limit" };
    const sql = db();
    const r = await sql.begin(async (tx) => {
      const [known] = await tx`select id from clients where phone = ${phone}`;
      let clientId = known?.id as string | undefined, userId: string | null = null;
      if (!clientId) {
        const [c] = await tx`insert into clients (name, phone, whatsapp, email, contact_pref, locale, tier) values (${d.name}, ${phone}, ${wa}, ${d.email}, ${d.contact_pref}, ${d.locale}, ${d.tier}) returning id`;
        clientId = c.id;
        // Accès en ligne proposé seulement pour un nouveau numéro : sinon n'importe qui pourrait ouvrir l'espace d'un client existant.
        const [u] = await tx`insert into users (role, name, phone, locale, client_id) values ('client', ${d.name}, ${phone}, ${d.locale}, ${clientId!}) on conflict (phone) do nothing returning id`;
        userId = u?.id ?? null;
      } else if (d.tier === "privilege") await tx`update clients set tier = 'privilege' where id = ${clientId}`;
      const year = new Date().getFullYear();
      const [n] = await tx`insert into ref_counters (kind, year, n) values (${CITY_CODE[d.city]}, ${year}, 1) on conflict (kind, year) do update set n = ref_counters.n + 1 returning n`;
      const ref = `DF-${CITY_CODE[d.city]}-${year}-${String(n.n).padStart(5, "0")}`;
      const [q] = await tx`insert into client_requests (ref, client_id, service, city, tier, headcount, start_date, schedule, availability, languages, experience_min, budget, details, message, consent_at)
        values (${ref}, ${clientId!}, ${d.service}, ${d.city}, ${d.tier}, ${d.headcount}, ${d.start_date}, ${d.schedule}, ${d.availability}, ${d.languages}, ${d.experience_min}, ${d.budget}, ${tx.json(cleanDetails(d.service, d.details) as never)}, ${d.message}, now()) returning id`;
      await tx`insert into request_events (request_id, to_stage) values (${q.id}, 'nouvelle')`;
      return { ref, id: q.id as string, userId };
    });
    await notify(d.tier === "privilege" ? "privilege.read" : "requests.write", `${r.ref} : ${SERVICE_NAME[d.service].fr}, ${CITY_NAME[d.city].fr}`, `/operations/demandes/${r.id}`);
    await audit(null, "demande.creee", "client_requests", r.id, { source: "site" });
    return { ok: true, ref: r.ref, access: r.userId ? await createAccessLink(r.userId, 2, null) : null };
  } catch (e) { console.error("submitRequest", (e as Error).message); return { ok: false, error: "server" }; }
}

const candidateSchema = z.object({
  locale: z.enum(LOCALES), first_name: z.string().trim().min(2).max(80), last_name: z.string().trim().min(2).max(80),
  phone: z.string().min(1).max(40), email, city: z.enum(CITIES), trades: z.array(z.enum(ALL_SERVICES)).min(1).max(6), years: z.coerce.number().int().min(0).max(60),
  skills: z.array(z.string()).max(40).default([]), languages: keys(LANGUAGES), availability: keys(AVAILABILITY), start_date: optDate,
  qualifications: txt(1000), experience: txt(4000), ref_name: txt(120), ref_phone: txt(40), ref_ok: z.boolean().default(false),
  adult: z.literal(true), consent: z.literal(true), website: z.string().optional(),
});
export type CandidateInput = z.input<typeof candidateSchema>;

export async function submitCandidate(fd: FormData): Promise<Result> {
  let raw: unknown; try { raw = JSON.parse(String(fd.get("data"))); } catch { return { ok: false, error: "server" }; }
  if ((raw as CandidateInput).website) return { ok: true };
  const p = candidateSchema.safeParse(raw);
  if (!p.success) return invalid(p.error);
  const d = p.data, phone = normalisePhone(d.phone);
  if (!phone) return { ok: false, error: "fields", fields: { phone: "phone" } };
  if (!dbReady()) return { ok: false, error: "server" };
  const file = fd.get("cv");
  let cv: { name: string; mime: string; buf: Buffer } | null = null;
  if (file instanceof File && file.size) {
    const buf = Buffer.from(await file.arrayBuffer()), mime = sniff(buf);
    if (!mime || buf.length > 3_145_728) return { ok: false, error: "fields", fields: { cv: "file" } };
    cv = { name: file.name.slice(0, 120), mime, buf };
  }
  const valid = new Set(d.trades.flatMap((t) => Object.keys(SKILLS[t])));
  try {
    if (await limited("candidature", 5)) return { ok: false, error: "limit" };
    const sql = db();
    const r = await sql.begin(async (tx) => {
      const [c] = await tx`insert into candidates (first_name, last_name, phone, whatsapp, email, city, trades, years, languages, availability, start_date, qualifications, experience, locale, consent_at)
        values (${d.first_name}, ${d.last_name}, ${phone}, ${phone}, ${d.email}, ${d.city}, ${d.trades}, ${d.years}, ${d.languages}, ${d.availability}, ${d.start_date}, ${d.qualifications}, ${d.experience}, ${d.locale}, now()) returning id`;
      for (const s of new Set(d.skills.filter((s) => valid.has(s)))) await tx`insert into candidate_skills values (${c.id}, ${s})`;
      if (d.ref_name) await tx`insert into professional_references (candidate_id, name, phone, contact_allowed) values (${c.id}, ${d.ref_name}, ${d.ref_phone}, ${d.ref_ok})`;
      if (cv) await tx`insert into documents (candidate_id, name, kind, mime, size, data) values (${c.id}, ${cv.name}, 'cv', ${cv.mime}, ${cv.buf.length}, ${cv.buf})`;
      const [u] = await tx`insert into users (role, name, phone, locale, candidate_id) values ('candidat', ${`${d.first_name} ${d.last_name}`}, ${phone}, ${d.locale}, ${c.id}) on conflict (phone) do nothing returning id`;
      return { id: c.id as string, userId: (u?.id as string) ?? null };
    });
    await notify("candidates.write", `Nouvelle candidature : ${d.trades.map((t) => SERVICE_NAME[t].fr).join(", ")}, ${CITY_NAME[d.city as City].fr}`, `/operations/candidats/${r.id}`);
    await audit(null, "candidature.creee", "candidates", r.id);
    return { ok: true, access: r.userId ? await createAccessLink(r.userId, 2, null) : null };
  } catch (e) { console.error("submitCandidate", (e as Error).message); return { ok: false, error: "server" }; }
}

const partnerSchema = z.object({ company: z.string().trim().min(2).max(160), kind: z.enum(["immobilier", "promoteur", "villas", "conciergerie", "relocation", "residence", "entreprise", "hotel", "autre"]),
  city: txt(60), name: z.string().trim().min(2).max(120), phone: z.string().min(1).max(40), email, message: txt(3000), consent: z.literal(true), website: z.string().optional() });
export type PartnerInput = z.input<typeof partnerSchema>;
export async function submitPartner(input: PartnerInput): Promise<Result> {
  if (input.website) return { ok: true };
  const p = partnerSchema.safeParse(input);
  if (!p.success) return invalid(p.error);
  const d = p.data, phone = normalisePhone(d.phone);
  if (!phone) return { ok: false, error: "fields", fields: { phone: "phone" } };
  if (!dbReady()) return { ok: false, error: "server" };
  try {
    if (await limited("partenaire", 4)) return { ok: false, error: "limit" };
    await db()`insert into partner_requests (company, kind, city, name, phone, email, message, consent_at) values (${d.company}, ${d.kind}, ${d.city}, ${d.name}, ${phone}, ${d.email}, ${d.message}, now())`;
    await notify("partners.read", `Demande de partenariat : ${d.company}`, "/operations/partenaires");
    return { ok: true };
  } catch (e) { console.error("submitPartner", (e as Error).message); return { ok: false, error: "server" }; }
}
