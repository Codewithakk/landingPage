/** Line icons drawn for this site (no icon library). */
const PATHS = {
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <circle cx="17" cy="9" r="2.4" /><path d="M15.5 14.2c2.4-.3 4.4 1.2 5 4.3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /><circle cx="12" cy="12" r=".6" />
    </>
  ),
  pulse: (
    <>
      <path d="M3 12h4l2.2-5 3.6 10 2.4-5H21" />
    </>
  ),
  trade: (
    <>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
    </>
  ),
  building: (
    <>
      <path d="M5 20V6l7-3 7 3v14" /><path d="M3 20h18M9 9h1.5M13.5 9H15M9 13h1.5M13.5 13H15M11 20v-3h2v3" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 10h4v4h-4zM9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10M11 12.8c0-1.6 1.1-2.8 2.6-2.8s2.4 1 2.4 2.8v3.7" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r=".5" />
    </>
  ),
  x: <path d="M4 4l16 16M20 4L4 20" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

export default function Icon({ name, size = 24, className = '', title }) {
  return (
    <svg
      className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'} aria-label={title}
    >
      {PATHS[name]}
    </svg>
  );
}
