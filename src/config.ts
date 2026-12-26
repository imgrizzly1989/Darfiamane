/** Réglages de l'entreprise. Une valeur nulle n'est jamais affichée : on ne publie rien qui ne soit confirmé. */
/** SITE_URL, sinon le domaine de production connu de Vercel. */
export const SITE_URL = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://darfinamane.com")).replace(/\/$/, "");
export const WHATSAPP = "212693607482";
export const INSTAGRAM = "https://www.instagram.com/dar.faman";
export const PHONE_DISPLAY = "+212 693 607 482";

export const features = {
  /** Gouvernantes : passer à true après validation de la prestation (menu, page, formulaire, sitemap suivent). */
  gouvernantes: false,
  /** Affiche le module chiffre d'affaires dans Operations. */
  facturation: true,
  /** Lien « Mon espace » dans le menu et le pied de page. */
  espaces: true,
};

export const company: { legalName: string | null; address: string | null; rc: string | null; ice: string | null; authorisation: string | null; cndp: string | null; email: string | null; publisher: string | null; host: string | null } = {
  legalName: null, address: null, rc: null, ice: null,
  authorisation: null, // Autorisation d'agence de recrutement privée (loi 65-99, livre IV)
  cndp: null, // Numéro de déclaration ou d'autorisation CNDP (loi 09-08)
  email: null, publisher: null, host: null,
};
