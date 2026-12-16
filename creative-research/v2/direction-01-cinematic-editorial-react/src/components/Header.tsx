import { useRef, useState } from 'react';
import { Link, useRoute } from '../router/Router';
import { setManualReducedMotion, useManualReducedMotion, useReducedMotion } from '../hooks/useMotionPrefs';
import './Header.css';

const NAV = [
  { to: '/selected', label: 'Selected Works', match: (n: string) => n === 'selected' },
  { to: '/work', label: 'Archive', match: (n: string) => n === 'work' },
  { to: '/capabilities', label: 'Capabilities', match: () => false },
  { to: '/about', label: 'About', match: () => false },
  { to: '/contact', label: 'Contact', match: () => false },
] as const;

function MotionToggle({ className = '' }: { className?: string }) {
  const manual = useManualReducedMotion();
  const system = useReducedMotion() && !manual;
  return (
    <button type="button" className={`mtoggle ${className}`} aria-pressed={manual || system} onClick={() => setManualReducedMotion(!manual)}
      title={system ? 'Your system already asks for reduced motion' : undefined}>
      <span className="mtoggle__box" aria-hidden="true" />
      Reduce motion
    </button>
  );
}

export function Header() {
  const { route } = useRoute();
  const dialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const current = route.name === 'work' || route.name === 'project' ? 'work' : route.name === 'home' ? (route.section ?? '') : '';
  const open = () => { dialog.current?.showModal(); setMenuOpen(true); };
  const close = () => { dialog.current?.close(); };

  return (
    <header className="hdr s-dark" style={{ viewTransitionName: 'site-header' }}>
      <div className="hdr__bar">
        <Link to="/" className="hdr__brand" aria-label="Ninh Phan Quang Hieu, home">
          <span className="hdr__mark" aria-hidden="true" />
          <span className="hdr__name disp">Ninh Phan Quang Hiếu</span>
          <span className="hdr__tag mono">Portfolio V2 / 01</span>
        </Link>
        <nav className="hdr__nav" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} aria-current={n.match(current) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <MotionToggle className="hdr__rm" />
        <button type="button" className="hdr__menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={open}>
          Menu
        </button>
      </div>
      <dialog ref={dialog} className="menu s-dark" aria-label="Site menu" onClose={() => setMenuOpen(false)}
        onClick={(e) => { if (e.target === dialog.current) close(); }}>
        <div className="menu__head">
          <span className="eyebrow">Menu</span>
          <button type="button" className="menu__close" onClick={close} autoFocus>Close</button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
              <li key={n.to}>
                <Link to={n.to} onClick={close}><span className="mono muted">{String(i).padStart(2, '0')}</span>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <MotionToggle className="menu__rm" />
      </dialog>
    </header>
  );
}
