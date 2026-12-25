"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { db, allow, audit, dbReady } from "./db";
import { endSession, hashPassword, sha, startSession, verifyPassword } from "./auth";
import { isStaff } from "./permissions";
import { normalisePhone } from "./phone";

const home = (role: string) => (isStaff(role) ? "/operations" : "/espace");
export type FormState = { error?: "bad" | "limit" | "short" | "match" | "expired" | "server"; ok?: boolean } | null;

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  if (!dbReady()) return { error: "server" };
  const id = String(fd.get("id") ?? "").trim().toLowerCase().slice(0, 160), pw = String(fd.get("password") ?? "").slice(0, 200);
  const phone = id.includes("@") ? null : normalisePhone(id);
  const ip = ((await headers()).get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (!(await allow(`login:${sha(phone ?? id)}`, 8, 15)) || !(await allow(`login-ip:${sha(ip)}`, 40, 15))) return { error: "limit" };
  const [u] = await db()`select id, role, password_hash from users where active and (email = ${id} or (${phone}::text is not null and phone = ${phone}))`;
  if (!(await verifyPassword(pw, u?.password_hash))) return { error: "bad" };
  await startSession(u.id, isStaff(u.role));
  if (isStaff(u.role)) await audit(u.id, "connexion");
  redirect(home(u.role));
}

export async function setPassword(_: FormState, fd: FormData): Promise<FormState> {
  const token = String(fd.get("token") ?? ""), pw = String(fd.get("password") ?? "");
  if (pw.length < 10 || pw.length > 200) return { error: "short" };
  if (pw !== fd.get("password2")) return { error: "match" };
  const hash = await hashPassword(pw), sql = db();
  const u = await sql.begin(async (tx) => {
    const [l] = await tx`update access_links set used_at = now() where token_hash = ${sha(token)} and used_at is null and expires_at > now() returning user_id`;
    if (!l) return null;
    const [x] = await tx`update users set password_hash = ${hash} where id = ${l.user_id} and active returning id, role`;
    await tx`delete from sessions where user_id = ${l.user_id}`;
    return x;
  });
  if (!u) return { error: "expired" };
  await startSession(u.id, isStaff(u.role));
  await audit(u.id, "mot_de_passe.defini");
  redirect(home(u.role));
}
export async function logout() { await endSession(); redirect("/connexion"); }
