import { useEffect, useState } from 'react';
import Logo from '../components/Logo';
import Icon from '../components/Icon';
import { NAV } from '../data/content';
import { useScrollSpy } from '../hooks/useScrollSpy';

const IDS = NAV.map((n) => n.id);

/** Sticky header: transparent over the hero, solid after scrolling; full-screen menu on mobile. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container site-header__inner">
        <a href="#top" className="site-header__brand" aria-label="Praya Holding, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className="site-nav" aria-label="Main">
          <ul id="site-menu" className="site-nav__list">
            {NAV.map((n, i) => (
              <li key={n.id} style={{ '--i': i }}>
                <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--small site-header__cta" href="#contact">Contact the group</a>
        <button
          type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
