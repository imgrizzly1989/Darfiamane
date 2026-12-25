import { handleIncoming, validSignature } from "@/lib/whatsapp";
import { dbReady } from "@/lib/db";
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams, t = process.env.WHATSAPP_VERIFY_TOKEN;
  return t && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === t ? new Response(q.get("hub.challenge") ?? "", { headers: { "Content-Type": "text/plain" } }) : new Response(null, { status: 403 });
}
type Msg = { id: string; from: string; type: string; text?: { body: string }; interactive?: { list_reply?: { id: string; title: string }; button_reply?: { id: string; title: string } } };
export async function POST(req: Request) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) return new Response(null, { status: 401 });
  if (!dbReady()) return new Response(null, { status: 503 });
  try {
    const body = JSON.parse(raw) as { entry?: { changes?: { value?: { messages?: Msg[]; contacts?: { profile?: { name?: string } }[] } }[] }[] };
    for (const e of body.entry ?? []) for (const c of e.changes ?? []) for (const m of c.value?.messages ?? []) {
      const pick = m.interactive?.list_reply ?? m.interactive?.button_reply;
      await handleIncoming({ id: m.id, from: m.from, name: c.value?.contacts?.[0]?.profile?.name ?? "", text: m.text?.body ?? (pick ? `${pick.id} ${pick.title}` : `[${m.type}]`) });
    }
  } catch (e) { console.error("webhook", (e as Error).message); return new Response(null, { status: 500 }); }
  return new Response("ok");
}
