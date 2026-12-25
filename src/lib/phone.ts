/** Normalise au format international sans « + ». Les numéros marocains locaux (06…, 07…, 05…) reçoivent 212. */
export function normalisePhone(raw: string): string | null {
  const latin = raw.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  let p = latin.replace(/[^\d+]/g, "");
  if (p.startsWith("+")) p = p.slice(1);
  else if (p.startsWith("00")) p = p.slice(2);
  else if (/^0[5-8]\d{8}$/.test(p)) p = "212" + p.slice(1);
  else if (/^[67]\d{8}$/.test(p)) p = "212" + p;
  p = p.replace(/^2120/, "212").replace(/\D/g, "");
  if (p.startsWith("212")) return /^212[5-8]\d{8}$/.test(p) ? p : null;
  return /^[1-9]\d{7,14}$/.test(p) ? p : null;
}
