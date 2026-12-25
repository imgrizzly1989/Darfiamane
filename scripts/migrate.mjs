// npm run db:migrate — applique db/schema.sql à DATABASE_URL (ou POSTGRES_URL).
// Ne touche à rien si ce schéma est déjà en place ; réessaie si la base est occupée.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import postgres from "postgres";
const URL_ = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const local = /@(localhost|127\.0\.0\.1)/.test(URL_ ?? "");
if (!URL_) { const soft = process.argv.includes("--if-configured"); console[soft ? "log" : "error"]("Base de données non configurée."); process.exit(soft ? 0 : 1); }
const schema = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
const version = createHash("sha256").update(schema).digest("hex");

async function run() {
  const sql = postgres(URL_.split("?")[0], { ssl: local ? false : "require", max: 1, max_pipeline: 1, connect_timeout: 15, prepare: false, onnotice: () => {} });
  try {
    const [t] = await sql`select to_regclass('public.app_meta') is not null ok`;
    const [m] = t.ok ? await sql`select value from app_meta where key = 'schema'` : [];
    if (m?.value === version) console.log("Schéma déjà à jour.");
    else {
      await sql.begin(async (tx) => {
        await tx.unsafe("set local lock_timeout = '8s'; set local statement_timeout = '90s'");
        await tx.unsafe(schema);
        await tx`insert into app_meta (key, value) values ('schema', ${version}) on conflict (key) do update set value = excluded.value`;
      });
      console.log("Schéma appliqué.");
    }
    // Premier administrateur : ADMIN_BOOTSTRAP="Nom|email|sha256 du jeton". Sans effet dès qu'un super administrateur existe.
    const [name, email, hash] = (process.env.ADMIN_BOOTSTRAP ?? "").split("|");
    if (email && /^[0-9a-f]{64}$/.test(hash ?? "")) {
      const r = await sql`with u as (insert into users (role, name, email) select 'super_admin', ${name}, ${email.toLowerCase()} where not exists (select 1 from users where role = 'super_admin') on conflict (email) do nothing returning id)
        insert into access_links (token_hash, user_id, expires_at) select ${hash}, id, now() + interval '7 days' from u returning 1`;
      if (r.length) console.log("Premier administrateur créé.");
    }
  } finally { await sql.end({ timeout: 5 }); }
}
for (let i = 1; ; i++) {
  try { await run(); break; } catch (e) {
    console.log(`Tentative ${i} : ${e.code ?? ""} ${e.message}`);
    if (i === 6) process.exit(1);
    await new Promise((r) => setTimeout(r, 15000));
  }
}
