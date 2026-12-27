"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AVAILABILITY, CITIES, CITY_NAME, LANGUAGES, SERVICES, SERVICE_NAME, SKILLS, type Locale, type Service } from "@/lib/domain";
import type { UI } from "@/content/ui";
import { track } from "@/lib/track";
import { submitCandidate } from "@/lib/public-actions";
import { Check, Field, Picks, Trap, toErr } from "./fields";
const EMPTY = { first_name: "", last_name: "", phone: "", email: "", city: "", trades: [] as string[], years: "", skills: [] as string[], languages: [] as string[], availability: [] as string[], start_date: "", qualifications: "", experience: "", ref_name: "", ref_phone: "", ref_ok: false, adult: false, consent: false, website: "" };
type V = typeof EMPTY;
const KEY = "dfm-candidature";
export type CandidateText = Pick<UI, "form" | "cand"> & { track: string };
export function CandidateForm({ l, t }: { l: Locale; t: CandidateText }) {
  const f = t.form, c = t.cand, opt = f.optional;
  const [v, setV] = useState<V>(EMPTY), [err, setErr] = useState<Record<string, string>>({}), [busy, setBusy] = useState(false), [fail, setFail] = useState<"" | "limit" | "server">(""), [done, setDone] = useState<{ access?: string | null } | null>(null), [saved, setSaved] = useState(false);
  const file = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null), ready = useRef(false), lock = useRef(false), started = useRef(false);
  const begin = () => { if (!started.current) { started.current = true; track("candidate_form_start", { form: "candidat", position: "formulaire" }); } };
  useEffect(() => { try { const s = localStorage.getItem(KEY); if (s) setV({ ...EMPTY, ...JSON.parse(s), adult: false, consent: false }); } catch {} ready.current = true; }, []);
  useEffect(() => { if (!ready.current || done || JSON.stringify(v) === JSON.stringify(EMPTY)) return; const h = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(v)); setSaved(true); } catch {} }, 600); return () => clearTimeout(h); }, [v, done]);
  const set = <K extends keyof V>(k: K) => (x: V[K]) => { setV((p) => ({ ...p, [k]: x })); setErr((p) => ({ ...p, [k]: "" })); };
  const ev = (k: keyof V) => (e: { target: { value: string } }) => set(k)(e.target.value as never);
  const submit = async () => {
    const e: Record<string, string> = {};
    for (const k of ["first_name", "last_name"] as const) if (v[k].trim().length < 2) e[k] = f.required;
    if (v.phone.replace(/\D/g, "").length < 8 && !/[٠-٩]{8}/.test(v.phone)) e.phone = f.badPhone;
    if (!v.city) e.city = f.required; if (!v.trades.length) e.trades = f.required; if (v.years === "") e.years = f.required;
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = f.badEmail;
    if (!v.adult) e.adult = c.ageNeeded; if (!v.consent) e.consent = f.consentNeeded;
    const cv = file.current?.files?.[0]; if (cv && cv.size > 3_145_728) e.cv = c.fileErr;
    setErr(e); if (Object.keys(e).length) return toErr();
    if (lock.current) return; // un double-clic ne crée jamais deux candidatures
    lock.current = true; setBusy(true); setFail("");
    const d0 = { form: "candidat", city: v.city, position: "formulaire" }; track("candidate_form_submit", d0);
    try {
      const fd = new FormData(); fd.set("data", JSON.stringify({ ...v, locale: l })); if (cv) fd.set("cv", cv);
      const r = await submitCandidate(fd);
      if (r.ok) { track("candidate_form_success", d0); try { localStorage.removeItem(KEY); } catch {} setDone(r); requestAnimationFrame(() => box.current?.scrollIntoView({ block: "start" })); }
      else if (r.error === "fields") { track("candidate_form_error", { ...d0, reason: "champs" }); setErr(Object.fromEntries(Object.entries(r.fields ?? {}).map(([k, x]) => [k, x === "phone" ? f.badPhone : x === "email" ? f.badEmail : x === "file" ? c.fileErr : f.required]))); toErr(); }
      else { track("candidate_form_error", { ...d0, reason: r.error === "limit" ? "limite" : "serveur" }); setFail(r.error); }
    } catch { track("candidate_form_error", { ...d0, reason: "serveur" }); setFail("server"); }
    lock.current = false; setBusy(false);
  };
  if (done) return <div ref={box} role="status" className="scroll-mt-28"><h2 className="d2">{c.doneTitle}</h2><p className="lead measure mt-5">{c.doneText}</p><Link prefetch={false} className="btn mt-8" href={done.access ? `/acces/${done.access}` : "/connexion"}>{t.track}</Link></div>;
  return <form noValidate className="grid gap-8" onFocus={begin} onSubmit={(e) => { e.preventDefault(); submit(); }}>
    <Trap value={v.website} onChange={set("website")} />
    <div className="grid gap-8 sm:grid-cols-2"><Field label={c.first} error={err.first_name}>{(p) => <input {...p} autoComplete="given-name" className="field" value={v.first_name} onChange={ev("first_name")} />}</Field><Field label={c.last} error={err.last_name}>{(p) => <input {...p} autoComplete="family-name" className="field" value={v.last_name} onChange={ev("last_name")} />}</Field>
      <Field label={f.phone} error={err.phone}>{(p) => <input {...p} type="tel" dir="ltr" autoComplete="tel" className="field rtl:text-right" value={v.phone} onChange={ev("phone")} />}</Field><Field label={f.email} optional={opt} error={err.email}>{(p) => <input {...p} type="email" dir="ltr" autoComplete="email" className="field rtl:text-right" value={v.email} onChange={ev("email")} />}</Field></div>
    <Picks legend={c.city} options={CITIES.map((x) => [x, CITY_NAME[x][l]])} value={v.city} onChange={set("city") as never} error={err.city} />
    <Picks multi legend={c.trades} options={SERVICES.map((s) => [s, SERVICE_NAME[s][l]])} value={v.trades} onChange={set("trades") as never} error={err.trades} />
    {v.trades.length > 0 && <Picks multi legend={c.skills} optional={opt} options={v.trades.flatMap((s) => Object.entries(SKILLS[s as Service]).map(([k, x]) => [k, x[l]] as [string, string]))} value={v.skills} onChange={set("skills") as never} />}
    <div className="grid gap-8 sm:grid-cols-2"><Field label={c.years} error={err.years}>{(p) => <input {...p} type="number" min={0} max={60} inputMode="numeric" className="field" value={v.years} onChange={ev("years")} />}</Field><Field label={c.start} optional={opt}>{(p) => <input {...p} type="date" className="field" value={v.start_date} onChange={ev("start_date")} />}</Field></div>
    <Picks multi legend={c.languages} optional={opt} options={Object.entries(LANGUAGES).map(([k, x]) => [k, x[l]])} value={v.languages} onChange={set("languages") as never} />
    <Picks multi legend={c.avail} optional={opt} options={Object.entries(AVAILABILITY).map(([k, x]) => [k, x[l]])} value={v.availability} onChange={set("availability") as never} />
    <Field label={c.exp} hint={c.expHint} optional={opt}>{(p) => <textarea {...p} rows={5} className="field" value={v.experience} onChange={ev("experience")} />}</Field>
    <Field label={c.quals} optional={opt}>{(p) => <textarea {...p} rows={2} className="field" value={v.qualifications} onChange={ev("qualifications")} />}</Field>
    <fieldset className="grid gap-5"><legend className="lbl !mb-3">{c.refs} <span className="font-normal text-mute">({opt})</span></legend><div className="grid gap-5 sm:grid-cols-2"><Field label={c.refName}>{(p) => <input {...p} className="field" value={v.ref_name} onChange={ev("ref_name")} />}</Field><Field label={c.refPhone}>{(p) => <input {...p} type="tel" dir="ltr" className="field rtl:text-right" value={v.ref_phone} onChange={ev("ref_phone")} />}</Field></div><Check checked={v.ref_ok} onChange={set("ref_ok") as never}>{c.refOk}</Check></fieldset>
    <Field label={c.cv} optional={opt} error={err.cv}>{(p) => <input {...p} ref={file} type="file" accept="application/pdf,image/jpeg,image/png" className="field !py-3" onChange={() => setErr((x) => ({ ...x, cv: "" }))} />}</Field>
    <Check checked={v.adult} onChange={set("adult") as never} error={err.adult}>{c.age}</Check>
    <Check checked={v.consent} onChange={set("consent") as never} error={err.consent}>{f.consent} <Link href={`/${l}/confidentialite`} target="_blank" className="link">{f.consentLink}</Link></Check>
    {fail && <div role="alert" className="border-s-2 border-alert ps-5"><p className="font-semibold">{f.errTitle}</p><p>{fail === "limit" ? f.limit : f.errText}</p></div>}
    <div className="flex flex-wrap items-center gap-5"><button className="btn" disabled={busy}>{busy ? f.sending : c.send}</button>{saved && <span className="hint">{c.saved}</span>}</div>
  </form>;
}
