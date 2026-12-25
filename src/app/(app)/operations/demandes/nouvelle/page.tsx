import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { CITIES, CITY_NAME, SERVICE_NAME } from "@/lib/domain";
import { seesPrivilege } from "@/lib/ops-data";
import { Submit } from "@/components/app/client";
import { AVAILABILITY, SERVICES } from "@/lib/domain";
import { createRequest } from "@/lib/ops-actions";
export default async function Page({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const u = await requireStaff("requests.write"), e = (await searchParams).erreur;
  return <><h1>Ajouter une demande</h1><p className="mt-1 text-mute">Pour un appel, un message ou une recommandation.</p>{e && <p role="alert" className="err">Vérifiez le nom et le numéro de téléphone.</p>}<form action={createRequest} className="panel mt-6 grid max-w-3xl gap-4 md:grid-cols-2">
    <label><span className="lbl">Nom</span><input name="name" required className="field" /></label><label><span className="lbl">Téléphone</span><input name="phone" required type="tel" className="field" /></label><label><span className="lbl">E-mail</span><input name="email" type="email" className="field" /></label><label><span className="lbl">Origine</span><select name="source" className="field"><option value="telephone">Téléphone</option><option value="whatsapp">WhatsApp</option><option value="recommandation">Recommandation</option><option value="autre">Autre</option></select></label>
    <label><span className="lbl">Métier</span><select name="service" className="field">{SERVICES.map((s) => <option key={s} value={s}>{SERVICE_NAME[s].fr}</option>)}</select></label><label><span className="lbl">Ville</span><select name="city" className="field">{CITIES.map((c) => <option key={c} value={c}>{CITY_NAME[c].fr}</option>)}</select></label><label><span className="lbl">Disponibilité</span><select name="availability" className="field"><option value="">À préciser</option>{Object.entries(AVAILABILITY).map(([k, v]) => <option key={k} value={k}>{v.fr}</option>)}</select></label><label><span className="lbl">Début souhaité</span><input name="start_date" type="date" className="field" /></label>
    <label><span className="lbl">Offre</span><select name="tier" className="field"><option value="signature">Signature</option>{seesPrivilege(u) && <option value="privilege">Privilege</option>}</select></label><label><span className="lbl">Budget</span><input name="budget" className="field" /></label><label className="md:col-span-2"><span className="lbl">Besoin exprimé</span><textarea name="message" rows={4} className="field" /></label><div><Submit>Enregistrer la demande</Submit></div></form></>;
}
