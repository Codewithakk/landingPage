import Reveal from './Reveal';
import SplitText from './SplitText';

/** Eyebrow + title (+ optional lead) used by every section, so the hierarchy stays consistent. */
export default function SectionHeading({ id, eyebrow, title, lead, align = 'left', tone = 'light' }) {
  return (
    <header className={`section-heading section-heading--${align} section-heading--${tone}`}>
      {eyebrow && <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>}
      <SplitText as="h2" id={id ? `${id}-title` : undefined} text={title} className="section-title" />
      {lead && <Reveal as="p" className="lead" delay={150}>{lead}</Reveal>}
    </header>
  );
}
