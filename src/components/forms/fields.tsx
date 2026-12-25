"use client";
import { useId, type ReactNode } from "react";
export const Field = ({ label, hint, error, optional, children }: { label: string; hint?: string; error?: string; optional?: string; children: (p: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => ReactNode }) => {
  const id = useId(), d = [hint && id + "h", error && id + "e"].filter(Boolean).join(" ") || undefined;
  return <div data-err={error ? "" : undefined}><label htmlFor={id} className="lbl">{label}{optional && <span className="font-normal text-mute"> ({optional})</span>}</label>{hint && <p id={id + "h"} className="hint -mt-1 mb-2">{hint}</p>}{children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": d })}{error && <p id={id + "e"} className="err">{error}</p>}</div>;
};
export function Picks({ legend, options, value, onChange, multi, error, optional }: { legend: string; options: [string, string][]; value: string | string[]; onChange: (v: never) => void; multi?: boolean; error?: string; optional?: string }) {
  const name = useId();
  const on = (k: string) => multi ? (value as string[]).includes(k) : value === k;
  const set = (k: string) => (onChange as (v: unknown) => void)(multi ? (on(k) ? (value as string[]).filter((x) => x !== k) : [...(value as string[]), k]) : k);
  return <fieldset data-err={error ? "" : undefined}><legend className="lbl">{legend}{optional && <span className="font-normal text-mute"> ({optional})</span>}</legend><div className="flex flex-wrap gap-2.5">{options.map(([k, n]) => <label key={k} className="pick"><input type={multi ? "checkbox" : "radio"} name={name} checked={on(k)} onChange={() => set(k)} />{n}</label>)}</div>{error && <p className="err">{error}</p>}</fieldset>;
}
export const Check = ({ checked, onChange, error, children }: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: ReactNode }) => <div data-err={error ? "" : undefined}><label className="check"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={error ? true : undefined} /><span>{children}</span></label>{error && <p className="err">{error}</p>}</div>;
/** Champ piège : invisible pour les personnes, rempli par les robots. */
export const Trap = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => <div aria-hidden="true" className="absolute -start-[200vw] h-0 overflow-hidden"><label>Site web<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label></div>;
export const toErr = () => requestAnimationFrame(() => { const el = document.querySelector<HTMLElement>("[data-err]"); el?.scrollIntoView({ block: "center" }); el?.querySelector<HTMLElement>("input,select,textarea")?.focus({ preventScroll: true }); });
