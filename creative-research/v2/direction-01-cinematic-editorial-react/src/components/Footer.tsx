import { CONTACT } from '../data/projects';
import { Link } from '../router/Router';
import './Footer.css';

export function Footer() {
  return (
    <footer className="ftr s-dark-2">
      <div className="wrap ftr__in">
        <div>
          <p className="disp ftr__name">Ninh Phan Quang Hiếu</p>
          <p className="mono muted">Design / Video Editing / AI / Photography</p>
        </div>
        <ul className="ftr__links">
          <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneLabel}</a></li>
          <li><a href={CONTACT.cv} target="_blank" rel="noopener">CV (PDF)</a></li>
          <li><Link to="/reveal-states">Reveal storyboard</Link></li>
        </ul>
        <p className="mono muted ftr__note">Concept prototype, Direction 01. Project facts come from the V1 catalogue; anything else is marked as a placeholder.</p>
      </div>
    </footer>
  );
}
