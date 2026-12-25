import { WHATSAPP } from "@/config";
import { UI } from "@/content/ui";
import { CITY_NAME, SERVICE_NAME, type City, type Locale, type Service } from "./domain";
/** Message prérempli : demande toujours la ville et le service. */
export function waMessage(l: Locale, city?: City | "", service?: Service | "", extra?: string) {
  const w = UI[l].wa;
  const sep = l === "fr" ? " : " : ": ";
  return [w.msg, `${w.city}${sep}${city ? CITY_NAME[city][l] : w.fill}`, `${w.service}${sep}${service ? SERVICE_NAME[service][l] : w.fill}`, ...(extra ? [extra] : [])].join("\n");
}
export const waLink = (text: string, to = WHATSAPP) => `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
