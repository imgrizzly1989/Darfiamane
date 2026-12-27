"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CITIES, CITY_NAME, SERVICES, SERVICE_NAME, type City, type Locale, type Service } from "@/lib/domain";
import { waLink, waMessage } from "@/lib/wa";
import { context } from "@/lib/track";
/** Seuls les textes affichés ici, dans la langue de la page. */
export type WaText = { open: string; title: string; text: string; go: string; city: string; service: string; any: string; close: string; find: string };

export const WaIcon = ({ className = "size-5" }: { className?: string }) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M12 2.200A9.800 9.800 0 0 0 3.600 17L2.200 21.800l4.900-1.300A9.800 9.800 0 1 0 12 2.200Zm0 1.800a8 8 0 1 1-4.200 14.800l-.350-.200-2.700.700.700-2.600-.230-.370A8 8 0 0 1 12 4Zm-3.300 3.700c-.200 0-.500.080-.750.360-.260.280-.980.950-.980 2.300 0 1.360 1 2.670 1.130 2.850.140.190 1.930 3.080 4.760 4.200 2.350.920 2.830.740 3.340.700.510-.050 1.640-.670 1.870-1.320.230-.650.230-1.200.160-1.320-.070-.120-.260-.190-.540-.330-.280-.140-1.640-.810-1.900-.900-.250-.100-.440-.140-.620.140-.190.280-.720.900-.880 1.090-.160.180-.320.200-.600.070-.280-.140-1.170-.430-2.230-1.380-.830-.730-1.380-1.640-1.540-1.920-.160-.280-.020-.430.120-.570.130-.120.280-.320.420-.480.140-.160.180-.280.280-.470.090-.180.040-.340-.030-.480-.070-.140-.610-1.520-.850-2.070-.220-.530-.450-.460-.620-.470z" /></svg>;

const useGuess = (): [City | "", Service | ""] => { const c = context(usePathname()); return [c.city as City | "", c.service as Service | ""]; };

export function WhatsAppForm({ l, t }: { l: Locale; t: WaText }) {
  const id = useId(), guess = useGuess();
  const [city, setCity] = useState<City | "">(guess[0]), [service, setService] = useState<Service | "">(guess[1]);
  useEffect(() => { setCity(guess[0]); setService(guess[1]); }, [guess[0], guess[1]]); // eslint-disable-line
  return <div className="grid gap-4">
    <div><label className="lbl" htmlFor={id + "c"}>{t.city}</label><select id={id + "c"} className="field" value={city} onChange={(e) => setCity(e.target.value as City)}><option value="">{t.any}</option>{CITIES.map((c) => <option key={c} value={c}>{CITY_NAME[c][l]}</option>)}</select></div>
    <div><label className="lbl" htmlFor={id + "s"}>{t.service}</label><select id={id + "s"} className="field" value={service} onChange={(e) => setService(e.target.value as Service)}><option value="">{t.any}</option>{SERVICES.map((s) => <option key={s} value={s}>{SERVICE_NAME[s][l]}</option>)}</select></div>
    <a className="btn gap-2.5" data-city={city || undefined} data-service={service || undefined} href={waLink(waMessage(l, city, service))} target="_blank" rel="noopener"><WaIcon />{t.go}</a>
  </div>;
}

export function WhatsAppDock({ l, t }: { l: Locale; t: WaText }) {
  const path = usePathname(), ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.close(); }, [path]);
  const form = /\/(recherche|carrieres|consultation|partenaires)$/.test(path);
  // Sur une page qui contient déjà le formulaire, le bouton y mène ; sur une page ville, la ville est transmise.
  const [city, service] = useGuess(), find = service ? "#demande" : `/${l}/recherche${city ? `?ville=${city}` : ""}`;
  const open = () => ref.current?.showModal();
  return <>
    {!form && <button type="button" onClick={open} className="on-dark fixed end-7 bottom-7 z-30 hidden min-h-13 items-center gap-2.5 rounded-sm border border-ivory/30 bg-forest px-5 font-semibold text-ivory shadow-[0_8px_28px_rgb(32_36_32/.22)] transition-colors hover:bg-ink md:inline-flex"><WaIcon />{t.open}</button>}
    {!form && <div data-pos="barre" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-sand bg-ivory pb-[env(safe-area-inset-bottom)] md:hidden">
      <Link href={find} className="flex min-h-14 flex-1 items-center justify-center bg-forest font-semibold text-ivory">{t.find}</Link>
      <button type="button" onClick={open} className="flex min-h-14 items-center gap-2 px-5 font-semibold text-forest"><WaIcon />{t.open}</button>
    </div>}
    <dialog ref={ref} data-pos="fenetre" aria-labelledby="wa-title" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }} className="m-auto w-[min(100%-2rem,27rem)] rounded-sm bg-ivory p-0 text-ink backdrop:bg-ink/55">
      <div className="p-7 md:p-9">
        <h2 id="wa-title" className="d3">{t.title}</h2>
        <p className="hint mt-2 mb-6 !text-base">{t.text}</p>
        <WhatsAppForm l={l} t={t} />
        <button type="button" className="link mx-auto mt-5 block min-h-11" onClick={() => ref.current?.close()}>{t.close}</button>
      </div>
    </dialog>
  </>;
}
