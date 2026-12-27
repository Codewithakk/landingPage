import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { CATEGORIES, COMPANIES } from '../data/content';

/** Abstract artwork per category (SVG, so no stock photos). It zooms and shifts on hover. */
function Art({ kind }) {
  const shapes = {
    people: <><circle cx="70" cy="60" r="26" /><circle cx="130" cy="70" r="18" /><path d="M20 150c10-40 40-60 50-60s40 20 50 60" /><path d="M110 150c6-30 20-44 30-44s28 14 34 44" /></>,
    compass: <><circle cx="100" cy="80" r="56" /><circle cx="100" cy="80" r="36" /><path d="M128 52l-18 38-38 18 18-38z" /></>,
    pulse: <><path d="M0 90h50l14-40 22 80 18-56 12 16h84" /><circle cx="160" cy="40" r="10" /></>,
    trade: <><path d="M20 60h140l-26-26M180 110H40l26 26" /><rect x="70" y="72" width="60" height="24" rx="2" /></>,
    building: <><path d="M40 150V60l40-20v110M80 150V30l50 20v100M130 150V80l35 12v58" /><path d="M20 150h170" /></>,
    chip: <><rect x="62" y="42" width="76" height="76" rx="6" /><rect x="84" y="64" width="32" height="32" /><path d="M78 20v22M100 20v22M122 20v22M78 118v22M100 118v22M122 118v22M40 64h22M40 96h22M138 64h22M138 96h22" /></>,
  };
  return (
    <svg className="category__art" viewBox="0 0 200 160" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1">{shapes[kind]}</g>
    </svg>
  );
}

const nameOf = (id) => COMPANIES.find((c) => c.id === id)?.name;

export default function Categories({ onPick }) {
  return (
    <section className="section categories" id="businesses" aria-labelledby="businesses-title">
      <div className="container">
        <SectionHeading
          id="businesses" eyebrow="Business categories" title="Six industries, one group."
          lead="Our companies are organised into six business categories. Select a category to see the companies within it."
        />
        <ul className="category-grid">
          {CATEGORIES.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 110} className="category">
              <a href="#companies" className="category__link" onClick={() => onPick(c.id)} aria-describedby={`cat-${c.id}-co`}>
                <div className="category__media">
                  <span className="category__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <Art kind={c.icon} />
                </div>
                <div className="category__body">
                  <span className="category__icon"><Icon name={c.icon} /></span>
                  <h3 className="category__title">{c.title}</h3>
                  <p className="category__text">{c.text}</p>
                  <p className="category__companies" id={`cat-${c.id}-co`}>
                    {c.companies.map(nameOf).join(' · ')}
                  </p>
                  <span className="category__more">View companies <Icon name="arrow" size={18} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
