import { useEffect, useState } from 'react';
import { LogoMark } from '../components/Logo';

/**
 * Short page-entry transition (≈1.2 s total): the mark draws, then a curtain lifts.
 * Skipped entirely for reduced motion. Never blocks content for long.
 */
export default function Loader() {
  const [phase, setPhase] = useState('in');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('done'); return undefined; }
    const t1 = setTimeout(() => setPhase('out'), 550);
    const t2 = setTimeout(() => setPhase('done'), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (phase === 'done') return null;
  return (
    <div className={`loader loader--${phase}`} aria-hidden="true">
      <div className="loader__mark"><LogoMark size={64} /></div>
    </div>
  );
}
