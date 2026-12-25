import "server-only";
import postgres from "postgres";

const g = globalThis as unknown as { __sql?: postgres.Sql };
/** DATABASE_URL, ou POSTGRES_URL posée automatiquement par l'intégration Supabase de Vercel. */
const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const dbReady = () => Boolean(url());
export function db(): postgres.Sql {
  if (!url()) throw new Error("Base de données non configurée");
  const local = /@(localhost|127\.0\.0\.1)/.test(url());
  // prepare:false et max_pipeline:1 : le pooler transactionnel de Supabase se fige si plusieurs requêtes partagent une connexion.
  return (g.__sql ??= postgres(url().split("?")[0], { ssl: local ? false : "require", max: 5, max_pipeline: 1, idle_timeout: 20, connect_timeout: 10, prepare: false, onnotice: () => {} }));
}

export async function audit(userId: string | null, action: string, entity?: string, entityId?: string, data?: Record<string, unknown>) {
  const sql = db();
  await sql`insert into audit_log (user_id, action, entity, entity_id, data) values (${userId}, ${action}, ${entity ?? null}, ${entityId ?? null}, ${data ? sql.json(data as never) : null})`;
}

/** Limite par clé ; compte en base pour rester exacte sur plusieurs instances. */
export async function allow(key: string, max: number, minutes: number) {
  const [r] = await db()`insert into rate_limits (key, n, reset_at) values (${key}, 1, now() + ${`${minutes} minutes`}::interval)
    on conflict (key) do update set n = case when rate_limits.reset_at < now() then 1 else rate_limits.n + 1 end,
      reset_at = case when rate_limits.reset_at < now() then excluded.reset_at else rate_limits.reset_at end returning n`;
  return r.n <= max;
}

export async function notify(perm: string, body: string, href: string) {
  await db()`insert into notifications (perm, body, href) values (${perm}, ${body}, ${href})`;
}
