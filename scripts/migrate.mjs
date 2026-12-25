// npm run db:migrate — applique db/schema.sql à DATABASE_URL
import { readFileSync } from "node:fs";
import postgres from "postgres";
const URL_ = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const local = /@(localhost|127\.0\.0\.1)/.test(URL_ ?? "");
if (!URL_) { const soft = process.argv.includes("--if-configured"); console[soft ? "log" : "error"]("Base de données non configurée."); process.exit(soft ? 0 : 1); }
const sql = postgres(URL_.split("?")[0], { ssl: local ? false : "require", max: 1, prepare: false, onnotice: () => {} });
await sql.unsafe(readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8"));
console.log("Schéma appliqué.");
// Premier administrateur : ADMIN_BOOTSTRAP="Nom|email|sha256 du jeton". Sans effet dès qu'un super administrateur existe.
const [name, email, hash] = (process.env.ADMIN_BOOTSTRAP ?? "").split("|");
if (email && /^[0-9a-f]{64}$/.test(hash ?? "")) {
  const r = await sql`with u as (insert into users (role, name, email) select 'super_admin', ${name}, ${email.toLowerCase()} where not exists (select 1 from users where role = 'super_admin') on conflict (email) do nothing returning id)
    insert into access_links (token_hash, user_id, expires_at) select ${hash}, id, now() + interval '7 days' from u returning 1`;
  if (r.length) console.log("Premier administrateur créé.");
}
await sql.end();
