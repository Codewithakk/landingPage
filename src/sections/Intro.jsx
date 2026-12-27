import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { INTRO, FACTS } from '../data/content';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

function Fact({ value, label, start, index }) {
  const n = useCountUp(value, start, 900 + index * 250);
  return (
    <div className="fact">
      <dt className="fact__label">{label}</dt>
      <dd className="fact__value" aria-label={String(value)}><span aria-hidden="true">{String(n).padStart(2, '0')}</span></dd>
    </div>
  );
}

export default function Intro() {
  const [factsRef, factsIn] = useInView({ threshold: 0.4 });
  return (
    <section className="section intro" id="about" aria-labelledby="about-title">
      <div className="container intro__grid">
        <div className="intro__head">
          <SectionHeading id="about" eyebrow={INTRO.eyebrow} title={INTRO.title} />
        </div>
        <div className="intro__body">
          {INTRO.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 120} className={i === 0 ? 'intro__lede' : ''}>{p}</Reveal>
          ))}
          <Reveal delay={260}><Button href={INTRO.link.href} variant="text">{INTRO.link.label}</Button></Reveal>
        </div>
      </div>
      <div className="container">
        <ul className="pillars">
          {INTRO.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="pillar">
              <span className="pillar__index">0{i + 1}</span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </Reveal>
          ))}
        </ul>
        <dl className="facts" ref={factsRef}>
          {FACTS.map((f, i) => <Fact key={f.label} {...f} start={factsIn} index={i} />)}
        </dl>
      </div>
    </section>
  );
}
