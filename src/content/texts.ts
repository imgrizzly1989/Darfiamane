import type { Locale } from "@/lib/domain";
import { UI } from "./ui";
/** Textes transmis aux composants interactifs : la langue de la page seulement, au lieu des trois dans le JavaScript de chaque visiteur. */
export const waText = (l: Locale) => { const t = UI[l]; return { ...t.wa, any: t.quick.any, close: t.nav.close, find: t.nav.find }; };
export const matchText = (l: Locale) => { const { form, match, consult, quick } = UI[l]; return { form, match, consult, quick }; };
export const candidateText = (l: Locale) => { const { form, cand, match } = UI[l]; return { form, cand, track: match.track }; };
export const partnerText = (l: Locale) => { const { form, partnerForm, partners, quick } = UI[l]; return { form, partnerForm, kinds: partners.kinds, city: quick.city }; };
