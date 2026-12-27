import { Fragment } from 'react';
import { useInView } from '../hooks/useInView';

/**
 * Animated text reveal: each word rises from a mask, staggered. Screen readers get the plain text once
 * (aria-label); the animated words are aria-hidden. Spaces sit between the masks so they never collapse.
 */
export default function SplitText({ text, as: Tag = 'span', className = '', start = 0, step = 70, immediate = false, id }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const words = String(text).split(' ');
  return (
    <Tag ref={ref} id={id} className={`split ${inView || immediate ? 'is-in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="split__mask" aria-hidden="true">
            <span className="split__word" style={{ '--delay': `${start + i * step}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
