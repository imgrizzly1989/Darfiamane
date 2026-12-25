import { db, dbReady } from "@/lib/db";
import { sha } from "@/lib/auth";
import { PORTAL } from "@/content/portal";
import { Logo } from "@/components/site/Logo";
import { PasswordForm } from "@/components/app/client";
import { isLocale } from "@/lib/domain";
import { waLink } from "@/lib/wa";
export const metadata = { title: "Accès" };
/** L'affichage ne consomme pas le lien : un aperçu WhatsApp ne doit pas l'invalider. */
export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [x] = dbReady() ? await db()`select u.name, u.locale, u.phone, u.email from access_links a join users u on u.id = a.user_id where a.token_hash = ${sha(token)} and a.used_at is null and a.expires_at > now() and u.active` : [];
  const l = x && isLocale(x.locale) ? x.locale : "fr", t = PORTAL[l];
  return <main dir={l === "ar" ? "rtl" : "ltr"} lang={l} className="wrap grid min-h-svh max-w-lg content-center py-16"><div className="mb-12 text-forest"><Logo /></div>{x ? <><h1 className="d2">{t.choose}</h1><p className="mt-3 mb-2">{t.chooseText}</p><p className="mb-8 text-mute">{t.id} : <bdi className="font-semibold text-ink" dir="ltr">{x.phone ? `+${x.phone}` : x.email}</bdi></p><PasswordForm t={t} token={token} /></> : <><h1 className="d2">{t.errs.expired}</h1><p className="mt-8"><a className="btn" href={waLink("Bonjour Darfiamane, mon lien d’accès a expiré.")}>WhatsApp</a></p></>}</main>;
}
