import { useEffect, useState } from 'react';
import Button from '../components/Button';
import SplitText from '../components/SplitText';
import { LogoMark } from '../components/Logo';
import { HERO, COMPANIES, CATEGORIES } from '../data/content';
import { useParallax } from '../hooks/useParallax';

/**
 * Group constellation: Praya Holding at the centre, the seven companies on an orbit around it,
 * linked to the parent. Hovering / focusing a company names it and its category.
 */
function Constellation() {
  const [hover, setHover] = useState(null);
  const R = 205;
  const nodes = COMPANIES.map((c, i) => {
    const a = (i / COMPANIES.length) * Math.PI * 2 - Math.PI / 2;
    return { ...c, x: 260 + R * Math.cos(a), y: 260 + R * Math.sin(a) };
  });
  const cat = (id) => CATEGORIES.find((k) => k.id === id)?.title;
  const current = nodes.find((n) => n.id === hover);
  return (
    <div className="constellation" onMouseLeave={() => setHover(null)}>
      <svg viewBox="0 0 520 520" className="constellation__svg" role="img" aria-labelledby="constellation-title">
        <title id="constellation-title">Praya Holding at the centre of its seven companies</title>
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--gold)" stopOpacity=".35" />
            <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="120" fill="url(#glow)" className="constellation__glow" />
        <circle cx="260" cy="260" r="135" className="orbit orbit--inner" />
        <circle cx="260" cy="260" r={R} className="orbit orbit--outer" />
        <circle cx="260" cy="260" r="250" className="orbit orbit--far" />
        <g className="constellation__links">
          {nodes.map((n, i) => (
            <line key={n.id} x1="260" y1="260" x2={n.x} y2={n.y} className={`link ${hover === n.id ? 'is-hot' : ''}`} style={{ '--i': i }} />
          ))}
        </g>
        <g className="constellation__spin">
          <circle cx="260" cy="55" r="3" className="satellite" />
        </g>
        {nodes.map((n, i) => (
          <g
            key={n.id} className={`node ${hover === n.id ? 'is-hot' : ''}`} style={{ '--i': i }} tabIndex={0}
            onMouseEnter={() => setHover(n.id)} onFocus={() => setHover(n.id)} onBlur={() => setHover(null)}
            aria-label={`${n.name}, ${cat(n.category)}`} role="img"
          >
            <circle cx={n.x} cy={n.y} r="24" className="node__disc" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" className="node__text">{n.mark}</text>
          </g>
        ))}
      </svg>
      <div className="constellation__core" aria-hidden="true"><LogoMark size={68} /></div>
      <p className="constellation__caption" aria-live="polite">
        {current ? <><b>{current.name}</b><span>{cat(current.category)}</span></> : <><b>Praya Holding</b><span>Parent group · 7 companies</span></>}
      </p>
    </div>
  );
}

export default function Hero() {
  const visual = useParallax(0.08);
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 300); return () => clearTimeout(t); }, []);
  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} id="top" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true"><span className="hero__grid" /><span className="hero__sun" /></div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="hero__title" aria-label={HERO.headline.join(' ')}>
            {HERO.headline.map((line, i) => (
              <SplitText key={line} text={line} className={`hero__line hero__line--${i}`} start={900 + i * 260} step={90} immediate={ready} />
            ))}
          </h1>
          <p className="hero__text">{HERO.text}</p>
          <div className="hero__actions">
            <Button href={HERO.cta.href}>{HERO.cta.label}</Button>
            <Button href={HERO.secondary.href} variant="text">{HERO.secondary.label}</Button>
          </div>
        </div>
        <div className="hero__visual" ref={visual}>
          <Constellation />
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to the group introduction"><span /></a>
    </section>
  );
}
