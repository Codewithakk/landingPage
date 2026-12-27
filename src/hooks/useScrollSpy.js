import { useEffect, useState } from 'react';

/** Id of the section currently in the middle of the viewport (for the active nav link). */
export function useScrollSpy(ids) {
  const [active, setActive] = useState('');
  const key = ids.join('|');
  useEffect(() => {
    const list = key ? key.split('|') : [];
    const els = list.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-42% 0px -52% 0px' });
    els.forEach((el) => io.observe(el));
    const onScrollTop = () => { if (window.scrollY < 160) setActive(''); };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [key]);
  return active;
}
