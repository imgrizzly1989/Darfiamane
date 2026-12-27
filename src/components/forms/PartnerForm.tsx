"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/domain";
import type { UI } from "@/content/ui";
import { track } from "@/lib/track";
import { submitPartner, type PartnerInput } from "@/lib/public-actions";
import { waLink } from "@/lib/wa";
import { Check, Field, Trap, toErr } from "./fields";
export type PartnerText = Pick<UI, "form" | "partnerForm"> & { kinds: UI["partners"]["kinds"]; city: string };
export function PartnerForm({ l, t }: { l: Locale; t: PartnerText }) {
  const f = t.form, p = t.partnerForm, lock = useRef(false);
  const [v, setV] = useState({ company: "", kind: "immobilier", city: "", name: "", phone: "", email: "", message: "", consent: false, website: "" });
  const [err, setErr] = useState<Record<string, string>>({}), [busy, setBusy] = useState(false), [fail, setFail] = useState(""), [done, setDone] = useState(false);
  const ev = (k: string) => (e: { target: { value: string } }) => { setV((o) => ({ ...o, [k]: e.target.value })); setErr((o) => ({ ...o, [k]: "" })); };
  if (done) return <div role="status"><h2 className="d3">{p.done}</h2><p className="mt-3">{p.doneText}</p></div>;
  return <form noValidate className="grid gap-7" onSubmit={async (e) => {
    e.preventDefault(); const x: Record<string, string> = {};
    if (v.company.trim().length < 2) x.company = f.required; if (v.name.trim().length < 2) x.name = f.required; if (v.phone.replace(/\D/g, "").length < 8) x.phone = f.badPhone; if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) x.email = f.badEmail; if (!v.consent) x.consent = f.consentNeeded;
    setErr(x); if (Object.keys(x).length) return toErr();
    if (lock.current) return; lock.current = true; setBusy(true); setFail("");
    try { const r = await submitPartner(v as PartnerInput); if (r.ok) { track("partner_form_success", { form: "partenaire", position: "formulaire" }); setDone(true); } else if (r.error === "fields") { setErr(Object.fromEntries(Object.entries(r.fields ?? {}).map(([k, y]) => [k, y === "phone" ? f.badPhone : y === "email" ? f.badEmail : f.required]))); toErr(); } else setFail(r.error); } catch { setFail("server"); }
    lock.current = false; setBusy(false);
  }}>
    <Trap value={v.website} onChange={(x) => setV((o) => ({ ...o, website: x }))} />
    <div className="grid gap-7 sm:grid-cols-2"><Field label={p.company} error={err.company}>{(q) => <input {...q} autoComplete="organization" className="field" value={v.company} onChange={ev("company")} />}</Field><Field label={p.kind}>{(q) => <select {...q} className="field" value={v.kind} onChange={ev("kind")}>{Object.entries(t.kinds).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>}</Field>
      <Field label={f.name} error={err.name}>{(q) => <input {...q} autoComplete="name" className="field" value={v.name} onChange={ev("name")} />}</Field><Field label={f.phone} error={err.phone}>{(q) => <input {...q} type="tel" dir="ltr" autoComplete="tel" className="field rtl:text-right" value={v.phone} onChange={ev("phone")} />}</Field>
      <Field label={f.email} optional={f.optional} error={err.email}>{(q) => <input {...q} type="email" dir="ltr" autoComplete="email" className="field rtl:text-right" value={v.email} onChange={ev("email")} />}</Field><Field label={t.city} optional={f.optional}>{(q) => <input {...q} className="field" value={v.city} onChange={ev("city")} />}</Field></div>
    <Field label={p.message} optional={f.optional}>{(q) => <textarea {...q} rows={5} className="field" value={v.message} onChange={ev("message")} />}</Field>
    <Check checked={v.consent} onChange={(x) => { setV((o) => ({ ...o, consent: x })); setErr((o) => ({ ...o, consent: "" })); }} error={err.consent}>{f.consent} <Link href={`/${l}/confidentialite`} target="_blank" className="link">{f.consentLink}</Link></Check>
    {fail && <div role="alert" className="border-s-2 border-alert ps-5"><p className="font-semibold">{f.errTitle}</p><p>{fail === "limit" ? f.limit : f.errText}</p><a className="link mt-3 inline-block" target="_blank" rel="noopener" href={waLink(`Darfiamane\n${p.company}: ${v.company}\n${v.message}`)}>{f.errWa}</a></div>}
    <div><button className="btn" disabled={busy}>{busy ? f.sending : p.send}</button></div>
  </form>;
}
