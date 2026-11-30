// Wordmark: a tiny layer-stack glyph plus the site name. The glyph repeats
// the cross-section motif at favicon scale.

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 28 28" aria-hidden="true" className="h-7 w-7 shrink-0">
        <rect x="1" y="1" width="26" height="26" fill="#FFFFFF" stroke="#1F272B" strokeWidth="1.5" />
        <line x1="5" y1="8" x2="23" y2="8" stroke="#1F272B" strokeWidth="2.5" />
        <rect x="5" y="10" width="18" height="3" fill="#CDD6D9" />
        <rect x="5" y="14" width="18" height="6" fill="#F3E3BE" stroke="#C08312" strokeWidth="0.5" />
        <path d="M 5 23 l 4 0 l 2 2.5 l 4 0 l 2 -2.5 l 4 0" fill="none" stroke="#5B6B72" strokeWidth="1.6" />
      </svg>
      <span className="font-display text-lg font-bold leading-none tracking-tight">
        Local Commercial Roofing
      </span>
    </span>
  );
}
