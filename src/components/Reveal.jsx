import { useInView } from '../hooks/useInView';

/**
 * Fades / slides its children in when scrolled into view. `delay` (ms) staggers siblings.
 * Rendered as any tag (`as`) so it does not add wrapper divs where semantics matter.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
