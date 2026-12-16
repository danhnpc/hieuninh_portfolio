import {
  addTransitionType, createContext, startTransition, use, useCallback, useEffect, useId, useMemo, useRef, useState,
  ViewTransition, type ReactNode,
} from 'react';
import { AVATAR, POINTS, TAGLINE, type IdentityPoint } from '../../data/projects';
import { Link } from '../../router/Router';
import './Reveal.css';

/* Identity Reveal, composed from small parts. Two variants share them:
   <LiveReveal> (scroll-driven, in LiveReveal.tsx) and <FrozenReveal> (storyboard). The provider is the only place that
   knows how open/close works (state-decouple-implementation); parts read { state, actions, meta } from context. */

export type RevealLayout = 'wide' | 'narrow';
export type StageNo = 1 | 2 | 3 | 4 | 5;
const STAGE_LABEL = ['Quiet stage', 'Portrait', 'Name', 'Identity points', 'Settled'] as const;

interface RevealContextValue {
  state: { stage: StageNo; layout: RevealLayout; openId: IdentityPoint['id'] | null; interactive: boolean };
  actions: { toggle: (id: IdentityPoint['id']) => void; close: () => void };
  meta: { cardId: string; labelId: (id: string) => string };
}
const RevealContext = createContext<RevealContextValue | null>(null);
function useReveal() {
  const v = use(RevealContext);
  if (!v) throw new Error('Reveal parts must be used inside <Reveal.Provider>');
  return v;
}

interface ProviderProps { stage: StageNo; layout: RevealLayout; /** storyboard: start with this point open */ initialOpen?: IdentityPoint['id'] | null; children: ReactNode; }

function Provider({ stage, layout, initialOpen = null, children }: ProviderProps) {
  const uid = useId();
  const [openId, setOpenId] = useState<IdentityPoint['id'] | null>(initialOpen);
  const autoOpened = useRef(initialOpen !== null);
  const interactive = stage >= 4;

  // One callout auto-opens when the points appear; leaving stage 4 resets everything
  useEffect(() => {
    if (stage >= 4 && !autoOpened.current) { autoOpened.current = true; startTransition(() => setOpenId('design')); }
    if (stage < 4) { autoOpened.current = false; setOpenId(null); }
  }, [stage]);

  const toggle = useCallback((id: IdentityPoint['id']) => {
    startTransition(() => { addTransitionType('callout'); setOpenId((cur) => (cur === id ? null : id)); });
  }, []);
  const close = useCallback(() => { startTransition(() => { addTransitionType('callout'); setOpenId(null); }); }, []);

  // Esc and tap-away close the callout (never hover-only)
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const label = document.getElementById(`${uid}-lbl-${openId}`);
      close();
      label?.focus();
    };
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('[data-reveal-keep]')) close(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [openId, close, uid]);

  const value = useMemo<RevealContextValue>(() => ({
    state: { stage, layout, openId, interactive },
    actions: { toggle, close },
    meta: { cardId: `${uid}-card`, labelId: (id) => `${uid}-lbl-${id}` },
  }), [stage, layout, openId, interactive, toggle, close, uid]);
  return <RevealContext value={value}>{children}</RevealContext>;
}

/* ---------------- Parts ---------------- */

function Stage({ children }: { children: ReactNode }) {
  const { state } = useReveal();
  const steps = [2, 3, 4, 5].filter((n) => n <= state.stage).map((n) => `is-s${n}`).join(' ');
  return (
    <div className={`stage ${steps}`} data-stage={state.stage} data-layout={state.layout}>
      {children}
    </div>
  );
}

/** Reserved top-left corner: always visible from stage 1. */
function Skip() {
  return <Link to="/selected" className="stage__skip">Skip to selected works</Link>;
}

function Progress() {
  const { state } = useReveal();
  return (
    <div className="stage__progress" aria-hidden="true">
      <span>{String(state.stage).padStart(2, '0')} / 05<em> {STAGE_LABEL[state.stage - 1]}</em></span>
      <i>{[1, 2, 3, 4, 5].map((n) => <b key={n} data-on={n <= state.stage} />)}</i>
    </div>
  );
}

function Gate({ children }: { children: ReactNode }) {
  return <div className="gate">{children}<span className="gate__slate mono" aria-hidden="true">Reel 01 / Identity</span></div>;
}

function Plate({ children }: { children?: ReactNode }) {
  return (
    <div className="plate">
      <div className="plate__clip">
        <img src={AVATAR.src} width={AVATAR.w} height={AVATAR.h} alt={AVATAR.alt} fetchPriority="low" decoding="async" />
      </div>
      {children}
    </div>
  );
}

function Name({ as: Tag }: { as: 'h1' | 'h2' }) {
  return (
    <Tag className="name" aria-label="Ninh Phan Quang Hiếu" translate="no">
      <span className="name__line" aria-hidden="true"><span>Ninh Phan</span></span>
      <span className="name__line" aria-hidden="true"><span>Quang</span></span>
      <span className="name__line name__line--ser" aria-hidden="true"><span className="ser">Hiếu</span></span>
    </Tag>
  );
}

