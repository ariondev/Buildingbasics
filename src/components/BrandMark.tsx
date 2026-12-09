export function BrandMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} role="img" aria-label="Building Basics logo">
      <rect x="82" y="14" width="11" height="22" fill="var(--gold)" />
      <path d="M6 50 L60 8 L114 50" fill="none" stroke="var(--gold)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 90 H24 V48" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 66 L62 80 L98 44" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
