import Logo from '../components/Logo';
import Icon from '../components/Icon';
import { NAV, COMPANIES, CONTACT } from '../data/content';

export default function Footer({ onPick }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p>A diversified business group headquartered in Dubai, United Arab Emirates.</p>
          <p className="site-footer__tag">Built on value. Driven by people.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="site-footer__h">Explore</h2>
          <ul>{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="site-footer__h">Companies</h2>
          <ul>
            {COMPANIES.map((c) => (
              <li key={c.id}>
                <a href="#companies" onClick={() => onPick?.(c.category)}>{c.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="site-footer__h">Contact</h2>
          <address>
            <span>{CONTACT.address}</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </address>
          <ul className="socials">
            {CONTACT.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={`Praya Holding on ${s.label}`}>
                  <Icon name={s.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} Praya Holding. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
