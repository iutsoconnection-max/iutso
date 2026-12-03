export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--mint)" />
          <stop offset="1" stopColor="var(--turquoise)" />
        </linearGradient>
      </defs>
      <rect x="3" y="4" width="8" height="16" rx="4" fill="url(#lg)" />
      <rect x="3" y="23" width="8" height="13" rx="4" fill="url(#lg)" opacity=".7" />
      <rect x="14" y="10" width="8" height="20" rx="4" fill="url(#lg)" opacity=".85" />
      <path d="M26 13 L37 20 L26 27 Z" fill="url(#lg)" />
      <circle cx="11" cy="20" r="2" fill="var(--foreground)" />
      <circle cx="22" cy="20" r="2" fill="var(--foreground)" />
    </svg>
  );
}
