// npm run admin:create -- "Nom" email@exemple.com
// Crée un super administrateur et affiche un lien à usage unique pour choisir le mot de passe.
import { createHash, randomBytes } from "node:crypto";
import postgres from "postgres";
const URL_ = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const local = /@(localhost|127\.0\.0\.1)/.test(URL_ ?? "");
const [name, email] = process.argv.slice(2);
if (!URL_ || !name || !email?.includes("@")) { console.error('Usage : DATABASE_URL=… npm run admin:create -- "Nom" email'); process.exit(1); }
const sql = postgres(URL_.split("?")[0], { ssl: local ? false : "require", max: 1, prepare: false });
const [u] = await sql`insert into users (role, name, email) values ('super_admin', ${name}, ${email.toLowerCase()})
  on conflict (email) do update set name = excluded.name where users.role = 'super_admin' returning id`;
if (!u) { console.error("Cette adresse existe déjà avec un autre rôle."); process.exit(1); }
const token = randomBytes(32).toString("base64url");
await sql`insert into access_links (token_hash, user_id, expires_at) values (${createHash("sha256").update(token).digest("hex")}, ${u.id}, now() + interval '24 hours')`;
console.log(`Lien valable 24 h, à usage unique :\n${process.env.SITE_URL ?? "https://darfinamane.com"}/acces/${token}`);
await sql.end();
