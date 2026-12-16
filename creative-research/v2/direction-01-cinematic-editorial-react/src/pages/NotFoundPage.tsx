import { PageTransition } from '../transitions/PageTransition';
import { Link } from '../router/Router';

export function NotFoundPage() {
  return (
    <PageTransition>
      <div className="page wrap s-dark" style={{ padding: '6rem var(--pad)', minHeight: '60svh', display: 'grid', gap: '1.2rem', alignContent: 'start' }}>
        <p className="eyebrow"><b>404 / Cut</b></p>
        <h1 className="disp" style={{ fontSize: 'var(--t-1)' }}>This reel does not exist</h1>
        <p className="muted">The address does not match any page in this prototype.</p>
        <p><Link to="/" className="btn">Back to the start</Link></p>
      </div>
    </PageTransition>
  );
}
