import { useEffect, useState } from 'react';
import Button from '../components/Button';
import SplitText from '../components/SplitText';
import { LogoMark } from '../components/Logo';
import { HERO, COMPANIES, CATEGORIES } from '../data/content';
import { useParallax } from '../hooks/useParallax';

/**
 * Group constellation: Praya Holding at the centre, the seven companies on an orbit around it,
 * linked to the parent. Hovering / focusing / tapping a company names it and its category.
 */
function Constellation() {
  const [active, setActive] = useState(null);
  const R = 200;
  const nodes = COMPANIES.map((c, i) => {
    const a = (i / COMPANIES.length) * Math.PI * 2 - Math.PI / 2;
    return { ...c, x: 260 + R * Math.cos(a), y: 260 + R * Math.sin(a) };
  });
  const cat = (id) => CATEGORIES.find((k) => k.id === id)?.title;
  const current = nodes.find((n) => n.id === active);
  const toggle = (id) => setActive((cur) => (cur === id ? null : id));

  return (
    <div className="constellation" onMouseLeave={() => setActive(null)}>
      <div className="constellation__stage">
        <svg viewBox="0 0 520 520" className="constellation__svg" role="group" aria-label="Praya Holding and its seven companies">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity=".35" />
              <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="260" r="120" fill="url(#glow)" className="constellation__glow" />
          <circle cx="260" cy="260" r="134" className="orbit orbit--inner" />
          <circle cx="260" cy="260" r={R} className="orbit orbit--outer" />
          <circle cx="260" cy="260" r="248" className="orbit orbit--far" />
          <g className="constellation__links" aria-hidden="true">
            {nodes.map((n, i) => (
              <line key={n.id} x1="260" y1="260" x2={n.x} y2={n.y} className={`link ${active === n.id ? 'is-hot' : ''}`} style={{ '--i': i }} />
            ))}
          </g>
          <g className="constellation__spin" aria-hidden="true">
            <circle cx="260" cy={260 - R} r="3.2" className="satellite" />
          </g>
          {nodes.map((n, i) => {
            const isHot = active === n.id;
            return (
              <g
                key={n.id}
                className={`node ${isHot ? 'is-hot' : ''}`}
                style={{ '--i': i }}
                tabIndex={0}
                role="button"
                aria-pressed={isHot}
                aria-label={`${n.name}, ${cat(n.category)}`}
                onMouseEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
                onClick={() => toggle(n.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(n.id);
                  }
                }}
              >
                <circle cx={n.x} cy={n.y} r="31" className="node__halo" />
                <circle cx={n.x} cy={n.y} r="24" className="node__disc" />
                <text x={n.x} y={n.y + 4.5} textAnchor="middle" className="node__text">{n.mark}</text>
              </g>
            );
          })}
        </svg>
        <div className="constellation__core" aria-hidden="true"><LogoMark size={68} /></div>
      </div>
      <p className="constellation__caption" aria-live="polite">
        {current ? (
          <><b>{current.name}</b><span>{cat(current.category)}</span></>
        ) : (
          <><b>Praya Holding</b><span>Parent group · 7 companies</span></>
        )}
      </p>
    </div>
  );
}

export default function Hero() {
  const visual = useParallax(0.07);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 180);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} id="top" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__sun" />
        <span className="hero__vignette" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="hero__title" aria-label={HERO.headline.join(' ')}>
            {HERO.headline.map((line, i) => (
              <SplitText key={line} text={line} className={`hero__line hero__line--${i}`} start={550 + i * 220} step={80} immediate={ready} />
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
