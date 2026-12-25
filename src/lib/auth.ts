import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db, dbReady } from "./db";
import type { Locale } from "./domain";
import { can, isStaff, type Perm } from "./permissions";

export type User = { id: string; role: string; name: string; email: string | null; phone: string | null; locale: Locale; client_id: string | null; candidate_id: string | null };
const COOKIE = "dfm_session";
const PARAMS = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
export const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const derive = (pw: string, salt: Buffer) => new Promise<Buffer>((ok, ko) => scrypt(pw.normalize("NFKC"), salt, 64, PARAMS, (e, k) => (e ? ko(e) : ok(k))));

export async function hashPassword(pw: string) {
  const salt = randomBytes(16);
  return `s1$${salt.toString("base64")}$${(await derive(pw, salt)).toString("base64")}`;
}
const DUMMY = `s1$${Buffer.alloc(16).toString("base64")}$${Buffer.alloc(64).toString("base64")}`;
/** Calcule toujours le hachage, même sans compte, pour ne pas révéler l'existence d'un compte par le temps de réponse. */
export async function verifyPassword(pw: string, stored: string | null | undefined) {
  const [, salt, key] = (stored ?? DUMMY).split("$");
  const k = await derive(pw, Buffer.from(salt, "base64"));
  return timingSafeEqual(k, Buffer.from(key, "base64")) && Boolean(stored);
}

export async function startSession(userId: string, staff: boolean) {
  const sql = db();
  const token = randomBytes(32).toString("base64url");
  const hours = staff ? 12 : 24 * 14;
  const expires = new Date(Date.now() + hours * 3600_000);
  await sql`delete from sessions where expires_at < now()`;
  await sql`insert into sessions (token_hash, user_id, expires_at) values (${sha(token)}, ${userId}, ${expires})`;
  await sql`update users set last_login_at = now() where id = ${userId}`;
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires });
}
export async function endSession() {
  const jar = await cookies();
  const t = jar.get(COOKIE)?.value;
  if (t) await db()`delete from sessions where token_hash = ${sha(t)}`;
  jar.delete(COOKIE);
}
export const currentUser = cache(async (): Promise<User | null> => {
  const t = (await cookies()).get(COOKIE)?.value;
  if (!t || !dbReady()) return null;
  const [u] = await db()<User[]>`select u.id, u.role, u.name, u.email, u.phone, u.locale, u.client_id, u.candidate_id
    from sessions s join users u on u.id = s.user_id where s.token_hash = ${sha(t)} and s.expires_at > now() and u.active`;
  return u ?? null;
});
export async function requireStaff(perm?: Perm): Promise<User> {
  const u = await currentUser();
  if (!u || !isStaff(u.role)) redirect("/connexion?vers=operations");
  if (perm && !can(u.role, perm)) redirect("/operations?refus=1");
  return u;
}
export async function requireClient() {
  const u = await currentUser();
  if (!u) redirect("/connexion");
  if (!u.client_id) redirect("/connexion");
  return u as User & { client_id: string };
}
export async function requireCandidate() {
  const u = await currentUser();
  if (!u) redirect("/connexion");
  if (!u.candidate_id) redirect("/connexion");
  return u as User & { candidate_id: string };
}
export async function createAccessLink(userId: string, hours: number, by: string | null) {
  const token = randomBytes(32).toString("base64url");
  await db()`insert into access_links (token_hash, user_id, expires_at, created_by) values (${sha(token)}, ${userId}, now() + ${`${hours} hours`}::interval, ${by})`;
  return token;
}
