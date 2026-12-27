import { useEffect, useRef, useState } from 'react';
import Logo from '../components/Logo';
import Icon from '../components/Icon';
import { NAV, CONTACT } from '../data/content';
import { useScrollSpy } from '../hooks/useScrollSpy';

const IDS = NAV.map((n) => n.id);

/** Sticky header: transparent over the hero, frosted glass + progress hairline on scroll; full-screen menu on mobile. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const active = useScrollSpy(IDS);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, y / max));
      headerRef.current?.style.setProperty('--scroll-p', p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 901px)');
    const onBp = (e) => { if (e.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onBp);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onBp);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container site-header__inner">
        <a href="#top" className="site-header__brand" aria-label="Praya Holding, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className="site-nav" aria-label="Main">
          <ul id="site-menu" className="site-nav__list">
            {NAV.map((n, i) => (
              <li key={n.id} style={{ '--i': i }}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? 'is-active' : ''}
                  aria-current={active === n.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="site-nav__footer">
            <span>{CONTACT.address}</span>
            <a className="btn btn--small btn--ghost" href="#contact" onClick={() => setOpen(false)}>Contact the group</a>
          </div>
        </nav>
        <a className="btn btn--small site-header__cta" href="#contact">Contact the group</a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <span className="site-header__progress" aria-hidden="true" />
    </header>
  );
}
