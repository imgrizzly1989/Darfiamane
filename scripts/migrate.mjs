// npm run db:migrate — applique db/schema.sql à DATABASE_URL
import { readFileSync } from "node:fs";
import postgres from "postgres";
const URL_ = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const local = /@(localhost|127\.0\.0\.1)/.test(URL_ ?? "");
if (!URL_) { console.error("DATABASE_URL manquant"); process.exit(1); }
const sql = postgres(URL_.split("?")[0], { ssl: local ? false : "require", max: 1, prepare: false, onnotice: () => {} });
await sql.unsafe(readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8"));
console.log("Schéma appliqué.");
await sql.end();
