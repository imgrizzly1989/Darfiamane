import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config";
/** /connexion et /acces restent lisibles par les robots : c'est ainsi qu'ils voient l'en-tête noindex (next.config.ts). Une adresse seulement bloquée ici peut quand même apparaître dans Google. */
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: ["/operations", "/espace", "/api"] }, sitemap: `${SITE_URL}/sitemap.xml` }; }
