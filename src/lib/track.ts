/** Mesure d'audience facultative, sans cookie et sans donnée personnelle. Rien n'est chargé ni envoyé tant que NEXT_PUBLIC_ANALYTICS_SRC est vide.
 *  Seules les clés et les valeurs prévues ici peuvent partir : jamais un nom, un numéro, un e-mail, une réponse de formulaire ou un message. */
import { CITIES, LOCALES, SERVICES } from "./domain";
export type Event = "whatsapp_click" | "phone_click" | "customer_form_start" | "customer_form_submit" | "customer_form_success" | "customer_form_error" | "candidate_form_start" | "candidate_form_submit" | "candidate_form_success" | "candidate_form_error" | "partner_form_success" | "service_selected" | "city_selected" | "language_changed";
export type Dims = { service?: string; city?: string; language?: string; position?: string; form?: string; reason?: string; to?: string };
/** Un chemin du site uniquement : la politique de sécurité interdit tout script tiers. */
export const analyticsSrc = (raw = process.env.NEXT_PUBLIC_ANALYTICS_SRC) => raw && /^\/[\w./-]+\.js$/.test(raw) && !raw.startsWith("//") ? raw : null;
const OK: Record<keyof Dims, readonly string[]> = {
  service: SERVICES, city: CITIES, language: LOCALES, to: LOCALES, form: ["client", "privilege", "candidat", "partenaire"],
  position: ["entete", "menu", "accroche", "page", "aside", "conclusion", "pied", "barre", "fenetre", "formulaire", "erreur", "confirmation"], reason: ["champs", "limite", "serveur"],
};
/** Écarte toute valeur imprévue plutôt que de la transmettre. */
export const clean = (d: Dims) => Object.fromEntries(Object.entries(d).filter(([k, v]) => v && OK[k as keyof Dims]?.includes(v))) as Dims;
/** Adresse d'arrivée, sans paramètres ni fragment. */
const page = () => location.pathname.slice(0, 120);
let landing = "";
type Va = (e: "event", p: { name: string; data: Record<string, string> }) => void;
export function track(name: Event, d: Dims = {}) {
  if (typeof window === "undefined" || !analyticsSrc()) return;
  landing ||= page();
  const language = location.pathname.slice(1, 3);
  (window as unknown as { va?: Va }).va?.("event", { name, data: { ...clean({ language, ...d }), page: page(), landing } });
}
export const markLanding = () => { landing ||= page(); };
/** Ville et métier lus dans l'adresse de la page. */
const SLUG: Record<string, string> = { nounou: "nounou", nanny: "nounou", "femme-de-menage": "menage", housekeeper: "menage", "chauffeur-prive": "chauffeur", "private-chauffeur": "chauffeur", cuisiniere: "cuisine", "private-cook": "cuisine", jardinier: "jardin", gardener: "jardin" };
export function context(path: string) { const [, , a = "", b = ""] = path.split("/"); return { city: (CITIES as readonly string[]).includes(a) ? a : "", service: SLUG[b] ?? "" }; }
