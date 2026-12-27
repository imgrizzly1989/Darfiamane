"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AVAILABILITY, CITIES, CITY_NAME, LANGUAGES, SERVICES, SERVICE_NAME, isCity, isService, type City, type Locale, type Service } from "@/lib/domain";
import { QUESTIONS } from "@/content/questions";
import type { UI } from "@/content/ui";
import { track } from "@/lib/track";
import { submitRequest, type RequestInput } from "@/lib/public-actions";
import { waLink, waMessage } from "@/lib/wa";
import { Check, Field, Picks, Trap, toErr } from "./fields";

export type MatchText = Pick<UI, "form" | "match" | "consult" | "quick">;
const EMPTY = { service: "" as Service | "", city: "" as City | "", tier: "signature", headcount: "1", start_date: "", schedule: "", availability: "", languages: [] as string[], experience_min: "0", budget: "", message: "", name: "", phone: "", whatsapp: "", email: "", contact_pref: "whatsapp", consent: false, website: "" };
type V = typeof EMPTY;

export function MatchForm({ l, t, service, city, consult }: { l: Locale; t: MatchText; service?: Service; city?: City; consult?: boolean }) {
  const f = t.form, m = t.match, c = t.consult;
  const [v, setV] = useState<V>({ ...EMPTY, service: service ?? "", city: city ?? "", tier: consult ? "privilege" : "signature" });
  const [d, setD] = useState<Record<string, unknown>>(consult ? { roles: [] } : {});
  const [step, setStep] = useState(0), [err, setErr] = useState<Record<string, string>>({}), [busy, setBusy] = useState(false), [fail, setFail] = useState<"" | "limit" | "server">("");
  const [done, setDone] = useState<{ ref?: string; access?: string | null } | null>(null);
  const top = useRef<HTMLDivElement>(null), lock = useRef(false), started = useRef(false);
  const form = consult ? "privilege" : "client";
  const begin = () => { if (!started.current) { started.current = true; track("customer_form_start", { form, service: v.service, city: v.city, position: "formulaire" }); } };
  const set = <K extends keyof V>(k: K) => (x: V[K]) => { setV((p) => ({ ...p, [k]: x })); setErr((p) => ({ ...p, [k]: "" })); };
  const ev = (k: keyof V) => (e: { target: { value: string } }) => set(k)(e.target.value as never);

  useEffect(() => { // valeurs venues du module d'accueil ou d'un lien
    const q = new URLSearchParams(location.search), s = q.get("service") ?? "", ci = q.get("ville") ?? "", a = q.get("dispo") ?? "", da = q.get("date") ?? "";
    setV((p) => ({ ...p, service: isService(s) ? s : p.service, city: isCity(ci) ? ci : p.city, availability: a in AVAILABILITY ? a : p.availability, start_date: /^\d{4}-\d\d-\d\d$/.test(da) ? da : p.start_date, tier: q.get("offre") === "privilege" ? "privilege" : p.tier }));
  }, []);
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => { top.current?.scrollIntoView({ block: "start" }); top.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true }); }); };
  const steps = consult ? [c.roles, c.size, m.s4] : [m.s1, m.s2, m.s3, m.s4];
  const last = step === steps.length - 1;
  const check = () => {
    const e: Record<string, string> = {};
    if (step === 0) { if (!consult && !v.service) e.service = f.required; if (consult && !(d.roles as string[]).length) e.roles = f.required; if (!v.city) e.city = f.required; }
    if (last) { if (v.name.trim().length < 2) e.name = f.required; if (v.phone.replace(/\D/g, "").length < 8 && !/[٠-٩]{8}/.test(v.phone)) e.phone = f.badPhone; if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = f.badEmail; if (v.contact_pref === "email" && !v.email) e.email = f.required; if (!v.consent) e.consent = f.consentNeeded; }
    setErr(e); if (Object.keys(e).length) toErr(); return !Object.keys(e).length;
  };
  const summary = useMemo(() => [v.start_date && `${t.quick.date}: ${v.start_date}`, v.availability && `${t.quick.availability}: ${AVAILABILITY[v.availability][l]}`, v.schedule && `${m.schedule}: ${v.schedule}`, v.name && `${f.name}: ${v.name}`].filter(Boolean).join("\n"), [v]); // eslint-disable-line
  const svc = (consult ? (d.roles as Service[])[0] : v.service) as Service | "";
  const send = async () => {
    if (lock.current) return; // un double-clic ne crée jamais deux demandes
    lock.current = true; setBusy(true); setFail("");
    const d0 = { form, service: svc, city: v.city, position: "formulaire" }; track("customer_form_submit", d0);
    try {
      const r = await submitRequest({ ...v, service: svc, locale: l, consent: true, details: d } as RequestInput);
      if (r.ok) { track("customer_form_success", d0); setDone(r); requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" })); }
      else if (r.error === "fields") { track("customer_form_error", { ...d0, reason: "champs" }); setErr(Object.fromEntries(Object.entries(r.fields ?? {}).map(([k, x]) => [k, x === "phone" ? f.badPhone : x === "email" ? f.badEmail : f.required]))); toErr(); }
      else { track("customer_form_error", { ...d0, reason: r.error === "limit" ? "limite" : "serveur" }); setFail(r.error); }
    } catch { track("customer_form_error", { ...d0, reason: "serveur" }); setFail("server"); }
    lock.current = false; setBusy(false);
  };
  if (done) return <div ref={top} role="status" data-pos="confirmation" className="scroll-mt-28 max-w-[40rem]"><h2 className="d2">{m.doneTitle}</h2><p className="lead mt-5">{m.doneText}</p>{done.ref && <p className="mt-8 border-s-2 border-brass ps-5"><span className="block text-mute">{m.ref}</span><strong dir="ltr" className="text-2xl font-semibold tracking-wide">{done.ref}</strong></p>}
    <div className="mt-10 flex flex-wrap gap-4"><a className="btn" target="_blank" rel="noopener" href={waLink(waMessage(l, v.city, svc, done.ref ? `${m.ref}: ${done.ref}` : undefined))}>{m.doneWa}</a><Link className="btn btn-line" href={done.access ? `/acces/${done.access}` : "/connexion"} prefetch={false}>{m.track}</Link></div>{done.access && <p className="hint mt-4">{m.trackText}</p>}</div>;

  const opt = f.optional;
  return <form noValidate data-pos="formulaire" onFocus={begin} onSubmit={(e) => { e.preventDefault(); if (!check()) return; if (last) send(); else go(step + 1); }}>
    <div ref={top} className="scroll-mt-28"><p className="text-mute">{f.step} {step + 1} {f.of} {steps.length}</p><div className="mt-2.5 flex gap-1.5" aria-hidden="true">{steps.map((_, i) => <span key={i} className={`h-[3px] flex-1 transition-colors duration-500 ${i <= step ? "bg-forest" : "bg-sand"}`} />)}</div>
      <h2 tabIndex={-1} className="d3 mt-7 !outline-none">{steps[step]}</h2></div>
    <Trap value={v.website} onChange={set("website")} />
    <div className="mt-7 grid gap-8">
      {step === 0 && <>
        {consult ? <Picks multi legend={c.roles} options={SERVICES.map((s) => [s, SERVICE_NAME[s][l]])} value={d.roles as string[]} onChange={(x: string[]) => { setD((p) => ({ ...p, roles: x })); setErr({}); }} error={err.roles} />
          : <Picks legend={t.quick.service} options={SERVICES.map((s) => [s, SERVICE_NAME[s][l]])} value={v.service} onChange={(x: Service) => { set("service")(x); setD({}); track("service_selected", { form, service: x, position: "formulaire" }); }} error={err.service} />}
        <Picks legend={t.quick.city} options={CITIES.map((x) => [x, CITY_NAME[x][l]])} value={v.city} onChange={((x: City) => { set("city")(x); track("city_selected", { form, city: x, position: "formulaire" }); }) as never} error={err.city} />
        {!consult && <fieldset><legend className="lbl">{m.tier}</legend><div className="grid gap-3 sm:grid-cols-2">{([["signature", m.sig, m.sigT], ["privilege", m.priv, m.privT]] as const).map(([k, n, x]) => <label key={k} className="pick !block !px-5 !py-4"><input type="radio" name="tier" checked={v.tier === k} onChange={() => set("tier")(k)} /><span className="block font-serif text-2xl font-semibold" dir="ltr" style={{ textAlign: "start" }}>{n}</span><span className="mt-1 block opacity-80">{x}</span></label>)}</div></fieldset>}
        <Field label={m.headcount}>{(p) => <input {...p} type="number" inputMode="numeric" min={1} max={50} className="field max-w-36" value={v.headcount} onChange={ev("headcount")} />}</Field>
      </>}
      {step === 1 && !consult && v.service && QUESTIONS[v.service].map((q) => q.type === "one" || q.type === "many"
        ? <Picks key={q.key} multi={q.type === "many"} legend={q.label[l]} optional={opt} options={Object.entries(q.options!).map(([k, x]) => [k, x[l]])} value={(d[q.key] as string[]) ?? (q.type === "many" ? [] : "")} onChange={(x: unknown) => setD((p) => ({ ...p, [q.key]: x }))} />
        : <Field key={q.key} label={q.label[l]} hint={q.hint?.[l]} optional={opt}>{(p) => q.type === "number" ? <input {...p} type="number" inputMode="numeric" min={0} className="field max-w-44" value={(d[q.key] as string) ?? ""} onChange={(e) => setD((o) => ({ ...o, [q.key]: e.target.value }))} /> : <textarea {...p} rows={3} className="field" value={(d[q.key] as string) ?? ""} onChange={(e) => setD((o) => ({ ...o, [q.key]: e.target.value }))} />}</Field>)}
      {step === 1 && consult && <>
        {([["residence_desc", c.size, c.sizeHint], ["staff", c.staff, undefined], ["protocols", c.protocols, undefined]] as const).map(([k, n, h]) => <Field key={k} label={n} hint={h} optional={opt}>{(p) => <textarea {...p} rows={3} className="field" value={(d[k] as string) ?? ""} onChange={(e) => setD((o) => ({ ...o, [k]: e.target.value }))} />}</Field>)}
        <Check checked={!!d.coordination} onChange={(x) => setD((o) => ({ ...o, coordination: x }))}>{c.coord}</Check>
      </>}
      {((step === 2 && !consult) || (step === 1 && consult)) && <>
        <div className="grid gap-8 sm:grid-cols-2"><Field label={t.quick.date} optional={opt}>{(p) => <input {...p} type="date" className="field" value={v.start_date} onChange={ev("start_date")} />}</Field>
          <Field label={m.exp}>{(p) => <select {...p} className="field" value={v.experience_min} onChange={ev("experience_min")}>{Object.entries(m.expOpts).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>}</Field></div>
        <Picks legend={t.quick.availability} optional={opt} options={Object.entries(AVAILABILITY).map(([k, x]) => [k, x[l]])} value={v.availability} onChange={set("availability") as never} />
        <Field label={m.schedule} hint={m.scheduleHint} optional={opt}>{(p) => <input {...p} className="field" value={v.schedule} onChange={ev("schedule")} />}</Field>
        <Picks multi legend={m.languages} optional={opt} options={Object.entries(LANGUAGES).map(([k, x]) => [k, x[l]])} value={v.languages} onChange={set("languages") as never} />
        <Field label={m.budget} hint={m.budgetHint} optional={opt}>{(p) => <input {...p} className="field" value={v.budget} onChange={ev("budget")} />}</Field>
      </>}
      {last && <>
        <Field label={f.name} error={err.name}>{(p) => <input {...p} autoComplete="name" className="field" value={v.name} onChange={ev("name")} />}</Field>
        <div className="grid gap-8 sm:grid-cols-2"><Field label={f.phone} error={err.phone}>{(p) => <input {...p} type="tel" dir="ltr" autoComplete="tel" className="field rtl:text-right" value={v.phone} onChange={ev("phone")} />}</Field>
          <Field label={f.whatsapp} error={err.whatsapp} optional={opt}>{(p) => <input {...p} type="tel" dir="ltr" className="field rtl:text-right" value={v.whatsapp} onChange={ev("whatsapp")} />}</Field></div>
        <Picks legend={f.pref} options={Object.entries(f.prefs)} value={v.contact_pref} onChange={set("contact_pref") as never} />
        <Field label={f.email} error={err.email} optional={v.contact_pref === "email" ? undefined : opt}>{(p) => <input {...p} type="email" dir="ltr" autoComplete="email" className="field rtl:text-right" value={v.email} onChange={ev("email")} />}</Field>
        <Field label={m.message} optional={opt}>{(p) => <textarea {...p} rows={3} className="field" value={v.message} onChange={ev("message")} />}</Field>
        <Check checked={v.consent} onChange={set("consent") as never} error={err.consent}>{f.consent} <Link href={`/${l}/confidentialite`} target="_blank" className="link">{f.consentLink}</Link></Check>
      </>}
    </div>
    {fail && <div role="alert" className="mt-8 border-s-2 border-alert ps-5"><p className="font-semibold">{f.errTitle}</p><p className="mt-1">{fail === "limit" ? f.limit : f.errText}</p><a className="btn btn-line mt-4" target="_blank" rel="noopener" href={waLink(waMessage(l, v.city, svc, summary))}>{f.errWa}</a></div>}
    <div className="mt-10 flex flex-wrap items-center gap-4"><button className="btn" disabled={busy}>{busy ? f.sending : last ? (consult ? c.send : f.send) : f.next}</button>{step > 0 && <button type="button" className="link min-h-11 px-2" onClick={() => go(step - 1)}>{f.back}</button>}</div>
  </form>;
}
