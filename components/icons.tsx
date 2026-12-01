type P = { className?: string };

export const Check = (p: P) => (
  <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Search = (p: P) => (
  <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const Cursor = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#2563eb" aria-hidden>
    <path d="M4 3l16 8-7 2-2 7z" />
  </svg>
);

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;

export const FeatureIcons = {
  design: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </svg>
  ),
  media: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
    </svg>
  ),
  blog: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <path d="M4 6h16M4 12h10M4 18h7" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z" />
    </svg>
  ),
  docs: (
    <svg viewBox="0 0 24 24" {...line} aria-hidden>
      <path d="M6 3h9l3 3v15H6z" />
      <path d="M9 11h6M9 15h6" />
    </svg>
  ),
};
