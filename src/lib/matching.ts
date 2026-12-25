import { AVAILABILITY, CITY_NAME, LANGUAGES, skillLabel, type City } from "./domain";

export type MatchRequest = { service: string; city: string; start_date: Date | string | null; availability: string | null; languages: string[]; experience_min: number; details: Record<string, unknown> };
export type MatchCandidate = { id: string; trades: string[]; city: string; years: number; languages: string[]; availability: string[]; start_date: Date | string | null; skills: string[]; refs_ok: number; eval_avg: number | null };
export type Reason = { ok: boolean; text: string };

/**
 * Rapprochement fondé uniquement sur des critères professionnels. Aucune donnée d'origine, de religion,
 * d'âge, d'apparence ou de situation familiale n'est collectée ni utilisée.
 * Le résultat est une aide : il n'exclut personne et ne change aucun statut.
 */
export function scoreMatch(r: MatchRequest, c: MatchCandidate): { score: number; reasons: Reason[] } {
  const reasons: Reason[] = [];
  let got = 0, max = 0;
  const add = (w: number, part: number, text: string) => { max += w; got += w * part; reasons.push({ ok: part >= 0.99, text }); };

  add(30, c.trades.includes(r.service) ? 1 : 0, c.trades.includes(r.service) ? "Exerce le métier recherché" : "N'a pas déclaré ce métier");
  const city = CITY_NAME[c.city as City]?.fr ?? c.city;
  add(15, c.city === r.city ? 1 : 0, c.city === r.city ? `Disponible à ${city}` : `Basé à ${city}, à confirmer`);

  const wanted = Array.isArray(r.details.missions) ? (r.details.missions as string[]) : [];
  if (wanted.length) {
    const hit = wanted.filter((s) => c.skills.includes(s));
    add(20, hit.length / wanted.length, `${hit.length} compétence${hit.length > 1 ? "s" : ""} sur ${wanted.length} demandée${wanted.length > 1 ? "s" : ""}${hit.length ? ` : ${hit.map((s) => skillLabel(s)).join(", ")}` : ""}`);
  }
  if (r.experience_min > 0) add(12, Math.min(1, c.years / r.experience_min), `${c.years} an${c.years > 1 ? "s" : ""} d'expérience, ${r.experience_min} demandé${r.experience_min > 1 ? "s" : ""}`);
  if (r.languages.length) {
    const hit = r.languages.filter((l) => c.languages.includes(l));
    const miss = r.languages.filter((l) => !hit.includes(l)).map((l) => LANGUAGES[l]?.fr ?? l);
    add(13, hit.length / r.languages.length, miss.length ? `Langue non déclarée : ${miss.join(", ")}` : "Parle les langues demandées");
  }
  if (r.availability) {
    const ok = c.availability.includes(r.availability);
    add(10, ok ? 1 : 0, `${AVAILABILITY[r.availability]?.fr ?? r.availability} : ${ok ? "correspond" : "à discuter"}`);
  }
  if (r.start_date && c.start_date) {
    const ok = new Date(c.start_date) <= new Date(r.start_date);
    add(5, ok ? 1 : 0, ok ? "Disponible à la date souhaitée" : "Disponible après la date souhaitée");
  }
  add(5, c.refs_ok > 0 ? 1 : 0, c.refs_ok ? `${c.refs_ok} référence${c.refs_ok > 1 ? "s" : ""} vérifiée${c.refs_ok > 1 ? "s" : ""}` : "Références à vérifier");
  if (c.eval_avg != null) reasons.push({ ok: c.eval_avg >= 3.5, text: `Évaluation interne : ${c.eval_avg.toFixed(1).replace(".", ",")} sur 5` });
  return { score: Math.round((got / max) * 100), reasons };
}
