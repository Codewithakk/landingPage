import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { CompanyMark, LogoMark } from '../components/Logo';
import { CATEGORIES, COMPANIES } from '../data/content';

/**
 * The group structure: Praya Holding as the parent, the seven companies beneath it.
 * A category filter (also set by clicking a category card) highlights the matching companies;
 * the others dim smoothly but stay visible so the full group is always shown.
 */
export default function Companies({ filter, setFilter }) {
  const catTitle = (id) => CATEGORIES.find((c) => c.id === id)?.title;
  const matchCount = filter ? COMPANIES.filter((c) => c.category === filter).length : COMPANIES.length;

  return (
    <section className="section companies" id="companies" aria-labelledby="companies-title">
      <div className="container">
        <SectionHeading
          id="companies" eyebrow="Our companies" tone="dark" align="center"
          title="Seven companies. One parent group."
          lead="Each company operates independently in its field, supported by the direction and values of Praya Holding."
        />

        <Reveal className="tree__parent">
          <span className="tree__parent-mark"><LogoMark size={44} /></span>
          <span><b>Praya Holding</b><small>Parent group · Dubai, UAE</small></span>
        </Reveal>
        <div className="tree__trunk" aria-hidden="true" />

        <div className="filters" role="group" aria-label="Filter companies by category">
          <button type="button" className={`chip ${!filter ? 'is-on' : ''}`} aria-pressed={!filter} onClick={() => setFilter(null)}>All</button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip ${filter === c.id ? 'is-on' : ''}`}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(filter === c.id ? null : c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <p className="filters__meta" aria-live="polite">
          {filter ? (
            <>
              <span>Showing {matchCount} of {COMPANIES.length} companies</span>
              <button type="button" className="filters__clear" onClick={() => setFilter(null)}>Show all</button>
            </>
          ) : (
            <span>All {COMPANIES.length} companies across {CATEGORIES.length} categories</span>
          )}
        </p>

        <ul className="company-grid">
          {COMPANIES.map((c, i) => {
            const dim = filter && c.category !== filter;
            const featured = i === COMPANIES.length - 1;
            return (
              <Reveal
                as="li"
                key={c.id}
                delay={(i % 4) * 70}
                className={`company ${featured ? 'company--featured' : ''} ${dim ? 'is-dim' : ''} ${filter && !dim ? 'is-match' : ''}`}
              >
                <article className="company__card" aria-label={`${c.name}, ${catTitle(c.category)}`} tabIndex={dim ? -1 : 0}>
                  <CompanyMark mark={c.mark} size={featured ? 64 : 56} />
                  <div className="company__body">
                    <h3 className="company__name">{c.name}</h3>
                    <p className="company__cat">{catTitle(c.category)}</p>
                  </div>
                  {featured && <span className="company__watermark" aria-hidden="true">{c.mark}</span>}
                  <span className="company__line" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </ul>
        <p className="companies__note">Company logos shown as monograms until official artwork is supplied.</p>
      </div>
    </section>
  );
}
