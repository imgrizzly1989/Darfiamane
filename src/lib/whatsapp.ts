import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db, notify } from "./db";
import { AVAILABILITY, CITIES, CITY_CODE, CITY_NAME, SERVICES, SERVICE_NAME, type City, type Service } from "./domain";
/** WhatsApp Business Platform (API Cloud). Répond uniquement à une conversation ouverte par la personne : aucun envoi non sollicité. */
export const waReady = () => Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_APP_SECRET);
export function validSignature(raw: string, header: string | null) {
  const secret = process.env.WHATSAPP_APP_SECRET; if (!secret || !header?.startsWith("sha256=")) return false;
  const a = Buffer.from(createHmac("sha256", secret).update(raw).digest("hex")), b = Buffer.from(header.slice(7));
  return a.length === b.length && timingSafeEqual(a, b);
}
type Opt = { author?: string; list?: { button: string; rows: [string, string][] } };
export async function sendWhatsApp(to: string, body: string, o: Opt = {}): Promise<boolean> {
  if (!waReady()) return false;
  // Fenêtre de service de 24 h imposée par WhatsApp : au-delà, seul un modèle approuvé peut être envoyé.
  const [w] = await db()`select max(created_at) > now() - interval '24 hours' ok, (array_agg(client_id order by id desc))[1] client_id from messages where wa_id = ${to} and direction = 'entrant'`;
  if (!w?.ok) return false;
  const payload = o.list ? { type: "interactive", interactive: { type: "list", body: { text: body }, action: { button: o.list.button, sections: [{ title: o.list.button, rows: o.list.rows.map(([id, title]) => ({ id, title: title.slice(0, 24) })) }] } } } : { type: "text", text: { body } };
  const r = await fetch(`https://graph.facebook.com/v23.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, { method: "POST", headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify({ messaging_product: "whatsapp", to, ...payload }) }).catch(() => null);
  if (!r?.ok) { console.error("whatsapp send", r?.status); return false; }
  await db()`insert into messages (channel, wa_id, client_id, direction, body, author_id) values ('whatsapp', ${to}, ${w.client_id}, 'sortant', ${body}, ${o.author ?? null})`;
  return true;
}
type L = "fr" | "ar" | "en" | "da";
const T: Record<L, { hi: string; service: string; avail: string; end: (ref: string) => string; human: string; choose: string }> = {
  fr: { hi: "Bonjour, bienvenue chez Darfiamane. Nous serions ravis de vous accompagner. Dans quelle ville recherchez-vous votre personnel de maison ?", service: "Merci. Quel professionnel recherchez-vous ?", avail: "Bien noté. Pour quel type de présence, et à partir de quand ?", end: (r) => `Merci, votre demande est enregistrée sous la référence ${r}. Un conseiller va la lire et vous répondre ici.`, human: "Bien sûr. Je transmets votre message à un conseiller, qui vous répondra ici.", choose: "Choisir" },
  da: { hi: "السلام عليكم، مرحبا بيكم عند دارفيامان. فرحانين نعاونوكم. فاش من مدينة كتقلبو على شي حد يعاونكم فالدار؟", service: "شكرا. شكون اللي محتاجين ليه؟", avail: "مزيان. واش بغيتو دوام كامل ولا جزئي، ومن إمتى؟", end: (r) => `شكرا، الطلب ديالكم تسجل برقم ${r}. غادي يقراه مستشار ويجاوبكم هنا.`, human: "مرحبا. غادي نوصل الرسالة ديالكم لمستشار ويجاوبكم هنا.", choose: "اختاروا" },
  ar: { hi: "السلام عليكم، مرحبا بكم في دارفيامان. يسعدنا أن نواكبكم. في أي مدينة تبحثون عن طاقم منزلي؟", service: "شكرا. عمن تبحثون؟", avail: "تم التسجيل. ما نوع الدوام المطلوب ومتى تودون البداية؟", end: (r) => `شكرا، سُجل طلبكم تحت الرقم ${r}. سيقرأه مستشار ويجيبكم هنا.`, human: "بالطبع. سأنقل رسالتكم إلى مستشار وسيجيبكم هنا.", choose: "اختاروا" },
  en: { hi: "Hello, and welcome to Darfiamane. We would be glad to help. In which city are you looking for household staff?", service: "Thank you. Who are you looking for?", avail: "Noted. What kind of presence do you need, and from when?", end: (r) => `Thank you, your request is recorded under reference ${r}. An adviser will read it and answer you here.`, human: "Of course. I am passing your message to an adviser, who will answer you here.", choose: "Choose" },
};
const low = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function detectLang(t: string): L {
  if (/[\u0600-\u06ff]/.test(t)) return /(بغيت|كنقلب|شي |ديال|واش|عافاك|بزاف|دابا|كاين|خاصني|لاباس)/.test(t) ? "da" : "ar";
  const x = low(t); if (/\b(bghit|kanqelleb|chi |dyal|wach|3afak|khassni|salam|labas)\b/.test(x)) return "da";
  return /\b(hello|hi|looking|need|nanny|housekeeper|driver|please|want)\b/.test(x) && !/\b(bonjour|cherche|recherche)\b/.test(x) ? "en" : "fr";
}
const CITY_RE: Record<City, RegExp> = { casablanca: /casa|البيضاء|كازا/, rabat: /rabat|رباط/, marrakech: /marra[kc]|مراكش/, tanger: /tang|tanja|طنجة/ };
const SERVICE_RE: [Service, RegExp][] = [["nounou", /nounou|nanny|baby|enfant|garde d|مربية|جليسة|murab|lmorabiya|الدراري/], ["chauffeur", /chauffeur|driver|سائق|شيفور|chifor/], ["cuisine", /cuisin|cook|chef|طباخ|tabbakh|tyab/], ["jardin", /jardin|garden|بستاني|جردين/], ["menage", /menage|housekeep|clean|maid|عاملة|خدامة|تنظيف|khdama|khaddama/]];
export const readCity = (t: string) => CITIES.find((c) => CITY_RE[c].test(low(t)) || CITY_RE[c].test(t));
export const readService = (t: string) => { const h = SERVICE_RE.find(([, r]) => r.test(low(t)) || r.test(t))?.[0]; return h && SERVICES.includes(h) ? h : undefined; };
export const wantsHuman = (t: string) => /conseiller|humain|personne reelle|agent|adviser|advisor|human|speak to|مستشار|شخص حقيقي|بنادم/.test(low(t)) || /مستشار|بنادم/.test(t);

export async function handleIncoming(m: { id: string; from: string; name: string; text: string }) {
  const sql = db();
  const [client] = await sql`select id, name from clients where phone = ${m.from} or whatsapp = ${m.from} limit 1`;
  const ins = await sql`insert into messages (channel, wa_id, wa_message_id, client_id, direction, body) values ('whatsapp', ${m.from}, ${m.id}, ${client?.id ?? null}, 'entrant', ${m.text.slice(0, 4000)}) on conflict (wa_message_id) do nothing returning id`;
  if (!ins.length) return; // WhatsApp renvoie parfois le même message
  const [conv] = await sql`insert into wa_conversations (wa_id, locale) values (${m.from}, ${detectLang(m.text)}) on conflict (wa_id) do update set updated_at = now(),
    human = case when wa_conversations.human and wa_conversations.updated_at < now() - interval '14 days' then false else wa_conversations.human end,
    step = case when wa_conversations.updated_at < now() - interval '14 days' then 'start' else wa_conversations.step end returning *`;
  const l = (conv.locale in T ? conv.locale : "fr") as L, t = T[l], disp = l === "da" ? "ar" : l, href = `/operations/messages?wa=${m.from}`;
  if (conv.human) return void (await notify("clients.write", `WhatsApp : ${client?.name ?? m.name}`, href));
  const save = (step: string, data: object, human = false) => sql`update wa_conversations set step = ${step}, data = ${sql.json(data as never)}, human = ${human}, updated_at = now() where wa_id = ${m.from}`;
  if (wantsHuman(m.text)) { await save("start", {}, true); await notify("clients.write", `WhatsApp, conseiller demandé : ${client?.name ?? m.name}`, href); await sendWhatsApp(m.from, t.human); return; }
  const d: { city?: City; service?: Service; avail?: string } = conv.step === "start" ? {} : { ...conv.data };
  d.city ??= readCity(m.text); d.service ??= readService(m.text);
  if (conv.step === "avail" && d.city && d.service) d.avail = m.text.slice(0, 300);
  if (!d.city) { await save("city", d); await sendWhatsApp(m.from, t.hi, { list: { button: t.choose, rows: CITIES.map((c) => [c, CITY_NAME[c][disp]]) } }); return; }
  if (!d.service) { await save("service", d); await sendWhatsApp(m.from, t.service, { list: { button: t.choose, rows: SERVICES.map((s) => [s, SERVICE_NAME[s][disp]]) } }); return; }
  if (!d.avail) { await save("avail", d); await sendWhatsApp(m.from, t.avail); return; }
  const av = Object.entries(AVAILABILITY).find(([, x]) => low(d.avail!).includes(low(x.fr)) || low(d.avail!).includes(low(x.en)) || d.avail!.includes(x.ar))?.[0] ?? null;
  const r = await sql.begin(async (tx) => {
    const [c] = client ? [client] : await tx`insert into clients (name, phone, whatsapp, locale) values (${m.name.slice(0, 120) || m.from}, ${m.from}, ${m.from}, ${disp}) on conflict (phone) do update set whatsapp = excluded.whatsapp returning id`;
    const y = new Date().getFullYear(); const [n] = await tx`insert into ref_counters values (${CITY_CODE[d.city!]}, ${y}, 1) on conflict (kind, year) do update set n = ref_counters.n + 1 returning n`;
    const [q] = await tx`insert into client_requests (ref, client_id, service, city, availability, schedule, source) values (${`DF-${CITY_CODE[d.city!]}-${y}-${String(n.n).padStart(5, "0")}`}, ${c.id}, ${d.service!}, ${d.city!}, ${av}, ${d.avail!}, 'whatsapp') returning id, ref`;
    await tx`insert into request_events (request_id, to_stage) values (${q.id}, 'nouvelle')`; await tx`update messages set client_id = ${c.id}, request_id = ${q.id} where wa_id = ${m.from} and client_id is null`; return q;
  });
  await save("start", {}, true); await notify("requests.write", `${r.ref} : demande reçue par WhatsApp`, `/operations/demandes/${r.id}`); await sendWhatsApp(m.from, t.end(r.ref));
}
