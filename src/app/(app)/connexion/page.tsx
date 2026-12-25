import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { isStaff } from "@/lib/permissions";
import { PORTAL } from "@/content/portal";
import { Logo } from "@/components/site/Logo";
import { LoginForm } from "@/components/app/client";
import { isLocale } from "@/lib/domain";
export const metadata = { title: "Connexion" };
export default async function Page({ searchParams }: { searchParams: Promise<{ vers?: string; l?: string }> }) {
  const u = await currentUser(), q = await searchParams, l = q.l && isLocale(q.l) ? q.l : "fr", t = PORTAL[l];
  if (u) redirect(isStaff(u.role) ? "/operations" : "/espace");
  const ops = q.vers === "operations";
  return <div dir={l === "ar" ? "rtl" : "ltr"} lang={l} className="grid min-h-svh lg:grid-cols-2"><div className="on-dark hidden flex-col justify-between bg-forest p-14 text-ivory lg:flex"><Logo /><p className="font-serif text-6xl leading-[1.05]">{ops ? "Darfiamane Operations" : t.login}</p><span /></div>
    <main className="grid content-center px-6 py-16 text-forest md:px-16"><div className="w-full max-w-md text-ink"><div className="mb-12 text-forest lg:hidden"><Logo /></div><h1 className="d2">{ops ? "Connexion de l’équipe" : t.login}</h1>{!ops && <p className="mt-3 mb-8">{t.loginText}</p>}<div className={ops ? "mt-8" : ""}><LoginForm t={t} /></div><p className="mt-8 flex gap-5"><Link href={`/${l}`} className="link">{t.back}</Link>{(["fr", "ar", "en"] as const).filter((x) => x !== l).map((x) => <Link key={x} href={`/connexion?l=${x}`} className="link" lang={x}>{x === "ar" ? "العربية" : x === "fr" ? "Français" : "English"}</Link>)}</p></div></main></div>;
}
