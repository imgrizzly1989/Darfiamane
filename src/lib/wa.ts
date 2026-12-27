import { WHATSAPP } from "@/config";
import { CITY_NAME, SERVICE_NAME, type City, type Locale, type Service } from "./domain";
/** Le nom du métier tel qu'on l'écrit dans une phrase, article compris. */
const ONE: Record<Service, Record<Locale, string>> = {
  nounou: { fr: "une nounou", ar: "مربية أطفال", en: "a nanny" }, menage: { fr: "une femme de ménage", ar: "عاملة منزلية", en: "a housekeeper" },
  chauffeur: { fr: "un chauffeur privé", ar: "سائق خاص", en: "a private driver" }, cuisine: { fr: "une cuisinière à domicile", ar: "طباخة منزلية", en: "a private cook" },
  jardin: { fr: "un jardinier", ar: "بستاني", en: "a gardener" }, gouvernante: { fr: "une gouvernante", ar: "مدبرة منزل", en: "a house manager" },
};
const T: Record<Locale, { full: (s: string, c: string) => string; open: string; city: string; service: string; fill: string; sep: string }> = {
  fr: { full: (s, c) => `Bonjour Darfiamane, je souhaite trouver ${s} à ${c}. Pouvez-vous m’accompagner dans ma recherche ?`, open: "Bonjour Darfiamane, je recherche du personnel de maison.", city: "Ville", service: "Service recherché", fill: "à préciser", sep: " : " },
  ar: { full: (s, c) => `السلام عليكم دارفيامان، أبحث عن ${s} في ${c}. هل يمكنكم مساعدتي في البحث؟`, open: "السلام عليكم دارفيامان، أبحث عن طاقم منزلي.", city: "المدينة", service: "الخدمة المطلوبة", fill: "سأحددها", sep: ": " },
  en: { full: (s, c) => `Hello Darfiamane, I am looking for ${s} in ${c}. Could you help me with my search?`, open: "Hello Darfiamane, I am looking for household staff.", city: "City", service: "Service needed", fill: "to be specified", sep: ": " },
};
/** Message prérempli : une phrase naturelle quand la ville et le métier sont connus, sinon une demande à compléter. L'assistant WhatsApp doit pouvoir y lire les deux (tests/whatsapp.test.ts). */
export function waMessage(l: Locale, city?: City | "", service?: Service | "", extra?: string) {
  const t = T[l];
  return [...(city && service ? [t.full(ONE[service][l], CITY_NAME[city][l])] : [t.open, `${t.city}${t.sep}${city ? CITY_NAME[city][l] : t.fill}`, `${t.service}${t.sep}${service ? SERVICE_NAME[service][l] : t.fill}`]), ...(extra ? [extra] : [])].join("\n");
}
export const waLink = (text: string, to = WHATSAPP) => `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
