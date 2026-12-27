import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Moves the element by `speed` × its distance from the viewport centre, on a single rAF loop.
 * Writes a CSS variable (--parallax) so layout stays in CSS. Off for reduced motion and small screens,
 * and reacts dynamically when the viewport crosses the breakpoint.
 */
export function useParallax(speed = 0.15) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      if (el) el.style.removeProperty('--parallax');
      return undefined;
    }
    const mq = window.matchMedia('(max-width: 900px)');
    let frame = 0;
    let active = false;

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      el.style.setProperty('--parallax', `${offset.toFixed(1)}px`);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    const enable = () => {
      if (active) return;
      active = true;
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    };
    const disable = () => {
      if (!active) return;
      active = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      el.style.removeProperty('--parallax');
    };
    const sync = () => (mq.matches ? disable() : enable());
    sync();
    mq.addEventListener('change', sync);
    return () => {
      disable();
      mq.removeEventListener('change', sync);
    };
  }, [speed, reduced]);
  return ref;
}
