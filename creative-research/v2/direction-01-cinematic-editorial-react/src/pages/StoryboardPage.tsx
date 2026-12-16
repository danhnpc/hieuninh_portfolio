import { FrozenReveal, type RevealLayout, type StageNo } from '../components/reveal/Reveal';
import type { IdentityPoint } from '../data/projects';
import { PageTransition } from '../transitions/PageTransition';
import './StoryboardPage.css';

/* Storyboard of the five reveal stages, rendered with the real components at native size (no scaling),
   so text is as legible here as on the live page. */
const STAGES: ReadonlyArray<{ stage: StageNo; title: string; note: string; open?: IdentityPoint['id'] }> = [
  { stage: 1, title: 'Quiet stage', note: 'Only the projection gate, the slate and the Skip link. Nothing competes with the intro that just played.' },
  { stage: 2, title: 'Portrait first', note: 'The portrait is revealed from the top edge and warms from monochrome to full colour.' },
  { stage: 3, title: 'Name second', note: 'The name rises line by line from a mask. The italic serif is used once, on the family name.' },
  { stage: 4, title: 'Identity points', note: 'Four dots, hairline leaders and labels appear. One callout opens by itself; the others open on click, tap or keyboard.', open: 'design' },
  { stage: 5, title: 'Settled', note: 'Tagline and the call to Selected Works appear. Another point is open here to show the callout slot never moves.', open: 'ai' },
];

function Frame({ s, layout }: { s: (typeof STAGES)[number]; layout: RevealLayout }) {
  return (
    <figure className="sb__fig" data-layout={layout}>
      <div className="sb__stage"><FrozenReveal stage={s.stage} layout={layout} open={s.open ?? null} heading="h2" /></div>
      <figcaption className="sb__cap"><span className="mono">Stage {s.stage} / {layout === 'wide' ? 'Desktop 1440' : 'Mobile 390'}</span> <b>{s.title}</b></figcaption>
    </figure>
  );
}

export function StoryboardPage() {
  return (
    <PageTransition>
      <div className="page sb s-dark">
        <div className="wrap">
          <header className="sb__head">
            <p className="eyebrow"><b>Storyboard / Identity Reveal</b></p>
            <h1 className="disp sb__h">Five <span className="ser">stages</span></h1>
            <p className="muted">The reveal is scroll-aware but never scroll-hijacked. These frames use the live components, frozen at each stage.</p>
          </header>
          <ol className="sb__list">
            {STAGES.map((s) => (
              <li key={s.stage} className="sb__row">
                <p className="sb__note"><span className="mono">Stage {String(s.stage).padStart(2, '0')}</span><b className="disp">{s.title}</b><span className="muted">{s.note}</span></p>
                <Frame s={s} layout="wide" />
              </li>
            ))}
          </ol>
          <h2 className="disp sb__h2">Mobile, <span className="ser">390</span></h2>
          <ol className="sb__mobile">
            {STAGES.map((s) => (
              <li key={s.stage}><Frame s={s} layout="narrow" /></li>
            ))}
          </ol>
        </div>
      </div>
    </PageTransition>
  );
}

export default StoryboardPage;
