import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { fontVars } from "../fonts";
import { currentUser } from "@/lib/auth";
export const metadata: Metadata = { title: { default: "Darfiamane", template: "%s | Darfiamane" }, robots: { index: false, follow: false }, icons: { icon: "/icon.svg" }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";
export default async function Layout({ children }: { children: ReactNode }) { const u = await currentUser(), l = u && !u.client_id && !u.candidate_id ? "fr" : u?.locale ?? "fr"; return <html lang={l} dir={l === "ar" ? "rtl" : "ltr"} className={fontVars}><body>{children}</body></html>; }
