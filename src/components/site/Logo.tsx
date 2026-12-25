/** Wordmark et monogramme provisoires : à remplacer si un logo officiel est fourni. */
export function Mark({ className = "h-7" }: { className?: string }) {
  return <svg viewBox="0 0 34 40" className={className} fill="currentColor" aria-hidden="true"><path d="M1 40V17a16 16 0 0 1 32 0v23h-3.400V17a12.600 12.600 0 0 0-25.200 0v23z" /><path d="M9 40V17a8 8 0 0 1 11-7.400V40z" /></svg>;
}
export function Logo() {
  return <span className="inline-flex items-center gap-3" dir="ltr"><Mark /><span className="text-[1.55rem] leading-none tracking-[-0.01em]" style={{ fontFamily: "var(--f-serif)", fontWeight: 600 }}>Darfiamane</span></span>;
}