/** Wide layout only: dots on the portrait + hairline leaders. Decorative (the label buttons are the accessible controls). */
function Leaders() {
  const { state } = useReveal();
  // Canvas units: 100 x 56.25. Plate x 41.5..68.5, y 9..42.75. Labels column starts at x 74.
  const PX = 41.5, PY = 9, PW = 27, PH = 33.75, LX = 73.6, LY0 = 14.9, LDY = 5.4;
  return (
    <svg className="leaders" viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {POINTS.map((p, i) => {
        const dx = PX + p.x * PW, dy = PY + p.y * PH, lx = LX, ly = LY0 + i * LDY;
        const active = state.openId === p.id;
        return (
          <g key={p.id} className="leader" data-active={active} style={{ '--i': i } as React.CSSProperties}>
            <path d={`M${dx} ${dy} L${lx} ${ly}`} pathLength={1} />
          </g>
        );
      })}
    </svg>
  );
}
function Dots() {
  const { state } = useReveal();
  return (
    <div className="dots" aria-hidden="true">
      {POINTS.map((p, i) => (
        <i key={p.id} className="dot" data-active={state.openId === p.id} style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, '--i': i } as React.CSSProperties} />
      ))}
    </div>
  );
}

function Labels() {
  const { state, actions, meta } = useReveal();
  return (
    <ul className="labels" data-reveal-keep inert={!state.interactive} aria-label="Identity points">
      {POINTS.map((p, i) => (
        <li key={p.id} style={{ '--i': i } as React.CSSProperties}>
          <button type="button" id={meta.labelId(p.id)} className="label" aria-expanded={state.openId === p.id} aria-controls={meta.cardId} onClick={() => actions.toggle(p.id)}>
            <b className="mono">{p.n}</b>
            <span>{p.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Narrow layout: 2x2 chips (>= 48px tall) instead of leader lines. */
function Chips() {
  const { state, actions, meta } = useReveal();
  return (
    <ul className="chips" data-reveal-keep inert={!state.interactive} aria-label="Identity points">
      {POINTS.map((p, i) => (
        <li key={p.id} style={{ '--i': i } as React.CSSProperties}>
          <button type="button" id={meta.labelId(p.id)} className="chip" aria-expanded={state.openId === p.id} aria-controls={meta.cardId} onClick={() => actions.toggle(p.id)}>
            <b className="mono">{p.n}</b>
            <span>{p.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The single explanatory callout. Fixed region = nothing can overlap; content swaps with a view transition. */
function Card() {
  const { state, meta } = useReveal();
  const p = POINTS.find((x) => x.id === state.openId) ?? null;
  return (
    <div className="card" id={meta.cardId} role="region" aria-live="polite" aria-label="Identity point details" data-reveal-keep data-open={!!p}>
      <ViewTransition key={p?.id ?? 'idle'} enter="fade-in" exit="fade-out" default="none">
        <div className="card__body">
          {p ? (
            <>
              <h3 className="card__h"><b className="mono">{p.n}</b> {p.label}</h3>
              <p>{p.text}</p>
              <Link to={p.to} className="card__go" inert={!state.interactive}>{p.cta}<span aria-hidden="true"> &rarr;</span></Link>
            </>
          ) : (
            <p className="muted card__idle">Select a point to read what it covers. Each one links to real work in the catalogue.</p>
          )}
        </div>
      </ViewTransition>
    </div>
  );
}

function Tagline() { return <p className="tagline ser">{TAGLINE}</p>; }
function Cta() { return <Link to="/selected" className="btn stage__cta">Selected works<span aria-hidden="true">&darr;</span></Link>; }

export const Reveal = { Provider, Stage, Skip, Progress, Gate, Plate, Name, Leaders, Dots, Labels, Chips, Card, Tagline, Cta };

/* ---------------- Variants (explicit, no mode props) ---------------- */

function Wide({ heading }: { heading: 'h1' | 'h2' }) {
  return (
    <>
      <Reveal.Skip />
      <Reveal.Progress />
      <div className="frame">
        <Reveal.Gate>
          <Reveal.Name as={heading} />
          <Reveal.Plate><Reveal.Dots /></Reveal.Plate>
          <Reveal.Leaders />
          <Reveal.Labels />
          <Reveal.Card />
          <Reveal.Tagline />
          <Reveal.Cta />
        </Reveal.Gate>
      </div>
    </>
  );
}
function Narrow({ heading }: { heading: 'h1' | 'h2' }) {
  return (
    <>
      <Reveal.Skip />
      <Reveal.Progress />
      <div className="frame">
        <Reveal.Gate>
          <Reveal.Plate />
          <Reveal.Name as={heading} />
          <Reveal.Chips />
          <Reveal.Card />
          <Reveal.Tagline />
          <Reveal.Cta />
        </Reveal.Gate>
      </div>
    </>
  );
}

/** The stage tree for a given layout. Used by both the live page and the storyboard. */
export function RevealComposition({ heading = 'h1' }: { heading?: 'h1' | 'h2' }) {
  const { state } = useReveal();
  return (
    <Reveal.Stage>
      {state.layout === 'wide' ? <Wide heading={heading} /> : <Narrow heading={heading} />}
    </Reveal.Stage>
  );
}

/** Storyboard frame: fixed stage + optional open callout. */
export function FrozenReveal({ stage, layout, open, heading = 'h2' }: { stage: StageNo; layout: RevealLayout; open?: IdentityPoint['id'] | null; heading?: 'h1' | 'h2' }) {
  return (
    <Reveal.Provider stage={stage} layout={layout} initialOpen={open ?? null}>
      <RevealComposition heading={heading} />
    </Reveal.Provider>
  );
}
