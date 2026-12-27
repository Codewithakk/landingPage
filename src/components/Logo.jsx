/** Praya Holding wordmark: a geometric "P" built from a square and an arc, the group frame around it. */
export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo-mark">
      <rect x="1" y="1" width="38" height="38" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5" />
      <path d="M13 30V10h8.5a6.5 6.5 0 010 13H13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="27.5" cy="29" r="1.8" fill="var(--gold)" />
    </svg>
  );
}

export default function Logo({ compact = false }) {
  return (
    <span className="logo">
      <LogoMark />
      {!compact && (
        <span className="logo__text">
          <span className="logo__name">PRAYA</span>
          <span className="logo__sub">HOLDING</span>
        </span>
      )}
    </span>
  );
}

/** Typographic company mark, used until official logo files are supplied. */
export function CompanyMark({ mark, size = 56 }) {
  return (
    <span className="company-mark" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 56 56" width={size} height={size}>
        <circle cx="28" cy="28" r="26.5" fill="none" stroke="currentColor" strokeWidth="1" opacity=".35" />
        <circle cx="28" cy="28" r="21" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2 3" className="company-mark__ring" />
        <text x="28" y="33.5" textAnchor="middle" className="company-mark__text">{mark}</text>
      </svg>
    </span>
  );
}
