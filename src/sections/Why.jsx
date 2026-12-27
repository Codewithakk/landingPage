import { useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { WHY } from '../data/content';

/** Five differentiators as an accessible accordion on mobile and a hover/focus list on desktop. */
export default function Why() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__head">
          <SectionHeading id="why" eyebrow="Why Praya Holding" title="What sets the group apart." />
          <Reveal as="p" className="why__current" aria-hidden="true" delay={200}>
            <span key={open} className="why__num">0{open + 1}</span>
            <span className="why__of">/ 0{WHY.length}</span>
          </Reveal>
        </div>
        <ol className="why__list">
          {WHY.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 90} className={`why__item ${open === i ? 'is-open' : ''}`}>
              <h3 className="why__title">
                <button
                  type="button" aria-expanded={open === i} aria-controls={`why-${i}`} id={`why-btn-${i}`}
                  onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)}
                >
                  <span className="why__index">0{i + 1}</span>
                  <span className="why__label">{w.title}</span>
                  <span className="why__plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="why__panel" id={`why-${i}`} role="region" aria-labelledby={`why-btn-${i}`}>
                <div><p>{w.text}</p></div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
